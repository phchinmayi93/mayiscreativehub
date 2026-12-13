
"use client";

import { useEffect, useRef } from "react";
import { useFBX, useAnimations } from "@react-three/drei";
import * as THREE from "three";

export default function AnimatedAvatar() {
  const group = useRef<THREE.Group>(null);

  const fbx = useFBX(
    "/images/models/Chinmayi-Sitting-Idle.fbx"
  );

  const { actions, names } = useAnimations(
    fbx.animations,
    group
  );

  useEffect(() => {
    const action = names.length
      ? actions[names[0]]
      : undefined;

    if (action) {
      action.reset();
      action.fadeIn(0.5);
      action.play();
    }

    return () => {
      action?.fadeOut(0.3);
    };
  }, [actions, names]);

  return (
    <group
      ref={group}
      position={[0, -1, 0]}
      scale={0.01}
    >
      <primitive object={fbx} />
    </group>
  );
}

useFBX.preload(
  "/images/models/Chinmayi-Sitting-Idle.fbx"
);
