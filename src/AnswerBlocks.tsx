import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import { useGame } from "./store";
import { playerPos, playerCommands } from "./playerState";

const POSITIONS: [number, number, number][] = [
  [-9, 0.8, -6],
  [-3, 0.8, -6],
  [3, 0.8, -6],
  [9, 0.8, -6],
];
const COLORS = ["#f59e0b", "#a855f7", "#ec4899", "#14b8a6"];

export default function AnswerBlocks() {
    const q = useGame((s) => s.list[s.index]);
  const status = useGame((s) => s.status);
  const answer = useGame((s) => s.answer);
  const lastHit = useRef(0);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);


  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // animation: oopar neeche aur ghoomna
    for (let i = 0; i < POSITIONS.length; i++) {
      const g = groups.current[i];
      const m = meshes.current[i];
      if (g) g.position.y = POSITIONS[i][1] + Math.sin(t * 2 + i) * 0.2;
      if (m) m.rotation.y = t * 0.6 + i;
    }

    if (status !== "playing") return;
    if (t - lastHit.current < 1.2) return;

    for (let i = 0; i < POSITIONS.length; i++) {
      const dx = Math.abs(playerPos.x - POSITIONS[i][0]);
      const dz = Math.abs(playerPos.z - POSITIONS[i][2]);
      if (dx < 1.8 && dz < 1.8) {
        lastHit.current = t;
        answer(i);
        playerCommands.reset = true;
        break;
      }
    }
  });

  return (
    <>
      {POSITIONS.map((pos, i) => (
        <group
          key={i}
          position={pos}
          ref={(el) => {
            groups.current[i] = el;
          }}
        >
          <mesh
            castShadow
            ref={(el) => {
              meshes.current[i] = el;
            }}
          >
            <boxGeometry args={[1.6, 1.6, 1.6]} />
            <meshStandardMaterial color={COLORS[i]} />
          </mesh>
          <Billboard position={[0, 1.7, 0]}>
            <Text
              fontSize={0.9}
              color="white"
              outlineWidth={0.06}
              outlineColor="black"
            >
              {q.options[i]}
            </Text>
          </Billboard>
        </group>
      ))}
    </>
  );
}