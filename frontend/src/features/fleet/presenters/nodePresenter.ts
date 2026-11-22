import { useMemo } from "react";
import type { FleetNode } from "../types";
import { getFriendlyBrand, formatWifiSignal, formatUptime } from "@/core/utils/formatters";

export interface NodePresenter {
  displayVersion: string | undefined;
  commitHash: string | undefined;
  friendlyBrand: string | undefined;
  hvacDriverDisplay: string | undefined;
  wifiSignal: ReturnType<typeof formatWifiSignal>;
  uptime: string | null;
}

export function buildNodePresenter(node: FleetNode): NodePresenter {
  const telem = node.telemetry;
  const rawAdv = node.advanced_telemetry || {};

  // Formatted display version (e.g. "v1.2.3")
  const displayVersion = node.installed_version
    ? node.installed_version.startsWith("v")
      ? node.installed_version
      : `v${node.installed_version}`
    : undefined;

  // Short 7-char commit hash
  const commitHash =
    telem?.static?.commitHash ||
    (rawAdv.commit && rawAdv.commit !== "unknown"
      ? String(rawAdv.commit).slice(0, 7)
      : rawAdv.git_commit && rawAdv.git_commit !== "unknown"
      ? String(rawAdv.git_commit).slice(0, 7)
      : undefined);

  // Friendly HVAC brand label
  const friendlyBrand = node.brand ? getFriendlyBrand(node.brand) : undefined;

  // HVAC driver library display
  const libVersion =
    telem?.live?.hvacLibVersion ||
    rawAdv.hvac_lib_version ||
    rawAdv.driver_lib;
  const hvacDriverDisplay = libVersion ? `v${libVersion}` : undefined;

  // Wi-Fi signal & uptime
  const rssi = telem?.live?.wifiRssi ?? rawAdv.wifi_rssi ?? rawAdv.initial_rssi ?? null;
  const wifiSignal = formatWifiSignal(rssi);

  const uptimeSecs = telem?.live?.uptimeSeconds ?? rawAdv.uptime_s ?? null;
  const uptime = formatUptime(uptimeSecs);

  return {
    displayVersion,
    commitHash,
    friendlyBrand,
    hvacDriverDisplay,
    wifiSignal,
    uptime,
  };
}

export function useNodePresenter(node: FleetNode): NodePresenter {
  return useMemo(() => buildNodePresenter(node), [node]);
}
