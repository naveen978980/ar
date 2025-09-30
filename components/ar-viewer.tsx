"use client"

import { useState, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Text, Box, Sphere } from "@react-three/drei"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Camera, Volume2, VolumeX } from "lucide-react"
import type * as THREE from "three"

// 3D Heritage Site Component
function HeritageSite({ isHistorical = false, position = [0, 0, 0] }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group position={position}>
      {/* Main structure */}
      <Box ref={meshRef} args={[2, 3, 2]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color={isHistorical ? "#8B4513" : "#D2B48C"} roughness={0.8} />
      </Box>

      {/* Roof */}
      <Box args={[2.5, 0.5, 2.5]} position={[0, 3.25, 0]}>
        <meshStandardMaterial color={isHistorical ? "#654321" : "#A0522D"} roughness={0.9} />
      </Box>

      {/* Historical elements */}
      {isHistorical && (
        <>
          <Sphere args={[0.1]} position={[-0.8, 2, 1.1]}>
            <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} />
          </Sphere>
          <Sphere args={[0.1]} position={[0.8, 2, 1.1]}>
            <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.3} />
          </Sphere>
        </>
      )}

      {/* Site label */}
      <Text
        position={[0, 4, 0]}
        fontSize={0.3}
        color={isHistorical ? "#8B4513" : "#059669"}
        anchorX="center"
        anchorY="middle"
      >
        {isHistorical ? "Ancient Temple (500 BCE)" : "Heritage Site (Present)"}
      </Text>
    </group>
  )
}

// Folk Tale Animation Component
function FolkTaleAnimation({ isActive = false }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current && isActive) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  if (!isActive) return null

  return (
    <group ref={groupRef} position={[3, 2, 0]}>
      <Sphere args={[0.3]}>
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.5} transparent opacity={0.8} />
      </Sphere>
      <Text position={[0, 0.8, 0]} fontSize={0.2} color="#059669" anchorX="center" anchorY="middle">
        Folk Tale Spirit
      </Text>
    </group>
  )
}

export function ARViewer() {
  const [isHistoricalMode, setIsHistoricalMode] = useState(false)
  const [isFolkTaleActive, setIsFolkTaleActive] = useState(false)
  const [isAudioEnabled, setIsAudioEnabled] = useState(true)
  const [isARActive, setIsARActive] = useState(false)

  const toggleHistoricalMode = () => {
    setIsHistoricalMode(!isHistoricalMode)
  }

  const triggerFolkTale = () => {
    setIsFolkTaleActive(true)
    setTimeout(() => setIsFolkTaleActive(false), 5000)
  }

  return (
    <div className="space-y-6">
      {/* AR Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            AR Heritage Viewer
          </CardTitle>
          <CardDescription>
            Experience heritage sites through augmented reality with historical model toggling
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <Switch id="historical-mode" checked={isHistoricalMode} onCheckedChange={toggleHistoricalMode} />
              <label htmlFor="historical-mode" className="text-sm font-medium">
                Historical Mode
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="ar-active" checked={isARActive} onCheckedChange={setIsARActive} />
              <label htmlFor="ar-active" className="text-sm font-medium">
                AR Active
              </label>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={triggerFolkTale}
              className="flex items-center gap-2 bg-transparent"
            >
              <Volume2 className="w-4 h-4" />
              Trigger Folk Tale
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAudioEnabled(!isAudioEnabled)}
              className="flex items-center gap-2"
            >
              {isAudioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              Audio
            </Button>
          </div>

          <div className="flex gap-2">
            <Badge variant={isHistoricalMode ? "default" : "secondary"}>
              {isHistoricalMode ? "Historical View" : "Present View"}
            </Badge>
            <Badge variant={isARActive ? "default" : "outline"}>{isARActive ? "AR Active" : "AR Inactive"}</Badge>
            {isFolkTaleActive && (
              <Badge variant="secondary" className="animate-pulse">
                Folk Tale Playing
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 3D AR Viewer */}
      <Card>
        <CardContent className="p-0">
          <div className="h-96 w-full bg-gradient-to-b from-sky-200 to-green-200 rounded-lg overflow-hidden">
            <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1} />

              {/* Heritage Site */}
              <HeritageSite isHistorical={isHistoricalMode} />

              {/* Folk Tale Animation */}
              <FolkTaleAnimation isActive={isFolkTaleActive} />

              {/* Ground */}
              <Box args={[10, 0.1, 10]} position={[0, -0.05, 0]}>
                <meshStandardMaterial color="#90EE90" />
              </Box>

              <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
            </Canvas>
          </div>
        </CardContent>
      </Card>

      {/* AR Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How to Use AR Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              1
            </Badge>
            <div>
              <p className="font-medium">Toggle Historical Mode</p>
              <p className="text-sm text-muted-foreground">
                Switch between past and present 3D models of heritage sites
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              2
            </Badge>
            <div>
              <p className="font-medium">Trigger Folk Tales</p>
              <p className="text-sm text-muted-foreground">
                Point at heritage sites to activate animations and narration
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              3
            </Badge>
            <div>
              <p className="font-medium">Interactive Controls</p>
              <p className="text-sm text-muted-foreground">Use mouse to rotate, zoom, and explore the 3D environment</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
