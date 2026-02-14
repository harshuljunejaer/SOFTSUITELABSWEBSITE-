"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial } from "@react-three/drei"
import * as THREE from "three"

/* ========== AI CHIP WIDGET ========== */
function AIChipModel() {
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.6
            groupRef.current.position.y = Math.sin(t * 0.8) * 0.1
        }
    })

    return (
        <group ref={groupRef}>
            {/* Main chip body */}
            <mesh>
                <boxGeometry args={[1.6, 0.2, 1.6]} />
                <meshStandardMaterial
                    color="#0d1117"
                    metalness={0.95}
                    roughness={0.15}
                    envMapIntensity={1.5}
                />
            </mesh>
            {/* Chip die */}
            <mesh position={[0, 0.11, 0]}>
                <boxGeometry args={[0.9, 0.05, 0.9]} />
                <meshStandardMaterial
                    color="#3b9eff"
                    emissive="#3b9eff"
                    emissiveIntensity={0.5}
                    metalness={0.8}
                    roughness={0.2}
                />
            </mesh>
            {/* Circuit traces on die */}
            {[0.2, 0, -0.2].map((z, i) => (
                <mesh key={`trace-h-${i}`} position={[0, 0.14, z]}>
                    <boxGeometry args={[0.7, 0.01, 0.02]} />
                    <meshStandardMaterial color="#3b9eff" emissive="#3b9eff" emissiveIntensity={1} />
                </mesh>
            ))}
            {[0.2, 0, -0.2].map((x, i) => (
                <mesh key={`trace-v-${i}`} position={[x, 0.14, 0]}>
                    <boxGeometry args={[0.02, 0.01, 0.7]} />
                    <meshStandardMaterial color="#3b9eff" emissive="#3b9eff" emissiveIntensity={1} />
                </mesh>
            ))}
            {/* Pins - all 4 sides */}
            {Array.from({ length: 8 }).map((_, i) => {
                const pos = -0.7 + (i * 0.2)
                return (
                    <group key={`pins-${i}`}>
                        <mesh position={[pos, -0.05, 0.9]} scale={[0.06, 0.06, 0.2]}>
                            <boxGeometry />
                            <meshStandardMaterial color="#888" metalness={0.95} roughness={0.1} />
                        </mesh>
                        <mesh position={[pos, -0.05, -0.9]} scale={[0.06, 0.06, 0.2]}>
                            <boxGeometry />
                            <meshStandardMaterial color="#888" metalness={0.95} roughness={0.1} />
                        </mesh>
                        <mesh position={[0.9, -0.05, pos]} scale={[0.2, 0.06, 0.06]}>
                            <boxGeometry />
                            <meshStandardMaterial color="#888" metalness={0.95} roughness={0.1} />
                        </mesh>
                        <mesh position={[-0.9, -0.05, pos]} scale={[0.2, 0.06, 0.06]}>
                            <boxGeometry />
                            <meshStandardMaterial color="#888" metalness={0.95} roughness={0.1} />
                        </mesh>
                    </group>
                )
            })}
            {/* Glowing center dot */}
            <mesh position={[0, 0.16, 0]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial color="#3b9eff" emissive="#3b9eff" emissiveIntensity={3} />
            </mesh>
        </group>
    )
}

/* ========== ROBOT WIDGET ========== */
function RobotModel() {
    const groupRef = useRef<THREE.Group>(null)
    const armRef = useRef<THREE.Group>(null)

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.5
            groupRef.current.position.y = Math.sin(t * 0.7) * 0.08
        }
        if (armRef.current) {
            armRef.current.rotation.z = Math.sin(t * 1.5) * 0.3
        }
    })

    return (
        <group ref={groupRef} scale={0.9}>
            {/* Robot head */}
            <mesh position={[0, 0.8, 0]}>
                <boxGeometry args={[0.8, 0.6, 0.7]} />
                <meshStandardMaterial color="#1a1a25" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Eyes */}
            <mesh position={[-0.18, 0.88, 0.36]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#6d5bfa" emissive="#6d5bfa" emissiveIntensity={2} />
            </mesh>
            <mesh position={[0.18, 0.88, 0.36]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#6d5bfa" emissive="#6d5bfa" emissiveIntensity={2} />
            </mesh>
            {/* Visor */}
            <mesh position={[0, 0.85, 0.36]}>
                <boxGeometry args={[0.65, 0.15, 0.02]} />
                <meshStandardMaterial color="#6d5bfa" emissive="#6d5bfa" emissiveIntensity={0.5} transparent opacity={0.3} />
            </mesh>
            {/* Antenna */}
            <mesh position={[0, 1.15, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 0.2]} />
                <meshStandardMaterial color="#555" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 1.28, 0]}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial color="#c850a0" emissive="#c850a0" emissiveIntensity={2} />
            </mesh>
            {/* Body */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[1, 0.8, 0.6]} />
                <meshStandardMaterial color="#12121a" metalness={0.85} roughness={0.25} />
            </mesh>
            {/* Chest light */}
            <mesh position={[0, 0.2, 0.31]}>
                <circleGeometry args={[0.12, 32]} />
                <meshStandardMaterial color="#3b9eff" emissive="#3b9eff" emissiveIntensity={2} />
            </mesh>
            {/* Arm */}
            <group ref={armRef} position={[0.65, 0.2, 0]}>
                <mesh position={[0.25, 0, 0]}>
                    <boxGeometry args={[0.5, 0.2, 0.2]} />
                    <meshStandardMaterial color="#1a1a25" metalness={0.9} roughness={0.2} />
                </mesh>
                {/* Hand */}
                <mesh position={[0.55, 0, 0]}>
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color="#3dc89b" emissive="#3dc89b" emissiveIntensity={0.5} metalness={0.8} roughness={0.3} />
                </mesh>
            </group>
            {/* Left arm */}
            <group position={[-0.65, 0.2, 0]}>
                <mesh position={[-0.25, 0, 0]}>
                    <boxGeometry args={[0.5, 0.2, 0.2]} />
                    <meshStandardMaterial color="#1a1a25" metalness={0.9} roughness={0.2} />
                </mesh>
                <mesh position={[-0.55, 0, 0]}>
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color="#3dc89b" emissive="#3dc89b" emissiveIntensity={0.5} metalness={0.8} roughness={0.3} />
                </mesh>
            </group>
            {/* Base */}
            <mesh position={[0, -0.4, 0]}>
                <cylinderGeometry args={[0.5, 0.6, 0.2, 16]} />
                <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
            </mesh>
        </group>
    )
}

/* ========== IOT GLOBE WIDGET ========== */
function IoTGlobeModel() {
    const groupRef = useRef<THREE.Group>(null)
    const nodesRef = useRef<THREE.Group>(null)

    const connectionNodes = useMemo(() => {
        const nodes = []
        for (let i = 0; i < 20; i++) {
            const phi = Math.acos(2 * Math.random() - 1)
            const theta = Math.random() * Math.PI * 2
            const r = 0.85
            nodes.push({
                position: [
                    r * Math.sin(phi) * Math.cos(theta),
                    r * Math.sin(phi) * Math.sin(theta),
                    r * Math.cos(phi),
                ] as [number, number, number],
                color: ["#3dc89b", "#3b9eff", "#6d5bfa"][i % 3],
            })
        }
        return nodes
    }, [])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()
        if (groupRef.current) {
            groupRef.current.rotation.y = t * 0.3
            groupRef.current.position.y = Math.sin(t * 0.6) * 0.1
        }
    })

    return (
        <group ref={groupRef}>
            {/* Globe wireframe */}
            <mesh>
                <sphereGeometry args={[0.8, 24, 24]} />
                <meshStandardMaterial
                    color="#3dc89b"
                    emissive="#3dc89b"
                    emissiveIntensity={0.15}
                    wireframe
                    transparent
                    opacity={0.3}
                />
            </mesh>
            {/* Inner solid globe */}
            <mesh>
                <sphereGeometry args={[0.75, 32, 32]} />
                <MeshDistortMaterial
                    color="#0a1a10"
                    emissive="#3dc89b"
                    emissiveIntensity={0.05}
                    metalness={0.7}
                    roughness={0.4}
                    distort={0.1}
                    speed={2}
                    transparent
                    opacity={0.5}
                />
            </mesh>
            {/* Connection nodes */}
            <group ref={nodesRef}>
                {connectionNodes.map((node, i) => (
                    <mesh key={i} position={node.position}>
                        <sphereGeometry args={[0.04, 8, 8]} />
                        <meshStandardMaterial
                            color={node.color}
                            emissive={node.color}
                            emissiveIntensity={3}
                        />
                    </mesh>
                ))}
            </group>
            {/* Orbital ring */}
            <mesh rotation={[Math.PI * 0.3, 0, 0]}>
                <torusGeometry args={[1.1, 0.01, 16, 100]} />
                <meshStandardMaterial
                    color="#3dc89b"
                    emissive="#3dc89b"
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.4}
                />
            </mesh>
            <mesh rotation={[Math.PI * 0.6, Math.PI * 0.3, 0]}>
                <torusGeometry args={[1.0, 0.008, 16, 100]} />
                <meshStandardMaterial
                    color="#3b9eff"
                    emissive="#3b9eff"
                    emissiveIntensity={0.6}
                    transparent
                    opacity={0.3}
                />
            </mesh>
        </group>
    )
}

/* ========== CANVAS WRAPPERS ========== */
function WidgetCanvas({ children }: { children: React.ReactNode }) {
    return (
        <Canvas
            camera={{ position: [0, 0, 3.5], fov: 40 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
            dpr={[1, 2]}
        >
            <ambientLight intensity={0.4} />
            <pointLight position={[3, 3, 3]} intensity={0.8} color="#3b9eff" />
            <pointLight position={[-3, -2, 2]} intensity={0.4} color="#6d5bfa" />
            {children}
        </Canvas>
    )
}

export function AIChipWidget() {
    return (
        <div className="h-[280px] w-full">
            <WidgetCanvas>
                <AIChipModel />
            </WidgetCanvas>
        </div>
    )
}

export function RobotWidget() {
    return (
        <div className="h-[280px] w-full">
            <WidgetCanvas>
                <RobotModel />
            </WidgetCanvas>
        </div>
    )
}

export function IoTGlobeWidget() {
    return (
        <div className="h-[280px] w-full">
            <WidgetCanvas>
                <IoTGlobeModel />
            </WidgetCanvas>
        </div>
    )
}

