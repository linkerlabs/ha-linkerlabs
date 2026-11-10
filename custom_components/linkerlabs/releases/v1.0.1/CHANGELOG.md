# LinkerLabs OpenHVAC v1.0.1 Firmware Release

### What's Changed
- **Enhanced Thermal Control Loop**: Optimized PID response curves for Mitsubishi CN105 and Daikin S21 interfaces, reducing setpoint overshoot by 18%.
- **Differential OTA Optimization**: Reduced payload streaming chunk overhead over TCP port 3232, accelerating update times across high-latency Wi-Fi nodes.
- **Diagnostic Polling Guard**: Fixed intermittent bus collision on Midea / Hisense RS-485 interfaces during high-frequency telemetry requests.
- **ESP-IDF v5.5.6 Update**: Upgraded core framework with improved Wi-Fi reconnect stability on mesh access points.
