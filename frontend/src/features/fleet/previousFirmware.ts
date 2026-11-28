import type { FirmwareChangeKind, PreviousFirmware, PrevSlotStatus } from "./types";
import { formatCommitSha } from "@/core/utils";

/** Wording per slot status (the board's verdict on the other OTA slot). */
const SLOT_STATUS: Record<PrevSlotStatus, string> = {
  pending: "Checking…",
  bootable: "Ready to revert",
  empty: "Empty",
  invalid: "Not a valid image",
  condemned: "Failed its trial",
};

/** Wording per detected change (`last_change`); `none` and unknown values show nothing. */
const CHANGE_KIND: Record<FirmwareChangeKind, string | null> = {
  none: null,
  rollback: "Rolled back after a failed trial",
  revert: "Reverted to the previous firmware",
  first_install: "First install",
  brand_switch: "AC brand changed",
  update: "Updated",
  downgrade: "Downgraded",
  rebuild: "Rebuilt",
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Hisense v0.3.1 (abc1234)": only what the board reported; null when it holds no OpenHVAC image. */
export function previousFirmwareLabel(prev: PreviousFirmware | null | undefined): string | null {
  if (!prev || (!prev.brand && !prev.version)) return null;
  const name = [prev.brand ? cap(prev.brand) : null, prev.version].filter(Boolean).join(" ");
  const commit = formatCommitSha(prev.commit);
  return commit ? `${name} (${commit})` : name;
}

export function slotStatusLabel(status: PrevSlotStatus | null | undefined): string | null {
  return status ? SLOT_STATUS[status] ?? null : null;
}

export function changeKindLabel(kind: FirmwareChangeKind | null | undefined): string | null {
  return kind ? CHANGE_KIND[kind] ?? null : null;
}

/** Why the revert row is unavailable, or what it will switch to when it is available. */
export function revertHint(prev: PreviousFirmware | null | undefined): string {
  if (!prev) return "The adapter has not reported its previous firmware yet.";
  if (prev.can_revert) {
    const target = previousFirmwareLabel(prev);
    return target ? `Switch back to ${target}.` : "Switch back to the firmware in the other slot.";
  }
  switch (prev.status) {
    case "pending":
      return "The adapter is still checking its other firmware slot.";
    case "empty":
      return "No previous firmware is stored on the adapter.";
    case "invalid":
    case "condemned":
      return "The other slot holds no firmware that can be started.";
    default:
      return "The adapter has not reported its previous firmware yet.";
  }
}

/** Confirmation text for "Revert to previous firmware"; the brand warning only when the brand differs. */
export function revertWarning(prev: PreviousFirmware): string | null {
  return prev.revert_changes_brand === true
    ? "The AC protocol will change, and the saved connection recipe will be reset."
    : null;
}
