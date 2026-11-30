"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";
import * as THREE from "three";
import type {
  CalendarDayListResponse,
  CalendarDayStatus,
} from "@/types/calendar";

interface AdventCalendarSceneProps {
  days: CalendarDayListResponse;
  openingDay: number | null;
  onDayClick: (dayNumber: number) => void;
}

interface PointerGesture {
  dayNumber: number;
  pointerId: number;
  x: number;
  y: number;
}

interface WoodTextures {
  roughness: THREE.CanvasTexture;
  labels: THREE.CanvasTexture[];
  cabinet: THREE.CanvasTexture;
}

const referenceCanvasHeight = 459;
const doorWidth = 0.94;
const doorHeight = 0.8;
const doorSpacingX = 1.17;
const doorSpacingY = 0.96;
const doorStartY = 2.25;

function createWoodCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the advent calendar wood texture.");
  }

  const gradient = context.createLinearGradient(0, 0, 512, 512);
  gradient.addColorStop(0, "#e0bc9b");
  gradient.addColorStop(0.45, "#d1a782");
  gradient.addColorStop(1, "#c1926a");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 512, 512);

  for (let index = 0; index < 56; index += 1) {
    const y = index * 10 + 3;
    const shade = index % 4 === 0 ? "#c1926a" : "#e0bc9b";
    context.strokeStyle = shade;
    context.globalAlpha = index % 4 === 0 ? 0.22 : 0.1;
    context.lineWidth = index % 5 === 0 ? 2 : 1;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(135, y - 7, 330, y + 8, 512, y - 2);
    context.stroke();
  }

  context.globalAlpha = 0.16;
  context.strokeStyle = "#f0d7b8";
  context.lineWidth = 2;
  for (let index = 0; index < 6; index += 1) {
    const x = 70 + index * 78;
    context.beginPath();
    context.ellipse(x, 178 + (index % 2) * 145, 22, 7, -0.08, 0, Math.PI * 2);
    context.stroke();
  }

  context.globalAlpha = 1;
  return canvas;
}

function createNumberCanvas(dayNumber: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the advent calendar number texture.");
  }

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "700 232px Georgia, 'Times New Roman', serif";
  context.lineWidth = 12;
  context.strokeStyle = "#754832";
  context.strokeText(String(dayNumber), 256, 260);
  context.shadowColor = "rgba(36, 17, 38, 0.55)";
  context.shadowBlur = 7;
  context.shadowOffsetY = 5;
  context.fillStyle = "#754832";
  context.fillText(String(dayNumber), 256, 250);
  return canvas;
}

function createRoughnessCanvas(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the advent calendar roughness texture.");
  }

  context.fillStyle = "#c8c8c8";
  context.fillRect(0, 0, 512, 512);
  for (let index = 0; index < 80; index += 1) {
    context.strokeStyle = index % 3 === 0 ? "#686868" : "#f0f0f0";
    context.globalAlpha = 0.2;
    context.lineWidth = index % 7 === 0 ? 3 : 1;
    context.beginPath();
    context.moveTo(0, index * 7);
    context.bezierCurveTo(135, index * 7 - 5, 330, index * 7 + 4, 512, index * 7);
    context.stroke();
  }
  context.globalAlpha = 1;
  return canvas;
}

function makeCanvasTexture(
  canvas: HTMLCanvasElement,
  isColorTexture = true,
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (isColorTexture) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createWoodTextures(): WoodTextures {
  return {
    cabinet: makeCanvasTexture(createWoodCanvas()),
    labels: Array.from({ length: 24 }, (_, index) =>
      makeCanvasTexture(createNumberCanvas(index + 1)),
    ),
    roughness: makeCanvasTexture(createRoughnessCanvas(), false),
  };
}

function useWoodTextures(): WoodTextures {
  const textures = useMemo(() => createWoodTextures(), []);

  useEffect(
    () => () => {
      textures.cabinet.dispose();
      textures.roughness.dispose();
      textures.labels.forEach((texture) => texture.dispose());
    },
    [textures],
  );

  return textures;
}

function Door({
  dayNumber,
  status,
  isOpening,
  position,
  woodTexture,
  labelTexture,
  roughness,
  gestureRef,
  onDayClick,
}: {
  dayNumber: number;
  status: CalendarDayStatus;
  isOpening: boolean;
  position: [number, number];
  woodTexture: THREE.CanvasTexture;
  labelTexture: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  gestureRef: RefObject<PointerGesture | null>;
  onDayClick: (dayNumber: number) => void;
}) {
  const hingeRef = useRef<THREE.Group>(null);
  const isUnlocked = status !== "locked";

  useFrame((_, delta) => {
    if (hingeRef.current) {
      const target = status === "opened" || isOpening ? -1.08 : 0;
      hingeRef.current.rotation.y = THREE.MathUtils.damp(
        hingeRef.current.rotation.y,
        target,
        5,
        delta,
      );
    }
  });

  function handlePointerDown(event: {
    button: number;
    clientX: number;
    clientY: number;
    pointerId: number;
    stopPropagation: () => void;
  }) {
    if (event.button !== 0) {
      return;
    }

    gestureRef.current = {
      dayNumber,
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event: {
    clientX: number;
    clientY: number;
    pointerId: number;
    stopPropagation: () => void;
  }) {
    const gesture = gestureRef.current;
    gestureRef.current = null;

    if (!gesture || gesture.dayNumber !== dayNumber || gesture.pointerId !== event.pointerId) {
      return;
    }

    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) < 6) {
      event.stopPropagation();
      onDayClick(dayNumber);
    }
  }

  return (
    <group
      position={[position[0], position[1], 0]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <RoundedBox
        args={[1.06, 0.91, 0.24]}
        position={[0, 0, 0.42]}
        radius={0.075}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#754832"
          roughness={0.92}
          roughnessMap={roughness}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.91, 0.76, 0.025]}
        position={[0, 0, 0.555]}
        radius={0.035}
        smoothness={3}
      >
        <meshStandardMaterial
          color={isUnlocked ? "#d1a782" : "#241126"}
          emissive={isUnlocked ? "#a9662e" : "#000000"}
          emissiveIntensity={status === "ready" ? 0.85 : status === "opened" ? 0.58 : 0}
          roughness={0.38}
        />
      </RoundedBox>
      {isUnlocked ? (
        <pointLight
          color="#e5a84f"
          distance={1.45}
          intensity={status === "ready" ? 0.8 : 0.48}
          position={[0, 0, 0.78]}
        />
      ) : null}
      <group ref={hingeRef} position={[-doorWidth / 2, 0, 0.63]}>
        <RoundedBox
          args={[doorWidth, doorHeight, 0.13]}
          position={[doorWidth / 2, 0, 0]}
          radius={0.045}
          smoothness={5}
        >
          <meshStandardMaterial
            color="#ffffff"
            map={woodTexture}
            roughnessMap={roughness}
            roughness={0.76}
            metalness={0.02}
            emissive={status === "ready" ? "#c5a059" : "#000000"}
            emissiveIntensity={status === "ready" ? 0.1 : 0}
          />
        </RoundedBox>
        <mesh position={[doorWidth / 2, 0, 0.069]}>
          <planeGeometry args={[doorWidth * 0.86, doorHeight * 0.84]} />
          <meshBasicMaterial
            map={labelTexture}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[doorWidth - 0.15, -0.015, 0.094]}>
          <sphereGeometry args={[0.075, 24, 16]} />
          <meshStandardMaterial
            color="#c5a059"
            metalness={0.78}
            roughness={0.24}
            emissive="#6c491f"
            emissiveIntensity={0.12}
          />
        </mesh>
      </group>
    </group>
  );
}

function Cabinet({
  days,
  openingDay,
  onDayClick,
}: AdventCalendarSceneProps) {
  const { size } = useThree();
  const cabinetRef = useRef<THREE.Group>(null);
  const gestureRef = useRef<PointerGesture | null>(null);
  const sceneScale = size.height / referenceCanvasHeight;
  const textures = useWoodTextures();
  const roofGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-3.1, 0);
    shape.lineTo(0, 1.82);
    shape.lineTo(3.1, 0);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.07,
      bevelThickness: 0.07,
    });
  }, []);

  useEffect(() => () => roofGeometry.dispose(), [roofGeometry]);

  useFrame(({ clock }, delta) => {
    if (!cabinetRef.current) {
      return;
    }

    cabinetRef.current.position.y = Math.sin(clock.elapsedTime * 0.48) * 0.025;
    cabinetRef.current.rotation.z = THREE.MathUtils.damp(
      cabinetRef.current.rotation.z,
      0,
      5,
      delta,
    );
  });

  return (
    <Float speed={0.55} rotationIntensity={0} floatIntensity={0.025}>
      <group ref={cabinetRef} scale={sceneScale}>
        <ambientLight intensity={0.75} />
        <directionalLight
          castShadow
          color="#fff9fd"
          intensity={2.6}
          position={[-4, 7, 8]}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight color="#f0d7b8" intensity={1.9} position={[0, 0.5, 5]} />

        <RoundedBox
          args={[5.36, 6.62, 0.58]}
          position={[0, -0.06, -0.12]}
          radius={0.1}
          smoothness={5}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#ffffff"
            map={textures.cabinet}
            roughnessMap={textures.roughness}
            roughness={0.8}
          />
        </RoundedBox>

        <RoundedBox
          args={[4.96, 6.18, 0.075]}
          position={[0, -0.08, 0.2]}
          radius={0.055}
          smoothness={4}
          receiveShadow
        >
          <meshStandardMaterial color="#754832" roughness={0.9} />
        </RoundedBox>

        {[-2.48, 2.48].map((x) => (
          <RoundedBox
            key={`side-${x}`}
            args={[0.18, 6.34, 0.62]}
            position={[x, -0.05, 0.05]}
            radius={0.035}
            smoothness={3}
            castShadow
          >
            <meshStandardMaterial
              color="#ffffff"
              map={textures.cabinet}
              roughnessMap={textures.roughness}
              roughness={0.77}
            />
          </RoundedBox>
        ))}

        {[-3.14, 3.04].map((y) => (
          <RoundedBox
            key={`rail-${y}`}
            args={[5.08, 0.22, 0.66]}
            position={[0, y, 0.03]}
            radius={0.035}
            smoothness={3}
            castShadow
          >
            <meshStandardMaterial
              color="#ffffff"
              map={textures.cabinet}
              roughnessMap={textures.roughness}
              roughness={0.76}
            />
          </RoundedBox>
        ))}

        <mesh
          geometry={roofGeometry}
          position={[0, 2.99, -0.22]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#ffffff"
            map={textures.cabinet}
            roughnessMap={textures.roughness}
            roughness={0.78}
          />
        </mesh>
        <mesh position={[0, 3.02, 0.12]}>
          <boxGeometry args={[6.18, 0.1, 0.13]} />
          <meshStandardMaterial
            color="#c5a059"
            metalness={0.58}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 4.86, 0.08]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial
            color="#c5a059"
            emissive="#c5a059"
            emissiveIntensity={0.45}
            metalness={0.62}
            roughness={0.28}
          />
        </mesh>

        {days.map((day, index) => {
          const column = index % 4;
          const row = Math.floor(index / 4);
          const x = (column - 1.5) * doorSpacingX;
          const y = doorStartY - row * doorSpacingY;

          return (
            <Door
              key={day.dayNumber}
              dayNumber={day.dayNumber}
              isOpening={openingDay === day.dayNumber}
              gestureRef={gestureRef}
              onDayClick={onDayClick}
              position={[x, y]}
              roughness={textures.roughness}
              status={day.status}
              woodTexture={textures.cabinet}
              labelTexture={textures.labels[index]}
            />
          );
        })}
      </group>
    </Float>
  );
}

export default function AdventCalendarScene({
  days,
  openingDay,
  onDayClick,
}: AdventCalendarSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 13], zoom: 52, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      orthographic
      shadows={{ type: THREE.PCFShadowMap }}
    >
      <Cabinet days={days} openingDay={openingDay} onDayClick={onDayClick} />
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        enablePan={false}
        enableRotate
        enableZoom={false}
        maxAzimuthAngle={0.6}
        maxPolarAngle={Math.PI / 2 + 0.35}
        minAzimuthAngle={-0.6}
        minPolarAngle={Math.PI / 2 - 0.35}
        mouseButtons={{ LEFT: THREE.MOUSE.ROTATE }}
        target={[0, 0.65, 0]}
        touches={{ ONE: THREE.TOUCH.ROTATE }}
      />
    </Canvas>
  );
}
