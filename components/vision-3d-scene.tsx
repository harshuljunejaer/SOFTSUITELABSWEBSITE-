"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

function VisionObject() {
    const groupRef = useRef<THREE.Group>(null)
    const coreRef = useRef<THREE.Mesh>(null)
    const ring1Ref = useRef<THREE.Mesh>(null)
    const ring2Ref = useRef<THREE.Mesh>(null)
    const ring3Ref = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.15
        }
        if (coreRef.current) {
            coreRef.current.rotation.y = t * 0.4
            coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.2
        }
        if (ring1Ref.current) {
            ring1Ref.current.rotation.x = t * 0.6
            ring1Ref.current.rotation.z = t * 0.2
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.y = t * 0.5
            ring2Ref.current.rotation.z = -t * 0.3
        }
        if (ring3Ref.current) {
            ring3Ref.current.rotation.x = -t * 0.3
            ring3Ref.current.rotation.y = t * 0.4
        }
    })

    return (
        <group ref={groupRef}>
            {/* Central dodecahedron - representing knowledge */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
                <mesh ref={coreRef}>
                    <dodecahedronGeometry args={[1, 0]} />
                    <MeshDistortMaterial
                        color="#6d5bfa"
                        emissive="#6d5bfa"
                        emissiveIntensity={0.3}
                        roughness={0.15}
                        metalness={0.9}
                        distort={0.1}
                        speed={2}
                        transparent
                        opacity={0.7}
                    />
                </mesh>
            </Float>

            {/* Wireframe shell */}
            <mesh ref={coreRef}>
                <dodecahedronGeometry args={[1.05, 0]} />
                <meshStandardMaterial
                    color="#6d5bfa"
                    emissive="#6d5bfa"
                    emissiveIntensity={0.5}
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </mesh>

            {/* 3 orbital rings - future skills, learning by doing, curious to creator */}
            <mesh ref={ring1Ref}>
                <torusGeometry args={[1.8, 0.015, 16, 80]} />
                <meshStandardMaterial color="#3dc89b" emissive="#3dc89b" emissiveIntensity={0.8} transparent opacity={0.5} />
            </mesh>
            <mesh ref={ring2Ref}>
                <torusGeometry args={[2.1, 0.012, 16, 80]} />
                <meshStandardMaterial color="#3b9eff" emissive="#3b9eff" emissiveIntensity={0.6} transparent opacity={0.4} />
            </mesh>
            <mesh ref={ring3Ref}>
                <torusGeometry args={[2.4, 0.01, 16, 80]} />
                <meshStandardMaterial color="#c850a0" emissive="#c850a0" emissiveIntensity={0.5} transparent opacity={0.3} />
            </mesh>

            {/* Orbiting small spheres */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <OrbitingDot key={i} index={i} />
            ))}
        </group>
    )
}

function OrbitingDot({ index }: { index: number }) {
    const ref = useRef<THREE.Mesh>(null)
    const colors = ["#3b9eff", "#6d5bfa", "#3dc89b", "#c850a0", "#3b9eff", "#6d5bfa"]
    const radius = 1.8 + (index % 3) * 0.3

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (ref.current) {
            const angle = t * (0.3 + index * 0.1) + (index * Math.PI) / 3
            ref.current.position.x = Math.cos(angle) * radius
            ref.current.position.z = Math.sin(angle) * radius
            ref.current.position.y = Math.sin(t * 0.5 + index) * 0.5
        }
    })

    return (
        <mesh ref={ref}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial color={colors[index]} emissive={colors[index]} emissiveIntensity={3} />
        </mesh>
    )
}

export function Vision3DScene() {
    return (
        <div className="h-[400px] w-full max-w-[500px] mx-auto">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.3} />
                <pointLight position={[5, 3, 5]} intensity={0.8} color="#6d5bfa" />
                <pointLight position={[-5, -3, 3]} intensity={0.4} color="#3b9eff" />
                <VisionObject />
            </Canvas>
        </div>
    )
}

