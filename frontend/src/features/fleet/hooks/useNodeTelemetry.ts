import { useMemo } from "react";
import type { FleetNode } from "../types";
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
    raw: string | null;
    volts: number | null;
    isFault: boolean;
    isFallback?: boolean;
    health: VoltageHealthInfo;
  };
  bus: {
    hasBusInfo: boolean;
    cableDisconnected: boolean;
    polarityReversed: boolean;
    safeRecovery?: boolean;
    port: string | null;
    isHealthy: boolean;
  };
  silicon: {
    resetReason: string | null;
    bootCount: string | null;
    activeSlot: string | null;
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
    uptime: string | null;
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

    // 1. Power & Voltage Rail (Direct from Telemetry RPC)
    const telemVoltage = telem.supply_voltage != null ? Number(telem.supply_voltage) : null;
    const isVoltageFallback = telemVoltage == null;
    const isPowerFault = isOnline && telem.power_fault === true;
    const health = getVoltageHealth(telemVoltage, isPowerFault);
    const validVoltage = telemVoltage != null
      ? `${telemVoltage.toFixed(2)} V`
      : null;

    // 2. Physical HVAC Comm Bus (Direct from Telemetry RPC)
    const busStatus = telem.bus_status;
    const hasBusInfo = typeof telem.cable_disconnected === "boolean" || typeof telem.polarity_reversed === "boolean" || Boolean(busStatus);
    const cableDisconnected = isOnline && (telem.cable_disconnected === true || busStatus === "cable_disconnected");
    const polarityReversed = isOnline && (telem.polarity_reversed === true || busStatus === "polarity_inverted");
    const isSafeRecovery = isOnline && (telem.safe_recovery === true || busStatus === "safe_recovery");
    const isBootGrace = isOnline && busStatus === "boot_grace";
    const hvacLibVersion = telem.hvac_lib_version || telem.driver_lib;
    const hvacDriver = telem.hvac_driver || telem.driver_name;
    const busPort = hvacDriver
      ? `${hvacDriver}${hvacLibVersion ? ` (v${hvacLibVersion})` : ""}`
      : (hvacLibVersion ? `v${hvacLibVersion}` : null);
    const isBusHealthy = isOnline && hasBusInfo && !cableDisconnected && !polarityReversed && !isSafeRecovery && !isBootGrace;

    // 3. MCU Silicon Stability (Direct from Telemetry RPC)
    const resetReason = telem.reset_reason || null;
    const bootCount = telem.boot_count != null ? String(telem.boot_count) : null;
    const activeSlot = telem.running_slot || node.active_slot || null;
    const dieTemp = telem.internal_temp_c != null ? `${Number(telem.internal_temp_c).toFixed(1)} °C` : null;
    const freeHeapKb = telem.free_heap_kb != null ? Math.round(Number(telem.free_heap_kb)) : null;
    const minHeapKb = telem.min_heap_kb != null ? Math.round(Number(telem.min_heap_kb)) : null;

    // 4. HVAC Operating Telemetry (Authoritative Observational Telemetry)
    const validOutdoor = telem.outdoor_temp_c != null ? `${Number(telem.outdoor_temp_c).toFixed(1)}°C` : null;
    const validCompressor = telem.compressor_frequency != null ? `${Math.round(Number(telem.compressor_frequency))} Hz` : null;

    // 5. Network & System
    const isWifiFallback = telem.wifi_rssi == null && telem.initial_rssi == null;
    const wifiDbm = telem.wifi_rssi ?? telem.initial_rssi ?? null;
    const wifiSignal = formatWifiSignal(wifiDbm);
    const uptimeSecs = telem.uptime_s != null ? telem.uptime_s : null;
    const uptime = formatUptime(uptimeSecs);

    // Dynamic Hardware Alerts
    const alertMessages: string[] = [];
    if (isPowerFault) alertMessages.push("24VAC / 3V3 Rail Power Fault Detected");
    if (cableDisconnected) alertMessages.push("HVAC Comm Cable Disconnected or Silent");
    if (polarityReversed) alertMessages.push("HVAC UART Bus Polarity Reversed");
    if (isSafeRecovery) {
      alertMessages.push(
        telem.unstable_boots != null
          ? `Safe Recovery: HVAC Bus Isolated (${telem.unstable_boots} Crashes)`
          : "Safe Recovery: HVAC Bus Isolated"
      );
    }

    return {
      voltage: {
        raw: validVoltage,
        volts: health.volts,
        isFault: isPowerFault,
        isFallback: isVoltageFallback,
        health,
      },
      bus: {
        hasBusInfo,
        cableDisconnected,
        polarityReversed,
        safeRecovery: isSafeRecovery,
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
