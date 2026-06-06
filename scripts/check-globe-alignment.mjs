import { quizCountries } from "../src/quizData.js";

const epsilon = 1e-9;

function degToRad(value) {
  return (value * Math.PI) / 180;
}

function latLonToVector3(lat, lon, radius = 1) {
  const phi = degToRad(90 - lat);
  const theta = degToRad(lon + 180);
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
}

function vectorToTextureUv({ x, y, z }, radius = 1) {
  const normalizedY = Math.max(-1, Math.min(1, y / radius));
  const lat = Math.asin(normalizedY);
  const lon = Math.atan2(-z, x);
  return {
    u: (lon + Math.PI) / (Math.PI * 2),
    v: (Math.PI / 2 - lat) / Math.PI,
  };
}

function expectedUv(lat, lon) {
  return {
    u: (lon + 180) / 360,
    v: (90 - lat) / 180,
  };
}

function assertNorthIsTextureTop() {
  const north = expectedUv(80, 0);
  const south = expectedUv(-80, 0);
  if (north.v >= south.v) {
    failures.push(`texture orientation mismatch: north v=${north.v} south v=${south.v}`);
  }
}

function rotationYForCoords(coords) {
  const point = latLonToVector3(coords.lat, coords.lon, 1);
  return Math.atan2(-point.x, point.z);
}

function rotateY(point, rotation) {
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  return {
    x: point.x * cos + point.z * sin,
    y: point.y,
    z: -point.x * sin + point.z * cos,
  };
}

const failures = [];

assertNorthIsTextureTop();

for (const country of quizCountries) {
  const point = latLonToVector3(country.coords.lat, country.coords.lon);
  const actualUv = vectorToTextureUv(point);
  const targetUv = expectedUv(country.coords.lat, country.coords.lon);
  const uvDelta = Math.max(Math.abs(actualUv.u - targetUv.u), Math.abs(actualUv.v - targetUv.v));
  if (uvDelta > epsilon) {
    failures.push(`${country.name}: uv mismatch ${uvDelta}`);
  }

  const centered = rotateY(point, rotationYForCoords(country.coords));
  if (Math.abs(centered.x) > epsilon || centered.z < 0) {
    failures.push(`${country.name}: center rotation mismatch x=${centered.x} z=${centered.z}`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`globe alignment ok: ${quizCountries.length} countries, north-up texture`);
