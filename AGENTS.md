# AGENTS.md

This file provides essential context for agents working in this repository, focusing on the SME Server NUT UPS module.

## Overview

This is a module that configures the Network UPS Tools (NUT) suite for operation with the SME server software. It manages configuration of ups.conf, upsd.conf, upsmon.conf, and upssched.conf files, along with systemd services for nut-server, nut-monitor, and nut-driver@.

## Key Commands

- `make` - Build the RPM package
- `perl createlinks` - Generate symbolic links in the build directory
- `/sbin/e-smith/config getprop nut status` - Check if NUT is enabled/disabled
- `/sbin/e-smith/config setprop nut Mode netserver` - Set mode to netserver

## Architecture

- Configuration is managed via e-smith db properties under `nut*`
- Default service statuses:
  - `nut-server`: disabled
  - `nut-monitor`: disabled
  - `nut-driver@ups`: disabled
- Services are controlled by the `nut` configuration property:
  - Mode `standalone`: enables server and driver, disables monitor
  - Mode `netserver`: enables server, disables driver, disables monitor
  - Mode `netclient`: disables server, disables driver, enables monitor
- Default access is `localhost`
- Default TCPPort is `3493`

## Service Management

- Services controlled via e-smith db properties
- Actions:
  - `/etc/e-smith/events/actions/nut-config` - Configure services based on mode
  - `/etc/e-smith/events/actions/nut-config-drivers` - Enumerate and configure drivers
- Systemd units:
  - `nut.service`: Parent service that expands templates
  - `nut-server.service`: NUT server service
  - `nut-monitor.service`: NUT monitor service
  - `nut-driver@.service`: Template for individual UPS driver services

## Configuration Files

Configuration files are located in `/etc/ups/` and managed by e-smith templates:
- `ups.conf`
- `upsd.conf`
- `upsd.users`
- `upsmon.conf`
- `upssched.conf`
- `/etc/sysconfig/ups`

## Permissions

Configuration files have specific ownership and permissions:
- Files in `/etc/ups/` owned by root:nut with 0640 permissions
- `/etc/sysconfig/ups` has 0644 permissions