import express from 'express';
import * as promClient from '@prometheus-io/client';
import { httpRequestCounter } from './metrics/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to track requests
app.use((req, res, next) => {
  console.log('===> Current time:', new Date().toLocaleString());
  console.log('===> Request path:', req.path);

  res.on('finish', () => {
    httpRequestCounter.labels(req.method, req.path, res.statusCode).inc(1);
  });

  console.log('\n');

  next();
});

// curl http://localhost:3000
app.get('/', (_req, res) => {
  res.send('Welcome to NodeJS + Express');
});

// curl http://localhost:3000/user/jdoe
app.get('/user/:userId', (req, res) => {
  const users = [{ id: 'jdoe', name: 'John Doe' }];
  req.user = users.find((u) => u.id === req.params.userId);
  if (!req.user) {
    return res.status(404).json({ massage: 'User not found' });
  }

  res.send(`Hello ${req.user.name}. Your id: ${req.user.id}`);
});

// Metrics endpoint: `curl http://localhost:3000/metrics`
app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});

app.listen(PORT, () => {
  console.log(`Node.js is running on http://localhost:${PORT}`);
});
