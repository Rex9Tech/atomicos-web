// src/modules/landing/components/NeuralCortexCanvas.tsx

import React, { useEffect, useRef, useState } from "react";
import { iconsLib } from "../../../assets";

export type NeuralViewMode = "sphere" | "network";

export interface INeuralCortexCanvasProps {
  activeClusterId?: string;
  pulseTrigger?: number;
}

interface IClusterSpec {
  id: string;
  label: string;
  summary: string;
  color: string;
  hubPos: [number, number, number];
}

interface INodeItem {
  clusterIndex: number;
  spherePos: [number, number, number];
  networkPos: [number, number, number];
  size: number;
  phase: number;
  isHub: boolean;
}

interface IEdgeItem {
  a: number;
  b: number;
  trunk: boolean;
}

interface IPulseItem {
  edgeIdx: number;
  t: number;
  speed: number;
  reverse: boolean;
  color: string;
  delay: number;
  oneShot: boolean;
  hopsLeft: number;
  tailLength: number;
}

interface IBoltItem {
  fromIdx: number;
  toIdx: number;
  life: number;
  maxLife: number;
  color: string;
  seed: number;
}

const CLUSTERS: IClusterSpec[] = [
  {
    id: "decisions",
    label: "Decisions Neuron",
    summary: "Annual $20/mo plan approved · +12% lift",
    color: "#22C55E",
    hubPos: [0.04, -0.78, 0.22],
  },
  {
    id: "actions",
    label: "Action Items Neuron",
    summary: "Maya owns changelog & support handoff",
    color: "#34D399",
    hubPos: [-0.82, 0.36, 0.25],
  },
  {
    id: "meetings",
    label: "Meetings Cluster",
    summary: "Weekly product sync · live transcript",
    color: "#FBBF24",
    hubPos: [0.8, 0.42, -0.18],
  },
  {
    id: "voice",
    label: "Speech Neural Link",
    summary: "English & Burmese live speech engine",
    color: "#38BDF8",
    hubPos: [0.68, -0.44, -0.45],
  },
  {
    id: "notes",
    label: "Knowledge Atoms",
    summary: "Shared context linked across every layer",
    color: "#C084FC",
    hubPos: [-0.66, -0.48, -0.42],
  },
];

function createDeterministicRng(seedInit: number): () => number {
  let state = seedInit >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildGraph(): {
  nodes: INodeItem[];
  edges: IEdgeItem[];
  adjacency: number[][];
} {
  const rand = createDeterministicRng(20261207);
  const nodes: INodeItem[] = [];
  const edges: IEdgeItem[] = [];

  // Index 0 = Central Memory Core
  nodes.push({
    clusterIndex: -1,
    spherePos: [0, 0, 0],
    networkPos: [0, 0, 0],
    size: 11,
    phase: 0,
    isHub: true,
  });

  // Indices 1..CLUSTERS.length = Cluster hubs
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  CLUSTERS.forEach((cluster, idx) => {
    const phi = Math.acos(1 - (2 * (idx + 0.5)) / CLUSTERS.length);
    const theta = goldenAngle * (idx + 1) * 1.4;
    const r = 0.88;
    const sx = Math.sin(phi) * Math.cos(theta) * r;
    const sy = Math.cos(phi) * r;
    const sz = Math.sin(phi) * Math.sin(theta) * r;

    nodes.push({
      clusterIndex: idx,
      spherePos: [sx, sy, sz],
      networkPos: cluster.hubPos,
      size: 6.2,
      phase: idx * 1.25,
      isHub: true,
    });
    edges.push({ a: 0, b: idx + 1, trunk: true });
  });

  // Distribute 115 satellite neurons across Fibonacci sphere & cluster galaxies
  const satelliteCount = 115;
  for (let i = 0; i < satelliteCount; i++) {
    const t = (i + 0.5) / satelliteCount;
    const phi = Math.acos(1 - 2 * t);
    const theta = goldenAngle * (i + 6);
    const shell = 0.78 + rand() * 0.24;
    const sx = Math.sin(phi) * Math.cos(theta) * shell;
    const sy = Math.cos(phi) * shell;
    const sz = Math.sin(phi) * Math.sin(theta) * shell;

    const clusterIdx = i % CLUSTERS.length;
    const hub = CLUSTERS[clusterIdx].hubPos;
    const spread = 0.24 + rand() * 0.14;
    const subAngle = rand() * Math.PI * 2;
    const subPhi = Math.acos(2 * rand() - 1);
    const nx = hub[0] + Math.sin(subPhi) * Math.cos(subAngle) * spread;
    const ny = hub[1] + Math.cos(subPhi) * spread;
    const nz = hub[2] + Math.sin(subPhi) * Math.sin(subAngle) * spread;

    const nodeIdx = nodes.length;
    nodes.push({
      clusterIndex: clusterIdx,
      spherePos: [sx, sy, sz],
      networkPos: [nx, ny, nz],
      size: 2.1 + rand() * 2.1,
      phase: rand() * Math.PI * 2,
      isHub: false,
    });

    // Connect satellite to its cluster hub
    edges.push({ a: clusterIdx + 1, b: nodeIdx, trunk: false });

    // Cross-link to some core/neighbor nodes so the sphere forms a true geodesic neural cortex
    if (i % 4 === 0) {
      edges.push({ a: 0, b: nodeIdx, trunk: false });
    }
    if (i > 2 && i % 2 === 0) {
      const prevIdx = Math.max(1 + CLUSTERS.length, nodeIdx - 3);
      edges.push({ a: prevIdx, b: nodeIdx, trunk: false });
    }
    if (i > 7 && i % 5 === 0) {
      const crossIdx = 1 + CLUSTERS.length + ((i * 7) % satelliteCount);
      if (crossIdx < nodeIdx) {
        edges.push({ a: crossIdx, b: nodeIdx, trunk: false });
      }
    }
  }

  const adjacency: number[][] = nodes.map(() => []);
  edges.forEach((edge, idx) => {
    adjacency[edge.a].push(idx);
    adjacency[edge.b].push(idx);
  });

  return { nodes, edges, adjacency };
}

const NEURAL_GRAPH = buildGraph();

function nodeClusterColor(nodeIdx: number): string {
  const node = NEURAL_GRAPH.nodes[nodeIdx];
  if (node && node.clusterIndex >= 0) {
    return CLUSTERS[node.clusterIndex].color;
  }
  return "#22C55E";
}

function pickNextEdge(
  arrivedNodeIdx: number,
  currentEdgeIdx: number,
): { edgeIdx: number; reverse: boolean } | null {
  const incident = NEURAL_GRAPH.adjacency[arrivedNodeIdx];
  if (!incident || incident.length === 0) return null;
  const candidates =
    incident.length > 1
      ? incident.filter((idx) => idx !== currentEdgeIdx)
      : incident;
  const nextEdgeIdx = candidates[Math.floor(Math.random() * candidates.length)];
  const edge = NEURAL_GRAPH.edges[nextEdgeIdx];
  if (!edge) return null;
  return {
    edgeIdx: nextEdgeIdx,
    reverse: edge.b === arrivedNodeIdx,
  };
}

function drawJaggedBolt(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  seed: number,
  alpha: number,
  color: string,
): void {
  const segments = 6;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const rand = createDeterministicRng(Math.floor(seed * 9973) + 17);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let s = 1; s < segments; s++) {
    const progress = s / segments;
    const envelope = Math.sin(progress * Math.PI);
    const jitter = (rand() - 0.5) * Math.min(26, len * 0.16) * envelope;
    ctx.lineTo(x1 + dx * progress + nx * jitter, y1 + dy * progress + ny * jitter);
  }
  ctx.lineTo(x2, y2);

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6;
  ctx.globalAlpha = alpha * 0.55;
  ctx.shadowBlur = 14;
  ctx.shadowColor = color;
  ctx.stroke();

  ctx.strokeStyle = "#F0FDF4";
  ctx.lineWidth = 1.1;
  ctx.globalAlpha = alpha * 0.95;
  ctx.shadowBlur = 6;
  ctx.stroke();
  ctx.restore();
}

export const NeuralCortexCanvas: React.FC<INeuralCortexCanvasProps> = ({
  activeClusterId,
  pulseTrigger = 0,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [viewMode, setViewMode] = useState<NeuralViewMode>("sphere");
  const [orbitEnabled, setOrbitEnabled] = useState(true);
  const [flowEnabled, setFlowEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [hoveredTarget, setHoveredTarget] = useState<{
    title: string;
    subtitle: string;
    x: number;
    y: number;
    color: string;
  } | null>({
    title: "MEMORY CORE",
    subtitle: "Shared neural index across meetings, atoms & AI",
    x: 50,
    y: 52,
    color: "#22C55E",
  });

  // Live animation state kept in refs to avoid re-renders at 60fps
  const stateRef = useRef({
    viewMode: "sphere" as NeuralViewMode,
    morph: 0, // 0 = sphere, 1 = network
    orbit: true,
    flow: true,
    paused: false,
    rotY: 0.35,
    rotX: 0.22,
    pointerTiltX: 0,
    pointerTiltY: 0,
    activeClusterIdx: -1,
    pulses: [] as IPulseItem[],
    bolts: [] as IBoltItem[],
    nextBoltAt: 0.6,
    projected: [] as Array<{ x: number; y: number; scale: number; z: number }>,
  });

  useEffect(() => {
    stateRef.current.viewMode = viewMode;
  }, [viewMode]);

  useEffect(() => {
    stateRef.current.orbit = orbitEnabled;
  }, [orbitEnabled]);

  useEffect(() => {
    stateRef.current.flow = flowEnabled;
  }, [flowEnabled]);

  useEffect(() => {
    stateRef.current.paused = isPaused;
  }, [isPaused]);

  // Respect system prefers-reduced-motion runtime changes (Modern Web Guidance)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setIsPaused(event.matches);
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Trigger a directed electric synapse cascade when user switches prompt in Hero
  useEffect(() => {
    if (!activeClusterId && pulseTrigger === 0) return;

    const clusterIdx = CLUSTERS.findIndex((c) => c.id === activeClusterId);
    const resolvedIdx = clusterIdx >= 0 ? clusterIdx : 0;
    const targetNodeIdx = 1 + resolvedIdx;
    const spec = CLUSTERS[resolvedIdx];
    const s = stateRef.current;
    s.activeClusterIdx = resolvedIdx;

    if (!s.paused) {
      s.bolts.push({
        fromIdx: 0,
        toIdx: targetNodeIdx,
        life: 0.65,
        maxLife: 0.65,
        color: spec.color,
        seed: pulseTrigger + Math.random(),
      });
      const incident = [...(NEURAL_GRAPH.adjacency[targetNodeIdx] ?? [])];
      for (let i = incident.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [incident[i], incident[j]] = [incident[j], incident[i]];
      }

      const edges = NEURAL_GRAPH.edges;
      const count = Math.min(incident.length, 6 + Math.floor(Math.random() * 4));
      for (let i = 0; i < count; i++) {
        const edgeIdx = incident[i];
        const edge = edges[edgeIdx];
        if (!edge) continue;
        s.pulses.push({
          edgeIdx,
          t: 0,
          speed: 0.72 + Math.random() * 0.85,
          reverse: edge.b === targetNodeIdx,
          color: spec.color,
          delay: 0.04 + Math.random() * 0.55,
          oneShot: true,
          hopsLeft: Math.random() < 0.4 ? 1 : 0,
          tailLength: 0.1 + Math.random() * 0.08,
        });
      }

      const maxOneShotPulses = 18;
      let oneShotCount = s.pulses.reduce((acc, p) => acc + (p.oneShot ? 1 : 0), 0);
      for (let i = 0; i < s.pulses.length && oneShotCount > maxOneShotPulses; ) {
        if (s.pulses[i].oneShot) {
          s.pulses.splice(i, 1);
          oneShotCount -= 1;
        } else {
          i += 1;
        }
      }
    }

    setHoveredTarget({
      title: spec.label.toUpperCase(),
      subtitle: spec.summary,
      x: 52,
      y: 50,
      color: spec.color,
    });
  }, [activeClusterId, pulseTrigger]);

  // Seed initial ambient impulses once
  useEffect(() => {
    const edges = NEURAL_GRAPH.edges;
    if (edges.length === 0 || stateRef.current.pulses.length > 0) return;
    const rand = createDeterministicRng(77);
    for (let i = 0; i < 16; i++) {
      const edgeIdx = Math.floor(rand() * edges.length);
      stateRef.current.pulses.push({
        edgeIdx,
        t: rand(),
        speed: 0.36 + rand() * 0.54,
        reverse: rand() > 0.5,
        color: nodeClusterColor(edges[edgeIdx].b),
        delay: rand() * 0.35,
        oneShot: false,
        hopsLeft: 0,
        tailLength: 0.09 + rand() * 0.07,
      });
    }
  }, []);

  // Main render & visibility-aware animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(280, Math.floor(rect.width));
      const h = Math.max(240, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && rafId === 0) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const cx = width * 0.5;
      const cy = height * 0.51;
      const radius = Math.min(width, height) * 0.36;

      const s = stateRef.current;
      const targetMorph = s.viewMode === "network" ? 1 : 0;
      s.morph += (targetMorph - s.morph) * (s.paused ? 1 : Math.min(1, dt * 6));

      if (!s.paused) {
        if (s.orbit) {
          s.rotY += dt * 0.28;
        }
        if (s.flow) {
          const edges = NEURAL_GRAPH.edges;
          for (let i = s.pulses.length - 1; i >= 0; i--) {
            const pulse = s.pulses[i];
            if (pulse.delay > 0) {
              pulse.delay -= dt;
              continue;
            }

            pulse.t += dt * pulse.speed;
            if (pulse.t < 1) continue;

            const currentEdge = edges[pulse.edgeIdx];
            if (!currentEdge) {
              s.pulses.splice(i, 1);
              continue;
            }

            const arrivedNodeIdx = pulse.reverse ? currentEdge.a : currentEdge.b;

            if (pulse.oneShot) {
              if (pulse.hopsLeft > 0) {
                const next = pickNextEdge(arrivedNodeIdx, pulse.edgeIdx);
                if (next) {
                  pulse.edgeIdx = next.edgeIdx;
                  pulse.reverse = next.reverse;
                  pulse.t = 0;
                  pulse.hopsLeft -= 1;
                  pulse.delay = 0.04 + Math.random() * 0.16;
                  pulse.speed = 0.65 + Math.random() * 0.65;
                  continue;
                }
              }
              s.pulses.splice(i, 1);
            } else {
              const next = pickNextEdge(arrivedNodeIdx, pulse.edgeIdx);
              if (!next) {
                pulse.t = 0;
                pulse.reverse = !pulse.reverse;
                pulse.delay = 0.08 + Math.random() * 0.55;
                continue;
              }
              const nextEdge = edges[next.edgeIdx];
              const destNodeIdx = next.reverse ? nextEdge.a : nextEdge.b;
              pulse.edgeIdx = next.edgeIdx;
              pulse.reverse = next.reverse;
              pulse.t = 0;
              pulse.delay = 0.08 + Math.random() * 0.55;
              pulse.speed = 0.36 + Math.random() * 0.56;
              pulse.color = nodeClusterColor(destNodeIdx);
            }
          }

          s.nextBoltAt -= dt;
          if (s.nextBoltAt <= 0) {
            const hubIdx = 1 + Math.floor(Math.random() * CLUSTERS.length);
            const cluster = CLUSTERS[hubIdx - 1];
            s.bolts.push({
              fromIdx: 0,
              toIdx: hubIdx,
              life: 0.55,
              maxLife: 0.55,
              color: cluster.color,
              seed: now * 0.01,
            });
            s.nextBoltAt = 0.72 + Math.random() * 0.65;
          }
        }

        for (let i = s.bolts.length - 1; i >= 0; i--) {
          s.bolts[i].life -= dt;
          if (s.bolts[i].life <= 0) {
            s.bolts.splice(i, 1);
          }
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle holographic JARVIS reticle rings behind the neural sphere
      const rotX = s.rotX + s.pointerTiltX;
      const rotY = s.rotY + s.pointerTiltY;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(34, 197, 94, 0.16)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.42, -0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(74, 222, 128, 0.12)";
      ctx.setLineDash([2, 10]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.06, radius * 0.34, 0.38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const { nodes, edges } = NEURAL_GRAPH;
      const projected: Array<{ x: number; y: number; scale: number; z: number }> = [];

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const px =
          (node.spherePos[0] * (1 - s.morph) + node.networkPos[0] * s.morph) *
          radius;
        const py =
          (node.spherePos[1] * (1 - s.morph) + node.networkPos[1] * s.morph) *
          radius;
        const pz =
          (node.spherePos[2] * (1 - s.morph) + node.networkPos[2] * s.morph) *
          radius;

        // 3D rotation around Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const perspective = radius * 3.1;
        const scale = perspective / (perspective - z2);
        projected[i] = {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          scale,
          z: z2,
        };
      }
      s.projected = projected;

      // Draw synaptic connections
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const pa = projected[edge.a];
        const pb = projected[edge.b];
        const targetNode = nodes[edge.b];
        const isHighlighted =
          s.activeClusterIdx >= 0 &&
          targetNode &&
          targetNode.clusterIndex === s.activeClusterIdx;

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (edge.trunk || isHighlighted) {
          ctx.strokeStyle = isHighlighted
            ? "rgba(74, 222, 128, 0.56)"
            : "rgba(34, 197, 94, 0.34)";
          ctx.lineWidth = edge.trunk ? 1.45 : 1.1;
        } else {
          ctx.strokeStyle = "rgba(148, 196, 168, 0.14)";
          ctx.lineWidth = 0.7;
        }
        ctx.stroke();
      }
      ctx.restore();

      // Draw traveling electric pulses along synapses
      if (s.flow) {
        ctx.save();
        for (const pulse of s.pulses) {
          if (pulse.delay > 0) continue;
          const edge = edges[pulse.edgeIdx];
          if (!edge) continue;
          const pa = projected[edge.a];
          const pb = projected[edge.b];
          const clampedT = Math.min(1, Math.max(0, pulse.t));
          const envelope = Math.sin(clampedT * Math.PI);
          if (envelope <= 0.02) continue;

          const p = pulse.reverse ? 1 - clampedT : clampedT;
          const x = pa.x + (pb.x - pa.x) * p;
          const y = pa.y + (pb.y - pa.y) * p;
          const tailP = pulse.reverse
            ? Math.min(1, p + pulse.tailLength)
            : Math.max(0, p - pulse.tailLength);
          const tx = pa.x + (pb.x - pa.x) * tailP;
          const ty = pa.y + (pb.y - pa.y) * tailP;

          const depthScale = Math.max(
            0.6,
            Math.min(1.3, (pa.scale + pb.scale) * 0.5),
          );
          const dotRadius = Math.max(1.3, 2.0 * depthScale);

          ctx.strokeStyle = pulse.color;
          ctx.lineWidth = 1.6 * depthScale;
          ctx.globalAlpha = 0.72 * envelope;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();

          ctx.fillStyle = "#F0FDF4";
          ctx.globalAlpha = 0.95 * envelope;
          ctx.shadowBlur = 10 * depthScale;
          ctx.shadowColor = pulse.color;
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw jagged electric lightning arcs firing from core to cluster hubs
      for (const bolt of s.bolts) {
        const pa = projected[bolt.fromIdx];
        const pb = projected[bolt.toIdx];
        const alpha = Math.max(0, bolt.life / bolt.maxLife);
        drawJaggedBolt(ctx, pa.x, pa.y, pb.x, pb.y, bolt.seed, alpha, bolt.color);
      }

      // Sort nodes back-to-front by Z depth so foreground neurons overlap cleanly
      const order = nodes.map((_, idx) => idx);
      order.sort((i, j) => projected[i].z - projected[j].z);

      for (const idx of order) {
        const node = nodes[idx];
        const p = projected[idx];
        const depthAlpha = Math.max(0.32, Math.min(1, 0.68 + p.z / (radius * 2)));

        if (idx === 0) {
          // Central glowing Memory Core
          const halo = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, 44);
          halo.addColorStop(0, "rgba(240, 253, 244, 0.95)");
          halo.addColorStop(0.28, "rgba(74, 222, 128, 0.85)");
          halo.addColorStop(0.6, "rgba(34, 197, 94, 0.25)");
          halo.addColorStop(1, "rgba(34, 197, 94, 0)");

          ctx.save();
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 44, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#F0FDF4";
          ctx.shadowBlur = 22;
          ctx.shadowColor = "#22C55E";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 12.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        const color =
          node.clusterIndex >= 0 ? CLUSTERS[node.clusterIndex].color : "#22C55E";
        const r = Math.max(1.5, node.size * p.scale);

        ctx.save();
        ctx.globalAlpha = depthAlpha;
        if (node.isHub) {
          ctx.shadowBlur = 14;
          ctx.shadowColor = color;
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();

        if (node.isHub) {
          ctx.fillStyle = "#FFFFFF";
          ctx.globalAlpha = depthAlpha * 0.85;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.42, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();

      if (!s.paused) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      io.disconnect();
    };
  }, [isPaused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    stateRef.current.pointerTiltY = (relX - 0.5) * 0.48;
    stateRef.current.pointerTiltX = -(relY - 0.5) * 0.36;

    const proj = stateRef.current.projected;
    if (proj.length === 0) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    let bestIdx = -1;
    let bestDist = 42;
    for (let i = 0; i <= CLUSTERS.length; i++) {
      const pt = proj[i];
      if (!pt) continue;
      const dist = Math.hypot(pt.x - px, pt.y - py);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    if (bestIdx === 0) {
      stateRef.current.activeClusterIdx = -1;
      setHoveredTarget({
        title: "MEMORY CORE",
        subtitle: "Shared neural index across meetings, atoms & AI",
        x: Math.min(72, Math.max(28, relX * 100)),
        y: Math.min(76, Math.max(24, relY * 100)),
        color: "#22C55E",
      });
    } else if (bestIdx > 0 && bestIdx <= CLUSTERS.length) {
      const spec = CLUSTERS[bestIdx - 1];
      stateRef.current.activeClusterIdx = bestIdx - 1;
      setHoveredTarget({
        title: spec.label.toUpperCase(),
        subtitle: spec.summary,
        x: Math.min(72, Math.max(28, relX * 100)),
        y: Math.min(76, Math.max(24, relY * 100)),
        color: spec.color,
      });
    }
  };

  const handleCanvasClick = () => {
    const s = stateRef.current;
    const targetHub =
      s.activeClusterIdx >= 0
        ? 1 + s.activeClusterIdx
        : 1 + Math.floor(Math.random() * CLUSTERS.length);
    const spec = CLUSTERS[targetHub - 1];
    s.bolts.push({
      fromIdx: 0,
      toIdx: targetHub,
      life: 0.65,
      maxLife: 0.65,
      color: spec.color,
      seed: performance.now(),
    });
    if (s.paused) {
      setIsPaused(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="al-cortex-chamber relative h-72 sm:h-84 w-full select-none"
    >
      {/* Top Visual Cortex Chrome */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 p-3 sm:px-4">
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="al-live-pill">
            <span className="al-live-dot" />
            Visual cortex
          </span>

          <div
            className="inline-flex items-center rounded-full bg-base-100/85 p-0.5 shadow-inner"
            role="group"
            aria-label="Cortex view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("sphere")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                viewMode === "sphere"
                  ? "bg-primary text-primary-content shadow-sm"
                  : "text-base-content/75 hover:text-white"
              }`}
            >
              Sphere
            </button>
            <button
              type="button"
              onClick={() => setViewMode("network")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                viewMode === "network"
                  ? "bg-primary text-primary-content shadow-sm"
                  : "text-base-content/75 hover:text-white"
              }`}
            >
              Network
            </button>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center rounded-full bg-base-100/70 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-base-content/75">
          121 nodes · firing live
        </span>
      </div>

      {/* 3D JARVIS Electric Neural Cortex Canvas */}
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          stateRef.current.pointerTiltX = 0;
          stateRef.current.pointerTiltY = 0;
        }}
        onClick={handleCanvasClick}
        className="block h-full w-full cursor-crosshair"
        aria-label="Interactive AtomicOS 3D neural cortex visualization showing firing synapses between meetings, decisions, and memory"
      />

      {/* Callout Tooltip */}
      {hoveredTarget && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl bg-base-100/90 px-3 py-2 shadow-xl backdrop-blur-md transition-all duration-200 max-w-56"
          style={{
            left: `${hoveredTarget.x}%`,
            top: `${Math.max(38, hoveredTarget.y - 6)}%`,
            borderLeft: `3px solid ${hoveredTarget.color}`,
          }}
        >
          <div
            className="text-[9.5px] font-extrabold tracking-widest uppercase"
            style={{ color: hoveredTarget.color }}
          >
            {hoveredTarget.title}
          </div>
          <div className="mt-0.5 text-[11px] leading-snug text-white/90">
            {hoveredTarget.subtitle}
          </div>
        </div>
      )}

      {/* Bottom Interactive Controls (Orbit / Flow / Accessibility Pause-Play) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 p-3 sm:px-4">
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOrbitEnabled((prev) => !prev)}
            aria-pressed={orbitEnabled}
            className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-colors cursor-pointer ${
              orbitEnabled
                ? "bg-primary/20 text-primary-light"
                : "bg-base-100/75 text-base-content/65 hover:text-white"
            }`}
          >
            Orbit {orbitEnabled ? "on" : "off"}
          </button>

          <button
            type="button"
            onClick={() => setFlowEnabled((prev) => !prev)}
            aria-pressed={flowEnabled}
            className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-colors cursor-pointer ${
              flowEnabled
                ? "bg-primary/20 text-primary-light"
                : "bg-base-100/75 text-base-content/65 hover:text-white"
            }`}
          >
            Electricity {flowEnabled ? "on" : "off"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-base-100/85 px-2.5 py-1 text-[10.5px] font-bold text-white/85 hover:text-primary-light transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <iconsLib.play className="w-3 h-3" />
              <span>Play</span>
            </>
          ) : (
            <>
              <iconsLib.stop className="w-3 h-3" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default NeuralCortexCanvas;
