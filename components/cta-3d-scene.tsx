"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

function CTAObject() {
    const torusRef = useRef<THREE.Mesh>(null)
    const ring1Ref = useRef<THREE.Mesh>(null)
    const ring2Ref = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (torusRef.current) {
            torusRef.current.rotation.x = t * 0.3
            torusRef.current.rotation.y = t * 0.5
        }
        if (ring1Ref.current) {
            ring1Ref.current.rotation.z = t * 0.4
            ring1Ref.current.rotation.x = t * 0.2
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.z = -t * 0.3
            ring2Ref.current.rotation.y = t * 0.5
        }
    })

    return (
        <group>
            {/* Central torus knot */}
            <mesh ref={torusRef}>
                <torusKnotGeometry args={[1, 0.3, 200, 32]} />
                <MeshDistortMaterial
                    color="#3b9eff"
                    emissive="#3b9eff"
                    emissiveIntensity={0.3}
                    metalness={0.9}
                    roughness={0.1}
                    distort={0.2}
                    speed={3}
                    transparent
                    opacity={0.15}
                />
            </mesh>

            {/* Outer ring */}
            <mesh ref={ring1Ref}>
                <torusGeometry args={[2.5, 0.02, 16, 100]} />
                <meshStandardMaterial
                    color="#6d5bfa"
                    emissive="#6d5bfa"
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.2}
                />
            </mesh>

            <mesh ref={ring2Ref}>
                <torusGeometry args={[3, 0.015, 16, 100]} />
                <meshStandardMaterial
                    color="#c850a0"
                    emissive="#c850a0"
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.15}
                />
            </mesh>
        </group>
    )
}

export function CTA3DScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.2} />
                <pointLight position={[3, 3, 3]} intensity={0.6} color="#3b9eff" />
                <pointLight position={[-3, -2, 3]} intensity={0.3} color="#6d5bfa" />
                <CTAObject />
            </Canvas>
        </div>
    )
}

