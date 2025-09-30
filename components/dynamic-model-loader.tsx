"use client"

import { useState, useRef, Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Html, Text } from "@react-three/drei"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Download, Upload, RotateCcw, ZoomIn, ZoomOut, Layers, Palette, Settings } from "lucide-react"
import type * as THREE from "three"

interface Model3D {
  id: string
  name: string
  description: string
  category: "architecture" | "artifacts" | "characters" | "environments"
  period: string
  size: string
  complexity: "low" | "medium" | "high"
  url: string
  thumbnail: string
  loadTime: number
  polygonCount: number
  textureSize: string
  available: boolean
}

interface LoadingState {
  isLoading: boolean
  progress: number
  error: string | null
}

const available3DModels: Model3D[] = [
  {
    id: "1",
    name: "Ancient Temple Complex",
    description: "Detailed reconstruction of the main temple with intricate carvings and architectural details",
    category: "architecture",
    period: "500 BCE - 200 CE",
    size: "15.2 MB",
    complexity: "high",
    url: "/models/temple-complex.glb",
    thumbnail: "/ancient-temple-complex-stone-carvings.jpg",
    loadTime: 8,
    polygonCount: 125000,
    textureSize: "4K",
    available: true,
  },
  {
    id: "2",
    name: "Royal Palace Ruins",
    description: "Partially reconstructed palace showing both current ruins and historical appearance",
    category: "architecture",
    period: "300 BCE - 400 CE",
    size: "12.8 MB",
    complexity: "high",
    url: "/models/royal-palace.glb",
    thumbnail: "/royal-palace-ruins-ancient-architecture.jpg",
    loadTime: 6,
    polygonCount: 98000,
    textureSize: "2K",
    available: true,
  },
  {
    id: "3",
    name: "Ancient Pottery Collection",
    description: "Set of authentic pottery pieces with detailed textures and historical accuracy",
    category: "artifacts",
    period: "600 BCE - Present",
    size: "3.2 MB",
    complexity: "medium",
    url: "/models/pottery-collection.glb",
    thumbnail: "/ancient-pottery-replica-handcrafted.jpg",
    loadTime: 2,
    polygonCount: 25000,
    textureSize: "1K",
    available: true,
  },
  {
    id: "4",
    name: "Historical Character - Priest",
    description: "Detailed character model of an ancient priest with traditional robes and accessories",
    category: "characters",
    period: "400 BCE - 200 CE",
    size: "8.5 MB",
    complexity: "medium",
    url: "/models/ancient-priest.glb",
    thumbnail: "/ancient-priest-character.jpg",
    loadTime: 4,
    polygonCount: 45000,
    textureSize: "2K",
    available: true,
  },
  {
    id: "5",
    name: "Sacred Grove Environment",
    description: "Complete environmental scene with ancient trees, stone circles, and mystical atmosphere",
    category: "environments",
    period: "Timeless",
    size: "22.1 MB",
    complexity: "high",
    url: "/models/sacred-grove.glb",
    thumbnail: "/sacred-grove-ancient-trees-mystical-forest.jpg",
    loadTime: 12,
    polygonCount: 180000,
    textureSize: "4K",
    available: false,
  },
  {
    id: "6",
    name: "Merchant Quarter Scene",
    description: "Bustling ancient marketplace with stalls, goods, and architectural elements",
    category: "environments",
    period: "200 BCE - 300 CE",
    size: "18.7 MB",
    complexity: "high",
    url: "/models/merchant-quarter.glb",
    thumbnail: "/ancient-merchant-quarter-marketplace-traditional-c.jpg",
    loadTime: 10,
    polygonCount: 156000,
    textureSize: "4K",
    available: false,
  },
]

// Fallback 3D Model Component
function FallbackModel({ name, category }: { name: string; category: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  const getModelGeometry = () => {
    switch (category) {
      case "architecture":
        return <boxGeometry args={[2, 3, 2]} />
      case "artifacts":
        return <cylinderGeometry args={[0.5, 0.8, 1.5, 8]} />
      case "characters":
        return <capsuleGeometry args={[0.5, 1.5]} />
      case "environments":
        return <sphereGeometry args={[2, 16, 16]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  const getModelColor = () => {
    switch (category) {
      case "architecture":
        return "#8B7355"
      case "artifacts":
        return "#CD853F"
      case "characters":
        return "#DEB887"
      case "environments":
        return "#228B22"
      default:
        return "#696969"
    }
  }

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      {getModelGeometry()}
      <meshStandardMaterial color={getModelColor()} />
      <Text position={[0, -2, 0]} fontSize={0.3} color="#059669" anchorX="center" anchorY="middle">
        {name}
      </Text>
    </mesh>
  )
}

// Loading Component
function LoadingSpinner({ progress }: { progress: number }) {
  return (
    <Html center>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <div className="flex items-center gap-3">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600"></div>
          <div>
            <p className="text-sm font-medium">Loading 3D Model...</p>
            <Progress value={progress} className="w-32 h-2 mt-1" />
          </div>
        </div>
      </div>
    </Html>
  )
}

// Model Viewer Component
function ModelViewer({
  model,
  loadingState,
  setLoadingState,
}: {
  model: Model3D
  loadingState: LoadingState
  setLoadingState: (state: LoadingState) => void
}) {
  return (
    <Suspense fallback={<LoadingSpinner progress={loadingState.progress} />}>
      <FallbackModel name={model.name} category={model.category} />
    </Suspense>
  )
}

export function DynamicModelLoader() {
  const [selectedModel, setSelectedModel] = useState<Model3D | null>(available3DModels[0])
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    progress: 0,
    error: null,
  })
  const [viewerSettings, setViewerSettings] = useState({
    wireframe: false,
    showTextures: true,
    lighting: [50],
    rotationSpeed: [1],
    zoom: [1],
  })

  const filteredModels = available3DModels.filter((model) => {
    return selectedCategory === "all" || model.category === selectedCategory
  })

  const loadModel = async (model: Model3D) => {
    if (!model.available) return

    setLoadingState({ isLoading: true, progress: 0, error: null })
    setSelectedModel(model)

    // Simulate loading progress
    const loadingInterval = setInterval(() => {
      setLoadingState((prev) => {
        const newProgress = prev.progress + 100 / model.loadTime
        if (newProgress >= 100) {
          clearInterval(loadingInterval)
          return { isLoading: false, progress: 100, error: null }
        }
        return { ...prev, progress: newProgress }
      })
    }, 1000)
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const resetCamera = () => {
    setViewerSettings((prev) => ({ ...prev, zoom: [1] }))
  }

  return (
    <div className="space-y-6">
      {/* Model Loader Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="w-5 h-5" />
            Dynamic 3D Model Library
          </CardTitle>
          <CardDescription>
            Load and explore detailed 3D models of heritage sites, artifacts, and historical elements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="architecture">Architecture</SelectItem>
                <SelectItem value="artifacts">Artifacts</SelectItem>
                <SelectItem value="characters">Characters</SelectItem>
                <SelectItem value="environments">Environments</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={resetCamera}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset View
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Model Library */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Model Library</CardTitle>
            <CardDescription>Select a 3D model to load and explore</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredModels.map((model) => (
              <div
                key={model.id}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  selectedModel?.id === model.id ? "border-emerald-500 bg-emerald-50" : "hover:border-gray-300"
                } ${!model.available ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => model.available && loadModel(model)}
              >
                <div className="flex gap-3">
                  <img
                    src={model.thumbnail || "/placeholder.svg"}
                    alt={model.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1 space-y-1">
                    <h4 className="font-medium text-sm line-clamp-1">{model.name}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{model.description}</p>
                    <div className="flex items-center gap-2">
                      <Badge className={getComplexityColor(model.complexity)} variant="outline">
                        {model.complexity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{model.size}</span>
                    </div>
                    {!model.available && (
                      <Badge variant="secondary" className="text-xs">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 3D Viewer */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selectedModel ? selectedModel.name : "Select a Model"}</span>
              {loadingState.isLoading && (
                <Badge variant="outline" className="animate-pulse">
                  Loading... {Math.round(loadingState.progress)}%
                </Badge>
              )}
            </CardTitle>
            {selectedModel && (
              <CardDescription>
                {selectedModel.period} • {selectedModel.polygonCount.toLocaleString()} polygons •{" "}
                {selectedModel.textureSize} textures
              </CardDescription>
            )}
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-96 w-full bg-gradient-to-b from-blue-50 to-green-50 rounded-lg overflow-hidden">
              {selectedModel ? (
                <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
                  <ambientLight intensity={0.4 * (viewerSettings.lighting[0] / 50)} />
                  <directionalLight position={[10, 10, 5]} intensity={0.8 * (viewerSettings.lighting[0] / 50)} />
                  <pointLight position={[-10, -10, -5]} intensity={0.3 * (viewerSettings.lighting[0] / 50)} />

                  <ModelViewer model={selectedModel} loadingState={loadingState} setLoadingState={setLoadingState} />

                  <OrbitControls
                    enablePan={true}
                    enableZoom={true}
                    enableRotate={true}
                    autoRotate={viewerSettings.rotationSpeed[0] > 0}
                    autoRotateSpeed={viewerSettings.rotationSpeed[0]}
                  />
                </Canvas>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Select a 3D model from the library to begin</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Viewer Controls */}
      {selectedModel && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Viewer Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Lighting Control */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Lighting Intensity</label>
                <Slider
                  value={viewerSettings.lighting}
                  onValueChange={(value) => setViewerSettings((prev) => ({ ...prev, lighting: value }))}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground">{viewerSettings.lighting[0]}%</div>
              </div>

              {/* Rotation Speed */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Auto Rotation Speed</label>
                <Slider
                  value={viewerSettings.rotationSpeed}
                  onValueChange={(value) => setViewerSettings((prev) => ({ ...prev, rotationSpeed: value }))}
                  max={5}
                  step={0.1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground">
                  {viewerSettings.rotationSpeed[0] === 0 ? "Off" : `${viewerSettings.rotationSpeed[0]}x`}
                </div>
              </div>

              {/* Model Info */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Model Information</label>
                <div className="text-xs space-y-1">
                  <div>Polygons: {selectedModel.polygonCount.toLocaleString()}</div>
                  <div>File Size: {selectedModel.size}</div>
                  <div>Load Time: ~{selectedModel.loadTime}s</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" size="sm">
                <ZoomIn className="w-4 h-4 mr-2" />
                Zoom In
              </Button>
              <Button variant="outline" size="sm">
                <ZoomOut className="w-4 h-4 mr-2" />
                Zoom Out
              </Button>
              <Button variant="outline" size="sm">
                <Palette className="w-4 h-4 mr-2" />
                Materials
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Loading Progress */}
      {loadingState.isLoading && (
        <Card className="border-emerald-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>Loading {selectedModel?.name}...</span>
                  <span>{Math.round(loadingState.progress)}%</span>
                </div>
                <Progress value={loadingState.progress} className="w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
