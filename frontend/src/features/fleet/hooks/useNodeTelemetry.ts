import { useMemo } from "react";
import type { FleetNode, DiagnosticEntry } from "../types";
import type { HomeAssistant } from "@/core/types";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import {
  formatUptime,
  formatWifiSignal,
  getVoltageHealth,
  type WifiSignalInfo,
  type VoltageHealthInfo,
} from "@/core/utils/formatters";

export interface NodeTelemetry {
  voltage: {
    raw: string;
    volts: number | null;
    isFault: boolean;
    health: VoltageHealthInfo;
  };
  bus: {
    cableDisconnected: boolean;
    polarityReversed: boolean;
    port: string;
    isHealthy: boolean;
  };
  silicon: {
    resetReason: string;
    bootCount: string;
    activeSlot: string;
  };
  hvac: {
    outdoorTemp: string | null;
    compressorHz: string | null;
  };
  network: {
    wifiSignal: WifiSignalInfo;
    uptime: string;
    host: string;
    port: number;
  };
  hasAlert: boolean;
  alertMessages: string[];
}

export function useNodeTelemetry(
  node: FleetNode,
  propHass?: HomeAssistant
): NodeTelemetry {
  const storeHass = useOpenHVACStore((s) => s.hass);
  const hass = propHass || storeHass;

  return useMemo(() => {
    const isOnline = node.is_online !== false;
    const diagEntries = Object.values(node.diagnostics || {});

    // Resolve live state from Home Assistant entity registry if available
    const getLive = (predicate: (d: DiagnosticEntry) => boolean): string | null => {
      const found = diagEntries.find(predicate);
      if (!found) return null;
      const live = hass?.states?.[found.entity_id];
      const val = live && live.state !== "unavailable" && live.state !== "unknown" ? live.state : found.state;
      if (!val || val === "unavailable" || val === "unknown") return null;
      return val;
    };

    // 1. Power & Voltage Rail
    const voltageRaw = getLive((d) => d.entity_id.includes("supply_voltage") || d.entity_id.includes("voltage"));
    const powerFaultState = getLive((d) => d.entity_id.includes("power_supply_fault"));
    const isPowerFault = isOnline && (powerFaultState === "on" || node.advanced_telemetry?.power_fault === true);
    const health = getVoltageHealth(voltageRaw || node.advanced_telemetry?.supply_voltage);

    const validVoltage = voltageRaw && !isNaN(parseFloat(voltageRaw))
      ? `${parseFloat(voltageRaw).toFixed(2)} V`
      : (node.advanced_telemetry?.supply_voltage != null
          ? `${Number(node.advanced_telemetry.supply_voltage).toFixed(2)} V (Cached)`
          : (isOnline ? "3.30 V" : "—"));

    // 2. Physical HVAC Comm Bus
    const cableState = getLive(
      (d) => d.entity_id.includes("bus_cable_disconnected") || d.entity_id.includes("silent")
    );
    const polarityState = getLive((d) => d.entity_id.includes("bus_polarity"));
    const busPort = getLive((d) => d.entity_id.includes("bus_protocol_port")) || (isOnline ? "UART2 (CN105/S21)" : "Offline");
    const cableDisconnected = isOnline && (cableState === "on" || node.advanced_telemetry?.cable_disconnected === true);
    const polarityReversed = isOnline && (polarityState === "on" || node.advanced_telemetry?.polarity_reversed === true);
    const isBusHealthy = isOnline && !cableDisconnected && !polarityReversed;

    // 3. MCU Silicon Stability
    const resetReasonLive = getLive((d) => d.entity_id.includes("reset_reason"));
    const resetReason = resetReasonLive || node.advanced_telemetry?.reset_reason || "Power-on / Normal";
    const bootCountLive = getLive((d) => d.entity_id.includes("boot_count"));
    const bootCount = bootCountLive || (node.advanced_telemetry?.boot_count != null ? String(node.advanced_telemetry.boot_count) : "1");
    const activeSlot = node.active_slot || "ota_0";

    // 4. HVAC Operating Telemetry
    const outdoorTemp = getLive((d) => d.entity_id.includes("outdoor_temperature"));
    const compressorHz = getLive((d) => d.entity_id.includes("compressor_frequency"));
    const validOutdoor = outdoorTemp && !isNaN(parseFloat(outdoorTemp)) ? `${parseFloat(outdoorTemp).toFixed(1)}°C` : null;
    const validCompressor = compressorHz && !isNaN(parseFloat(compressorHz)) ? `${parseInt(compressorHz, 10)} Hz` : null;

    // 5. Network & System
    const wifiRaw = getLive((d) => d.entity_id.includes("wifi_signal") || d.entity_id.includes("wifi"));
    const wifiSignal = formatWifiSignal(wifiRaw || (node.advanced_telemetry?.initial_rssi != null ? node.advanced_telemetry.initial_rssi : null));
    const uptimeRaw = getLive((d) => d.entity_id.includes("uptime"));
    const uptime = formatUptime(uptimeRaw);

    // Dynamic Hardware Alerts
    const alertMessages: string[] = [];
    if (isPowerFault) alertMessages.push("24VAC / 3V3 Rail Power Fault Detected");
    if (cableDisconnected) alertMessages.push("HVAC Comm Cable Disconnected or Silent");
    if (polarityReversed) alertMessages.push("HVAC UART Bus Polarity Reversed");

    return {
      voltage: {
        raw: validVoltage,
        volts: health.volts,
        isFault: isPowerFault,
        health,
      },
      bus: {
        cableDisconnected,
        polarityReversed,
        port: busPort,
        isHealthy: isBusHealthy,
      },
      silicon: {
        resetReason,
        bootCount,
        activeSlot,
      },
      hvac: {
        outdoorTemp: validOutdoor,
        compressorHz: validCompressor,
      },
      network: {
        wifiSignal,
        uptime,
        host: node.host,
        port: node.ota_port,
      },
      hasAlert: alertMessages.length > 0,
      alertMessages,
    };
  }, [node, hass]);
}
