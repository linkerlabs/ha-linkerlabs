/**
 * Zero-dependency client-side ESP32 binary inspector and descriptor validator.
 * Performs instantaneous pre-flight parsing of ESP-IDF and OpenHVAC image headers.
 */

export const MAGIC_ESP32_IMAGE = 0xe9;
export const MAGIC_ESP_APP_DESC = 0xabcd5432;
export const MAGIC_OPENHVAC_DESC = 0x4f485643; // "OHVC" ASCII
export const MAX_OTA_BINARY_SIZE = 1984 * 1024; // 1,984 KB partition limit (2,031,616 bytes)

export const ALLOWED_PROJECT_PREFIXES = ["linkerlabs.openhvac", "openhvac"];

export interface InspectedBinary {
  isValid: boolean;
  projectName: string;
  version: string;
  brand: string;
  buildTimestamp: string;
  idfVersion: string;
  elfSha256: string;
  fileSize: number;
  rejectionReason?: string;
}

function cleanNullTermString(view: DataView, offset: number, maxLen: number): string {
  const bytes: number[] = [];
  for (let i = 0; i < maxLen; i++) {
    const b = view.getUint8(offset + i);
    if (b === 0) break;
    bytes.push(b);
  }
  return String.fromCharCode(...bytes).trim();
}

/**
 * Inspect raw binary bytes from a File or ArrayBuffer.
 * Strictly checks ESP32 magic byte, esp_app_desc_t, and authoritative project signature.
 */
export async function inspectBinary(file: File): Promise<InspectedBinary> {
  const fileSize = file.size;

  // 0. Strict File Extension Gate (Enforce .ota.bin only)
  if (!file.name.toLowerCase().endsWith(".ota.bin")) {
    return {
      isValid: false,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize,
      rejectionReason: `Invalid file extension ('${file.name}'). Only differential OTA images ending strictly in '.ota.bin' are permitted (e.g. 'openhvac-mitsubishi-0.1.0.ota.bin'). Factory binaries (.bin) cannot be flashed over LAN.`,
    };
  }

  // 1. Size Constraints Gate
  if (fileSize < 256) {
    return {
      isValid: false,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize,
      rejectionReason: "File is too small to be a valid ESP32 firmware binary.",
    };
  }

  if (fileSize > MAX_OTA_BINARY_SIZE) {
    return {
      isValid: false,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize,
      rejectionReason: `File size (${(fileSize / 1024 / 1024).toFixed(2)} MB) exceeds the 1.98 MB partition capacity limit.`,
    };
  }

  // Read the first 256 KB where ESP-IDF app descriptor and .rodata descriptors live
  const readSize = Math.min(fileSize, 256 * 1024);
  const slice = file.slice(0, readSize);
  const buffer = await slice.arrayBuffer();
  const view = new DataView(buffer);

  // 2. Magic byte check at offset 0
  const magicByte = view.getUint8(0);
  if (magicByte !== MAGIC_ESP32_IMAGE) {
    return {
      isValid: false,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize,
      rejectionReason: `Invalid ESP32 image header: expected magic byte 0x${MAGIC_ESP32_IMAGE.toString(16).toUpperCase()}, found 0x${magicByte.toString(16).toUpperCase()}.`,
    };
  }

  // 3. Locate MAGIC_ESP_APP_DESC (0xABCD5432) in buffer
  let descOffset = -1;
  const limit = readSize - 176;
  for (let i = 0x20; i <= limit; i += 4) {
    if (view.getUint32(i, true) === MAGIC_ESP_APP_DESC) {
      descOffset = i;
      break;
    }
  }

  // If not found at 4-byte boundaries, full scan
  if (descOffset === -1) {
    for (let i = 0; i <= limit; i++) {
      if (view.getUint32(i, true) === MAGIC_ESP_APP_DESC) {
        descOffset = i;
        break;
      }
    }
  }

  if (descOffset === -1) {
    return {
      isValid: false,
      projectName: "unknown",
      version: "unknown",
      brand: "unknown",
      buildTimestamp: "unknown",
      idfVersion: "unknown",
      elfSha256: "—",
      fileSize,
      rejectionReason: "Missing ESP-IDF application descriptor (esp_app_desc_t). File is not a valid compiled ESP32 firmware image.",
    };
  }

  // esp_app_desc_t layout:
  // offset + 0: magic_word (uint32)
  // offset + 4: secure_version (uint32)
  // offset + 8: reserv1 (uint32[2])
  // offset + 16: version (char[32])
  // offset + 48: project_name (char[32])
  // offset + 80: time (char[16])
  // offset + 96: date (char[16])
  // offset + 112: idf_ver (char[32])
  // offset + 144: app_elf_sha256 (uint8[32])
  const version = cleanNullTermString(view, descOffset + 16, 32);
  const projectName = cleanNullTermString(view, descOffset + 48, 32);
  const timeStr = cleanNullTermString(view, descOffset + 80, 16);
  const dateStr = cleanNullTermString(view, descOffset + 96, 16);
  const idfVersion = cleanNullTermString(view, descOffset + 112, 32);

  let elfSha256 = "";
  for (let i = 0; i < 32; i++) {
    const byte = view.getUint8(descOffset + 144 + i);
    elfSha256 += byte.toString(16).padStart(2, "0");
  }

  // 4. Strict Non-Overridable Project Gate
  const lowProj = projectName.toLowerCase();
  const isCompatible = ALLOWED_PROJECT_PREFIXES.some(
    (allowed) =>
      lowProj === allowed ||
      lowProj.startsWith(`${allowed}.`) ||
      lowProj.startsWith(`${allowed}-`)
  );

  if (!isCompatible) {
    return {
      isValid: false,
      projectName: projectName || "unknown",
      version: version || "unknown",
      brand: "unknown",
      buildTimestamp: `${dateStr} ${timeStr}`.trim() || "unknown",
      idfVersion: idfVersion || "unknown",
      elfSha256,
      fileSize,
      rejectionReason: `Foreign project binary rejected ('${projectName || "unknown"}'). Only official LinkerLabs OpenHVAC firmware ('linkerlabs.openhvac') is allowed.`,
    };
  }

  // 5. Look for structured OpenHVAC descriptor in .rodata
  let brand = "universal";
  let resolvedVersion = version;
  for (let i = 0; i <= readSize - 80; i += 4) {
    if (view.getUint32(i, true) === MAGIC_OPENHVAC_DESC) {
      const brandStr = cleanNullTermString(view, i + 8, 16);
      const verStr = cleanNullTermString(view, i + 24, 16);
      if (brandStr) brand = brandStr;
      if (verStr) resolvedVersion = verStr;
      break;
    }
  }

  return {
    isValid: true,
    projectName,
    version: resolvedVersion || "custom",
    brand,
    buildTimestamp: `${dateStr} ${timeStr}`.trim() || "unknown",
    idfVersion,
    elfSha256,
    fileSize,
  };
}
