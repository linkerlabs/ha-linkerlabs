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
    const diagEntries = Object.values(node.diagnostics || {});

    // Resolve live state from Home Assistant entity registry if available
    const getLive = (predicate: (d: DiagnosticEntry) => boolean): string | null => {
      const found = diagEntries.find(predicate);
      if (!found) return null;
      const live = hass?.states?.[found.entity_id];
      if (live && live.state !== "unavailable" && live.state !== "unknown") {
        return live.state;
      }
      return found.state || null;
    };

    // 1. Power & Voltage Rail
    const voltageRaw = getLive((d) => d.entity_id.includes("supply_voltage") || d.entity_id.includes("voltage"));
    const powerFaultState = getLive((d) => d.entity_id.includes("power_supply_fault"));
    const isPowerFault = powerFaultState === "on";
    const health = getVoltageHealth(voltageRaw);

    // 2. Physical HVAC Comm Bus
    const cableState = getLive(
      (d) => d.entity_id.includes("bus_cable_disconnected") || d.entity_id.includes("silent")
    );
    const polarityState = getLive((d) => d.entity_id.includes("bus_polarity"));
    const busPort = getLive((d) => d.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)";
    const cableDisconnected = cableState === "on";
    const polarityReversed = polarityState === "on";
    const isBusHealthy = !cableDisconnected && !polarityReversed;

    // 3. MCU Silicon Stability
    const resetReason = getLive((d) => d.entity_id.includes("reset_reason")) || "Power-on / Normal";
    const bootCount = getLive((d) => d.entity_id.includes("boot_count")) || "1";
    const activeSlot = node.active_slot || "ota_0";

    // 4. HVAC Operating Telemetry
    const outdoorTemp = getLive((d) => d.entity_id.includes("outdoor_temperature"));
    const compressorHz = getLive((d) => d.entity_id.includes("compressor_frequency"));

    // 5. Network & System
    const wifiRaw = getLive((d) => d.entity_id.includes("wifi_signal") || d.entity_id.includes("wifi"));
    const wifiSignal = formatWifiSignal(wifiRaw);
    const uptimeRaw = getLive((d) => d.entity_id.includes("uptime"));
    const uptime = formatUptime(uptimeRaw);

    // Dynamic Hardware Alerts
    const alertMessages: string[] = [];
    if (isPowerFault) alertMessages.push("24VAC / 3V3 Rail Power Fault Detected");
    if (cableDisconnected) alertMessages.push("HVAC Comm Cable Disconnected or Silent");
    if (polarityReversed) alertMessages.push("HVAC UART Bus Polarity Reversed");

    return {
      voltage: {
        raw: voltageRaw ? `${voltageRaw} V` : "3.30 V",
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
        outdoorTemp: outdoorTemp ? `${outdoorTemp}°C` : null,
        compressorHz: compressorHz ? `${compressorHz} Hz` : null,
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
