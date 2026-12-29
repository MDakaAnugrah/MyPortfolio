import { createRef, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useSphericalJoint,
} from "@react-three/rapier";
import { RoundedBox, useTexture } from "@react-three/drei";
import { animate } from "framer-motion";
import * as THREE from "three";
import useMediaQuery from "../hooks/useMediaQuery.js";

// ---- Ukuran dunia (satuan three.js) ----
const ROPE_LENGTH = 2.8; // panjang total tali, dibagi rata ke semua segment
const CARD_W = 1.5;
const CARD_H = 2.25; // rasio 2:3, sama dengan foto placeholder 400x600
const ANCHOR_END_Y = 3.1; // posisi akhir titik gantung (sedikit di atas layar)
const DROP_HEIGHT = 7; // jarak awal di atas posisi akhir
const START_X = -1.2; // titik gantung awal agak ke kiri, supaya jatuhnya berayun

const TECH_STACK = ["React", "Node.js", "Express", "MySQL", "Tailwind", "Three.js"];

// Sisi belakang kartu digambar di canvas 2D lalu dipakai sebagai texture
function useBackTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 700;
    canvas.height = 1050;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;

    const draw = () => {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, 700, 1050);
      ctx.strokeStyle = "#27272A";
      ctx.lineWidth = 3;
      ctx.strokeRect(30, 30, 640, 990);

      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#A1A1AA";
      ctx.font = "500 34px 'JetBrains Mono', monospace";
      ctx.fillText("TECH STACK", 70, 130);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 62px 'JetBrains Mono', monospace";
      TECH_STACK.forEach((item, i) => {
        ctx.fillText(item, 70, 270 + i * 110);
      });

      ctx.fillStyle = "#A1A1AA";
      ctx.font = "500 30px 'JetBrains Mono', monospace";
      ctx.fillText("MDA", 70, 920);
      ctx.fillText("Full-Stack Web Developer", 70, 965);
      texture.needsUpdate = true;
    };

    draw();
    // Gambar ulang setelah font mono selesai dimuat
    document.fonts?.load("600 62px 'JetBrains Mono'").then(draw).catch(() => {});
    return texture;
  }, []);
}

// Satu sambungan spherical joint. Dijadikan komponen supaya hook tidak dipanggil di dalam loop.
function Joint({ a, b, anchorA, anchorB }) {
  useSphericalJoint(a, b, [anchorA, anchorB]);
  return null;
}

function Band({ segments, play }) {
  const seg = ROPE_LENGTH / segments;
  const half = seg / 2;
  const startY = ANCHOR_END_Y + DROP_HEIGHT;

  const anchor = useRef();
  const card = useRef();
  const links = useMemo(() => Array.from({ length: segments }, () => createRef()), [segments]);

  const photo = useTexture("/photo.jpg");
  photo.colorSpace = THREE.SRGBColorSpace;
  photo.anisotropy = 8;
  const backTexture = useBackTexture();

  // Drag state
  const dragOffset = useRef(null);
  const lastPointerX = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const scratch = useMemo(() => ({ ray: new THREE.Vector3(), point: new THREE.Vector3() }), []);

  useEffect(() => {
    document.body.style.cursor = dragging ? "grabbing" : hovered ? "grab" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, dragging]);

  // Animasi masuk: titik gantung (kinematic) turun dari atas dengan spring.
  // Tali dan kartu ikut tertarik gravity + joint, jadi berayun sendiri.
  useEffect(() => {
    if (!play) return;
    const controls = animate(0, 1, {
      type: "spring",
      stiffness: 30,
      damping: 14,
      onUpdate: (p) => {
        anchor.current?.setNextKinematicTranslation({
          x: START_X * (1 - p),
          y: startY + (ANCHOR_END_Y - startY) * p,
          z: 0,
        });
      },
    });
    return () => controls.stop();
  }, [play, startY]);

  useFrame((state, delta) => {
    const { camera, pointer } = state;

    // Parallax halus: kamera bergeser sedikit mengikuti mouse
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.4, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2 + pointer.y * 0.25, 3, delta);
    camera.lookAt(0, 0.2, 0);

    if (!dragOffset.current || !card.current) return;

    // Posisi pointer di dunia 3D (proyeksi ke bidang z = 0)
    const { ray, point } = scratch;
    point.set(pointer.x, pointer.y, 0.5).unproject(camera);
    ray.copy(point).sub(camera.position).normalize();
    const dist = -camera.position.z / ray.z;
    point.copy(camera.position).addScaledVector(ray, dist);

    // Tarik kartu ke arah pointer lewat velocity, supaya tetap dinamis dan tali ikut bergerak
    const pos = card.current.translation();
    const clamp = (v) => THREE.MathUtils.clamp(v, -25, 25);
    card.current.wakeUp();
    card.current.setLinvel(
      {
        x: clamp((point.x - dragOffset.current.x - pos.x) * 12),
        y: clamp((point.y - dragOffset.current.y - pos.y) * 12),
        z: clamp(-pos.z * 12),
      },
      true
    );

    // Gerak horizontal pointer juga memutar kartu di sumbu Y (flip 360 derajat)
    const av = card.current.angvel();
    card.current.setAngvel({ x: av.x, y: av.y + (point.x - lastPointerX.current) * 14, z: av.z }, true);
    lastPointerX.current = point.x;
  });

  const startCardY = startY - ROPE_LENGTH - CARD_H / 2;

  return (
    <>
      {/* Titik gantung: kinematic, digerakkan oleh animasi masuk */}
      <RigidBody
        ref={anchor}
        type="kinematicPosition"
        position={[START_X, startY, 0]}
        colliders={false}
      />

      {/* Segment tali */}
      {links.map((ref, i) => (
        <RigidBody
          key={i}
          ref={ref}
          position={[START_X, startY - (i + 0.5) * seg, 0]}
          colliders={false}
          linearDamping={1.5}
          angularDamping={1.5}
          canSleep={false}
        >
          <BallCollider args={[0.05]} density={30} />
          <mesh>
            <capsuleGeometry args={[0.035, seg - 0.07, 4, 8]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.8} />
          </mesh>
        </RigidBody>
      ))}

      {/* Kartu ID */}
      <RigidBody
        ref={card}
        position={[START_X, startCardY, 0]}
        colliders={false}
        linearDamping={0.8}
        angularDamping={1.5}
        canSleep={false}
      >
        <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.01]} density={0.6} />
        <group
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onPointerDown={(e) => {
            e.stopPropagation();
            e.target.setPointerCapture(e.pointerId);
            const pos = card.current.translation();
            dragOffset.current = new THREE.Vector3(e.point.x - pos.x, e.point.y - pos.y, 0);
            lastPointerX.current = e.point.x;
            setDragging(true);
          }}
          onPointerUp={(e) => {
            e.target.releasePointerCapture(e.pointerId);
            dragOffset.current = null;
            setDragging(false);
          }}
        >
          {/* Rangka kartu (putih), jadi bingkai tipis di sekeliling foto */}
          <RoundedBox args={[CARD_W, CARD_H, 0.02]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#FFFFFF" roughness={0.6} />
          </RoundedBox>

          {/* Depan: foto */}
          <mesh position={[0, 0, 0.0115]}>
            <planeGeometry args={[CARD_W - 0.1, CARD_H - 0.15]} />
            <meshBasicMaterial map={photo} />
          </mesh>

          {/* Belakang: tech stack. Terlihat saat kartu diputar lebih dari 90 derajat */}
          <mesh position={[0, 0, -0.0115]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[CARD_W - 0.1, CARD_H - 0.15]} />
            <meshBasicMaterial map={backTexture} />
          </mesh>

          {/* Klip di bagian atas kartu */}
          <mesh position={[0, CARD_H / 2 + 0.03, 0]}>
            <boxGeometry args={[0.28, 0.12, 0.05]} />
            <meshStandardMaterial color="#A1A1AA" roughness={0.5} />
          </mesh>
        </group>
      </RigidBody>

      {/* Joint: anchor -> segment 0 -> ... -> segment n-1 -> kartu */}
      <Joint a={anchor} b={links[0]} anchorA={[0, 0, 0]} anchorB={[0, half, 0]} />
      {links.slice(0, -1).map((ref, i) => (
        <Joint
          key={i}
          a={ref}
          b={links[i + 1]}
          anchorA={[0, -half, 0]}
          anchorB={[0, half, 0]}
        />
      ))}
      <Joint
        a={links[segments - 1]}
        b={card}
        anchorA={[0, -half, 0]}
        anchorB={[0, CARD_H / 2 + 0.03, 0]}
      />
    </>
  );
}

export default function Lanyard3D({ visible, play }) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const segments = isMobile ? 8 : 10;

  return (
    <Canvas
      className="absolute inset-0"
      dpr={[1, 1.75]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0.2, 13], fov: 25 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 4, 5]} intensity={2} />
      <Suspense fallback={null}>
        {/* numSolverIterations dinaikkan (default 4) supaya sambungan tali tidak melar */}
        <Physics gravity={[0, -30, 0]} paused={!play} numSolverIterations={24}>
          <Band key={segments} segments={segments} play={play} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
