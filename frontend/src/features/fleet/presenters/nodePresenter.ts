import { useMemo } from "react";
import type { FleetNode } from "../types";
import type { HomeAssistant } from "@/core/types";
import type { FirmwareCatalog } from "../types";
import {
  formatWifiSignal,
  formatUptime,
  formatCommitSha,
  formatBuildTime,
} from "@/core/utils/formatters";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";

export interface NodePresenter {
  displayVersion: string | undefined;
  commitHash: string | undefined;
  buildTimeDisplay: string | undefined;
  friendlyBrand: string | undefined;
  hvacDriverDisplay: string | undefined;
  wifiSignal: ReturnType<typeof formatWifiSignal>;
  uptime: string | null;
}

export function buildNodePresenter(
  node: FleetNode,
  hass?: HomeAssistant | null,
  catalog?: FirmwareCatalog | null
): NodePresenter {
  const telem = node.telemetry;
  const rawAdv = node.advanced_telemetry || {};

  // Formatted display version (e.g. "v1.2.3")
  const displayVersion = node.installed_version
    ? node.installed_version.startsWith("v")
      ? node.installed_version
      : `v${node.installed_version}`
    : undefined;

  // Short 7-char commit hash (standardized leading digits)
  const commitHash =
    telem?.static?.commitHash ||
    formatCommitSha(rawAdv.commit) ||
    formatCommitSha(rawAdv.git_commit);

  // Formatted build timestamp
  const rawBuild =
    telem?.static?.buildTime ??
    rawAdv.build_time ??
    rawAdv.compile_time ??
    rawAdv.compilation_time;
  const buildTimeDisplay = rawBuild
    ? formatBuildTime(rawBuild, hass) ?? undefined
    : undefined;

  // Brand label strictly from the published channels.json catalog (no client-side dictionary)
  const catalogBrand = node.brand ? catalog?.brands.find((b) => b.key === node.brand) : undefined;
  const friendlyBrand = catalogBrand
    ? `${catalogBrand.brand_name} (${catalogBrand.protocol_port})`
    : node.brand ?? undefined;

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
    buildTimeDisplay,
    friendlyBrand,
    hvacDriverDisplay,
    wifiSignal,
    uptime,
  };
}

export function useNodePresenter(node: FleetNode): NodePresenter {
  const hass = useOpenHVACStore((s) => s.hass);
  const catalog = useOpenHVACStore((s) => s.catalog);
  return useMemo(() => buildNodePresenter(node, hass, catalog), [node, hass, catalog]);
}
