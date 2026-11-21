import React, { useRef, useState, DragEvent } from "react";
import type { FleetNode } from "@/features/fleet";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileUp,
  UploadCloud,
  Cpu,
  CheckCircle2,
  AlertOctagon,
  X,
  Loader2,
  ShieldCheck,
  HardDrive,
  Calendar,
  Layers,
} from "lucide-react";
import { useManualOtaUpload } from "./useManualOtaUpload";

export interface ManualOtaModalProps {
  open: boolean;
  onClose: () => void;
  node: FleetNode | null;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export const ManualOtaModal: React.FC<ManualOtaModalProps> = ({
  open,
  onClose,
  node,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const {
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
  } = useManualOtaUpload(node, () => {
    // Keep modal open momentarily to show success or let user dismiss
  });

  if (!node) return null;

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      handleSelectFile(droppedFile);
    }
  };

  const handleInputChange = (e: Event) => {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      handleSelectFile(target.files[0]);
    }
  };

  const isActionDisabled =
    !file ||
    !inspection ||
    !inspection.isValid ||
    isInspecting ||
    isUploading ||
    isFlashing ||
    node.is_online === false;

  return (
    <OpenModal
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen && !isUploading && !isFlashing) {
          handleClear();
          onClose();
        }
      }}
      size="md"
      icon={<FileUp className="h-5 w-5" />}
      iconClassName="bg-purple-500/10 text-purple-400 border border-purple-500/20"
      title={
        <div className="flex items-center gap-2">
          <span>Manual OTA Binary Flasher</span>
          <Badge
            variant="outline"
            className="font-mono text-[11px] bg-ha-card-subtle text-ha-muted border-ha-border"
          >
            {node.mac_suffix}
          </Badge>
        </div>
      }
      subtitle={
        <span>
          Flash a custom or developer differential <code className="font-mono text-ha-text font-semibold">.ota.bin</code> directly to <strong>{node.name}</strong> over LAN port 3232.
        </span>
      }
      footer={
        <div className="flex items-center justify-between w-full">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              handleClear();
              onClose();
            }}
            disabled={isUploading || isFlashing}
            className="text-ha-muted hover:text-ha-text"
          >
            Cancel
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleUploadAndFlash}
            disabled={isActionDisabled}
            className="bg-ha-primary hover:bg-ha-primary/90 text-white flex items-center gap-2"
          >
            {isUploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                <span>Uploading ({uploadProgress}%)...</span>
              </>
            ) : isFlashing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                <span>Flashing Node via LAN...</span>
              </>
            ) : (
              <>
                <FileUp className="h-4 w-4 shrink-0" />
                <span>Upload & Flash Image</span>
              </>
            )}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Offline Node Warning */}
        {node.is_online === false && (
          <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs sm:text-sm flex items-center gap-2.5">
            <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0" />
            <span>Target controller is currently offline. Power on the device to flash.</span>
          </div>
        )}

        {/* Hidden native file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".bin,.ota.bin"
          onChange={handleInputChange as any}
          className="hidden"
        />

        {/* State 1: Dropzone (No File Selected) */}
        {!file && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
              isDragging
                ? "border-ha-primary bg-ha-primary/10"
                : "border-ha-border hover:border-ha-primary/50 bg-ha-card-subtle/40 hover:bg-ha-card-subtle"
            }`}
          >
            <div className="h-12 w-12 rounded-xl bg-ha-card border border-ha-border flex items-center justify-center text-ha-primary mb-3 shadow-inner">
              <UploadCloud className="h-6 w-6" />
            </div>

            <div className="text-sm font-semibold text-ha-text">
              Drag & drop your firmware image here, or{" "}
              <span className="text-ha-primary underline underline-offset-2">browse</span>
            </div>

            <div className="text-xs text-ha-muted mt-1.5 max-w-sm">
              Supports ESP32 differential <span className="font-mono text-ha-text">.ota.bin</span> or <span className="font-mono text-ha-text">.bin</span> (maximum 1.98 MB).
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-ha-muted bg-ha-card px-2.5 py-1 rounded-md border border-ha-border">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400 shrink-0" />
              <span>Strict Silicon Gate: Only LinkerLabs OpenHVAC images accepted</span>
            </div>
          </div>
        )}

        {/* State 2: Inspecting Loader */}
        {isInspecting && (
          <div className="rounded-xl border border-ha-border bg-ha-card-subtle/50 p-6 flex flex-col items-center justify-center text-center">
            <Loader2 className="h-6 w-6 text-ha-primary animate-spin mb-2" />
            <div className="text-sm font-medium text-ha-text">Parsing ESP-IDF Binary Headers...</div>
            <div className="text-xs text-ha-muted mt-0.5">Validating signature and partition bounds</div>
          </div>
        )}

        {/* State 3: Binary Rejection Notice (Non-Overridable) */}
        {file && !isInspecting && inspection && !inspection.isValid && (
          <div className="space-y-3">
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-rose-300">
              <div className="flex items-start gap-3">
                <AlertOctagon className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-rose-200">
                    Firmware Image Rejected
                  </div>
                  <div className="text-xs mt-1 text-rose-300/90 leading-relaxed font-sans">
                    {inspection.rejectionReason}
                  </div>
                  <div className="text-[11px] text-rose-400 mt-2 font-mono">
                    File: {file.name} ({formatBytes(file.size)})
                  </div>
                </div>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              className="w-full border-ha-border bg-ha-card text-ha-text hover:bg-ha-card-subtle"
            >
              Choose a Different Binary
            </Button>
          </div>
        )}

        {/* State 4: Valid LinkerLabs Binary Inspection Card */}
        {file && !isInspecting && inspection && inspection.isValid && (
          <div className="space-y-3.5">
            {/* Header Lockup of Selected File */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-ha-card-subtle border border-ha-border">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ha-text truncate">
                    {file.name}
                  </div>
                  <div className="text-xs text-ha-muted font-mono">
                    {formatBytes(inspection.fileSize)}
                  </div>
                </div>
              </div>

              {!isUploading && !isFlashing && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1 rounded-md text-ha-muted hover:text-ha-text hover:bg-ha-border/40 transition"
                  title="Remove selected file"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Binary Inspection Metadata Matrix */}
            <div className="grid grid-cols-2 gap-2 text-xs font-sans">
              <div className="p-2.5 rounded-lg border border-ha-border bg-ha-card">
                <div className="flex items-center gap-1.5 text-ha-muted mb-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Project Signature</span>
                </div>
                <div className="font-mono font-semibold text-ha-text truncate">
                  {inspection.projectName}
                </div>
              </div>

              <div className="p-2.5 rounded-lg border border-ha-border bg-ha-card">
                <div className="flex items-center gap-1.5 text-ha-muted mb-1">
                  <Cpu className="h-3.5 w-3.5 text-sky-400" />
                  <span>Target Chip</span>
                </div>
                <div className="font-semibold text-ha-text">ESP32 (WROOM-32UE)</div>
              </div>

              <div className="p-2.5 rounded-lg border border-ha-border bg-ha-card">
                <div className="flex items-center gap-1.5 text-ha-muted mb-1">
                  <Layers className="h-3.5 w-3.5 text-amber-400" />
                  <span>Embedded Version</span>
                </div>
                <div className="font-mono font-semibold text-ha-text">
                  {inspection.version}
                </div>
              </div>

              <div className="p-2.5 rounded-lg border border-ha-border bg-ha-card">
                <div className="flex items-center gap-1.5 text-ha-muted mb-1">
                  <HardDrive className="h-3.5 w-3.5 text-purple-400" />
                  <span>Detected Profile</span>
                </div>
                <div className="font-semibold text-ha-text capitalize">
                  {inspection.brand}
                </div>
              </div>
            </div>

            {/* Extra Metadata Footer */}
            <div className="p-2.5 rounded-lg border border-ha-border bg-ha-card-subtle/50 text-[11px] text-ha-muted space-y-1 font-mono">
              <div className="flex items-center justify-between">
                <span>Build Date:</span>
                <span className="text-ha-text">{inspection.buildTimestamp}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>ELF SHA-256:</span>
                <span className="text-ha-text truncate max-w-[200px]" title={inspection.elfSha256}>
                  {inspection.elfSha256.slice(0, 16)}…
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Upload & Flashing Progress */}
        {(isUploading || isFlashing) && (
          <div className="space-y-2 pt-1 animate-in fade-in-50">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ha-muted">
                {isUploading ? "Uploading binary to Home Assistant..." : "Pushing to Port 3232..."}
              </span>
              <span className="font-mono font-semibold text-ha-primary">
                {isUploading ? `${uploadProgress}%` : "Streaming"}
              </span>
            </div>
            <Progress value={isUploading ? uploadProgress : 100} className="h-2" />
          </div>
        )}

        {/* Live Feedback Messages */}
        {error && (
          <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3 text-rose-300 text-xs flex items-center gap-2">
            <AlertOctagon className="h-4 w-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMessage && !error && (
          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}
      </div>
    </OpenModal>
  );
};
