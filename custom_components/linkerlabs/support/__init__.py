"""Support bundle: collect what a maintainer needs to understand a problem, redact it, and package it.

Modules (each does one thing, none imports the websocket or HTTP layer):

* `redaction`: which values may leave and the pure redaction of structured data / free text.
* later: the capture of the board's diagnostic stream, the snapshot, the archive and the job that runs them.
"""
