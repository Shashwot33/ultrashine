"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useRef, type RefObject } from "react";
import type { Group, MeshBasicMaterial, MeshPhysicalMaterial, PointLight, SpotLight } from "three";

export type SceneControls = { progress: number; invalidate: (() => void) | null };

function StudioVehicle({ controls, pickup }: { controls: RefObject<SceneControls>; pickup: boolean }) {
  const paint = useRef<MeshPhysicalMaterial>(null);
  const sweep = useRef<SpotLight>(null);
  const rims = useRef<PointLight>(null);
  const hexLights = useRef<MeshBasicMaterial>(null);
  const vehicle = useRef<Group>(null);
  useFrame(({ camera }) => {
    const progress = controls.current.progress;
    const orbit = -.69 + progress * 1.34;
    camera.position.set(Math.sin(orbit) * 7.8, 2.65 + progress * 1.1, Math.cos(orbit) * 7.8);
    camera.lookAt(0, .54, 0);
    if (vehicle.current) vehicle.current.position.z = -.75 + progress * 1.28;
    if (rims.current) rims.current.intensity = 20 + progress * 27;
    if (hexLights.current) hexLights.current.color.setScalar(.55 + progress * .6);
    if (paint.current) {
      paint.current.clearcoat = .35 + progress * .65;
      paint.current.roughness = .41 - progress * .21;
    }
    if (sweep.current) {
      sweep.current.position.x = -3.2 + progress * 6.4;
      sweep.current.intensity = 40 + Math.sin(progress * Math.PI) * 55;
    }
  });

  return <>
    <ambientLight intensity={.52} />
    <directionalLight position={[3, 5, 2]} intensity={2.6} />
    <pointLight ref={rims} position={[-3, 1, -2]} color="#ff2626" intensity={32} />
    <spotLight ref={sweep} position={[-3.2, 4.4, 1.5]} angle={.5} penumbra={.7} decay={2} color="#f2f6ff" />
    <Environment frames={1} resolution={96}>
      <Lightformer form="rect" color="white" intensity={4} position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[2, 8, 1]} />
      <Lightformer form="rect" color="#f82d36" intensity={3} position={[-4, 1, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[4, 1, 1]} />
      <Lightformer form="rect" color="#81abc9" intensity={1.7} position={[3, 2, -2]} rotation={[0, Math.PI / 2, 0]} scale={[3, 1, 1]} />
    </Environment>
    <mesh position={[0, 3.18, -.75]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2.02, 2.06, 6]} />
      <meshBasicMaterial ref={hexLights} color="#cdd5e4" side={2} toneMapped={false} />
    </mesh>
    <group ref={vehicle} rotation={[0, -.18, 0]}>
      <RoundedBox args={[2.05, .47, 4.55]} radius={.19} smoothness={3} position={[0, .47, 0]}>
        <meshPhysicalMaterial ref={paint} color="#20242b" metalness={.58} roughness={.4} clearcoat={.35} clearcoatRoughness={.14} />
      </RoundedBox>
      <RoundedBox args={[1.77, .24, 1.56]} radius={.11} smoothness={2} position={[0, .67, 1.33]}>
        <meshPhysicalMaterial color="#242830" metalness={.53} roughness={.28} clearcoat={.95} />
      </RoundedBox>
      <RoundedBox args={pickup ? [1.64, .74, 1.83] : [1.48, .52, 1.69]} radius={pickup ? .12 : .23} smoothness={3} position={pickup ? [0, 1.05, .12] : [0, .89, -.39]}>
        <meshPhysicalMaterial color="#11222d" metalness={.45} roughness={.15} clearcoat={1} />
      </RoundedBox>
      <RoundedBox args={pickup ? [1.56, .09, 1.57] : [1.27, .072, .89]} radius={.035} smoothness={2} position={pickup ? [0, 1.4, .12] : [0, 1.14, -.51]}>
        <meshStandardMaterial color="#292d35" metalness={.64} roughness={.24} />
      </RoundedBox>
      {pickup && <>
        <RoundedBox args={[1.63, .09, 1.37]} radius={.03} position={[0, .71, -1.51]}><meshStandardMaterial color="#111217" /></RoundedBox>
        {[-.92, .92].map(x => <RoundedBox key={x} args={[.17, .29, 1.43]} radius={.05} position={[x, .8, -1.47]}><meshStandardMaterial color="#30333b" metalness={.65} roughness={.27} /></RoundedBox>)}
        <RoundedBox args={[1.92, .26, .11]} radius={.035} position={[0, .79, -2.18]}><meshStandardMaterial color="#30333b" metalness={.65} roughness={.27} /></RoundedBox>
      </>}
      <RoundedBox args={[1.4, .19, .14]} radius={.06} smoothness={2} position={[0, .43, 2.24]}>
        <meshStandardMaterial color="#08090c" roughness={.56} />
      </RoundedBox>
      {[-1, 1].map(side => <group key={side}>
        <RoundedBox args={[.49, .067, .14]} radius={.026} smoothness={2} position={[side * .71, .62, 2.21]} rotation={[0, side * -.2, 0]}>
          <meshStandardMaterial color="#e2f3ff" emissive="#a6d4ff" emissiveIntensity={2.5} />
        </RoundedBox>
        <RoundedBox args={[.59, .075, .05]} radius={.018} smoothness={1} position={[side * .57, .59, -2.26]}>
          <meshStandardMaterial color="#f4343a" emissive="#ff1529" emissiveIntensity={1.4} />
        </RoundedBox>
        {[-1.34, 1.35].map(axle => <group key={axle} position={[side * .95, .36, axle]} rotation={[0, 0, Math.PI / 2]}>
          <mesh><cylinderGeometry args={[.375, .375, .238, 24]} /><meshStandardMaterial color="#101116" roughness={.83} /></mesh>
          <mesh position={[0, -side * .123, 0]}><cylinderGeometry args={[.245, .245, .018, 18]} /><meshStandardMaterial color="#7f8793" metalness={.75} roughness={.3} /></mesh>
        </group>)}
      </group>)}
    </group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.015, 0]}>
      <circleGeometry args={[5.7, 48]} /><meshStandardMaterial color="#101015" roughness={.72} metalness={.17} />
    </mesh>
  </>;
}

export default function StageScene({ controls, onReady, pickup = false }: { controls: RefObject<SceneControls>; onReady: () => void; pickup?: boolean }) {
  return <Canvas camera={{ position: [-4.9, 2.65, 6], fov: 37 }} dpr={[1, 1.35]} frameloop="demand"
    gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    onCreated={({ invalidate }) => { controls.current.invalidate = invalidate; onReady(); }}>
    <StudioVehicle controls={controls} pickup={pickup} />
  </Canvas>;
}
