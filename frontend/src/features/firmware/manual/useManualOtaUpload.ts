import { useState, useCallback } from "react";
import type { FleetNode } from "@/features/fleet";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { callRpc } from "@/store/utils/callRpc";
import { inspectBinary, InspectedBinary } from "./binaryInspector";
import { uploadOtaFile } from "./uploadFile";

export interface ManualOtaUploadState {
  file: File | null;
  inspection: InspectedBinary | null;
  isInspecting: boolean;
  isUploading: boolean;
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
  }, []);

  const handleUploadAndFlash = useCallback(async () => {
    if (!file || !inspection || !inspection.isValid || !node || !hass) {
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // 1. Upload the file (with a token that is valid now: the page may have been open for hours)
      const stagingId = await uploadOtaFile(file, hass.auth, setUploadProgress);

      // 2. Trigger manual flash via WebSocket RPC
      const rpcResult = await callRpc<{ success: boolean; status?: string }>(hass, {
        type: "linkerlabs/fleet/flash_manual",
        entry_id: node.entry_id,
        staging_id: stagingId,
      });

      if (!rpcResult || rpcResult.success === false) {
        throw new Error("Failed to initiate OTA flashing task on node");
      }

      await fetchFleet(true);

      // Hand off to the card's existing live flashing flow
      if (onCompleted) {
        onCompleted();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
    } finally {
      setIsUploading(false);
    }
  }, [file, inspection, node, hass, fetchFleet, onCompleted]);

  return {
    file,
    inspection,
    isInspecting,
    isUploading,
    uploadProgress,
    error,
    successMessage,
    handleSelectFile,
    handleClear,
    handleUploadAndFlash,
  };
}
