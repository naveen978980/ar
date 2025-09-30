"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Calendar, Music, Sparkles, Play, Pause, Volume2, VolumeX } from "lucide-react"

interface Festival {
  id: string
  name: string
  period: string
  description: string
  duration: string
  participants: number
  image: string
  music: string
  dances: string[]
  decorations: string[]
  significance: string
  unlocked: boolean
}

const festivals: Festival[] = [
  {
    id: "1",
    name: "Rath Yatra (Jagannath Chariot Festival)",
    period: "12th Century CE - Present",
    description:
      "The grand chariot festival of Lord Jagannath, Balabhadra, and Subhadra, celebrated with massive wooden chariots and millions of devotees",
    duration: "9 days",
    participants: 1000000,
    image: "https://ddnews.gov.in/wp-content/uploads/2025/06/GuanbGzbAAA5K5F-scaled.jpg",
    music: "Traditional Odia bhajans, mridanga drums, and kartal cymbals",
    dances: ["Gotipua Dance", "Odissi Classical Dance", "Chhau Folk Dance"],
    decorations: ["Massive wooden chariots", "Flower garlands", "Sacred flags", "Rangoli patterns"],
    significance: "Journey of Lord Jagannath to his aunt's temple, symbolizing divine love and devotion",
    unlocked: true,
  },
  
]

export function FestivalRecreation() {
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(festivals[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [festivalProgress, setFestivalProgress] = useState(0)
  const [musicVolume, setMusicVolume] = useState([70])
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    console.log("[v0] FestivalRecreation component mounted")
    console.log("[v0] Available festivals:", festivals.length)
    console.log("[v0] Selected festival:", selectedFestival?.name)
  }, [])

  useEffect(() => {
    console.log("[v0] Festival playing state changed:", isPlaying)
    console.log("[v0] Festival progress:", festivalProgress)
  }, [isPlaying, festivalProgress])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && selectedFestival) {
      console.log("[v0] Starting festival progress interval")
      interval = setInterval(() => {
        setFestivalProgress((prev) => {
          const newProgress = prev >= 100 ? 0 : prev + 2
          if (prev >= 100) {
            console.log("[v0] Festival completed, stopping playback")
            setIsPlaying(false)
          }
          return newProgress
        })
      }, 200)
    }
    return () => {
      if (interval) {
        console.log("[v0] Clearing festival progress interval")
        clearInterval(interval)
      }
    }
  }, [isPlaying, selectedFestival])

  const startFestival = () => {
    console.log("[v0] Starting festival:", selectedFestival?.name)
    setIsPlaying(true)
    setFestivalProgress(0)
  }

  const pauseFestival = () => {
    console.log("[v0] Pausing festival")
    setIsPlaying(false)
  }

  const resetFestival = () => {
    console.log("[v0] Resetting festival")
    setIsPlaying(false)
    setFestivalProgress(0)
  }

  return (
    <div className="space-y-6">
      {/* Debug Info Panel */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="p-4">
          <div className="text-sm space-y-1">
            <p>
              <strong>Debug Info:</strong>
            </p>
            <p>Selected Festival: {selectedFestival?.name || "None"}</p>
            <p>Is Playing: {isPlaying ? "Yes" : "No"}</p>
            <p>Progress: {festivalProgress}%</p>
          </div>
        </CardContent>
      </Card>

      {/* Festival Recreation Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Odisha Festival Recreation
          </CardTitle>
          <CardDescription>
            Experience authentic Odishan festivals recreated with traditional music, dance, and cultural information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {festivals.map((festival) => (
              <div
                key={festival.id}
                className={`cursor-pointer rounded-lg overflow-hidden transition-all ${
                  selectedFestival?.id === festival.id ? "ring-2 ring-primary" : "hover:scale-105"
                } ${!festival.unlocked ? "opacity-50" : ""}`}
                onClick={() => {
                  if (festival.unlocked) {
                    console.log("[v0] Selecting festival:", festival.name)
                    setSelectedFestival(festival)
                  } else {
                    console.log("[v0] Festival locked:", festival.name)
                  }
                }}
              >
                <div className="aspect-square relative">
                  <img
                    src={festival.image || "/placeholder.svg?height=200&width=200&query=ancient festival"}
                    alt={festival.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.log("[v0] Image failed to load:", festival.image)
                      e.currentTarget.src = "/ancient-festival.jpg"
                    }}
                  />
                  {!festival.unlocked && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Calendar className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-xs">Locked</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-card">
                  <h4 className="font-medium text-sm truncate">{festival.name}</h4>
                  <p className="text-xs text-muted-foreground">{festival.period}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected Festival Details */}
      {selectedFestival && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Festival Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                {selectedFestival.name}
              </CardTitle>
              <CardDescription>{selectedFestival.period}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{selectedFestival.description}</p>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Duration:</span>
                  <p className="text-muted-foreground">{selectedFestival.duration}</p>
                </div>
                <div>
                  <span className="font-medium">Participants:</span>
                  <p className="text-muted-foreground">{selectedFestival.participants} people</p>
                </div>
              </div>

              <div>
                <span className="font-medium">Music & Instruments:</span>
                <p className="text-sm text-muted-foreground">{selectedFestival.music}</p>
              </div>

              <div>
                <span className="font-medium">Traditional Dances:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedFestival.dances.map((dance, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {dance}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-medium">Decorations:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedFestival.decorations.map((decoration, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {decoration}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-medium">Cultural Significance:</span>
                <p className="text-sm text-muted-foreground">{selectedFestival.significance}</p>
              </div>
            </CardContent>
          </Card>

          {/* Festival Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5" />
                Festival Experience
              </CardTitle>
              <CardDescription>Control the festival recreation and immerse yourself in the celebration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Controls */}
              <div className="flex items-center gap-4">
                <Button
                  onClick={isPlaying ? pauseFestival : startFestival}
                  className="flex items-center gap-2"
                  disabled={!selectedFestival.unlocked}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? "Pause" : "Start"} Festival
                </Button>
                <Button variant="outline" onClick={resetFestival} size="sm">
                  Reset
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsMuted(!isMuted)}
                  className="flex items-center gap-2"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
              </div>

              {/* Progress */}
              {isPlaying && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Festival Progress</span>
                    <span>{festivalProgress}%</span>
                  </div>
                  <Progress value={festivalProgress} className="w-full" />
                </div>
              )}

              {/* Volume Control */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Music Volume</label>
                <Slider
                  value={musicVolume}
                  onValueChange={setMusicVolume}
                  max={100}
                  step={1}
                  className="w-full"
                  disabled={isMuted}
                />
              </div>

              {/* Festival Image Display */}
              <div className="mt-4">
                <div className="aspect-video w-full bg-gradient-to-b from-purple-200 to-orange-200 rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={selectedFestival.image || "/placeholder.svg?height=300&width=400&query=ancient festival"}
                    alt={selectedFestival.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/ancient-festival.jpg"
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Festival Status */}
      {isPlaying && selectedFestival && (
        <Card className="border-primary">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                <span className="font-medium">Festival in Progress</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>♪ {selectedFestival.music}</span>
                <span>👥 {selectedFestival.participants} participants</span>
                <span>🎭 {selectedFestival.dances.length} dances</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
