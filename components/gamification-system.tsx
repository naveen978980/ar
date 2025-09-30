"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Trophy,
  Star,
  Target,
  Gift,
  Crown,
  Medal,
  Zap,
  Camera,
  MapPin,
  Users,
  Calendar,
  Sparkles,
  Award,
  TrendingUp,
} from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: "exploration" | "social" | "cultural" | "technical"
  points: number
  progress: number
  maxProgress: number
  unlocked: boolean
  rarity: "common" | "rare" | "epic" | "legendary"
  reward?: string
}

interface UserStats {
  totalPoints: number
  level: number
  sitesVisited: number
  festivalsExperienced: number
  avatarsCreated: number
  friendsConnected: number
  photosShared: number
  culturalKnowledge: number
}

interface LeaderboardEntry {
  id: string
  name: string
  avatar: string
  points: number
  level: number
  rank: number
  badge: string
}

interface Reward {
  id: string
  title: string
  description: string
  type: "avatar_item" | "site_unlock" | "special_effect" | "discount"
  cost: number
  category: string
  image: string
  unlocked: boolean
  owned: boolean
}

const achievements: Achievement[] = [
  {
    id: "1",
    title: "First Steps",
    description: "Visit your first heritage site",
    icon: "MapPin",
    category: "exploration",
    points: 100,
    progress: 1,
    maxProgress: 1,
    unlocked: true,
    rarity: "common",
    reward: "Explorer Badge",
  },
  {
    id: "2",
    title: "Time Traveler",
    description: "Experience 3 different historical periods",
    icon: "Calendar",
    category: "cultural",
    points: 250,
    progress: 2,
    maxProgress: 3,
    unlocked: false,
    rarity: "rare",
    reward: "Time Crystal",
  },
  {
    id: "3",
    title: "Festival Master",
    description: "Complete all available festival recreations",
    icon: "Sparkles",
    category: "cultural",
    points: 500,
    progress: 1,
    maxProgress: 4,
    unlocked: false,
    rarity: "epic",
    reward: "Festival Crown",
  },
  {
    id: "4",
    title: "Avatar Artist",
    description: "Create 5 different historical avatars",
    icon: "Users",
    category: "technical",
    points: 300,
    progress: 1,
    maxProgress: 5,
    unlocked: false,
    rarity: "rare",
    reward: "Artist Palette",
  },
  {
    id: "5",
    title: "Social Explorer",
    description: "Share 10 AR photos with friends",
    icon: "Camera",
    category: "social",
    points: 200,
    progress: 0,
    maxProgress: 10,
    unlocked: false,
    rarity: "common",
    reward: "Social Butterfly Badge",
  },
  {
    id: "6",
    title: "Heritage Guardian",
    description: "Visit all heritage sites in the app",
    icon: "Crown",
    category: "exploration",
    points: 1000,
    progress: 1,
    maxProgress: 8,
    unlocked: false,
    rarity: "legendary",
    reward: "Guardian's Crown",
  },
]

const userStats: UserStats = {
  totalPoints: 850,
  level: 5,
  sitesVisited: 3,
  festivalsExperienced: 2,
  avatarsCreated: 1,
  friendsConnected: 0,
  photosShared: 0,
  culturalKnowledge: 65,
}

const leaderboard: LeaderboardEntry[] = [
  {
    id: "1",
    name: "Alex Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 2450,
    level: 12,
    rank: 1,
    badge: "Heritage Master",
  },
  {
    id: "2",
    name: "Maria Rodriguez",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 2100,
    level: 10,
    rank: 2,
    badge: "Cultural Explorer",
  },
  {
    id: "3",
    name: "David Kim",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 1850,
    level: 9,
    rank: 3,
    badge: "Time Traveler",
  },
  {
    id: "4",
    name: "You",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 850,
    level: 5,
    rank: 47,
    badge: "Explorer",
  },
  {
    id: "5",
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    points: 720,
    level: 4,
    rank: 52,
    badge: "Novice",
  },
]

const rewards: Reward[] = [
  {
    id: "1",
    title: "Golden Compass",
    description: "Special navigation tool for your avatar",
    type: "avatar_item",
    cost: 500,
    category: "Tools",
    image: "/placeholder.svg?height=80&width=80",
    unlocked: true,
    owned: false,
  },
  {
    id: "2",
    title: "Ancient Robes",
    description: "Ceremonial clothing from the Classical period",
    type: "avatar_item",
    cost: 300,
    category: "Clothing",
    image: "/placeholder.svg?height=80&width=80",
    unlocked: true,
    owned: false,
  },
  {
    id: "3",
    title: "Mystic Aura",
    description: "Special visual effect for your avatar",
    type: "special_effect",
    cost: 750,
    category: "Effects",
    image: "/placeholder.svg?height=80&width=80",
    unlocked: false,
    owned: false,
  },
  {
    id: "4",
    title: "Hidden Temple Access",
    description: "Unlock the secret temple location",
    type: "site_unlock",
    cost: 1000,
    category: "Locations",
    image: "/placeholder.svg?height=80&width=80",
    unlocked: false,
    owned: false,
  },
]

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case "common":
      return "bg-gray-100 text-gray-800 border-gray-300"
    case "rare":
      return "bg-blue-100 text-blue-800 border-blue-300"
    case "epic":
      return "bg-purple-100 text-purple-800 border-purple-300"
    case "legendary":
      return "bg-yellow-100 text-yellow-800 border-yellow-300"
    default:
      return "bg-gray-100 text-gray-800 border-gray-300"
  }
}

const getIconComponent = (iconName: string) => {
  const icons = {
    MapPin,
    Calendar,
    Sparkles,
    Users,
    Camera,
    Crown,
    Trophy,
    Star,
    Target,
    Gift,
    Medal,
    Zap,
    Award,
  }
  const IconComponent = icons[iconName as keyof typeof icons] || MapPin
  return IconComponent
}

export function GamificationSystem() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [userLevel, setUserLevel] = useState(userStats.level)
  const [experiencePoints, setExperiencePoints] = useState(userStats.totalPoints)

  const experienceToNextLevel = userLevel * 200 - (experiencePoints % (userLevel * 200))
  const levelProgress = ((experiencePoints % (userLevel * 200)) / (userLevel * 200)) * 100

  const claimReward = (achievementId: string) => {
    // Simulate claiming reward
    console.log(`[v0] Claiming reward for achievement ${achievementId}`)
    const achievement = achievements.find((a) => a.id === achievementId)
    if (achievement) {
      setExperiencePoints((prev) => prev + achievement.points)
      achievement.unlocked = true
    }
  }

  const purchaseReward = (rewardId: string) => {
    const reward = rewards.find((r) => r.id === rewardId)
    if (reward && experiencePoints >= reward.cost) {
      setExperiencePoints((prev) => prev - reward.cost)
      reward.owned = true
      console.log(`[v0] Purchased reward: ${reward.title}`)
    }
  }

  return (
    <div className="space-y-6">
      {/* User Stats Overview */}
      <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-600" />
            Your Heritage Journey
          </CardTitle>
          <CardDescription>Track your progress and achievements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{experiencePoints}</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{userLevel}</div>
              <div className="text-sm text-muted-foreground">Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{userStats.sitesVisited}</div>
              <div className="text-sm text-muted-foreground">Sites Visited</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{userStats.festivalsExperienced}</div>
              <div className="text-sm text-muted-foreground">Festivals</div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>Level {userLevel} Progress</span>
              <span>{experienceToNextLevel} XP to next level</span>
            </div>
            <Progress value={levelProgress} className="w-full" />
          </div>
        </CardContent>
      </Card>

      {/* Main Gamification Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements
                  .filter((a) => a.unlocked)
                  .slice(0, 3)
                  .map((achievement) => {
                    const IconComponent = getIconComponent(achievement.icon)
                    return (
                      <div key={achievement.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{achievement.title}</h4>
                          <p className="text-xs text-muted-foreground">{achievement.description}</p>
                        </div>
                        <Badge className={getRarityColor(achievement.rarity)}>+{achievement.points} XP</Badge>
                      </div>
                    )
                  })}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Progress Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Cultural Knowledge</span>
                    <span>{userStats.culturalKnowledge}%</span>
                  </div>
                  <Progress value={userStats.culturalKnowledge} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Site Exploration</span>
                    <span>{Math.round((userStats.sitesVisited / 8) * 100)}%</span>
                  </div>
                  <Progress value={(userStats.sitesVisited / 8) * 100} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Festival Experience</span>
                    <span>{Math.round((userStats.festivalsExperienced / 4) * 100)}%</span>
                  </div>
                  <Progress value={(userStats.festivalsExperienced / 4) * 100} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement) => {
              const IconComponent = getIconComponent(achievement.icon)
              const progressPercentage = (achievement.progress / achievement.maxProgress) * 100

              return (
                <Card key={achievement.id} className={achievement.unlocked ? "border-emerald-200 bg-emerald-50" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          achievement.unlocked ? "bg-emerald-100" : "bg-muted"
                        }`}
                      >
                        <IconComponent
                          className={`w-6 h-6 ${achievement.unlocked ? "text-emerald-600" : "text-muted-foreground"}`}
                        />
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{achievement.title}</h3>
                          <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                        </div>

                        <p className="text-sm text-muted-foreground">{achievement.description}</p>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>
                              Progress: {achievement.progress}/{achievement.maxProgress}
                            </span>
                            <span>{achievement.points} XP</span>
                          </div>
                          <Progress value={progressPercentage} className="h-2" />
                        </div>

                        {achievement.reward && (
                          <div className="flex items-center gap-2 text-xs text-emerald-600">
                            <Gift className="w-3 h-3" />
                            Reward: {achievement.reward}
                          </div>
                        )}

                        {achievement.unlocked && achievement.progress === achievement.maxProgress && (
                          <Button size="sm" className="w-full" onClick={() => claimReward(achievement.id)}>
                            Claim Reward
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5" />
                Global Leaderboard
              </CardTitle>
              <CardDescription>See how you rank among other heritage explorers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((entry, index) => (
                  <div
                    key={entry.id}
                    className={`flex items-center gap-4 p-3 rounded-lg ${
                      entry.name === "You" ? "bg-emerald-50 border border-emerald-200" : "bg-muted"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          entry.rank === 1
                            ? "bg-yellow-100 text-yellow-800"
                            : entry.rank === 2
                              ? "bg-gray-100 text-gray-800"
                              : entry.rank === 3
                                ? "bg-orange-100 text-orange-800"
                                : "bg-muted-foreground/10 text-muted-foreground"
                        }`}
                      >
                        {entry.rank}
                      </div>

                      <Avatar className="w-10 h-10">
                        <AvatarImage src={entry.avatar || "/placeholder.svg"} alt={entry.name} />
                        <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{entry.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {entry.badge}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">Level {entry.level}</div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-emerald-600">{entry.points.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5" />
                Reward Store
              </CardTitle>
              <CardDescription>
                Spend your points on exclusive items and unlocks. You have {experiencePoints} points.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rewards.map((reward) => (
                  <Card key={reward.id} className={`${reward.owned ? "border-emerald-200 bg-emerald-50" : ""}`}>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                          <img
                            src={reward.image || "/placeholder.svg"}
                            alt={reward.title}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </div>

                        <div>
                          <h3 className="font-medium">{reward.title}</h3>
                          <p className="text-sm text-muted-foreground">{reward.description}</p>
                          <Badge variant="outline" className="mt-1 text-xs">
                            {reward.category}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-emerald-600 font-bold">
                            <Star className="w-4 h-4" />
                            {reward.cost}
                          </div>

                          {reward.owned ? (
                            <Badge className="bg-emerald-100 text-emerald-800">Owned</Badge>
                          ) : !reward.unlocked ? (
                            <Badge variant="secondary">Locked</Badge>
                          ) : experiencePoints >= reward.cost ? (
                            <Button size="sm" onClick={() => purchaseReward(reward.id)}>
                              Purchase
                            </Button>
                          ) : (
                            <Button size="sm" disabled>
                              Not enough points
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
