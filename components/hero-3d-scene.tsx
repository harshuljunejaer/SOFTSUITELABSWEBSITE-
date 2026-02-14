"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

function RobotCore() {
    const groupRef = useRef<THREE.Group>(null)
    const ringRef1 = useRef<THREE.Mesh>(null)
    const ringRef2 = useRef<THREE.Mesh>(null)
    const ringRef3 = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.2
            groupRef.current.position.y = Math.sin(t * 0.4) * 0.08
        }
        if (ringRef1.current) {
            ringRef1.current.rotation.x = t * 0.5
            ringRef1.current.rotation.z = t * 0.2
        }
        if (ringRef2.current) {
            ringRef2.current.rotation.x = -t * 0.35
            ringRef2.current.rotation.y = t * 0.4
        }
        if (ringRef3.current) {
            ringRef3.current.rotation.y = t * 0.3
            ringRef3.current.rotation.z = -t * 0.45
        }
    })

    return (
        <group ref={groupRef}>
            {/* Central core sphere - AI brain with subtle blue */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                <mesh>
                    <icosahedronGeometry args={[0.85, 4]} />
                    <MeshDistortMaterial
                        color="#1a3a5c"
                        emissive="#2a6fb0"
                        emissiveIntensity={0.25}
                        roughness={0.15}
                        metalness={0.95}
                        distort={0.12}
                        speed={2}
                    />
                </mesh>
                {/* Inner wireframe sphere */}
                <mesh scale={0.78}>
                    <icosahedronGeometry args={[0.85, 2]} />
                    <meshStandardMaterial
                        color="#5a7fbf"
                        emissive="#4a6faf"
                        emissiveIntensity={0.4}
                        wireframe
                        transparent
                        opacity={0.35}
                    />
                </mesh>
            </Float>

            {/* Orbital ring 1 - subtle steel blue */}
            <mesh ref={ringRef1}>
                <torusGeometry args={[1.6, 0.015, 16, 100]} />
                <meshStandardMaterial
                    color="#4a8fd0"
                    emissive="#3a7fc0"
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.35}
                />
            </mesh>

            {/* Orbital ring 2 - muted purple */}
            <mesh ref={ringRef2}>
                <torusGeometry args={[1.9, 0.012, 16, 100]} />
                <meshStandardMaterial
                    color="#6a5bb0"
                    emissive="#5a4ba0"
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.25}
                />
            </mesh>

            {/* Orbital ring 3 - very subtle */}
            <mesh ref={ringRef3}>
                <torusGeometry args={[2.2, 0.008, 16, 100]} />
                <meshStandardMaterial
                    color="#8a6fa0"
                    emissive="#7a5f90"
                    emissiveIntensity={0.3}
                    transparent
                    opacity={0.18}
                />
            </mesh>

            {/* Orbiting nodes */}
            <OrbitingNodes />
        </group>
    )
}

function OrbitingNodes() {
    const nodesRef = useRef<THREE.Group>(null)

    const nodes = useMemo(() => {
        const items = []
        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2
            const radius = 1.3 + Math.random() * 0.9
            items.push({
                angle,
                radius,
                speed: 0.2 + Math.random() * 0.3,
                size: 0.025 + Math.random() * 0.035,
                color: ["#4a8fd0", "#6a5bb0", "#5aafb0", "#7a6faf"][i % 4],
                yOffset: (Math.random() - 0.5) * 1.2,
            })
        }
        return items
    }, [])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (!nodesRef.current) return

        nodesRef.current.children.forEach((child, i) => {
            const node = nodes[i]
            child.position.x = Math.cos(t * node.speed + node.angle) * node.radius
            child.position.z = Math.sin(t * node.speed + node.angle) * node.radius
            child.position.y = node.yOffset + Math.sin(t * 1.5 + i) * 0.15
        })
    })

    return (
        <group ref={nodesRef}>
            {nodes.map((node, i) => (
                <mesh key={i}>
                    <sphereGeometry args={[node.size, 12, 12]} />
                    <meshStandardMaterial
                        color={node.color}
                        emissive={node.color}
                        emissiveIntensity={1.5}
                    />
                </mesh>
            ))}
        </group>
    )
}

function FloatingChips() {
    const chipsRef = useRef<THREE.Group>(null)

    const chips = useMemo(() => [
        { position: [-2.5, 1.0, -1] as [number, number, number], scale: 0.25, color: "#3a6fa0" },
        { position: [2.6, -0.7, -0.5] as [number, number, number], scale: 0.2, color: "#5a4b90" },
        { position: [-2.0, -1.3, 0.5] as [number, number, number], scale: 0.18, color: "#4a8f90" },
        { position: [2.3, 1.3, 0.3] as [number, number, number], scale: 0.2, color: "#5a6faf" },
    ], [])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (!chipsRef.current) return
        chipsRef.current.children.forEach((child, i) => {
            child.position.y = chips[i].position[1] + Math.sin(t * 0.6 + i * 2) * 0.2
            child.rotation.y = t * 0.35 + i
            child.rotation.x = Math.sin(t * 0.2 + i) * 0.15
        })
    })

    return (
        <group ref={chipsRef}>
            {chips.map((chip, i) => (
                <Float key={i} speed={1.2} rotationIntensity={0.3} floatIntensity={0.2}>
                    <group position={chip.position} scale={chip.scale}>
                        {/* Chip body */}
                        <mesh>
                            <boxGeometry args={[1, 0.15, 1]} />
                            <meshStandardMaterial
                                color="#0e1420"
                                metalness={0.95}
                                roughness={0.15}
                                emissive={chip.color}
                                emissiveIntensity={0.05}
                            />
                        </mesh>
                        {/* Chip top */}
                        <mesh position={[0, 0.08, 0]}>
                            <boxGeometry args={[0.65, 0.02, 0.65]} />
                            <meshStandardMaterial
                                color={chip.color}
                                emissive={chip.color}
                                emissiveIntensity={0.3}
                                metalness={0.85}
                                roughness={0.25}
                            />
                        </mesh>
                        {/* Pins */}
                        {[-0.35, -0.15, 0.05, 0.25, 0.45].map((x, j) => (
                            <group key={j}>
                                <mesh position={[x, 0, 0.55]} scale={[0.04, 0.04, 0.08]}>
                                    <boxGeometry />
                                    <meshStandardMaterial color="#555" metalness={0.95} roughness={0.1} />
                                </mesh>
                                <mesh position={[x, 0, -0.55]} scale={[0.04, 0.04, 0.08]}>
                                    <boxGeometry />
                                    <meshStandardMaterial color="#555" metalness={0.95} roughness={0.1} />
                                </mesh>
                            </group>
                        ))}
                    </group>
                </Float>
            ))}
        </group>
    )
}

function ParticleField() {
    const pointsRef = useRef<THREE.Points>(null)

    const particles = useMemo(() => {
        const count = 150
        const positions = new Float32Array(count * 3)
        const colors = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 8
            positions[i * 3 + 1] = (Math.random() - 0.5) * 6
            positions[i * 3 + 2] = (Math.random() - 0.5) * 4

            const color = new THREE.Color(["#4a8fd0", "#6a5bb0", "#5aafb0"][i % 3])
            colors[i * 3] = color.r
            colors[i * 3 + 1] = color.g
            colors[i * 3 + 2] = color.b
        }

        return { positions, colors }
    }, [])

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015
            pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.08) * 0.03
        }
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[particles.colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.015}
                vertexColors
                transparent
                opacity={0.4}
                sizeAttenuation
            />
        </points>
    )
}

export function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
                dpr={[1, 2]}
            >
                <ambientLight intensity={0.25} />
                <pointLight position={[5, 4, 5]} intensity={0.7} color="#3a7fc0" />
                <pointLight position={[-5, -3, 3]} intensity={0.35} color="#5a4ba0" />
                <pointLight position={[0, -5, 2]} intensity={0.2} color="#4a8f90" />
                <spotLight
                    position={[0, 5, 5]}
                    angle={0.3}
                    penumbra={1}
                    intensity={0.6}
                    color="#3a7fc0"
                />

                <RobotCore />
                <FloatingChips />
                <ParticleField />
            </Canvas>
        </div>
    )
}
