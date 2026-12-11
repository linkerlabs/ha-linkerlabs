# Developer scripts

Tools for deploying to a test rig, resetting it, pushing firmware without Home Assistant and checking the docs. What each one
does, when to use it and how the test layers fit together is in
[docs/10-developing-and-testing.md](../docs/10-developing-and-testing.md).

Addresses, the SSH target and the bench board's MAC are in `dev_config.py`; override them locally, without touching tracked files,
in `dev_config.local.json`. Standard library only.
