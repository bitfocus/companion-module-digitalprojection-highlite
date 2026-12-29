# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons and connections keep working.

### Added

- A setting for projectors where Open Shutter and Close Shutter are swapped, such as HIGHlite Laser II and 4K.
- The connection log shows when the projector refuses a command (TCP only).
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- The module id is now spelled like the product: digitalprojection-highlite. Existing connections move over to it.
- New connections use TCP, as the projectors expect. Existing connections keep their protocol.

## [1.0.4]

- Last release for Companion 2.
