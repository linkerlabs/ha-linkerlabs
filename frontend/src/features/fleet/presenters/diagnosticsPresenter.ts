import type { FleetNode } from "../types";
import type { HomeAssistant } from "@/core/types";
import { formatTelemetryTimestamp, formatCommitSha, formatBuildTime } from "@/core/utils";
import { decodeIdentitySource, decodeHwSku } from "@/core/telemetry/telemetryNormalizer";

export interface DiagnosticRow {
  label: string;
  value: any;
  unit?: string;
  format?: (val: any) => string;
  status?: "normal" | "success" | "warning" | "error" | "info" | "muted";
  title?: string;
}

export type DomainIconType =
  | "activity"
  | "cpu"
  | "zap"
  | "layers"
  | "radio"
  | "shield";

export interface DiagnosticDomain {
  id: string;
  title: string;
  iconType: DomainIconType;
  colorClass: string;
  badgeBg: string;
  rows: DiagnosticRow[];
}

function getCadenceLabel(node: FleetNode): string {
  if (node.telemetry_state === "off" || node.is_online === false) {
    return "0 Hz (Dormant Sleep)";
  }
  if (typeof node.effective_interval_s === "number" && node.effective_interval_s > 0) {
    const modeDesc = node.is_focused ? "Focused" : "Background";
    return `${node.effective_interval_s.toFixed(1)}s (${modeDesc})`;
  }
  if (node.telemetry_state === "real") {
    return "1.0s (Real-Time)";
  }
  if (node.telemetry_state === "eco") {
    return "5.0s (Eco Background)";
  }
  return "Unknown";
}

export function buildDiagnosticDomains(
  node: FleetNode,
  hass?: HomeAssistant | null
): DiagnosticDomain[] {
  const telem = node.telemetry;
  const rawAdv = node.advanced_telemetry || {};

  const formattedLastSeen = formatTelemetryTimestamp(node.last_seen, hass, {
    withDatePrefix: false,
    fallback: node.last_seen_time || node.last_seen_formatted,
  });

  // Batch / CRC formatting
  const batch = telem?.static?.mfgBatch || rawAdv.mfg_batch;
  const crc = telem?.static?.identityCrc || rawAdv.identity_crc;
  const batchCrcDisplay =
    batch && crc ? `${batch} (${crc})` : batch || crc || undefined;

  // Cal Vref / Divider formatting
  const vref = telem?.static?.calVrefMv ?? rawAdv.cal_vref ?? rawAdv.cal_vref_mv;
  const divider = telem?.static?.adcDivider ?? rawAdv.adc_divider;
  const calVrefDisplay =
    vref != null && divider != null
      ? `${vref} mV / ${divider}`
      : vref != null
      ? `${vref} mV`
      : divider != null
      ? `div ${divider}`
      : undefined;

  // Free / Min Heap formatting
  const freeKb = telem?.live?.freeHeapKb ?? rawAdv.free_heap_kb;
  const minKb = telem?.live?.minHeapKb ?? rawAdv.min_heap_kb;
  const heapDisplay =
    freeKb != null && minKb != null
      ? `${Number(freeKb).toFixed(0)} KB / ${Number(minKb).toFixed(0)} KB`
      : freeKb != null
      ? `${Number(freeKb).toFixed(0)} KB`
      : minKb != null
      ? `min ${Number(minKb).toFixed(0)} KB`
      : undefined;

  // HVAC Bus Status & 7-State Diagnostic Model
  const busStatus = (telem?.live?.busStatus || rawAdv.bus_status || node.bus_status || "").toLowerCase();
  const latencyMs = telem?.live?.latencyMs ?? rawAdv.latency_ms;
  const framing = telem?.live?.framingErrors ?? rawAdv.framing_errors;
  const parity = telem?.live?.parityErrors ?? rawAdv.parity_errors;
  const fifo = telem?.live?.fifoOverflows ?? rawAdv.fifo_overflows;

  const cableDisconnected = telem?.live?.cableDisconnected ?? rawAdv.cable_disconnected;
  const polarityReversed = telem?.live?.polarityReversed ?? rawAdv.polarity_reversed;

  let busStateLabel: string;
  let busStateStatus: "normal" | "success" | "warning" | "error" | "info" = "normal";
  let diagnosisText: string;

  if (busStatus === "boot_grace") {
    busStateLabel = "Initializing (Grace Period)";
    busStateStatus = "info";
    diagnosisText = "Waiting for initial HVAC bus handshake…";
  } else if (busStatus === "synced") {
    busStateLabel = "Connected";
    busStateStatus = "success";
    diagnosisText = "HVAC bus synchronized and active.";
  } else if (busStatus === "cable_disconnected") {
    busStateLabel = "Disconnected";
    busStateStatus = "error";
    diagnosisText = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.";
  } else if (busStatus === "polarity_inverted") {
    busStateLabel = "Polarity Reversed";
    busStateStatus = "error";
    diagnosisText = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.";
  } else if (busStatus === "noisy") {
    busStateLabel = "Signal Noise / Baud Fault";
    busStateStatus = "warning";
    diagnosisText = `High framing errors detected (${framing ?? 0}). Check for loose wiring, EMI near power lines, or baud rate mismatch.`;
  } else if (busStatus === "parity_error") {
    busStateLabel = "Parity / Data Corruption";
    busStateStatus = "warning";
    diagnosisText = `Parity errors detected (${parity ?? 0}). Verify serial parity settings or check cable shielding/grounding.`;
  } else if (busStatus === "protocol_mismatch") {
    busStateLabel = "Protocol Mismatch";
    busStateStatus = "warning";
    diagnosisText = "Bus traffic detected, but protocol does not match the selected HVAC brand.";
  } else if (cableDisconnected === true) {
    busStateLabel = "Disconnected";
    busStateStatus = "error";
    diagnosisText = "No response from HVAC unit. Check that the cable is plugged in and the AC unit is powered on.";
  } else if (polarityReversed === true) {
    busStateLabel = "Polarity Reversed";
    busStateStatus = "error";
    diagnosisText = "Signal polarity is inverted. Swap the A/B (or +/-) wires on the HVAC terminal block.";
  } else if (cableDisconnected === false) {
    busStateLabel = "Connected";
    busStateStatus = "success";
    diagnosisText = "HVAC bus synchronized and active.";
  } else {
    busStateLabel = "—";
    busStateStatus = "normal";
    diagnosisText = "—";
  }

  // Response Latency
  const latencyDisplay = latencyMs != null ? `${latencyMs} ms` : undefined;

  // Hardware UART Error Registers (Framing | Parity | FIFO)
  const hasUartData = framing != null || parity != null || fifo != null;
  const uartErrorsDisplay = hasUartData
    ? `Framing: ${framing ?? 0} | Parity: ${parity ?? 0}${fifo != null ? ` | FIFO: ${fifo}` : ""}`
    : undefined;
  const uartErrorsStatus: "normal" | "warning" =
    Number(framing || 0) + Number(parity || 0) + Number(fifo || 0) > 0 ? "warning" : "normal";

  // Bus Baud Rate
  const baud = telem?.live?.baud ?? rawAdv.baud;
  const baudDisplay = baud != null ? `${baud} baud` : undefined;

  // Protocol Driver + Library
  const rawDriver =
    telem?.live?.hvacDriver ||
    rawAdv.hvac_driver ||
    rawAdv.driver ||
    rawAdv.driver_name ||
    node.brand;
  const driverFormatted = rawDriver
    ? rawDriver.charAt(0).toUpperCase() + rawDriver.slice(1)
    : undefined;
  const libVersion =
    telem?.live?.hvacLibVersion || rawAdv.hvac_lib_version || rawAdv.driver_lib;
  const protocolDisplay =
    driverFormatted && libVersion
      ? `${driverFormatted} v${libVersion}`
      : driverFormatted
      ? driverFormatted
      : libVersion
      ? `v${libVersion}`
      : undefined;

  return [
    // Domain 1: Cadence & Poller Engine
    {
      id: "cadence",
      title: "Cadence & Poller Engine",
      iconType: "activity",
      colorClass: "text-amber-400",
      badgeBg: "bg-amber-500/10",
      rows: [
        {
          label: "Telemetry State",
          value: node.telemetry_state || "off",
          status:
            node.telemetry_state === "real"
              ? "success"
              : node.telemetry_state === "eco"
              ? "info"
              : "muted",
        },
        {
          label: "Effective Interval",
          value: getCadenceLabel(node),
          status: "info",
        },
        {
          label: "Verbose Debug Switch",
          value: node.is_verbose_debug ? "ACTIVE (ON)" : "INACTIVE (OFF)",
          status: node.is_verbose_debug ? "warning" : "muted",
        },
        {
          label: "Presence State",
          value: node.presence_state || (node.is_online ? "online" : "offline"),
          status: node.is_online !== false ? "success" : "error",
        },
        {
          label: "Last Telemetry Seen",
          value: formattedLastSeen,
          status: "muted",
        },
      ],
    },

    // Domain 2: Factory Calibration & Silicon
    {
      id: "silicon",
      title: "Factory Calibration & Silicon",
      iconType: "cpu",
      colorClass: "text-sky-400",
      badgeBg: "bg-sky-500/10",
      rows: [
        {
          label: "Identity Source",
          value: telem?.static?.identitySource || decodeIdentitySource(rawAdv.identity_source),
          title: telem?.static?.identitySource || decodeIdentitySource(rawAdv.identity_source),
        },
        {
          label: "Hardware SKU",
          value: node.serial_number || telem?.static?.hwSku || decodeHwSku(rawAdv.hw_sku, node.board_rev),
        },
        {
          label: "Mfg Batch / CRC",
          value: batchCrcDisplay,
        },
        {
          label: "Hardware Rev",
          value: node.board_rev || telem?.static?.boardRev,
        },
        {
          label: "Signature Status",
          value:
            telem?.static?.isSigned || rawAdv.identity_status === "genuine_calibrated"
              ? "Genuine Signed (Ed25519)"
              : rawAdv.auth_sig && rawAdv.auth_sig !== "unknown"
              ? "Bench Provisioned (Unburned)"
              : "Unsigned / Unburned",
          status:
            telem?.static?.isSigned || rawAdv.identity_status === "genuine_calibrated"
              ? "success"
              : "muted",
        },
        {
          label: "Git Commit",
          value:
            telem?.static?.commitHash ||
            formatCommitSha(rawAdv.commit) ||
            formatCommitSha(rawAdv.git_commit),
        },
        {
          label: "Build Timestamp",
          value: formatBuildTime(
            telem?.static?.buildTime ??
              rawAdv.build_time ??
              rawAdv.compile_time ??
              rawAdv.compilation_time,
            hass
          ),
        },
      ],
    },

    // Domain 3: Power Rails & Transient Dips
    {
      id: "power",
      title: "Power Rails & Transient Dips",
      iconType: "zap",
      colorClass: "text-emerald-400",
      badgeBg: "bg-emerald-500/10",
      rows: [
        {
          label: "Supply Rail",
          value: telem?.live?.supplyVoltage ?? rawAdv.supply_voltage,
          unit: "V",
          format: (v) => Number(v).toFixed(2),
          status: telem?.live?.powerFault ? "error" : "normal",
        },
        {
          label: "Cold Boot Voltage",
          value: telem?.live?.coldVoltage,
          unit: "V",
          format: (v) => Number(v).toFixed(2),
        },
        {
          label: "Max RF Load Dip",
          value: telem?.live?.voltageDipMv ?? rawAdv.voltage_dip_mv,
          unit: "mV",
          status:
            Number(telem?.live?.voltageDipMv ?? rawAdv.voltage_dip_mv ?? 0) > 300
              ? "warning"
              : "normal",
        },
        {
          label: "Vref Cal / Divider",
          value: calVrefDisplay,
        },
        {
          label: "Power Fault Flag",
          value:
            telem?.live?.powerFault !== undefined
              ? telem.live.powerFault
                ? "FAULT DETECTED"
                : "NOMINAL"
              : undefined,
          status: telem?.live?.powerFault ? "error" : "success",
        },
        {
          label: "Brownouts Counter",
          value: telem?.live?.brownouts ?? rawAdv.brownouts,
          status:
            Number(telem?.live?.brownouts ?? rawAdv.brownouts ?? 0) > 0
              ? "error"
              : "normal",
        },
      ],
    },

    // Domain 4: ESP32 Heap & Watchdog
    {
      id: "heap",
      title: "ESP32 Heap & Watchdog",
      iconType: "layers",
      colorClass: "text-purple-400",
      badgeBg: "bg-purple-500/10",
      rows: [
        {
          label: "Free / Min Heap",
          value: heapDisplay,
        },
        {
          label: "Internal Die Temp",
          value: telem?.live?.internalTempC ?? rawAdv.internal_temp_c,
          unit: "°C",
          format: (v) => Number(v).toFixed(1),
        },
        {
          label: "Active Partition",
          value: node.active_slot || telem?.ota?.runningSlot || rawAdv.running_slot,
          status: "warning",
        },
        {
          label: "Boot Count",
          value: rawAdv.boot_count,
        },
        {
          label: "Reset Reason",
          value: rawAdv.reset_reason,
        },
      ],
    },

    // Domain 5: Physical HVAC Protocol Bus
    {
      id: "bus",
      title: "HVAC Protocol & Bus Health",
      iconType: "radio",
      colorClass: "text-rose-400",
      badgeBg: "bg-rose-500/10",
      rows: [
        {
          label: "HVAC Bus Status",
          value: busStateLabel,
          status: busStateStatus,
          title: diagnosisText,
        },
        {
          label: "Diagnosis & Action",
          value: diagnosisText,
          title: diagnosisText,
          status:
            busStateStatus === "error" || busStateStatus === "warning" || busStateStatus === "info"
              ? busStateStatus
              : "muted",
        },
        {
          label: "Response Latency",
          value: latencyDisplay,
        },
        {
          label: "Hardware UART Errors",
          value: uartErrorsDisplay,
          status: uartErrorsStatus,
        },
        {
          label: "Bus Baud Rate",
          value: baudDisplay,
        },
        {
          label: "HVAC Protocol Driver",
          value: protocolDisplay,
        },
      ],
    },

    // Domain 6: Network & Home Assistant Bindings
    {
      id: "network",
      title: "Network & HA Bindings",
      iconType: "shield",
      colorClass: "text-teal-400",
      badgeBg: "bg-teal-500/10",
      rows: [
        {
          label: "Host IP / Port",
          value: `${node.host}:${node.api_port || 6053}`,
        },
        {
          label: "OTA Stream Port",
          value: node.ota_port,
        },
        {
          label: "DiagStream Port",
          value: node.diag_port,
        },
        {
          label: "Wi-Fi RSSI",
          value: telem?.live?.wifiRssi ?? rawAdv.wifi_rssi ?? rawAdv.initial_rssi,
          unit: "dBm",
        },
        {
          label: "Config Entry ID",
          value: node.entry_id,
          title: node.entry_id,
          status: "muted",
        },
        {
          label: "Node ID",
          value: node.node_id,
          title: node.node_id,
          status: "muted",
        },
      ],
    },
  ];
}
