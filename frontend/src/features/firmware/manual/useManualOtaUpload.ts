import { useState, useCallback } from "react";
import type { FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { callRpc } from "@/store/utils/callRpc";
import { inspectBinary, InspectedBinary } from "./binaryInspector";

export interface ManualOtaUploadState {
  file: File | null;
  inspection: InspectedBinary | null;
  isInspecting: boolean;
  isUploading: boolean;
  isFlashing: boolean;
  uploadProgress: number;
  error: string | null;
  successMessage: string | null;
}

export function useManualOtaUpload(node: FleetNode | null, onCompleted?: () => void) {
  const hass = useOpenHVACStore((s) => s.hass);
  const fetchFleet = useOpenHVACStore((s) => s.fetchFleet);

  const [file, setFile] = useState<File | null>(null);
  const [inspection, setInspection] = useState<InspectedBinary | null>(null);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSelectFile = useCallback(async (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
    setSuccessMessage(null);
    setIsInspecting(true);

    try {
      const result = await inspectBinary(selectedFile);
      setInspection(result);
      if (!result.isValid) {
        setError(result.rejectionReason || "Invalid firmware image.");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Failed to inspect binary: ${msg}`);
      setInspection(null);
    } finally {
      setIsInspecting(false);
    }
  }, []);

  const handleClear = useCallback(() => {
    setFile(null);
    setInspection(null);
    setError(null);
    setSuccessMessage(null);
    setUploadProgress(0);
    setIsUploading(false);
    setIsFlashing(false);
  }, []);

  const handleUploadAndFlash = useCallback(async () => {
    if (!file || !inspection || !inspection.isValid || !node || !hass) {
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // 1. Resolve Bearer Auth Token from Home Assistant session
      const auth = hass.auth as any;
      const token =
        auth?.data?.access_token ||
        auth?.accessToken ||
        auth?._accessToken ||
        "";

      // 2. Upload file via streaming XMLHttpRequest for progress granularity
      const formData = new FormData();
      formData.append("file", file, file.name);

      const stagingId = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/linkerlabs/ota_upload", true);

        if (token) {
          xhr.setRequestHeader("Authorization", `Bearer ${token}`);
        }

        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable) {
            const percent = Math.min(100, Math.round((evt.loaded / evt.total) * 100));
            setUploadProgress(percent);
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              const res = JSON.parse(xhr.responseText);
              if (res.success && res.staging_id) {
                resolve(res.staging_id);
              } else {
                reject(new Error(res.message || res.error || "Upload failed"));
              }
            } catch (err) {
              reject(new Error("Invalid response from server"));
            }
          } else {
            try {
              const res = JSON.parse(xhr.responseText);
              reject(new Error(res.message || res.error || `HTTP ${xhr.status}`));
            } catch {
              reject(new Error(`Server upload rejected with HTTP ${xhr.status}`));
            }
          }
        };

        xhr.onerror = () => {
          reject(new Error("Network connection error during upload"));
        };

        xhr.send(formData);
      });

      setIsUploading(false);
      setIsFlashing(true);
      setSuccessMessage("Binary staged on Home Assistant. Triggering LAN OTA update...");

      // 3. Trigger manual flash via WebSocket RPC
      const rpcResult = await callRpc<{ success: boolean; status?: string }>(hass, {
        type: "linkerlabs/fleet/flash_manual",
        entry_id: node.entry_id,
        staging_id: stagingId,
      });

      if (!rpcResult || rpcResult.success === false) {
        throw new Error("Failed to initiate OTA flashing task on node");
      }

      setSuccessMessage("Flashing started. Monitoring live stream over LAN port 3232...");
      await fetchFleet(true);

      if (onCompleted) {
        onCompleted();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      setIsUploading(false);
      setIsFlashing(false);
    }
  }, [file, inspection, node, hass, fetchFleet, onCompleted]);

  return {
    file,
    inspection,
    isInspecting,
    isUploading,
    isFlashing,
    uploadProgress,
    error,
    successMessage,
    handleSelectFile,
    handleClear,
    handleUploadAndFlash,
  };
}
