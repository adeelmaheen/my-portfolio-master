"use client"

import { Canvas } from "@react-three/fiber"
import { useGLTF, OrbitControls } from "@react-three/drei"
import { Suspense } from "react"

const DUCK_URL =
  "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb"

function Duck(props: any) {
  // useGLTF handles caching and CORS for this public URL
  const { scene } = useGLTF(DUCK_URL)
  return <primitive object={scene} {...props} />
}

// Pre-cache the asset
useGLTF.preload(DUCK_URL)

export function DuckCanvas() {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 45, position: [0, 0, 2] }}>
      <Suspense fallback={null}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />
        <Duck scale={0.01} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Suspense>
    </Canvas>
  )
}
