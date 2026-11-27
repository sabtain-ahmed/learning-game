import { Canvas } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import Player from "./Player";
import AnswerBlocks from "./AnswerBlocks";
import HUD from "./HUD";

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[50, 50]} />
      <meshStandardMaterial color="#4ade80" />
    </mesh>
  );
}

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.3, 1.5, 8]} />
        <meshStandardMaterial color="#92400e" />
      </mesh>
      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[1.2, 2.5, 8]} />
        <meshStandardMaterial color="#166534" />
      </mesh>
    </group>
  );
}

const TREES: [number, number, number][] = [
  [-18, 0, -14],
  [-12, 0, -18],
  [12, 0, -18],
  [18, 0, -14],
  [-20, 0, 2],
  [20, 0, 2],
  [-16, 0, 14],
  [16, 0, 14],
];

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <Canvas shadows camera={{ position: [0, 6, 16], fov: 60 }}>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <Ground />
        {TREES.map((p, i) => (
          <Tree key={i} position={p} />
        ))}
        <AnswerBlocks />
        <Player />
      </Canvas>
      <HUD />
    </div>
  );
}