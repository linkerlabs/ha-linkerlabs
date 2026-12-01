import type { HomeAssistantAuth } from "@/core/types";
import { freshAccessToken } from "@/core/utils/accessToken";
import { uploadRejectionMessage } from "./uploadErrors";

const UPLOAD_URL = "/api/linkerlabs/ota_upload";

/** The server answered, and refused. `status` tells the caller whether trying again can help (401). */
export class UploadHttpError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
    this.name = "UploadHttpError";
  }
}

/** POST the firmware file with progress; resolves to the staging id. */
export function postOtaFile(file: File, token: string, onProgress: (percent: number) => void): Promise<string> {
  const formData = new FormData();
  formData.append("file", file, file.name);

  return new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", UPLOAD_URL, true);
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable) onProgress(Math.min(100, Math.round((evt.loaded / evt.total) * 100)));
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.success && res.staging_id) resolve(res.staging_id);
          else reject(new Error(res.message || res.error || "Upload failed"));
        } catch {
          reject(new Error("Invalid response from server"));
        }
        return;
      }
      let message: string;
      try {
        const res = JSON.parse(xhr.responseText);
        message = res.message || res.error || `HTTP ${xhr.status}`;
      } catch {
        message = uploadRejectionMessage(xhr.status);
      }
      reject(new UploadHttpError(xhr.status, message));
    };

    xhr.onerror = () => reject(new Error("Network connection error during upload"));
    xhr.send(formData);
  });
}

/**
 * Upload with a token that is valid now. A 401 (the token expired or was revoked while the request was prepared) gets one
 * more try with a forcibly refreshed token; a second 401 is reported as it is.
 */
export async function uploadOtaFile(
  file: File,
  auth: HomeAssistantAuth | undefined,
  onProgress: (percent: number) => void
): Promise<string> {
  try {
    return await postOtaFile(file, await freshAccessToken(auth), onProgress);
  } catch (err) {
    if (err instanceof UploadHttpError && err.status === 401) {
      return postOtaFile(file, await freshAccessToken(auth, { force: true }), onProgress);
    }
    throw err;
  }
}
