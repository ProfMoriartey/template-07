"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useInView } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { site } from "~/data/site";
import { usePrefs } from "~/lib/prefs";

// Wireframe geodesic shape with a square node on every vertex.
// Turns slowly by itself, can be dragged to spin with momentum, and stops rendering
// when it's off screen. With animations off it stays still but can still be dragged.

interface Spin {
  dragging: boolean;
  lastX: number;
  lastY: number;
  vx: number;
  vy: number;
}

function Shape({ spin, auto }: { spin: React.RefObject<Spin>; auto: boolean }) {
  const group = useRef<THREE.Group>(null);

  const { edges, nodes } = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(2.1, 1);
    const edges = new THREE.EdgesGeometry(geometry);
    // Unique vertices for the nodes
    const position = geometry.getAttribute("position");
    const seen = new Set<string>();
    const points: number[] = [];
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i),
        y = position.getY(i),
        z = position.getZ(i);
      const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      points.push(x, y, z);
    }
    const nodes = new THREE.BufferGeometry();
    nodes.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    geometry.dispose();
    return { edges, nodes };
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    if (!s.dragging) {
      // Momentum from a drag fades out, then the idle spin takes over
      s.vx *= 0.94;
      s.vy *= 0.94;
    }
    g.rotation.y += s.vx + (auto ? delta * 0.18 : 0);
    g.rotation.x += s.vy + (auto ? delta * 0.05 : 0);
  });

  return (
    <group ref={group} rotation={[0.35, 0.5, 0]}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#0d0f12" transparent opacity={0.85} />
      </lineSegments>
      <points geometry={nodes}>
        <pointsMaterial color="#0d0f12" size={7} sizeAttenuation={false} />
      </points>
    </group>
  );
}

export default function HeroShape() {
  const { reducedMotion } = usePrefs();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { margin: "100px" });
  const spin = useRef<Spin>({
    dragging: false,
    lastX: 0,
    lastY: 0,
    vx: 0,
    vy: 0,
  });
  const [hover, setHover] = useState(false);

  // Cursor label that trails the pointer
  const lx = useMotionValue(0);
  const ly = useMotionValue(0);
  const x = useSpring(lx, { stiffness: 260, damping: 28 });
  const y = useSpring(ly, { stiffness: 260, damping: 28 });

  const onPointerMove = (event: React.PointerEvent) => {
    const rect = wrap.current?.getBoundingClientRect();
    if (rect) {
      lx.set(event.clientX - rect.left + 16);
      ly.set(event.clientY - rect.top + 16);
    }
    const s = spin.current;
    if (!s.dragging) return;
    s.vx = (event.clientX - s.lastX) * 0.004;
    s.vy = (event.clientY - s.lastY) * 0.004;
    s.lastX = event.clientX;
    s.lastY = event.clientY;
  };

  return (
    <div
      ref={wrap}
      className="relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        spin.current.dragging = false;
      }}
      onPointerDown={(event) => {
        spin.current.dragging = true;
        spin.current.lastX = event.clientX;
        spin.current.lastY = event.clientY;
      }}
      onPointerUp={() => (spin.current.dragging = false)}
      onPointerMove={onPointerMove}
      role="img"
      aria-label="Rotating wireframe shape"
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 2]}
        resize={{ offsetSize: true }}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Shape spin={spin} auto={!reducedMotion} />
      </Canvas>
      <motion.span
        aria-hidden="true"
        className="meta bg-paper border-ink pointer-events-none absolute top-0 left-0 hidden border px-2 py-1 whitespace-nowrap [@media(hover:hover)]:block"
        style={{ x, y }}
        animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.9 }}
        transition={{ duration: 0.2 }}
      >
        {site.hero.shapeHint}
      </motion.span>
    </div>
  );
}
