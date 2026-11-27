import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { playerPos, playerCommands } from "./playerState";

const SPEED = 6;
const LIMIT = 24;

export default function Player() {
  const ref = useRef<THREE.Mesh>(null!);
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((state, delta) => {
    if (playerCommands.reset) {
      ref.current.position.set(0, 0.5, 6);
      playerCommands.reset = false;
    }

    const k = keys.current;
    const dir = new THREE.Vector3();

    if (k["KeyW"] || k["ArrowUp"]) dir.z -= 1;
    if (k["KeyS"] || k["ArrowDown"]) dir.z += 1;
    if (k["KeyA"] || k["ArrowLeft"]) dir.x -= 1;
    if (k["KeyD"] || k["ArrowRight"]) dir.x += 1;

    if (dir.lengthSq() > 0) {
      dir.normalize().multiplyScalar(SPEED * delta);
      ref.current.position.add(dir);
    }

    ref.current.position.x = THREE.MathUtils.clamp(ref.current.position.x, -LIMIT, LIMIT);
    ref.current.position.z = THREE.MathUtils.clamp(ref.current.position.z, -LIMIT, LIMIT);

    playerPos.copy(ref.current.position);

    const p = ref.current.position;
    const desired = new THREE.Vector3(p.x, p.y + 6, p.z + 10);
    state.camera.position.lerp(desired, 0.1);
    state.camera.lookAt(p.x, p.y, p.z);
  });

  return (
    <mesh ref={ref} position={[0, 0.5, 6]} castShadow>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#3b82f6" />
    </mesh>
  );
}