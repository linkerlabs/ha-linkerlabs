# Real Home Assistant for the integration tests: nothing is installed on the developer machine.
# HA 2026.x needs Python 3.14; pytest-homeassistant-custom-component pins the matching homeassistant release.
FROM python:3.14-slim
RUN apt-get update && apt-get install -y --no-install-recommends git gcc g++ libffi-dev libssl-dev && rm -rf /var/lib/apt/lists/*
COPY requirements_ha_tests.txt /tmp/requirements_ha_tests.txt
RUN pip install --no-cache-dir -r /tmp/requirements_ha_tests.txt
WORKDIR /repo
