"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Camera, Trophy, ShoppingBag, Clock, Users, Layers, Sparkles } from "lucide-react"
import { ARViewer } from "@/components/ar-viewer"
import { HeritageExplorer } from "@/components/heritage-explorer"
import { AvatarTransform } from "@/components/avatar-transform"
import { FestivalRecreation } from "@/components/festival-recreation"
import { GamificationSystem } from "@/components/gamification-system"
import { Marketplace } from "@/components/marketplace"
import { DynamicModelLoader } from "@/components/dynamic-model-loader"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("explore")
  const [userPoints, setUserPoints] = useState(850)
  const [visitedSites, setVisitedSites] = useState(3)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Heritage AR Explorer</h1>
                <p className="text-sm text-muted-foreground">Journey through time with immersive AR experiences</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="flex items-center gap-1 bg-emerald-100 text-emerald-800">
                <Trophy className="w-4 h-4" />
                {userPoints} XP
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {visitedSites}/8 sites
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-6">
            <TabsTrigger value="explore" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Explore</span>
            </TabsTrigger>
            <TabsTrigger value="ar" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">AR View</span>
            </TabsTrigger>
            <TabsTrigger value="avatar" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Avatar</span>
            </TabsTrigger>
            <TabsTrigger value="festivals" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Festivals</span>
            </TabsTrigger>
            <TabsTrigger value="models" className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">3D Models</span>
            </TabsTrigger>
            <TabsTrigger value="rewards" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">Rewards</span>
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Shop</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="explore" className="space-y-6">
            <HeritageExplorer />
          </TabsContent>

          <TabsContent value="ar" className="space-y-6">
            <ARViewer />
          </TabsContent>

          <TabsContent value="avatar" className="space-y-6">
            <AvatarTransform />
          </TabsContent>

          <TabsContent value="festivals" className="space-y-6">
            <FestivalRecreation />
          </TabsContent>

          <TabsContent value="models" className="space-y-6">
            <DynamicModelLoader />
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <GamificationSystem />
          </TabsContent>

          <TabsContent value="marketplace" className="space-y-6">
            <Marketplace />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t bg-muted/50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Heritage AR Explorer</h3>
              <p className="text-sm text-muted-foreground">
                Immersive AR experiences that bring cultural heritage to life through cutting-edge technology.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-3">Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>AR Heritage Sites</li>
                <li>Historical Avatars</li>
                <li>Festival Recreations</li>
                <li>3D Model Library</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Experience</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Gamified Learning</li>
                <li>Cultural Marketplace</li>
                <li>Social Sharing</li>
                <li>Achievement System</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3">Technology</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>WebXR & AR.js</li>
                <li>React Three Fiber</li>
                <li>Face Recognition</li>
                <li>Dynamic 3D Loading</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-6 pt-6 text-center text-sm text-muted-foreground">
            <p>© 2024 Heritage AR Explorer. Preserving culture through immersive technology.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
