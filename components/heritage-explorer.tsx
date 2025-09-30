"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { MapPin, Clock, Star, Navigation, Search, Filter } from "lucide-react"

interface HeritageSite {
  id: string
  name: string
  description: string
  period: string
  distance: string
  rating: number
  visited: boolean
  image: string
  coordinates: [number, number]
  folktales: number
  artifacts: number
}

const mockSites: HeritageSite[] = [
  {
    id: "1",
    name: "Jagannath Temple, Puri",
    description:
      "Sacred Char Dham temple dedicated to Lord Jagannath, Balabhadra, and Subhadra. Famous for the grand Rath Yatra festival and traditional Mahaprasad served to devotees.",
    period: "12th Century CE",
    distance: "0.3 km",
    rating: 4.9,
    visited: true,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/de/d2/6e/caption.jpg?w=900&h=500&s=1",
    coordinates: [19.8135, 85.8312],
    folktales: 12,
    artifacts: 35,
  },
  {
    id: "2",
    name: "Konark Sun Temple",
    description:
      "UNESCO World Heritage Site - the magnificent Black Pagoda designed as a colossal chariot with 24 wheels, dedicated to Surya. Marvel at the erotic sculptures and Kalinga craftsmanship.",
    period: "13th Century CE",
    distance: "35 km",
    rating: 4.8,
    visited: false,
    image: "https://kirtankar.com/wp-content/uploads/2025/04/konark-sun-temple.webp",
    coordinates: [19.8876, 86.0945],
    folktales: 8,
    artifacts: 28,
  },
  {
    id: "3",
    name: "Lingaraj Temple, Bhubaneswar",
    description:
      "Ancient temple dedicated to Harihara (Shiva-Vishnu), the presiding deity of Bhubaneswar. Features the tallest spire in the city and sacred Bindusagar tank.",
    period: "11th Century CE",
    distance: "2.5 km",
    rating: 4.7,
    visited: false,
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/lingaraj-temple-bhubaneshwar-odisha-2-attr-hero?qlt=82&ts=1742165154990",
    coordinates: [20.2379, 85.8338],
    folktales: 6,
    artifacts: 22,
  },
  {
    id: "4",
    name: "Udayagiri & Khandagiri Caves",
    description:
      "Ancient Jain monasteries carved during King Kharavela's reign. Features the famous Hathi Gumpha with inscriptions detailing Kalinga's golden period.",
    period: "2nd Century BCE",
    distance: "8 km",
    rating: 4.6,
    visited: true,
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/2-khandagiri-udaigiri-caves-attr-hero?qlt=82&ts=1742184745784",
    coordinates: [20.2644, 85.7764],
    folktales: 5,
    artifacts: 18,
  },
  {
    id: "5",
    name: "Rajarani Temple, Bhubaneswar",
    description:
      "The 'Love Temple' famous for its sensuous sculptures and unique reddish-golden sandstone. No presiding deity, purely architectural marvel showcasing Odishan artistry.",
    period: "11th Century CE",
    distance: "3.2 km",
    rating: 4.5,
    visited: false,
    image: "https://bhubaneswartourism.in/images/places-to-visit/headers/raja-rani-temple-bhubaneswar-tourism-entry-fee-timings-holidays-reviews-header.jpg",
    coordinates: [20.2296, 85.8209],
    folktales: 4,
    artifacts: 15,
  },
  
]

export function HeritageExplorer() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSite, setSelectedSite] = useState<HeritageSite | null>(null)
  const [filterVisited, setFilterVisited] = useState(false)

  const filteredSites = mockSites.filter((site) => {
    const matchesSearch =
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = !filterVisited || site.visited
    return matchesSearch && matchesFilter
  })

  const handleVisitSite = (site: HeritageSite) => {
    setSelectedSite(site)
  }

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Heritage Site Explorer
          </CardTitle>
          <CardDescription>
            Discover Odisha's magnificent heritage - from ancient Kalinga temples to Buddhist caves, experience the land
            of Lord Jagannath through AR
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search heritage sites..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={filterVisited ? "default" : "outline"}
              onClick={() => setFilterVisited(!filterVisited)}
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Visited Only
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Site Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSites.map((site) => (
          <Card key={site.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <img src={site.image || "/placeholder.svg"} alt={site.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 flex gap-2">
                {site.visited && (
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    Visited
                  </Badge>
                )}
                <Badge variant="outline" className="bg-background/80">
                  {site.distance}
                </Badge>
              </div>
              <div className="absolute top-4 right-4">
                <Badge variant="secondary" className="bg-background/80 text-foreground flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {site.rating}
                </Badge>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-lg">{site.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                {site.period}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">{site.description}</p>

              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">
                    {site.folktales} Folk Tales
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Badge variant="outline" className="text-xs">
                    {site.artifacts} Artifacts
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={() => handleVisitSite(site)} className="flex-1 flex items-center gap-2">
                  <Navigation className="w-4 h-4" />
                  {site.visited ? "Revisit" : "Visit Site"}
                </Button>
                <Button variant="outline" size="sm">
                  AR View
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Site Details */}
      {selectedSite && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Now Exploring: {selectedSite.name}
            </CardTitle>
            <CardDescription>
              You are now at this heritage site. AR features and folk tales are available.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{selectedSite.folktales}</div>
                <div className="text-sm text-muted-foreground">Folk Tales Available</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{selectedSite.artifacts}</div>
                <div className="text-sm text-muted-foreground">AR Artifacts</div>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-2xl font-bold text-primary">{selectedSite.rating}</div>
                <div className="text-sm text-muted-foreground">User Rating</div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button className="flex-1">Start AR Experience</Button>
              <Button variant="outline">View Folk Tales</Button>
              <Button variant="outline" onClick={() => setSelectedSite(null)}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
