"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Billboard,
  ContactShadows,
  Environment,
  OrbitControls,
  RoundedBox,
  Text,
  useAnimations,
  useFBX,
  useGLTF,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";

type Area = "projects" | "creative" | "marketing" | "experience" | "education" | "contact";

const AVATAR_MODEL_URL = "/images/models/female-avatar.glb";
const AVATAR_ANIMATION_URL = "/images/models/Chinmayi-Sitting-Idle.fbx";

const FIXED_CAMERA_POS: [number, number, number] = [0, 1.35, 8.6];
const FIXED_CAMERA_TARGET: [number, number, number] = [0, 0.62, 0.15];

function Clickable({
  position,
  color,
  label,
  labelY = 0.78,
  onClick,
  children,
}: {
  position: [number, number, number];
  color: string;
  label: string;
  labelY?: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const [hover, setHover] = useState(false);
  const text = hover ? `OPEN  ${label.toUpperCase()}` : label.toUpperCase();
  const width = text.length * 0.058 + 0.3;

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "auto";
      }}
    >
      {children}
      <Billboard position={[0, labelY, 0]}>
        <mesh renderOrder={10}>
          <planeGeometry args={[width, 0.21]} />
          <meshBasicMaterial
            color={hover ? "#153273" : "#071226"}
            transparent
            opacity={hover ? 0.98 : 0.9}
            depthTest={false}
          />
        </mesh>
        <Text
          renderOrder={11}
          position={[0, 0, 0.01]}
          fontSize={0.082}
          color={hover ? "#ffffff" : "#cfe0ff"}
          anchorX="center"
          anchorY="middle"
          material-depthTest={false}
        >
          {text}
        </Text>
      </Billboard>
      {hover && <pointLight color={color} intensity={2.4} distance={2.4} />}
    </group>
  );
}

function OfficeChair({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox
        args={[0.72, 0.1, 0.62]}
        radius={0.025}
        smoothness={4}
        position={[0, 0.54, 0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#172440" roughness={0.45} metalness={0.25} />
      </RoundedBox>
      <RoundedBox
        args={[0.64, 0.96, 0.09]}
        radius={0.025}
        smoothness={4}
        position={[0, 1.12, -0.2]}
        rotation={[-0.08, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#172440" roughness={0.45} metalness={0.25} />
      </RoundedBox>
      <mesh position={[0, 1.12, -0.25]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.56, 0.84, 0.014]} />
        <meshStandardMaterial color="#3975ff" emissive="#1746d1" emissiveIntensity={0.45} />
      </mesh>
      <RoundedBox
        args={[0.38, 0.18, 0.08]}
        radius={0.02}
        smoothness={4}
        position={[0, 1.7, -0.24]}
        castShadow
      >
        <meshStandardMaterial color="#1e3054" roughness={0.4} />
      </RoundedBox>
      {[-0.4, 0.4].map((x) => (
        <group key={x} position={[x, 0.74, 0.06]}>
          <mesh position={[0, -0.07, -0.05]}>
            <boxGeometry args={[0.045, 0.18, 0.055]} />
            <meshStandardMaterial color="#5873a8" metalness={0.78} roughness={0.22} />
          </mesh>
          <RoundedBox
            args={[0.085, 0.04, 0.38]}
            radius={0.012}
            smoothness={3}
            position={[0, 0.035, 0.04]}
          >
            <meshStandardMaterial color="#0e182c" roughness={0.5} />
          </RoundedBox>
        </group>
      ))}
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.045, 0.05, 0.5, 16]} />
        <meshStandardMaterial color="#5873a8" metalness={0.8} roughness={0.2} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <mesh
            key={i}
            position={[Math.sin(angle) * 0.21, 0.045, Math.cos(angle) * 0.21]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.05, 0.045, 0.42]} />
            <meshStandardMaterial color="#5873a8" metalness={0.75} roughness={0.25} />
          </mesh>
        );
      })}
    </group>
  );
}

interface GazeRig {
  head?: THREE.Bone;
  neck?: THREE.Bone;
  leftEye?: THREE.Bone;
  rightEye?: THREE.Bone;
  blinkMeshes: { mesh: THREE.SkinnedMesh; indices: number[] }[];
}

function AvatarSpotlight({ isHighlighted }: { isHighlighted: boolean }) {
  const spotRef = useRef<THREE.SpotLight | null>(null);
  const targetObj = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(0, 0.72, 0.42);
    return obj;
  }, []);

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = targetObj;
    }
  }, [targetObj]);

  useFrame((_, delta) => {
    if (!spotRef.current) return;
    const goalIntensity = isHighlighted ? 36 : 26;
    spotRef.current.intensity = THREE.MathUtils.lerp(
      spotRef.current.intensity,
      goalIntensity,
      1 - Math.exp(-6 * Math.min(delta, 0.05))
    );
  });

  return (
    <>
      <primitive object={targetObj} />
      <spotLight
        ref={spotRef}
        position={[0.35, 2.55, 2.65]}
        angle={0.38}
        penumbra={0.85}
        intensity={26}
        color="#fff6ee"
        distance={7.5}
        castShadow={false}
      />
      <pointLight
        position={[0, 1.2, -0.35]}
        intensity={isHighlighted ? 14 : 8}
        color="#6ea0ff"
        distance={3.5}
      />
      <mesh position={[0, -0.985, 0.38]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.67, 48]} />
        <meshBasicMaterial
          color={isHighlighted ? "#74a4ff" : "#3b75ff"}
          transparent
          opacity={isHighlighted ? 0.7 : 0.32}
        />
      </mesh>
    </>
  );
}

function Avatar({
  position,
  gazeTargetRef,
}: {
  position: [number, number, number];
  gazeTargetRef: React.MutableRefObject<THREE.Vector3>;
}) {
  const { scene } = useGLTF(AVATAR_MODEL_URL);
  const animationFbx = useFBX(AVATAR_ANIMATION_URL);

  const avatar = useMemo(() => SkeletonUtils.clone(scene) as THREE.Group, [scene]);
  const clips = useMemo(
    () => (animationFbx.animations?.length ? animationFbx.animations : []),
    [animationFbx]
  );
  const { actions, names } = useAnimations(clips, avatar);

  const rig = useMemo<GazeRig>(() => {
    const found: GazeRig = { blinkMeshes: [] };

    avatar.traverse((obj) => {
      const mesh = obj as THREE.SkinnedMesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;
      }
      if (mesh.isSkinnedMesh && mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
        const blinkIndices = Object.entries(mesh.morphTargetDictionary)
          .filter(([key]) => /blink|eyeClose/i.test(key))
          .map(([, idx]) => idx);
        if (blinkIndices.length > 0) {
          found.blinkMeshes.push({ mesh, indices: blinkIndices });
        }
      }
    });

    const findBone = (patterns: RegExp[]) => {
      let match: THREE.Bone | undefined;
      avatar.traverse((obj) => {
        if (match || !(obj as THREE.Bone).isBone) return;
        if (patterns.some((p) => p.test(obj.name))) {
          match = obj as THREE.Bone;
        }
      });
      return match;
    };

    found.head = findBone([/Head$/i, /mixamorigHead/i]);
    found.neck = findBone([/Neck$/i, /mixamorigNeck/i]);
    found.leftEye = findBone([/LeftEye/i, /EyeLeft/i, /Eye_L/i]);
    found.rightEye = findBone([/RightEye/i, /EyeRight/i, /Eye_R/i]);

    return found;
  }, [avatar]);

  useEffect(() => {
    const action = names.length ? actions[names[0]] : undefined;
    if (!action) return;

    action.reset();
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.clampWhenFinished = false;
    action.fadeIn(0.45);
    action.play();

    return () => {
      action.fadeOut(0.25);
      action.stop();
    };
  }, [actions, names]);

  const fit = useMemo(() => {
    avatar.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(avatar);
    const height = Math.max(bounds.max.y - bounds.min.y, 0.001);
    const scale = 2.45 / height;
    return { scale, offsetY: -bounds.min.y * scale };
  }, [avatar]);

  const currentLook = useRef({ yaw: 0, pitch: 0 });
  const headWorldPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rig.head) {
      rig.head.getWorldPosition(headWorldPos);
    } else {
      headWorldPos.set(position[0], position[1] + 1.95, position[2]);
    }

    const dx = gazeTargetRef.current.x - headWorldPos.x;
    const dy = gazeTargetRef.current.y - headWorldPos.y;
    const dz = Math.max(gazeTargetRef.current.z - headWorldPos.z, 0.5);

    const targetYaw = THREE.MathUtils.clamp(Math.atan2(dx, dz), -0.65, 0.65);
    const targetPitch = THREE.MathUtils.clamp(-Math.atan2(dy, dz), -0.42, 0.42);

    const lerpSpeed = 1 - Math.exp(-10 * dt);
    currentLook.current.yaw = THREE.MathUtils.lerp(currentLook.current.yaw, targetYaw, lerpSpeed);
    currentLook.current.pitch = THREE.MathUtils.lerp(
      currentLook.current.pitch,
      targetPitch,
      lerpSpeed
    );

    if (rig.neck) {
      rig.neck.rotation.y = currentLook.current.yaw * 0.18;
      rig.neck.rotation.x = currentLook.current.pitch * 0.18;
    }
    if (rig.head) {
      rig.head.rotation.y = currentLook.current.yaw * 0.32;
      rig.head.rotation.x = currentLook.current.pitch * 0.32;
    }

    const eyeYaw = THREE.MathUtils.clamp(currentLook.current.yaw * 0.9, -0.58, 0.58);
    const eyePitch = THREE.MathUtils.clamp(currentLook.current.pitch * 0.9, -0.38, 0.38);

    if (rig.leftEye) {
      rig.leftEye.rotation.y = eyeYaw;
      rig.leftEye.rotation.x = eyePitch;
    }
    if (rig.rightEye) {
      rig.rightEye.rotation.y = eyeYaw;
      rig.rightEye.rotation.x = eyePitch;
    }

    const blinkCycle = t % 3.8;
    const blinkValue = blinkCycle < 0.14 ? Math.sin((blinkCycle / 0.14) * Math.PI) : 0;
    for (const entry of rig.blinkMeshes) {
      for (const idx of entry.indices) {
        entry.mesh.morphTargetInfluences![idx] = blinkValue;
      }
    }
  });

  return (
    <group position={position}>
      <primitive object={avatar} scale={fit.scale} position={[0, fit.offsetY, 0]} />
    </group>
  );
}

useGLTF.preload(AVATAR_MODEL_URL);
useFBX.preload(AVATAR_ANIMATION_URL);

function ScreenClickGazeController({
  gazeTargetRef,
}: {
  gazeTargetRef: React.MutableRefObject<THREE.Vector3>;
}) {
  const { camera, gl } = useThree();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const gazePlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), -3.2), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const ndc = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );

      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(gazePlane, hitPoint)) {
        gazeTargetRef.current.copy(hitPoint);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [camera, gl, raycaster, gazePlane, hitPoint, gazeTargetRef]);

  return null;
}

function Room({
  onSelect,
  active,
  gazeTargetRef,
}: {
  onSelect: (a: Area) => void;
  active: Area | "avatar" | null;
  gazeTargetRef: React.MutableRefObject<THREE.Vector3>;
}) {
  return (
    <>
      <color attach="background" args={["#070e1e"]} />
      <fog attach="fog" args={["#070e1e", 13, 28]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[-4, 7, 5]} intensity={2.1} color="#e2ecff" />

      <AvatarSpotlight isHighlighted={active === "avatar"} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, 0]} receiveShadow>
        <planeGeometry args={[17, 13]} />
        <meshStandardMaterial color="#0f1b33" metalness={0.3} roughness={0.44} />
      </mesh>

      {[-3.8, 0, 3.8].map((x) => (
        <mesh key={x} position={[x, -1.075, 0.2]}>
          <boxGeometry args={[0.018, 0.012, 6.2]} />
          <meshBasicMaterial color="#2b5ec9" transparent opacity={0.32} />
        </mesh>
      ))}

      {/* Back wall + compact studio display screen */}
      <mesh position={[0, 1.6, -3.2]}>
        <boxGeometry args={[14.5, 5.6, 0.22]} />
        <meshStandardMaterial color="#0f1a2f" roughness={0.78} />
      </mesh>
      <mesh position={[0, 2.08, -3.06]}>
        <planeGeometry args={[3.6, 1.95]} />
        <meshBasicMaterial color="#0f2960" />
      </mesh>
      <mesh position={[0, 2.08, -3.04]}>
        <planeGeometry args={[3.46, 1.82]} />
        <meshBasicMaterial color="#184291" transparent opacity={0.28} />
      </mesh>
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 2.08, -2.99]}>
          <boxGeometry args={[0.014, 1.82, 0.02]} />
          <meshBasicMaterial color="#7aa7ff" transparent opacity={0.42} />
        </mesh>
      ))}

      {/* Ceiling & stage platform */}
      <mesh position={[0, 4.32, -1]}>
        <boxGeometry args={[14.5, 0.12, 7.8]} />
        <meshStandardMaterial color="#162440" />
      </mesh>
      <RoundedBox args={[13.8, 0.12, 7.6]} radius={0.02} smoothness={3} position={[0, -1.05, 0]}>
        <meshStandardMaterial color="#16233b" metalness={0.38} roughness={0.4} />
      </RoundedBox>

      {/* Seated studio guide + chair */}
      <OfficeChair position={[0, -0.98, 0.35]} />
      <Suspense fallback={null}>
        <Avatar position={[0, -0.96, 0.42]} gazeTargetRef={gazeTargetRef} />
      </Suspense>

      {/* Foreground studio desk */}
      <group position={[0, 0.85, 1.45]}>
        <RoundedBox
          args={[4.2, 0.14, 0.9]}
          radius={0.025}
          smoothness={4}
          position={[0, -0.9, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#192e57" metalness={0.65} roughness={0.26} />
        </RoundedBox>
        <mesh position={[0, -0.825, 0.455]}>
          <boxGeometry args={[4.04, 0.024, 0.018]} />
          <meshBasicMaterial color="#427eff" />
        </mesh>
        <mesh position={[0, -1.28, 0.32]} castShadow>
          <boxGeometry args={[3.85, 0.72, 0.12]} />
          <meshStandardMaterial color="#0b162e" metalness={0.35} roughness={0.38} />
        </mesh>
        {[-1.82, 1.82].map((x) => (
          <mesh key={x} position={[x, -1.27, -0.02]} castShadow>
            <boxGeometry args={[0.09, 0.72, 0.64]} />
            <meshStandardMaterial color="#5873a8" metalness={0.75} roughness={0.24} />
          </mesh>
        ))}
        <mesh position={[0, -1.27, 0.385]}>
          <boxGeometry args={[1.38, 0.022, 0.012]} />
          <meshBasicMaterial color="#1d52e6" />
        </mesh>
      </group>

      {/* LEFT SIDE: 3 items stacked cleanly one below one from top to bottom */}
      <Clickable
        position={[-4.55, 0.92, -1.65]}
        color="#3975ff"
        label="Experience bookshelf"
        labelY={0.78}
        onClick={() => onSelect("experience")}
      >
        <group>
          <RoundedBox args={[0.92, 0.88, 0.2]} radius={0.02} smoothness={3} position={[0, 0.18, 0]}>
            <meshStandardMaterial color="#253b63" />
          </RoundedBox>
          {[-0.26, 0, 0.26].map((x, i) => (
            <mesh key={i} position={[x, 0.18, 0.12]}>
              <boxGeometry args={[0.19, 0.66, 0.06]} />
              <meshStandardMaterial color={["#1746d1", "#3e6fc7", "#86a4e0"][i]} />
            </mesh>
          ))}
        </group>
      </Clickable>

      <Clickable
        position={[-4.55, -0.02, -0.75]}
        color="#3975ff"
        label="Developer workstation"
        labelY={0.74}
        onClick={() => onSelect("projects")}
      >
        <group>
          <RoundedBox args={[1.08, 0.56, 0.08]} radius={0.02} smoothness={3} position={[0, 0.2, 0]}>
            <meshStandardMaterial color="#0b1324" metalness={0.75} roughness={0.24} />
          </RoundedBox>
          <mesh position={[0, 0.22, 0.045]}>
            <planeGeometry args={[0.96, 0.46]} />
            <meshBasicMaterial color="#1645cf" />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[0.1, 0.26, 0.08]} />
            <meshStandardMaterial color="#8ea4cf" metalness={0.72} />
          </mesh>
          <mesh position={[0, -0.29, 0]}>
            <boxGeometry args={[0.62, 0.045, 0.34]} />
            <meshStandardMaterial color="#556d99" metalness={0.72} />
          </mesh>
        </group>
      </Clickable>

      <Clickable
        position={[-4.55, -0.92, 0.25]}
        color="#3975ff"
        label="Education & training"
        labelY={0.72}
        onClick={() => onSelect("education")}
      >
        <group>
          <RoundedBox args={[0.88, 0.08, 0.56]} radius={0.015} smoothness={3} position={[0, 0.08, 0]}>
            <meshStandardMaterial color="#556d99" />
          </RoundedBox>
          <RoundedBox
            args={[0.38, 0.36, 0.05]}
            radius={0.015}
            smoothness={3}
            position={[0, 0.3, -0.12]}
          >
            <meshStandardMaterial color="#dbe7ff" />
          </RoundedBox>
        </group>
      </Clickable>

      {/* RIGHT SIDE: 3 items stacked cleanly one below one from top to bottom */}
      <Clickable
        position={[4.55, 0.92, -1.65]}
        color="#79a7ff"
        label="Creative wall"
        labelY={0.78}
        onClick={() => onSelect("creative")}
      >
        <group>
          {[-0.34, 0, 0.34].map((x, i) => (
            <RoundedBox
              key={i}
              args={[0.27, 0.48, 0.08]}
              radius={0.015}
              smoothness={3}
              position={[x, 0.18, 0]}
            >
              <meshStandardMaterial
                color={i === 1 ? "#3975ff" : "#dce7ff"}
                emissive="#1746d1"
                emissiveIntensity={i === 1 ? 0.45 : 0.2}
              />
            </RoundedBox>
          ))}
        </group>
      </Clickable>

      <Clickable
        position={[4.55, -0.02, -0.75]}
        color="#3975ff"
        label="Marketing station"
        labelY={0.74}
        onClick={() => onSelect("marketing")}
      >
        <group>
          <RoundedBox args={[0.98, 0.56, 0.08]} radius={0.02} smoothness={3} position={[0, 0.22, 0]}>
            <meshStandardMaterial color="#0f192c" metalness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0.22, 0.046]}>
            <planeGeometry args={[0.86, 0.44]} />
            <meshBasicMaterial color="#1746d1" />
          </mesh>
          <Text position={[0, 0.23, 0.06]} fontSize={0.075} color="#d2e2ff">
            GROWTH / DATA
          </Text>
        </group>
      </Clickable>

      <Clickable
        position={[4.55, -0.92, 0.25]}
        color="#3975ff"
        label="Contact desk"
        labelY={0.72}
        onClick={() => onSelect("contact")}
      >
        <group>
          <RoundedBox args={[0.88, 0.08, 0.56]} radius={0.015} smoothness={3} position={[0, 0.08, 0]}>
            <meshStandardMaterial color="#556d99" />
          </RoundedBox>
          <mesh position={[0, 0.29, 0]}>
            <torusGeometry args={[0.17, 0.04, 12, 28]} />
            <meshStandardMaterial color="#84adff" metalness={0.75} roughness={0.22} />
          </mesh>
        </group>
      </Clickable>

      <mesh position={[0, -1.075, -2.5]}>
        <boxGeometry args={[13.2, 0.025, 0.035]} />
        <meshBasicMaterial color="#3975ff" />
      </mesh>
      <mesh position={[-6.45, 1.55, -3.02]}>
        <boxGeometry args={[0.035, 4.6, 0.06]} />
        <meshBasicMaterial color="#3975ff" />
      </mesh>
      <mesh position={[6.45, 1.55, -3.02]}>
        <boxGeometry args={[0.035, 4.6, 0.06]} />
        <meshBasicMaterial color="#3975ff" />
      </mesh>
      <pointLight position={[0, 3.5, -2.8]} intensity={24} color="#477dff" distance={7} />
      <ContactShadows position={[0, -1.08, 0]} opacity={0.5} scale={13.5} blur={2.4} />
      <Environment preset="city" />
    </>
  );
}

export default function StudioScene({
  onSelect,
}: {
  onSelect: (a: Area) => void;
  active?: Area | "avatar" | null;
}) {
  const gazeTargetRef = useRef(new THREE.Vector3(0, 0.85, 3.2));

  return (
    <Canvas
      shadows
      camera={{ position: FIXED_CAMERA_POS, fov: 35 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
    >
      <ScreenClickGazeController gazeTargetRef={gazeTargetRef} />
      <Room onSelect={onSelect} active={null} gazeTargetRef={gazeTargetRef} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
        target={FIXED_CAMERA_TARGET}
      />
    </Canvas>
  );
}