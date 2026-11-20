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
    isFallback?: boolean;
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
    dieTemp: string | null;
    freeHeapKb: number | null;
    minHeapKb: number | null;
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
    isWifiFallback?: boolean;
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
    const telem = node.advanced_telemetry || {};
    const diagEntries = Object.values(node.diagnostics || {});

    // Reference boilerplate helper: query Home Assistant entity registry states if ever needed
    const getLiveEntityState = (predicate: (d: DiagnosticEntry) => boolean): string | null => {
      const found = diagEntries.find(predicate);
      if (!found) return null;
      const live = hass?.states?.[found.entity_id];
      const val = live && live.state !== "unavailable" && live.state !== "unknown" ? live.state : found.state;
      if (!val || val === "unavailable" || val === "unknown") return null;
      return val;
    };

    // 1. Power & Voltage Rail (Direct from Telemetry RPC)
    const telemVoltage = telem.supply_voltage != null ? Number(telem.supply_voltage) : null;
    const isVoltageFallback = telemVoltage == null;
    const isPowerFault = isOnline && telem.power_fault === true;
    const health = getVoltageHealth(telemVoltage, isPowerFault);
    const validVoltage = telemVoltage != null
      ? `${telemVoltage.toFixed(2)} V`
      : "—";

    // 2. Physical HVAC Comm Bus (Direct from Telemetry RPC)
    const cableDisconnected = isOnline && telem.cable_disconnected === true;
    const polarityReversed = isOnline && telem.polarity_reversed === true;
    const hvacLibVersion = telem.hvac_lib_version || telem.driver_lib;
    const busPort = hvacLibVersion
      ? `UART2 (v${hvacLibVersion})`
      : (isOnline ? "UART2" : "—");
    const isBusHealthy = isOnline && !cableDisconnected && !polarityReversed;

    // 3. MCU Silicon Stability (Direct from Telemetry RPC)
    const resetReason = telem.reset_reason || "—";
    const bootCount = telem.boot_count != null ? String(telem.boot_count) : "—";
    const activeSlot = telem.running_slot || node.active_slot || "—";
    const dieTemp = telem.internal_temp_c != null ? `${Number(telem.internal_temp_c).toFixed(1)} °C` : null;
    const freeHeapKb = telem.free_heap_kb != null ? Math.round(Number(telem.free_heap_kb)) : null;
    const minHeapKb = telem.min_heap_kb != null ? Math.round(Number(telem.min_heap_kb)) : null;

    // 4. HVAC Operating Telemetry (Live UART packets via climate entity)
    const outdoorTemp = getLiveEntityState((d) => d.entity_id.includes("outdoor_temperature"));
    const compressorHz = getLiveEntityState((d) => d.entity_id.includes("compressor_frequency"));
    const validOutdoor = outdoorTemp && !isNaN(parseFloat(outdoorTemp)) ? `${parseFloat(outdoorTemp).toFixed(1)}°C` : null;
    const validCompressor = compressorHz && !isNaN(parseFloat(compressorHz)) ? `${parseInt(compressorHz, 10)} Hz` : null;

    // 5. Network & System
    const isWifiFallback = telem.wifi_rssi == null && telem.initial_rssi == null;
    const wifiDbm = telem.wifi_rssi ?? telem.initial_rssi ?? getLiveEntityState((d) => d.entity_id.includes("wifi_signal") || d.entity_id.includes("wifi"));
    const wifiSignal = formatWifiSignal(wifiDbm);
    const uptimeSecs = telem.uptime_s != null ? telem.uptime_s : getLiveEntityState((d) => d.entity_id.includes("uptime"));
    const uptime = formatUptime(uptimeSecs);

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
        isFallback: isVoltageFallback,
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
        dieTemp,
        freeHeapKb,
        minHeapKb,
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
        isWifiFallback,
      },
      hasAlert: alertMessages.length > 0,
      alertMessages,
    };
  }, [node, hass]);
}
