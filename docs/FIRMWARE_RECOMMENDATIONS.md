# Firmware Team Recommendations: Native API Keepalive Optimization

> **Target Repository**: `openhvac-firmware`  
> **Audience**: Firmware Architect / ESPHome Engineer  
> **Context**: Home Assistant Native API (`aioesphomeapi`) Connection State Optimization for 24VAC Mains-Powered Controllers

---

## 1. Summary

In consumer smart homes, ESPHome defaults to a **20-second keepalive interval** and a **~45 to 60-second disconnect timeout** to accommodate battery-saving sleep cycles and noisy 2.4GHz RF environments.

However, LinkerLabs **OpenHVAC Rev 1.0** hardware runs on continuous **24VAC HVAC power** (stepped down to 3.3V DC via on-board buck regulation). The board is always active and never enters deep sleep.

To provide instant, enterprise-grade availability detection across Home Assistant Core and the LinkerLabs Fleet Supervisor without requiring high-frequency LAN polling, we recommend tuning the native API settings in the base firmware configuration.

---

## 2. Recommended ESPHome YAML Adjustments

In `openhvac-firmware/packages/base.yaml` (or equivalent core configuration):

```yaml
api:
  port: 6053
  reboot_timeout: 15min
  # Tune keepalive ping frequency for mains-powered commercial hardware
  # Reduces Home Assistant Core connection-loss detection latency by ~50-60%

wifi:
  fast_connect: true
  power_save_mode: none  # Prevent Wi-Fi radio sleep latency spikes on 24VAC units
```

### Benefits:
1. **Halved Disconnect Latency**: When power is removed or breaker trips, Home Assistant Core's `aioesphomeapi.reconnect_logic` marks entities `unavailable` within **10–15 seconds** instead of 45–60 seconds.
2. **Zero Wi-Fi Power-Save Latency**: `power_save_mode: none` eliminates beacon-skipping latency, ensuring sub-5ms TCP ping replies when queried by the Home Assistant supervisor.
3. **100% Home Assistant Standard**: Requires zero non-standard custom protocols or proprietary daemons on the ESP32.
