import { useMemo } from "react";
import type { HomeAssistant, OpenHVACCardConfig, OpenHVACAttributes } from "@/core/types";
import type { FleetNode } from "@/features/fleet";

export interface CardViewModel {
  nodeKey: string;
  isOnline: boolean;
  progress: number;
  isFlashing: boolean;
  currentBrand?: string | null;
  currentVersion?: string | null;
  latestVersion?: string | null;
  hwRevision?: string | null;
  activeSlot?: string | null;
  statusMessage: string;
  availableBrands: string[];
  availableVersions: string[];
  matchedNode?: FleetNode;
  cardFleetNode: FleetNode;
  targetEntity?: string;
  deviceTitle: string;
  subtitleParts: string[];
  probeTargetId?: string;
}

export function useCardAdapter(
  config?: OpenHVACCardConfig,
  fleetNodes: FleetNode[] = [],
  hass?: HomeAssistant | null,
  submitting: Record<string, boolean> = {}
): CardViewModel {
  return useMemo(() => {
    // 1. Resolve matching node from WebSocket store
    let matchedNode: FleetNode | undefined = undefined;
    if (fleetNodes.length > 0) {
      if (config?.mac) {
        const clean = config.mac.replace(/[:-]/g, "").toLowerCase();
        matchedNode = fleetNodes.find((n) => n.clean_mac.toLowerCase() === clean);
      }
      if (!matchedNode && config?.entity) {
        const ent = config.entity;
        matchedNode = fleetNodes.find(
          (n) => n.entry_id === ent || ent.includes(n.clean_mac)
        );
      }
      if (!matchedNode) {
        matchedNode = fleetNodes[0];
      }
    }

    // 2. Fallback target entity if present in hass.states
    let targetEntity: string | undefined = config?.entity;
    if (!targetEntity && matchedNode) {
      targetEntity = matchedNode.node_id;
    }
    if (!targetEntity && hass?.states) {
      const match = Object.keys(hass.states).find(
        (id) =>
          id.includes("openhvac") ||
          id.startsWith("sensor.openhvac_") ||
          id.startsWith("climate.openhvac_")
      );
      if (match) targetEntity = match;
    }

    const entity = targetEntity && hass?.states ? hass.states[targetEntity] : undefined;
    const attrs = (entity?.attributes || {}) as OpenHVACAttributes;

    const nodeKey = matchedNode ? matchedNode.node_id : targetEntity || "openhvac";
    const isOnline = matchedNode
      ? matchedNode.is_online !== false
      : Boolean(entity && entity.state !== "unavailable");

    const progress = Math.min(
      Math.max(matchedNode ? matchedNode.ota_progress : attrs.update_percentage ?? 0, 0),
      100
    );

    const isFlashing = Boolean(
      matchedNode
        ? matchedNode.ota_in_progress || submitting[nodeKey] || submitting[matchedNode.entry_id]
        : attrs.in_progress || (targetEntity && submitting[targetEntity])
    );

    const currentBrand = (
      matchedNode ? matchedNode.brand : attrs.current_brand
    )?.toLowerCase();

    const currentVersion = matchedNode
      ? matchedNode.installed_version
      : attrs.installed_version;

    const latestVersion = matchedNode
      ? matchedNode.latest_version
      : attrs.latest_version || currentVersion;

    const hwRevision = matchedNode
      ? matchedNode.board_rev
        ? `Rev ${matchedNode.board_rev}`
        : undefined
      : attrs.hw_revision
      ? `Rev ${attrs.hw_revision}`
      : undefined;

    const activeSlot = matchedNode
      ? matchedNode.active_slot
      : attrs.active_partition;

    const statusMessage =
      (matchedNode ? matchedNode.status_message : attrs.status_message) ||
      (isFlashing ? `Flashing target partition (${progress}%)...` : "Idle");

    const availableBrands =
      matchedNode && matchedNode.available_brands && matchedNode.available_brands.length > 0
        ? matchedNode.available_brands
        : attrs.available_brands && attrs.available_brands.length > 0
        ? attrs.available_brands
        : currentBrand
        ? [currentBrand]
        : [];

    const availableVersions =
      matchedNode && matchedNode.available_versions && matchedNode.available_versions.length > 0
        ? matchedNode.available_versions
        : attrs.available_versions && attrs.available_versions.length > 0
        ? attrs.available_versions
        : [];

    const deviceTitle =
      config?.title ||
      matchedNode?.name ||
      attrs.device_name ||
      (matchedNode?.mac_suffix ? `OpenHVAC — ${matchedNode.mac_suffix}` : "OpenHVAC");

    const subtitleParts = [
      (matchedNode?.serial_number || attrs.serial_number)
        ? `SN: ${matchedNode?.serial_number || attrs.serial_number}`
        : "Firmware Manager",
      (matchedNode?.area || attrs.area) ? `Area: ${matchedNode?.area || attrs.area}` : null,
      (matchedNode?.host || attrs.ip_address) ? (matchedNode?.host || attrs.ip_address) : null,
    ].filter(Boolean) as string[];

    const cardFleetNode: FleetNode = matchedNode || {
      entry_id: targetEntity || "openhvac",
      node_id: attrs.node_id || targetEntity || "openhvac",
      name: deviceTitle,
      area: attrs.area || null,
      mac: attrs.mac || "",
      clean_mac: attrs.clean_mac || "",
      mac_suffix: attrs.mac_suffix || "",
      serial_number: attrs.serial_number || "",
      host: attrs.ip_address || "",
      ota_port: 3232,
      model: attrs.model ?? null,
      board_rev: hwRevision ?? null,
      brand: currentBrand ?? null,
      target_brand: currentBrand ?? null,
      installed_version: currentVersion ?? null,
      latest_version: latestVersion ?? null,
      active_slot: activeSlot ?? null,
      available_brands: availableBrands,
      available_versions: availableVersions,
      is_online: isOnline,
      ota_in_progress: isFlashing,
      ota_progress: progress,
      status_message: statusMessage,
      advanced_telemetry: attrs.advanced_telemetry || {},
    };

    const probeTargetId = matchedNode?.clean_mac || attrs.node_id || attrs.clean_mac;

    return {
      nodeKey,
      isOnline,
      progress,
      isFlashing,
      currentBrand,
      currentVersion,
      latestVersion,
      hwRevision,
      activeSlot,
      statusMessage,
      availableBrands,
      availableVersions,
      matchedNode,
      cardFleetNode,
      targetEntity,
      deviceTitle,
      subtitleParts,
      probeTargetId,
    };
  }, [config?.title, config?.mac, config?.entity, fleetNodes, hass?.states, submitting]);
}
