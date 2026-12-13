#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

jactionlint
yarn prettier --check .
nixfmt --check flake.nix
shellcheck scripts/ci/*.sh
