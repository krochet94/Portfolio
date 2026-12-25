// The interactive 3D desk in the hero. The model is built in Blender
// (design/blender/desk.py -> public/models/desk.glb). Every clickable object is
// a node named hot_<id>; deskHotspots in content.ts says where each one leads.
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { deskHotspots, site } from "../content";

interface Props {
  hovered: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  onReady: () => void;
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// nudge labels that would overlap their neighbours
const LABEL_OFFSET: Record<string, [number, number, number]> = {
  phonealone: [0.45, -0.35, 0.3],
  teachsmart: [-0.1, 0.05, -0.2],
  mug: [-0.15, 0, 0],
};

function hotId(obj: THREE.Object3D | null): string | null {
  for (let o = obj; o; o = o.parent) {
    if (o.name.startsWith("hot_")) return o.name.slice(4);
  }
  return null;
}

function Desk({ hovered, onHover, onSelect, onReady }: Props) {
  const { scene } = useGLTF(site.model);
  const root = useRef<THREE.Group>(null);

  const hot = useMemo(() => {
    const map: Record<string, { node: THREE.Object3D; baseY: number; top: THREE.Vector3 }> = {};
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
      const id = o.name.startsWith("hot_") ? o.name.slice(4) : null;
      if (id && deskHotspots[id]) {
        const box = new THREE.Box3().setFromObject(o);
        map[id] = {
          node: o,
          baseY: o.position.y,
          top: new THREE.Vector3((box.min.x + box.max.x) / 2, box.max.y + 0.25, (box.min.z + box.max.z) / 2).add(
            new THREE.Vector3(...(LABEL_OFFSET[id] ?? [0, 0, 0])),
          ),
        };
      }
    });
    return map;
  }, [scene]);

  const hinge = useMemo(() => scene.getObjectByName("lap_hinge") ?? null, [scene]);
  const hingeBase = useRef(hinge?.rotation.x ?? 0);

  useEffect(() => onReady(), [onReady]);

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt);
    for (const [id, h] of Object.entries(hot)) {
      const lift = hovered === id ? 0.18 : 0;
      h.node.position.y = THREE.MathUtils.lerp(h.node.position.y, h.baseY + lift, k);
      const s = hovered === id ? 1.06 : 1;
      h.node.scale.setScalar(THREE.MathUtils.lerp(h.node.scale.x, s, k));
    }
    if (hinge) {
      const target = hingeBase.current + (hovered === "laptop" ? -0.28 : 0);
      hinge.rotation.x = THREE.MathUtils.lerp(hinge.rotation.x, target, k);
    }
    if (root.current && !reducedMotion()) {
      root.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.05;
    }
  });

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHover(hotId(e.object));
  };

  return (
    <group ref={root}>
      <primitive
        object={scene}
        onPointerOver={over}
        onPointerMove={over}
        onPointerOut={() => onHover(null)}
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          const id = hotId(e.object);
          if (id) onSelect(id);
        }}
      />
      {Object.entries(hot).map(([id, h]) => (
        <Html key={id} position={h.top} center zIndexRange={[20, 0]}>
          <button
            type="button"
            onClick={() => onSelect(id)}
            onMouseEnter={() => onHover(id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(id)}
            onBlur={() => onHover(null)}
            className={`desk-label ${hovered === id ? "on" : ""}`}
            aria-label={`Go to ${deskHotspots[id].label}`}
          >
            <span className="dot" aria-hidden />
            <span className={hovered === id ? "" : "hidden sm:inline"}>{deskHotspots[id].label}</span>
          </button>
        </Html>
      ))}
    </group>
  );
}

function Rig() {
  const { camera, size } = useThree();
  useEffect(() => {
    // pull the camera back on narrow screens so the whole desk fits
    const narrow = size.width / size.height < 1;
    camera.position.set(0, narrow ? 6 : 3.7, narrow ? 7.9 : 5.4);
    camera.lookAt(0, 0.3, 0.1);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

export default function DeskScene(props: Props) {
  useEffect(() => {
    document.body.style.cursor = props.hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [props.hovered]);

  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ fov: 38, position: [0, 3.7, 5.5] }}
      gl={{ antialias: true, alpha: true }}
      onPointerMissed={() => props.onHover(null)}
    >
      <Rig />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#cde2eb", "#042f48", 0.8]} />
      <directionalLight
        position={[-3, 6, 4]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <pointLight position={[3, 2.5, -2]} intensity={14} color="#7dabb5" />
      <pointLight position={[-3, 1.5, 2]} intensity={5} color="#e5e0c5" />
      <Suspense fallback={null}>
        <Desk {...props} />
        <ContactShadows position={[0, -0.17, 0]} opacity={0.5} scale={9} blur={2.4} far={2} />
      </Suspense>
      {/* drag-to-orbit on mouse only: on touch screens it would trap page scrolling */}
      {!coarse && (
      <OrbitControls
        target={[0, 0.3, 0.1]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={0.55}
        maxPolarAngle={1.25}
        minAzimuthAngle={-0.7}
        maxAzimuthAngle={0.7}
        enableDamping
        rotateSpeed={0.6}
      />
      )}
    </Canvas>
  );
}

useGLTF.preload(site.model);
