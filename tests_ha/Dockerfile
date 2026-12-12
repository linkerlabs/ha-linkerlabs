# Real Home Assistant for the integration tests: nothing is installed on the developer machine.
# pytest-homeassistant is Home Assistant's own test package; its version is the HA version. `scripts/run_ha_tests.py` picks it.
FROM python:3.14-slim
ARG HA_VERSION
RUN apt-get update && apt-get install -y --no-install-recommends git gcc g++ libffi-dev libssl-dev && rm -rf /var/lib/apt/lists/*
RUN test -n "$HA_VERSION" && pip install --no-cache-dir "pytest-homeassistant==$HA_VERSION"
COPY component_requirements.py /tmp/component_requirements.py
RUN python /tmp/component_requirements.py > /tmp/components.txt \
    && pip install --no-cache-dir -r /tmp/components.txt \
       -c "$(python -c 'import pathlib, homeassistant; print(pathlib.Path(homeassistant.__file__).parent / "package_constraints.txt")')"
WORKDIR /repo
