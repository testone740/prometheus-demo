#!/bin/bash

set -euo pipefail

./prometheus --config.file=prometheus.yml
