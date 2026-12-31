import React, { useRef, useState, type DragEvent } from "react";
import type { FleetNode } from "@/features/fleet";
import { cn, formatBytes } from "@/core/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertOctagon, AlertTriangle, CheckCircle2, FileUp, Loader2, ShieldCheck, UploadCloud, X } from "@/components/ui/icons";
import { brandMismatch } from "./brandMismatch";
import { useManualOtaUpload } from "./useManualOtaUpload";

interface ManualInstallPanelProps {
  node: FleetNode;
  /** Called after the install was handed to the adapter, or when the user backs out. */
  onDone: () => void;
}

const Fact: React.FC<{ label: string; value: string; mono?: boolean }> = ({ label, value, mono }) => (
  <div className="min-w-0">
    <dt className="text-xs text-ha-muted">{label}</dt>
    <dd className={cn("text-sm truncate", mono && "font-mono")} title={value}>
      {value}
    </dd>
  </div>
);

/**
 * Install a firmware file from this computer. Inline (no modal): once the upload is
 * handed over, the install itself is tracked by FirmwareProgress at the top of the details.
 */
export const ManualInstallPanel: React.FC<ManualInstallPanelProps> = ({ node, onDone }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const {
    file,
    inspection,
    isInspecting,
    isUploading,
    uploadProgress,
    error,
    handleSelectFile,
    handleClear,
    handleUploadAndFlash,
  } = useManualOtaUpload(node, () => {
    handleClear();
    onDone();
  });

  const offline = node.is_online === false;
  const valid = Boolean(file && inspection?.isValid);
  const mismatch = inspection?.isValid ? brandMismatch(inspection.brand, node) : null;
  const back = () => {
    handleClear();
    onDone();
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped) handleSelectFile(dropped);
  };

  return (
    <div className="space-y-3 rounded-lg border border-ha-border bg-ha-card-subtle/40 p-3">
      <input
        ref={inputRef}
        type="file"
        accept=".ota.bin"
        className="hidden"
        onChange={(e) => {
          const f = (e.target as HTMLInputElement).files?.[0];
          if (f) handleSelectFile(f);
        }}
      />

      {offline && (
        <p className="flex items-center gap-2 text-sm text-fault">
          <AlertOctagon className="h-4 w-4 shrink-0" /> The adapter is offline. Power it on to install.
        </p>
      )}

      {!file && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "flex flex-col items-center gap-1.5 rounded-lg border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors",
            dragging ? "border-ha-primary bg-ha-primary/10" : "border-ha-border hover:border-ha-primary/60"
          )}
        >
          <UploadCloud className="h-7 w-7 text-ha-primary" />
          <p className="text-sm font-medium">
            Drop a firmware file here or <span className="text-ha-primary underline underline-offset-2">browse</span>
          </p>
          <p className="text-xs text-ha-muted">
            <span className="font-mono">.ota.bin</span> files for OpenHVAC adapters only · up to 1.98 MB
          </p>
        </div>
      )}

      {isInspecting && (
        <p className="flex items-center gap-2 text-sm text-ha-muted">
          <Loader2 className="h-4 w-4 animate-spin text-info" /> Checking the file…
        </p>
      )}

      {file && !isInspecting && inspection && !inspection.isValid && (
        <div className="space-y-2">
          <p className="flex gap-2 text-sm text-fault">
            <AlertOctagon className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              <span className="font-medium">This file can't be installed.</span> {inspection.rejectionReason}
            </span>
          </p>
          <Button variant="outline" size="sm" onClick={handleClear}>
            Choose a different file
          </Button>
        </div>
      )}

      {file && !isInspecting && inspection?.isValid && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 min-w-0 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
              <span className="truncate">{file.name}</span>
              <span className="text-xs font-normal text-ha-muted shrink-0">{formatBytes(inspection.fileSize)}</span>
            </p>
            {!isUploading && (
              <button
                type="button"
                onClick={handleClear}
                title="Remove file"
                aria-label="Remove file"
                className="shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Fact label="Version" value={inspection.version} mono />
            <Fact label="AC brand" value={inspection.brand} />
            <Fact label="Built" value={inspection.buildTimestamp} />
            <Fact label="Signature" value={inspection.projectName} mono />
          </dl>
          <p className="flex items-center gap-1.5 text-xs text-ha-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-ok shrink-0" />
            Verified as an OpenHVAC image. The adapter keeps the current version to fall back on.
          </p>
          {mismatch && (
            <p role="alert" className="flex gap-2 rounded-lg border border-warn/20 bg-warn/10 p-2.5 text-sm">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-warn" />
              <span>
                <span className="font-medium">This file is for {mismatch.file}.</span> Your adapter runs{" "}
                {mismatch.adapter}. With the wrong brand the AC will not answer.
              </span>
            </p>
          )}
        </div>
      )}

      {isUploading && (
        <div className="space-y-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-ha-muted">Sending the file to Home Assistant…</span>
            <span className="font-medium">{uploadProgress}%</span>
          </div>
          <Progress value={uploadProgress} className="h-1.5 border-0" />
        </div>
      )}

      {error && file && inspection?.isValid && (
        <p className="flex gap-2 text-sm text-fault">
          <AlertOctagon className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </p>
      )}

      <div className="flex items-center justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={back} disabled={isUploading}>
          Cancel
        </Button>
        <Button
          size="sm"
          onClick={handleUploadAndFlash}
          disabled={!valid || isInspecting || isUploading || offline}
          isLoading={isUploading}
          loadingText="Sending…"
          leftIcon={<FileUp className="h-4 w-4" />}
        >
          {mismatch ? "Install anyway" : "Install"}
        </Button>
      </div>
    </div>
  );
};
