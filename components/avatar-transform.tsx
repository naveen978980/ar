"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Users, Camera, Share2, Download, Sparkles, Crown, Sword } from "lucide-react"

interface HistoricalFigure {
  id: string
  name: string
  period: string
  description: string
  image: string
  rarity: "common" | "rare" | "legendary"
  unlocked: boolean
}

const historicalFigures: HistoricalFigure[] = [
  {
    id: "1",
    name: "Ancient Warrior",
    period: "500 BCE",
    description: "A brave warrior who defended the temple complex",
    image: "/ancient-warrior-historical-figure.jpg",
    rarity: "common",
    unlocked: true,
  },
  {
    id: "2",
    name: "Royal Princess",
    period: "300 BCE",
    description: "A princess known for her wisdom and beauty",
    image: "/ancient-princess-royal-figure.jpg",
    rarity: "rare",
    unlocked: true,
  },
  {
    id: "3",
    name: "High Priest",
    period: "400 BCE",
    description: "The spiritual leader of the ancient temple",
    image: "/ancient-high-priest-spiritual-leader.jpg",
    rarity: "rare",
    unlocked: false,
  },
  {
    id: "4",
    name: "Legendary King",
    period: "600 BCE",
    description: "The most powerful ruler of the ancient kingdom",
    image: "/ancient-king-legendary-ruler.jpg",
    rarity: "legendary",
    unlocked: false,
  },
]

export function AvatarTransform() {
  const [selectedFigure, setSelectedFigure] = useState<HistoricalFigure | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [transformedImage, setTransformedImage] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const startFaceScan = async () => {
    setIsScanning(true)
    setScanProgress(0)

    // Simulate face scanning progress
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsScanning(false)
          // Simulate transformation result
          setTransformedImage("/face-transformed-into-historical-figure-avatar.jpg")
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Request camera access (simulated)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.log("Camera access not available in demo")
    }
  }

  const shareTransformation = () => {
    // Simulate social media sharing
    alert("Sharing to social media! (Demo)")
  }

  const downloadAvatar = () => {
    // Simulate download
    alert("Avatar downloaded! (Demo)")
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-500"
      case "rare":
        return "bg-blue-500"
      case "legendary":
        return "bg-purple-500"
      default:
        return "bg-gray-500"
    }
  }

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case "common":
        return <Users className="w-4 h-4" />
      case "rare":
        return <Crown className="w-4 h-4" />
      case "legendary":
        return <Sword className="w-4 h-4" />
      default:
        return <Users className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Avatar Transform Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Your Face in History
          </CardTitle>
          <CardDescription>Scan your face and transform into historical figures from heritage sites</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Camera/Scan Section */}
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                {transformedImage ? (
                  <img
                    src={transformedImage || "/placeholder.svg"}
                    alt="Transformed avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <video ref={videoRef} autoPlay muted className="w-full h-full object-cover hidden" />
                    <Camera className="w-16 h-16 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">
                      {isScanning ? "Scanning face..." : "Camera preview will appear here"}
                    </p>
                  </div>
                )}
              </div>

              {isScanning && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Scanning progress</span>
                    <span>{scanProgress}%</span>
                  </div>
                  <Progress value={scanProgress} className="w-full" />
                </div>
              )}

              <div className="flex gap-2">
                <Button
                  onClick={startFaceScan}
                  disabled={isScanning || !selectedFigure}
                  className="flex-1 flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  {isScanning ? "Scanning..." : "Start Face Scan"}
                </Button>
                {transformedImage && (
                  <>
                    <Button
                      variant="outline"
                      onClick={shareTransformation}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </Button>
                    <Button
                      variant="outline"
                      onClick={downloadAvatar}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Download className="w-4 h-4" />
                      Save
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Selected Figure Info */}
            <div className="space-y-4">
              {selectedFigure ? (
                <div className="space-y-4">
                  <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                    <img
                      src={selectedFigure.image || "/placeholder.svg"}
                      alt={selectedFigure.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{selectedFigure.name}</h3>
                      <Badge className={`${getRarityColor(selectedFigure.rarity)} text-white flex items-center gap-1`}>
                        {getRarityIcon(selectedFigure.rarity)}
                        {selectedFigure.rarity}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{selectedFigure.period}</p>
                    <p className="text-sm">{selectedFigure.description}</p>
                  </div>
                </div>
              ) : (
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 text-muted-foreground mb-4 mx-auto" />
                    <p className="text-muted-foreground">Select a historical figure below</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Historical Figures Gallery */}
      <Card>
        <CardHeader>
          <CardTitle>Historical Figures Collection</CardTitle>
          <CardDescription>Unlock new figures by visiting heritage sites and completing quests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {historicalFigures.map((figure) => (
              <div
                key={figure.id}
                className={`relative cursor-pointer rounded-lg overflow-hidden transition-all ${
                  selectedFigure?.id === figure.id ? "ring-2 ring-primary" : "hover:scale-105"
                } ${!figure.unlocked ? "opacity-50" : ""}`}
                onClick={() => figure.unlocked && setSelectedFigure(figure)}
              >
                <div className="aspect-square">
                  <img
                    src={figure.image || "/placeholder.svg"}
                    alt={figure.name}
                    className="w-full h-full object-cover"
                  />
                  {!figure.unlocked && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Crown className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-xs">Locked</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-card">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm truncate">{figure.name}</h4>
                    <Badge size="sm" className={`${getRarityColor(figure.rarity)} text-white text-xs`}>
                      {getRarityIcon(figure.rarity)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{figure.period}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How Avatar Transformation Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              1
            </Badge>
            <div>
              <p className="font-medium">Select Historical Figure</p>
              <p className="text-sm text-muted-foreground">Choose from unlocked figures in your collection</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              2
            </Badge>
            <div>
              <p className="font-medium">Scan Your Face</p>
              <p className="text-sm text-muted-foreground">Use the camera to capture your facial features</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Badge variant="outline" className="mt-1">
              3
            </Badge>
            <div>
              <p className="font-medium">Share & Save</p>
              <p className="text-sm text-muted-foreground">
                Share your transformation on social media or save to your device
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
