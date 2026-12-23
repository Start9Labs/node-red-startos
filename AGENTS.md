# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never drop `--settings` from the daemon command.** Node-RED then writes its own default
  settings file into the user directory and starts with `adminAuth` commented out — a wide-open
  editor that can run arbitrary code, and no error anywhere to notice it by.
- **Never mount the settings asset under `/data`.** The `chown` oneshot runs `chown -R` over that
  path and aborts on the read-only bind, so the daemon never starts.
