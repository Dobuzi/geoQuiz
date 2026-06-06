import { useEffect, useRef } from "react";
import * as THREE from "three";
import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";

const worldCountries = feature(worldAtlas, worldAtlas.objects.countries).features;
const countriesById = new Map(worldCountries.map((country) => [String(country.id).padStart(3, "0"), country]));

function getCountryFeature(country) {
  return countriesById.get(country.topoId);
}

function latLonToVector3(lat, lon, radius) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function vectorToTextureUv(x, y, z, radius) {
  const normalizedY = THREE.MathUtils.clamp(y / radius, -1, 1);
  const lat = Math.asin(normalizedY);
  const lon = Math.atan2(-z, x);
  return {
    u: (lon + Math.PI) / (Math.PI * 2),
    v: (Math.PI / 2 - lat) / Math.PI,
  };
}

function createGeoSphereGeometry(radius) {
  const geometry = new THREE.SphereGeometry(radius, 128, 96);
  const positions = geometry.attributes.position;
  const uvs = geometry.attributes.uv;
  for (let index = 0; index < positions.count; index += 1) {
    const uv = vectorToTextureUv(
      positions.getX(index),
      positions.getY(index),
      positions.getZ(index),
      radius,
    );
    uvs.setXY(index, uv.u, uv.v);
  }
  uvs.needsUpdate = true;
  return geometry;
}

function rotationYForCoords(coords) {
  const point = latLonToVector3(coords.lat, coords.lon, 1);
  return Math.atan2(-point.x, point.z);
}

function geometryRings(geometry) {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return geometry.coordinates;
  if (geometry.type === "MultiPolygon") return geometry.coordinates.flat();
  return [];
}

function createEarthTextureCanvas(countries) {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const projection = geoEquirectangular()
    .translate([width / 2, height / 2])
    .scale(width / (2 * Math.PI));
  const path = geoPath(projection, context);
  const colorByTopoId = new Map(countries.map((country) => [country.topoId, country.color]));

  const oceanGradient = context.createLinearGradient(0, 0, width, height);
  oceanGradient.addColorStop(0, "#0b7fd7");
  oceanGradient.addColorStop(0.45, "#17b4eb");
  oceanGradient.addColorStop(1, "#0753b5");
  context.fillStyle = oceanGradient;
  context.fillRect(0, 0, width, height);

  context.lineWidth = 1.5;
  context.strokeStyle = "rgba(255, 255, 255, 0.2)";
  for (let lon = -180; lon <= 180; lon += 30) {
    context.beginPath();
    path({ type: "LineString", coordinates: [[lon, -85], [lon, 85]] });
    context.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    context.beginPath();
    path({ type: "LineString", coordinates: [[-180, lat], [180, lat]] });
    context.stroke();
  }

  worldCountries.forEach((geo) => {
    const topoId = String(geo.id).padStart(3, "0");
    context.beginPath();
    path(geo);
    context.fillStyle = colorByTopoId.get(topoId) || "#65b84d";
    context.globalAlpha = 0.88;
    context.fill();
  });

  context.globalAlpha = 1;
  context.lineWidth = 2;
  context.strokeStyle = "rgba(255, 255, 255, 0.82)";
  worldCountries.forEach((geo) => {
    context.beginPath();
    path(geo);
    context.stroke();
  });

  return canvas;
}

function safePointerCapture(element, pointerId) {
  try {
    element.setPointerCapture?.(pointerId);
  } catch {
    // Some touch stacks can end the active pointer before capture is available.
  }
}

function safePointerRelease(element, pointerId) {
  try {
    element.releasePointerCapture?.(pointerId);
  } catch {
    // Ignore stale pointer releases after cancellation or synthetic test events.
  }
}

export default function GlobeBoard({ countries, current, solvedIds, selectedPieceId, placedCorrectly, placedId, onPlaceCountry, zoom, setZoom }) {
  const hostRef = useRef(null);
  const onPlaceRef = useRef(onPlaceCountry);
  const currentRef = useRef(current);
  const solvedRef = useRef(solvedIds);
  const selectedPieceRef = useRef(selectedPieceId);
  const zoomRef = useRef(zoom);

  useEffect(() => {
    onPlaceRef.current = onPlaceCountry;
    currentRef.current = current;
    solvedRef.current = solvedIds;
    selectedPieceRef.current = selectedPieceId;
    zoomRef.current = zoom;
  }, [current, onPlaceCountry, selectedPieceId, solvedIds, zoom]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.18, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "globe-canvas";
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.y = rotationYForCoords(currentRef.current.coords);
    group.rotation.x = -0.12;
    scene.add(group);

    const texture = new THREE.CanvasTexture(createEarthTextureCanvas(countries));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = false;
    texture.anisotropy = 8;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.needsUpdate = true;

    const globe = new THREE.Mesh(
      createGeoSphereGeometry(2.18),
      new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.62,
        metalness: 0.02,
      }),
    );
    group.add(globe);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(2.22, 96, 96),
      new THREE.MeshBasicMaterial({
        color: 0x9be7ff,
        transparent: true,
        opacity: 0.16,
        side: THREE.BackSide,
      }),
    );
    group.add(atmosphere);

    const markerGroup = new THREE.Group();
    group.add(markerGroup);
    const markerMeshes = [];
    const lineMeshes = [];

    const boundaryMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      depthTest: true,
    });

    const selectedBoundaryMaterial = new THREE.LineBasicMaterial({
      color: 0xdfff74,
      transparent: true,
      opacity: 0.95,
      depthTest: true,
    });

    worldCountries.forEach((geo) => {
      geometryRings(geo.geometry).forEach((ring) => {
        if (ring.length < 3) return;
        const points = ring.map(([lon, lat]) => latLonToVector3(lat, lon, 2.215));
        const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), boundaryMaterial);
        markerGroup.add(line);
        lineMeshes.push(line);
      });
    });

    countries.forEach((country) => {
      const geo = getCountryFeature(country);
      geometryRings(geo?.geometry).forEach((ring) => {
        if (ring.length < 3) return;
        const points = ring.map(([lon, lat]) => latLonToVector3(lat, lon, 2.245));
        const line = new THREE.LineLoop(
          new THREE.BufferGeometry().setFromPoints(points),
          selectedBoundaryMaterial.clone(),
        );
        line.userData.countryId = country.id;
        markerGroup.add(line);
        lineMeshes.push(line);
      });
    });

    countries.forEach((country) => {
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(country.id === currentRef.current.id ? 0.07 : 0.052, 24, 24),
        new THREE.MeshBasicMaterial({ color: country.color }),
      );
      marker.position.copy(latLonToVector3(country.coords.lat, country.coords.lon, 2.32));
      marker.userData.countryId = country.id;
      markerGroup.add(marker);
      markerMeshes.push(marker);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.095, 0.125, 32),
        new THREE.MeshBasicMaterial({
          color: country.id === currentRef.current.id ? 0xdfff74 : 0xffffff,
          transparent: true,
          opacity: country.id === currentRef.current.id ? 0.9 : 0.52,
          side: THREE.DoubleSide,
        }),
      );
      ring.position.copy(latLonToVector3(country.coords.lat, country.coords.lon, 2.325));
      ring.lookAt(new THREE.Vector3(0, 0, 0));
      ring.userData.countryId = country.id;
      markerGroup.add(ring);
      markerMeshes.push(ring);
    });

    scene.add(new THREE.HemisphereLight(0xdff9ff, 0x18466c, 2.3));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 4, 6);
    scene.add(keyLight);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const drag = { active: false, pointerId: null, x: 0, y: 0, startX: 0, startY: 0, moved: false };
    const pointers = new Map();
    const pinch = { active: false, distance: 0, zoom: 1 };
    const scaleTarget = new THREE.Vector3(1, 1, 1);
    let frame = 0;
    let animationId = 0;
    let lastRender = 0;

    function resize() {
      const rect = host.getBoundingClientRect();
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = rect.width / Math.max(rect.height, 1);
      camera.updateProjectionMatrix();
    }

    function pick(event) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(markerMeshes, false)[0];
      const id = selectedPieceRef.current || hit?.object?.userData.countryId;
      if (id) onPlaceRef.current(id);
    }

    function pointerDistance() {
      const activePointers = [...pointers.values()];
      if (activePointers.length < 2) return 0;
      const [first, second] = activePointers;
      return Math.hypot(first.x - second.x, first.y - second.y);
    }

    function onPointerDown(event) {
      event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size >= 2) {
        pinch.active = true;
        pinch.distance = pointerDistance();
        pinch.zoom = zoomRef.current;
        drag.active = false;
        return;
      }
      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.startX = event.clientX;
      drag.startY = event.clientY;
      drag.moved = false;
      safePointerCapture(renderer.domElement, event.pointerId);
    }

    function onPointerMove(event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinch.active && pointers.size >= 2) {
        const distance = pointerDistance();
        if (pinch.distance > 0 && distance > 0) {
          const next = THREE.MathUtils.clamp(pinch.zoom * (distance / pinch.distance), 0.86, 1.32);
          setZoom(next);
        }
        return;
      }
      if (!drag.active) return;
      if (event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (Math.abs(event.clientX - drag.startX) > 6 || Math.abs(event.clientY - drag.startY) > 6) {
        drag.moved = true;
      }
      group.rotation.y += dx * 0.006;
      group.rotation.x = THREE.MathUtils.clamp(group.rotation.x + dy * 0.004, -0.85, 0.85);
      drag.x = event.clientX;
      drag.y = event.clientY;
    }

    function onPointerUp(event) {
      safePointerRelease(renderer.domElement, event.pointerId);
      pointers.delete(event.pointerId);
      if (pinch.active) {
        pinch.active = pointers.size >= 2;
        drag.active = false;
        return;
      }
      if (!drag.moved && Math.abs(event.clientX - drag.startX) < 8 && Math.abs(event.clientY - drag.startY) < 8) {
        pick(event);
      }
      drag.active = false;
      drag.pointerId = null;
    }

    function onPointerCancel(event) {
      pointers.delete(event.pointerId);
      drag.active = false;
      drag.pointerId = null;
      pinch.active = pointers.size >= 2;
    }

    function onWheel(event) {
      event.preventDefault();
      const next = THREE.MathUtils.clamp(zoomRef.current + (event.deltaY > 0 ? -0.08 : 0.08), 0.86, 1.26);
      setZoom(next);
    }

    function onDrop(event) {
      event.preventDefault();
      const id = event.dataTransfer.getData("countryId");
      if (id) onPlaceRef.current(id);
    }

    function animate() {
      const now = performance.now();
      if (now - lastRender < 33) {
        animationId = window.requestAnimationFrame(animate);
        return;
      }
      lastRender = now;
      frame += 1;
      window.__worldQuizGlobe = {
        canvasWidth: renderer.domElement.width,
        canvasHeight: renderer.domElement.height,
        renderCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        currentCountry: currentRef.current.id,
        rotationY: group.rotation.y,
        zoom: zoomRef.current,
        frame,
      };
      host.dataset.renderFrame = String(frame);
      host.dataset.canvasWidth = String(renderer.domElement.width);
      host.dataset.canvasHeight = String(renderer.domElement.height);
      host.dataset.currentCountry = currentRef.current.id;
      host.dataset.rotationY = String(group.rotation.y);
      host.dataset.zoom = String(zoomRef.current);
      const targetScale = zoomRef.current;
      scaleTarget.set(targetScale, targetScale, targetScale);
      group.scale.lerp(scaleTarget, 0.08);
      markerMeshes.forEach((mesh) => {
        const id = mesh.userData.countryId;
        const isActive = id === currentRef.current.id;
        const isSolved = solvedRef.current.includes(id);
        mesh.visible = isActive || isSolved || mesh.geometry.type === "SphereGeometry";
        if (mesh.material) {
          mesh.material.opacity = isActive ? 1 : isSolved ? 0.82 : 0.56;
        }
      });
      lineMeshes.forEach((mesh) => {
        const id = mesh.userData.countryId;
        if (!id) return;
        const isActive = id === currentRef.current.id;
        const isSolved = solvedRef.current.includes(id);
        mesh.visible = isActive || isSolved;
        mesh.material.opacity = isActive ? 0.95 : 0.7;
      });
      renderer.render(scene, camera);
      animationId = window.requestAnimationFrame(animate);
    }

    resize();
    animate();
    const observer = new ResizeObserver(resize);
    const preventDefault = (event) => event.preventDefault();
    observer.observe(host);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerCancel);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });
    host.addEventListener("dragover", preventDefault);
    host.addEventListener("drop", onDrop);

    return () => {
      window.cancelAnimationFrame(animationId);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerCancel);
      renderer.domElement.removeEventListener("wheel", onWheel);
      host.removeEventListener("dragover", preventDefault);
      host.removeEventListener("drop", onDrop);
      texture.dispose();
      globe.geometry.dispose();
      globe.material.dispose();
      atmosphere.geometry.dispose();
      atmosphere.material.dispose();
      markerMeshes.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      lineMeshes.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      boundaryMaterial.dispose();
      selectedBoundaryMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [countries, setZoom]);

  return (
    <div className="globe-stage" ref={hostRef} role="img" aria-label="상호작용 가능한 3D 지구본 퍼즐 보드">
      <div className="globe-hud">
        <strong>3D 지구본</strong>
        <span>드래그 회전 · 휠 확대 · 마커 클릭</span>
      </div>
      <div className={`globe-target ${placedCorrectly ? "is-correct" : placedId ? "is-wrong" : ""}`}>
        {placedCorrectly ? `${current.name} 배치 완료` : `${current.name} 위치를 찾아보세요`}
      </div>
    </div>
  );
}
