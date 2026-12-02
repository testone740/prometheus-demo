#!/bin/bash

set -euo pipefail

# Delete old data
rm -rf data

# ./prometheus --config.file=./.config/prometheus.yml

./prometheus --config.file=./.config/prom-nodejs.yml

