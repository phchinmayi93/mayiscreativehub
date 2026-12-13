
"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  ContactShadows,
} from "@react-three/drei";
import { Suspense } from "react";

function Avatar() {
  const { scene } = useGLTF("/images/models/female-avatar.glb");

  return (
    <primitive
      object={scene}
      scale={1.12}
      position={[0, -1, 0]}
    />
  );
}

function ExecutiveDesk() {
  return (
    <group position={[0, 0, 0]}>

      {/* Main desk surface */}
      <mesh
        position={[0, -0.55, 0.55]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3.6, 0.14, 1.15]} />
        <meshStandardMaterial
          color="#242B3D"
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>

      {/* Blue glowing desk edge */}
      <mesh position={[0, -0.61, 1.13]}>
        <boxGeometry args={[3.55, 0.025, 0.025]} />
        <meshBasicMaterial color="#3975FF" />
      </mesh>

      {/* Front desk panel */}
      <mesh position={[0, -0.96, 1.04]}>
        <boxGeometry args={[3.35, 0.65, 0.12]} />
        <meshStandardMaterial
          color="#10182B"
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>

      {/* Left desk leg */}
      <mesh position={[-1.55, -1.05, 0.65]}>
        <boxGeometry args={[0.12, 0.9, 0.12]} />
        <meshStandardMaterial color="#18243C" />
      </mesh>

      {/* Right desk leg */}
      <mesh position={[1.55, -1.05, 0.65]}>
        <boxGeometry args={[0.12, 0.9, 0.12]} />
        <meshStandardMaterial color="#18243C" />
      </mesh>

      {/* Laptop base */}
      <mesh position={[0.85, -0.45, 0.25]}>
        <boxGeometry args={[0.85, 0.045, 0.58]} />
        <meshStandardMaterial
          color="#A9BFFF"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Laptop screen */}
      <mesh position={[0.85, -0.13, -0.02]}>
        <boxGeometry args={[0.85, 0.58, 0.045]} />
        <meshStandardMaterial
          color="#10182B"
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* Laptop display */}
      <mesh position={[0.85, -0.13, 0.006]}>
        <boxGeometry args={[0.77, 0.49, 0.008]} />
        <meshBasicMaterial color="#1746D1" />
      </mesh>

      {/* Small desk decoration */}
      <mesh position={[-1.15, -0.40, 0.25]}>
        <cylinderGeometry args={[0.12, 0.15, 0.18, 32]} />
        <meshStandardMaterial color="#C7A8E8" />
      </mesh>

    </group>
  );
}

function StudioLighting() {
  return (
    <>
      {/* General studio lighting */}
      <ambientLight intensity={0.8} />

      {/* Soft frontal lighting for face */}
      <directionalLight
        position={[0, 2.5, 4]}
        intensity={2.2}
        color="#FFF1E8"
        castShadow
      />

      {/* Left softbox */}
      <pointLight
        position={[-2, 1.5, 2]}
        intensity={45}
        color="#DCE7FF"
        distance={7}
      />

      {/* Right blue rim lighting */}
      <pointLight
        position={[2, 1.5, -2]}
        intensity={55}
        color="#3975FF"
        distance={7}
      />

      {/* Top cinematic lighting */}
      <spotLight
        position={[0, 4, 1]}
        intensity={35}
        color="#A9BFFF"
        angle={0.65}
        penumbra={1}
      />

      {/* Gentle front fill */}
      <pointLight
        position={[0, 0.6, 3]}
        intensity={20}
        color="#FFFFFF"
        distance={5}
      />
    </>
  );
}

function StudioScene() {
  return (
    <>
      <color attach="background" args={["#0A1020"]} />

      <StudioLighting />

      <Suspense fallback={null}>
        <Avatar />
        <ExecutiveDesk />

        <ContactShadows
          position={[0, -1.08, 0]}
          opacity={0.35}
          scale={6}
          blur={2.5}
          far={3}
        />
      </Suspense>

      <OrbitControls
        target={[0, 0.05, 0]}
        enablePan={false}
        enableZoom={true}
        minDistance={2.5}
        maxDistance={4.5}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.8}
      />
    </>
  );
}

export default function TestAvatar() {
  return (
    <main
      style={{
        width: "100%",
        height: "100vh",
        background: "#0A1020",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [0, 0.25, 3.1],
          fov: 32,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
        }}
      >
        <StudioScene />
      </Canvas>

      {/* Character name */}
      <div
        style={{
          position: "absolute",
          top: "25px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#FFFFFF",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
          pointerEvents: "none",
          letterSpacing: "3px",
          whiteSpace: "nowrap",
        }}
      >
        <strong style={{ fontSize: "18px" }}>
          CHINMAYI P H
        </strong>

        <div
          style={{
            fontSize: "10px",
            marginTop: "8px",
            color: "#A9BFFF",
          }}
        >
          YOUR VIRTUAL GUIDE
        </div>
      </div>

      {/* Studio footer */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "#A9BFFF",
          fontSize: "10px",
          letterSpacing: "2px",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        TECHNOLOGY · CREATIVITY · LEADERSHIP
      </div>
    </main>
  );
}

useGLTF.preload("/images/models/female-avatar.glb");
