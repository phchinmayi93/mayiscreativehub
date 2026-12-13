
"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  Sparkles,
  Text,
} from "@react-three/drei";

const CODE_LINES = [
  { text: "const mayiStudio = {", color: "#C792EA" },
  { text: '  name: "Mayi Creative Hub",', color: "#C3E88D" },
  { text: '  focus: "Technology",', color: "#C3E88D" },
  { text: '  skills: ["React", "Next.js"],', color: "#C3E88D" },
  { text: "  creativity: true,", color: "#F78C6C" },
  { text: "};", color: "#C792EA" },
  { text: "", color: "#FFFFFF" },
  { text: "function createFuture() {", color: "#82AAFF" },
  { text: '  return "Learn. Create. Grow."; ', color: "#C3E88D" },
  { text: "}", color: "#82AAFF" },
  { text: "", color: "#FFFFFF" },
  { text: "export default mayiStudio;", color: "#82AAFF" },
];

const FULL_CODE = CODE_LINES.map((line) => line.text).join("\n");

/* =========================================
   ANIMATED CODE SCREEN
========================================= */

function TypingCode() {
  const [count, setCount] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      if (index < FULL_CODE.length) {
        index++;
        setCount(index);
        timer = setTimeout(type, 38);
      } else {
        timer = setTimeout(() => {
          index = 0;
          setCount(0);
          timer = setTimeout(type, 500);
        }, 3500);
      }
    };

    timer = setTimeout(type, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCursorVisible((value) => !value);
    }, 500);

    return () => clearInterval(timer);
  }, []);

  const visibleText = FULL_CODE.slice(0, count);
  const visibleLines = visibleText.split("\n");

  return (
    <group position={[-1.42, 1.82, 0.145]}>
      {visibleLines.map((line, index) => {
        const lineColor = CODE_LINES[index]?.color ?? "#FFFFFF";

        return (
          <group key={`code-line-${index}`}>
            {/* Line number */}
            <Text
              position={[0, -index * 0.135, 0]}
              fontSize={0.075}
              color="#64748B"
              anchorX="left"
              anchorY="middle"
            >
              {String(index + 1).padStart(2, "0")}
            </Text>

            {/* Code */}
            <Text
              position={[0.25, -index * 0.135, 0]}
              fontSize={0.083}
              color={lineColor}
              anchorX="left"
              anchorY="middle"
              maxWidth={2.45}
            >
              {line}
              {index === visibleLines.length - 1 &&
                cursorVisible
                ? "|"
                : ""}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

/* =========================================
   LAPTOP COMPONENT
========================================= */

function Laptop() {
  return (
    <group
      position={[0, -0.7, 0]}
      rotation={[-0.08, -0.12, 0]}
    >
      {/* Laptop base */}
      <RoundedBox
        args={[3.7, 0.16, 2.35]}
        radius={0.09}
        smoothness={4}
      >
        <meshStandardMaterial
          color="#263A5E"
          metalness={0.85}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Keyboard */}
      <RoundedBox
        args={[2.9, 0.025, 1.35]}
        radius={0.04}
        position={[0, 0.09, -0.1]}
      >
        <meshStandardMaterial color="#0A1730" />
      </RoundedBox>

      {/* Trackpad */}
      <RoundedBox
        args={[0.8, 0.018, 0.45]}
        radius={0.04}
        position={[0, 0.105, 0.75]}
      >
        <meshStandardMaterial color="#30486A" />
      </RoundedBox>

      {/* Screen assembly */}
      <group
        position={[0, 0.12, -1.02]}
        rotation={[-0.12, 0, 0]}
      >
        {/* Screen frame */}
        <RoundedBox
          args={[3.45, 2.2, 0.14]}
          radius={0.1}
          smoothness={5}
          position={[0, 1.1, 0]}
        >
          <meshStandardMaterial
            color="#172B4D"
            metalness={0.7}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Screen background */}
        <mesh position={[0, 1.1, 0.073]}>
          <planeGeometry args={[3.18, 1.92]} />
          <meshBasicMaterial color="#080F1F" />
        </mesh>

        {/* Screen top bar */}
        <mesh position={[0, 1.96, 0.09]}>
          <planeGeometry args={[3.18, 0.2]} />
          <meshBasicMaterial color="#17243B" />
        </mesh>

        {/* Editor title */}
        <Text
          position={[-1.48, 1.96, 0.12]}
          fontSize={0.075}
          color="#A9BFFF"
          anchorX="left"
          anchorY="middle"
        >
          MAYI-STUDIO / APP.TSX
        </Text>

        {/* Editor traffic lights */}
        {["#FF5F57", "#FEBC2E", "#28C840"].map(
          (color, index) => (
            <mesh
              key={color}
              position={[1.23 + index * 0.1, 1.96, 0.12]}
            >
              <circleGeometry args={[0.025, 16]} />
              <meshBasicMaterial color={color} />
            </mesh>
          )
        )}

        {/* Typing code - in front of screen */}
        <TypingCode />

        {/* Screen lighting */}
        <pointLight
          position={[0, 1.2, 0.5]}
          color="#22D3EE"
          intensity={1.5}
          distance={4}
        />
      </group>
    </group>
  );
}

/* =========================================
   FLOATING INFORMATION CARDS
========================================= */

interface FloatingCardProps {
  position: [number, number, number];
  title: string;
  subtitle: string;
  color: string;
}

function FloatingCard({
  position,
  title,
  subtitle,
  color,
}: FloatingCardProps) {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.12}
      floatIntensity={0.3}
    >
      <group position={position}>
        <RoundedBox
          args={[1.55, 0.95, 0.12]}
          radius={0.1}
          smoothness={4}
        >
          <meshStandardMaterial
            color="#122746"
            metalness={0.6}
            roughness={0.2}
          />
        </RoundedBox>

        <Text
          position={[0, 0.19, 0.15]}
          fontSize={0.23}
          color={color}
          anchorX="center"
        >
          {"✦"}
        </Text>

        <Text
          position={[0, -0.07, 0.15]}
          fontSize={0.105}
          color="#FFFFFF"
          anchorX="center"
          maxWidth={1.35}
          textAlign="center"
        >
          {title}
        </Text>

        <Text
          position={[0, -0.26, 0.15]}
          fontSize={0.075}
          color="#A9BFFF"
          anchorX="center"
          maxWidth={1.35}
          textAlign="center"
        >
          {subtitle}
        </Text>
      </group>
    </Float>
  );
}

/* =========================================
   MAIN THREE.JS SCENE
========================================= */

function SceneObjects() {
  return (
    <>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2}
        color="#A9BFFF"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={3}
        color="#1746D1"
      />

      <pointLight
        position={[3, 1, -3]}
        intensity={2}
        color="#35DDF5"
      />

      {/* Studio floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.85, 0]}
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#080E1C" />
      </mesh>

      {/* Laptop */}
      <Laptop />

      {/* Floating cards */}
      <FloatingCard
        position={[-2.5, 1.35, 0]}
        title="ARTIFICIAL AI"
        subtitle="Smart solutions"
        color="#35DDF5"
      />

      <FloatingCard
        position={[2.45, 1.7, -0.3]}
        title="CREATIVE DESIGN"
        subtitle="Ideas & visuals"
        color="#A9BFFF"
      />

      <FloatingCard
        position={[-2.35, -0.1, 0.2]}
        title="PROGRAMMING"
        subtitle="Build & develop"
        color="#3975FF"
      />

      <FloatingCard
        position={[2.5, -0.1, 0.1]}
        title="DATA ANALYTICS"
        subtitle="Discover insights"
        color="#35DDF5"
      />

      {/* Floating crystal */}
      <Float speed={1.2} floatIntensity={0.6}>
        <mesh position={[-2.9, 2.3, -1]}>
          <icosahedronGeometry args={[0.35, 1]} />
          <meshStandardMaterial
            color="#1746D1"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Floating ring */}
      <Float speed={1.8} floatIntensity={0.5}>
        <mesh position={[3, 2.5, -1]}>
          <torusGeometry args={[0.38, 0.07, 16, 80]} />
          <meshStandardMaterial
            color="#35DDF5"
            emissive="#087D9C"
            emissiveIntensity={0.7}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Particles */}
      <Sparkles
        count={100}
        scale={9}
        size={2}
        speed={0.35}
        color="#55DDF5"
        opacity={0.55}
      />

      {/* Studio platform */}
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[2.8, 3.1, 0.08, 64]} />
        <meshStandardMaterial
          color="#14284A"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Platform glow */}
      <mesh position={[0, -0.72, 0]}>
        <torusGeometry args={[2.9, 0.025, 12, 100]} />
        <meshBasicMaterial color="#35DDF5" />
      </mesh>
    </>
  );
}

/* =========================================
   HERO SCENE
========================================= */

export default function HeroScene() {
  return (
    <div className="relative h-[380px] w-full overflow-hidden sm:h-[480px] lg:h-[580px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-blue-600/10 blur-[100px]" />

      <Canvas
        camera={{
          position: [0, 2.2, 8.5],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <SceneObjects />
        </Suspense>
      </Canvas>

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/20 bg-[#0B1930]/80 px-5 py-2 text-[9px] tracking-[3px] text-cyan-300 backdrop-blur-xl">
        INTERACTIVE DIGITAL CREATIVE STUDIO
      </div>
    </div>
  );
}
