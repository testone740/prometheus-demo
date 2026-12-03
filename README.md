## Prometheus

### Prometheus Server

#### Option 1: Standalone

```sh
curl -L -o prom-server.tar.gz https://github.com/prometheus/prometheus/releases/download/v3.16.0/prometheus-3.16.0.darwin-arm64.tar.gz

tar xvfz prom-server.tar.gz
cd prom-server*/
./prometheus --config.file=./.config/prometheus.yml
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

<hr>

### Node + Express (Prometheus Client)

A basic backend application used to expose the `metrics` endpoint for Prometheus to scrape.

- https://expressjs.com/en/5x/starter/installing/

#### Setup and Install Dependencies

```sh
npm init -y
npm install express @prometheus-io/client
```

#### Add Scripts to Package.json

```
"dev": "node --watch ./server.js",
```

#### Start Nodejs Server

```sh
npm run dev
```

### Docker Deployment

```sh
### Build/Remove Docker image
docker build -f Docker/Dockerfile -t prom-node-express .
docker rmi prom-node-express:latest

### Run/Stop/Remove Docker container
docker run -d -p 3000:3000 --name nodejs-app prom-node-express:latest
docker logs nodejs-app
docker stop nodejs-app
docker rm nodejs-app

docker stop nodejs-app && docker rm nodejs-app && docker build -t prom-node-express .
```

### API Access

```sh
curl http://localhost:3000
curl http://localhost:3000/api/hello
curl http://localhost:3000/metrics | head -50
```

### Grafana Standalone Binary

```sh
curl -O https://dl.grafana.com/grafana-enterprise/release/13.3.2/grafana-enterprise_13.3.2_44555861735_darwin_arm64.tar.gz
tar -zxvf grafana-enterprise_13.3.2_44555861735_darwin_arm64.tar.gz

cd grafana-*/
./bin/grafana server

Note: If you have an app running on port 3000, set grafana port to 3001 (`http_port = 3001`) in **defaults.ini** file.

http://localhost:3001
```
