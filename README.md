## Prometheus

### Prometheus Server

#### Option 1: Standalone

```sh
curl -L -o prom-server.tar.gz https://github.com/prometheus/prometheus/releases/download/v3.16.0/prometheus-3.16.0.darwin-arm64.tar.gz

tar xvfz prom-server.tar.gz
cd prom-server*/
./prometheus --config.file=prometheus.yml
```

#### Option 2: Docker

```sh
docker run \
    -p 9090:9090 \
    -v ./prom-server/prometheus.yml:/etc/prometheus/prometheus.yml \
    prom/prometheus
```

### Prometheus Console

- http://localhost:9090/targets
- http://localhost:9090/query
