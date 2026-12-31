# Rider-live-location

A demo that shows your location on a map and sends it to the server in real time.

## Live Demo (https://rider-live-location-tawny.vercel.app/)

## Tech stack

Node.js, Express, Socket.IO, Leaflet, OpenStreetMap, browser Geolocation API

## Features
A
- Shows your location on a map
- Updates the location every 10 seconds
- Sends location to the server over Socket.IO
- Health check at `/health`

## How it works

1. The browser gets your location with the Geolocation API.
2. It emits `client:location:update` to the server.
3. The server logs the latitude and longitude.
4. Leaflet moves the marker on the map.

## Run locally

You need Node.js 20+.

```bash
git clone https://github.com/HiteshChoudhary4554/Rider-live-location.git
cd Rider-live-location
npm install
node index.js
```

Open http://localhost:5000, allow location access and wait about 10 seconds.
