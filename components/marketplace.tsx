"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { MapPin, Search, Star, Clock, Camera, Utensils, Gem, Info, Navigation, Heart, Eye, EyeOff } from "lucide-react"

interface NearbyPlace {
  id: string
  name: string
  description: string
  category: "restaurant" | "museum" | "heritage_site" | "market" | "cultural_center"
  distance: string
  walkingTime: string
  image: string
  rating: number
  reviews: number
  openHours: string
  location: string
  specialties: string[]
  featured: boolean
  foods?: FoodItem[]
  artifacts?: ArtifactItem[]
  culturalSignificance: string
  visitingTips: string[]
}

interface FoodItem {
  name: string
  description: string
  price: string
  image: string
  isTraditional: boolean
  ingredients: string[]
}

interface ArtifactItem {
  name: string
  description: string
  period: string
  image: string
  culturalValue: string
  story: string
}

const nearbyPlaces: NearbyPlace[] = [
  {
    id: "1",
    name: "Jagannath Temple Complex",
    description: "Sacred temple complex in Puri, famous for Jagannath worship and traditional mahaprasad offerings.",
    category: "heritage_site",
    distance: "2.5 km",
    walkingTime: "30 min walk",
    image: "/jagannath-temple-puri.jpg",
    rating: 4.9,
    reviews: 1250,
    openHours: "4:00 AM - 12:00 PM, 4:00 PM - 10:00 PM",
    location: "Puri, Odisha",
    specialties: ["Mahaprasad", "Temple Architecture", "Religious Ceremonies"],
    featured: true,
    culturalSignificance:
      "One of the Char Dham pilgrimage sites, this 12th-century temple is the center of Odishan spiritual life and home to the famous Rath Yatra festival.",
    visitingTips: [
      "Visit during morning aarti for spiritual experience",
      "Try the sacred mahaprasad",
      "Respect photography restrictions",
      "Dress modestly for temple visit",
    ],
    foods: [
      {
        name: "Mahaprasad",
        description: "Sacred food offering blessed by Lord Jagannath, cooked in traditional earthen pots",
        price: "Temple offering",
        image: "/mahaprasad-jagannath.jpg",
        isTraditional: true,
        ingredients: ["Rice", "Dal", "Vegetables", "Ghee", "Sacred spices"],
      },
      {
        name: "Kheer Mohana",
        description: "Traditional sweet offering made with milk, rice, and jaggery",
        price: "Temple prasad",
        image: "/kheer-mohana.jpg",
        isTraditional: true,
        ingredients: ["Milk", "Rice", "Jaggery", "Cardamom", "Cashews"],
      },
    ],
    artifacts: [
      {
        name: "Jagannath Wooden Idols",
        description: "Sacred wooden deities carved from neem wood, replaced every 12-19 years",
        period: "12th Century Tradition",
        image: "/jagannath-wooden-idols.jpg",
        culturalValue: "Central to Odishan religious identity",
        story: "These unique wooden forms of Lord Jagannath represent the formless divine in Odishan tradition.",
      },
    ],
  },
  {
    id: "2",
    name: "Dalma Restaurant",
    description: "Authentic Odia cuisine restaurant serving traditional dishes like dalma, pakhala, and machha jhola.",
    category: "restaurant",
    distance: "0.8 km",
    walkingTime: "10 min walk",
    image: "/dalma-restaurant-bhubaneswar.jpg",
    rating: 4.7,
    reviews: 890,
    openHours: "11:00 AM - 3:00 PM, 7:00 PM - 10:30 PM",
    location: "Bhubaneswar, Odisha",
    specialties: ["Dalma", "Pakhala Bhata", "Machha Jhola"],
    featured: true,
    culturalSignificance:
      "Preserves authentic Odia culinary traditions passed down through generations, showcasing the state's unique vegetarian and seafood cuisine.",
    visitingTips: [
      "Try the traditional thali",
      "Best visited during lunch for fresh pakhala",
      "Ask for less spicy if needed",
    ],
    foods: [
      {
        name: "Dalma",
        description: "Traditional Odia lentil curry with vegetables, flavored with panch phoran",
        price: "Traditional dish",
        image: "data:image/jpeg;base64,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",
        isTraditional: true,
        ingredients: ["Arhar dal", "Pumpkin", "Brinjal", "Drumstick", "Panch phoran", "Ginger"],
      },
      {
        name: "Pakhala Bhata",
        description: "Fermented rice dish served with yogurt, perfect for Odisha's hot climate",
        price: "Traditional meal",
        image: "/pakhala-bhata.jpg",
        isTraditional: true,
        ingredients: ["Rice", "Water", "Salt", "Yogurt", "Fried vegetables", "Pickle"],
      },
      {
        name: "Machha Jhola",
        description: "Traditional Odia fish curry with potatoes in light gravy",
        price: "Coastal specialty",
        image: "/machha-jhola.jpg",
        isTraditional: true,
        ingredients: ["Fresh fish", "Potatoes", "Onions", "Tomatoes", "Turmeric", "Mustard oil"],
      },
    ],
    artifacts: [
      {
        name: "Traditional Brass Utensils",
        description: "Handcrafted brass plates and bowls used for serving traditional Odia meals",
        period: "Traditional Craft",
        image: "/brass-utensils-odisha.jpg",
        culturalValue: "Represents Odia dining culture",
        story:
          "These brass utensils have been part of Odia households for centuries, believed to enhance the taste of food.",
      },
    ],
  },
  {
    id: "3",
    name: "Konark Sun Temple Museum",
    description:
      "Archaeological museum showcasing artifacts from the 13th-century Sun Temple and Kalinga architecture.",
    category: "museum",
    distance: "35 km",
    walkingTime: "45 min drive",
    image: "/konark-sun-temple-museum.jpg",
    rating: 4.8,
    reviews: 567,
    openHours: "9:00 AM - 5:00 PM (Closed Fridays)",
    location: "Konark, Odisha",
    specialties: ["Kalinga Architecture", "Stone Sculptures", "Archaeological Artifacts"],
    featured: true,
    culturalSignificance:
      "Houses priceless artifacts from the UNESCO World Heritage Konark Sun Temple, showcasing the pinnacle of Kalinga architecture.",
    visitingTips: [
      "Combine with Sun Temple visit",
      "Hire a guide for detailed explanations",
      "Photography allowed with permission",
    ],
    artifacts: [
      {
        name: "Kalinga Stone Sculptures",
        description: "Intricate stone carvings depicting dancers, musicians, and mythological scenes",
        period: "13th Century",
        image: "/kalinga-stone-sculptures.jpg",
        culturalValue: "Masterpiece of Kalinga artistry",
        story: "These sculptures represent the golden age of Odishan art under the Eastern Ganga dynasty.",
      },
      {
        name: "Sun Temple Wheel",
        description: "Miniature replica of the famous chariot wheels from Konark Sun Temple",
        period: "13th Century Design",
        image: "/sun-temple-wheel.jpg",
        culturalValue: "Symbol of time and cosmic order",
        story: "Each wheel represents the cycle of time and seasons in ancient Indian astronomy.",
      },
    ],
  },
  {
    id: "4",
    name: "Pipili Applique Village",
    description: "Traditional village famous for colorful applique work, lampshades, and handicrafts.",
    category: "cultural_center",
    distance: "20 km",
    walkingTime: "25 min drive",
    image: "/pipili-applique-village.jpg",
    rating: 4.6,
    reviews: 234,
    openHours: "9:00 AM - 6:00 PM",
    location: "Pipili, Puri District, Odisha",
    specialties: ["Applique Work", "Handicrafts", "Traditional Textiles"],
    featured: false,
    culturalSignificance:
      "Center of Odisha's famous applique craft tradition, where artisans create colorful decorative items for festivals and daily use.",
    visitingTips: [
      "Watch live applique demonstrations",
      "Best prices for bulk purchases",
      "Visit during festival season for variety",
    ],
    artifacts: [
      {
        name: "Traditional Applique Umbrellas",
        description: "Colorful ceremonial umbrellas used in Jagannath Rath Yatra and other festivals",
        period: "Traditional Craft",
        image: "/applique-umbrellas.jpg",
        culturalValue: "Essential for Odishan festivals",
        story: "These vibrant umbrellas have adorned Odishan festivals for generations, each pattern telling a story.",
      },
      {
        name: "Chandua (Canopy)",
        description: "Decorative canopy with intricate applique work used in temples and ceremonies",
        period: "Traditional Art Form",
        image: "/chandua-applique.jpg",
        culturalValue: "Sacred ceremonial textile",
        story: "Chanduas create sacred spaces in temples and homes, connecting earth to heaven through art.",
      },
    ],
  },
  {
    id: "5",
    name: "Cuttack Silver Filigree Market",
    description: "Traditional market famous for intricate silver filigree jewelry and decorative items.",
    category: "market",
    distance: "28 km",
    walkingTime: "35 min drive",
    image: "/cuttack-silver-filigree.jpg",
    rating: 4.5,
    reviews: 445,
    openHours: "10:00 AM - 8:00 PM",
    location: "Cuttack, Odisha",
    specialties: ["Silver Filigree", "Traditional Jewelry", "Decorative Items"],
    featured: false,
    culturalSignificance:
      "Cuttack is renowned for its 500-year-old silver filigree tradition, creating delicate jewelry and artifacts.",
    visitingTips: ["Bargain respectfully", "Check silver purity", "Visit multiple shops for comparison"],
    artifacts: [
      {
        name: "Filigree Jewelry Sets",
        description: "Delicate silver jewelry made with fine wire work, traditional to Cuttack",
        period: "500-year tradition",
        image: "/filigree-jewelry.jpg",
        culturalValue: "Pride of Odishan craftsmanship",
        story: "This intricate art form came to Odisha through Mughal influence and became uniquely Odishan.",
      },
      {
        name: "Silver Paan Box",
        description: "Ornate silver container for betel leaves, showcasing filigree artistry",
        period: "Traditional Craft",
        image: "/silver-paan-box.jpg",
        culturalValue: "Symbol of hospitality",
        story: "These boxes were essential in Odishan homes for offering paan to guests as a mark of respect.",
      },
    ],
  },
  {
    id: "6",
    name: "Raghurajpur Artist Village",
    description:
      "Heritage village where every family practices traditional Pattachitra painting and palm leaf engraving.",
    category: "cultural_center",
    distance: "15 km",
    walkingTime: "20 min drive",
    image: "/raghurajpur-village.jpg",
    rating: 4.7,
    reviews: 312,
    openHours: "8:00 AM - 6:00 PM",
    location: "Raghurajpur, Puri District, Odisha",
    specialties: ["Pattachitra Painting", "Palm Leaf Art", "Traditional Crafts"],
    featured: true,
    culturalSignificance:
      "India's first heritage crafts village where ancient art forms like Pattachitra and Talapatrachitra are preserved and practiced.",
    visitingTips: ["Watch artists at work", "Learn about painting techniques", "Support local artisans by purchasing"],
    artifacts: [
      {
        name: "Pattachitra Paintings",
        description: "Traditional cloth paintings depicting mythological stories with natural colors",
        period: "Ancient Art Form",
        image: "/pattachitra-paintings.jpg",
        culturalValue: "Living tradition of Odishan art",
        story: "These paintings have adorned Jagannath temples for centuries, telling divine stories through art.",
      },
      {
        name: "Palm Leaf Manuscripts",
        description: "Sacred texts and stories engraved on palm leaves with iron stylus",
        period: "Ancient Tradition",
        image: "/palm-leaf-manuscripts.jpg",
        culturalValue: "Repository of ancient knowledge",
        story: "Palm leaves preserved Odishan literature, philosophy, and science for over a thousand years.",
      },
    ],
  },
]

export function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("distance")
  const [selectedPlace, setSelectedPlace] = useState<NearbyPlace | null>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [showImages, setShowImages] = useState(false)

  console.log("[v0] Marketplace component mounted")
  console.log("[v0] Available places:", nearbyPlaces.length)
  console.log("[v0] Selected category:", selectedCategory)
  console.log("[v0] Search query:", searchQuery)
  console.log("[v0] Show images:", showImages)

  const filteredPlaces = nearbyPlaces.filter((place) => {
    const matchesCategory = selectedCategory === "all" || place.category === selectedCategory
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.specialties.some((specialty) => specialty.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  console.log("[v0] Filtered places:", filteredPlaces.length)

  const sortedPlaces = [...filteredPlaces].sort((a, b) => {
    switch (sortBy) {
      case "distance":
        return Number.parseFloat(a.distance) - Number.parseFloat(b.distance)
      case "rating":
        return b.rating - a.rating
      case "featured":
      default:
        return b.featured ? 1 : -1
    }
  })

  const toggleFavorite = (placeId: string) => {
    setFavorites((prev) => (prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]))
    console.log("[v0] Toggled favorite for place:", placeId)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "restaurant":
        return <Utensils className="w-4 h-4" />
      case "museum":
        return <Gem className="w-4 h-4" />
      case "heritage_site":
        return <Camera className="w-4 h-4" />
      case "market":
        return <MapPin className="w-4 h-4" />
      case "cultural_center":
        return <Star className="w-4 h-4" />
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-sm">Debug Info</CardTitle>
        </CardHeader>
        <CardContent className="text-xs space-y-1">
          <div>Total places: {nearbyPlaces.length}</div>
          <div>Filtered places: {filteredPlaces.length}</div>
          <div>Selected category: {selectedCategory}</div>
          <div>Search query: "{searchQuery}"</div>
          <div>Sort by: {sortBy}</div>
          <div>Favorites: {favorites.length}</div>
          <div>Show images: {showImages ? "Yes" : "No"}</div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-600" />
            Nearby Cultural Places
          </CardTitle>
          <CardDescription>
            Discover authentic foods, artifacts, and cultural experiences at nearby heritage locations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search for places, foods, artifacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Places" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Places</SelectItem>
                <SelectItem value="restaurant">Restaurants</SelectItem>
                <SelectItem value="museum">Museums</SelectItem>
                <SelectItem value="heritage_site">Heritage Sites</SelectItem>
                <SelectItem value="market">Markets</SelectItem>
                <SelectItem value="cultural_center">Cultural Centers</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="distance">Nearest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => setShowImages(!showImages)} className="flex items-center gap-2">
              {showImages ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showImages ? "Hide Images" : "Show Images"}
            </Button>

            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Heart className="w-4 h-4" />
              Favorites ({favorites.length})
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedPlaces.map((place) => (
          <Card key={place.id} className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="aspect-video relative bg-gray-100">
                {showImages ? (
                  <img
                    src={`/ceholder-svg-key-5si2c-height-200-width-300-text-.jpg?key=5si2c&height=200&width=300&text=${encodeURIComponent(place.name)}`}
                    alt={place.name}
                    className="w-full h-full object-cover rounded-t-lg"
                    onError={(e) => {
                      console.log("[v0] Image failed to load for place:", place.name)
                      e.currentTarget.src = "/placeholder.svg?height=200&width=300"
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-t-lg">
                    <div className="text-center text-gray-400">
                      <Camera className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">Image hidden</p>
                    </div>
                  </div>
                )}
                {place.featured && <Badge className="absolute top-2 left-2 bg-emerald-500 text-white">Featured</Badge>}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                  onClick={() => toggleFavorite(place.id)}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.includes(place.id) ? "fill-red-500 text-red-500" : "text-gray-600"
                    }`}
                  />
                </Button>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {getCategoryIcon(place.category)}
                    <h3 className="font-medium">{place.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{place.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{place.rating}</span>
                    <span className="text-muted-foreground">({place.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Navigation className="w-4 h-4 text-emerald-600" />
                    <span>{place.distance}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>
                    {place.walkingTime} • {place.openHours}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {place.specialties.slice(0, 2).map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                  {place.specialties.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{place.specialties.length - 2} more
                    </Badge>
                  )}
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    {place.foods && place.foods.length > 0 && <span>{place.foods.length} traditional foods</span>}
                    {place.artifacts && place.artifacts.length > 0 && (
                      <span>{place.artifacts.length} cultural artifacts</span>
                    )}
                  </div>

                  <Button size="sm" onClick={() => setSelectedPlace(place)}>
                    <Info className="w-4 h-4 mr-1" />
                    Explore
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedPlace} onOpenChange={() => setSelectedPlace(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedPlace && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {getCategoryIcon(selectedPlace.category)}
                  {selectedPlace.name}
                </DialogTitle>
                <DialogDescription>
                  {selectedPlace.distance} away • {selectedPlace.walkingTime}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div className="aspect-video bg-gray-100">
                  {showImages ? (
                    <img
                      src={`/ceholder-svg-key-et79n-height-400-width-600-text-.jpg?key=et79n&height=400&width=600&text=${encodeURIComponent(selectedPlace.name + " detailed view")}`}
                      alt={selectedPlace.name}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        console.log("[v0] Dialog image failed to load for place:", selectedPlace.name)
                        e.currentTarget.src = "/placeholder.svg?height=400&width=600"
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-50 rounded-lg">
                      <div className="text-center text-gray-400">
                        <Camera className="w-12 h-12 mx-auto mb-2" />
                        <p>Image hidden</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">About This Place</h3>
                      <p className="text-sm">{selectedPlace.description}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Cultural Significance</h3>
                      <p className="text-sm">{selectedPlace.culturalSignificance}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Visiting Tips</h3>
                      <ul className="text-sm space-y-1">
                        {selectedPlace.visitingTips.map((tip, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-emerald-600">•</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>
                          {selectedPlace.rating} ({selectedPlace.reviews} reviews)
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{selectedPlace.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{selectedPlace.openHours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation className="w-4 h-4" />
                        <span>
                          {selectedPlace.distance} • {selectedPlace.walkingTime}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Specialties</h4>
                      <div className="flex flex-wrap gap-1">
                        {selectedPlace.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Foods Section */}
                {selectedPlace.foods && selectedPlace.foods.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Utensils className="w-5 h-5" />
                      Traditional Foods
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedPlace.foods.map((food, index) => (
                        <Card key={index}>
                          <CardContent className="p-4">
                            <div className="flex gap-3">
                              <div className="w-16 h-16 bg-gray-100 rounded flex-shrink-0">
                                {showImages ? (
                                  <img
                                    src={`/ceholder-svg-key-6opy4-height-64-width-64-text-.jpg?key=6opy4&height=64&width=64&text=${encodeURIComponent(food.name)}`}
                                    alt={food.name}
                                    className="w-16 h-16 object-cover rounded"
                                    onError={(e) => {
                                      console.log("[v0] Food image failed to load:", food.name)
                                      e.currentTarget.src = "/placeholder.svg?height=64&width=64"
                                    }}
                                  />
                                ) : (
                                  <div className="w-16 h-16 flex items-center justify-center bg-gray-50 rounded">
                                    <Utensils className="w-6 h-6 text-gray-400" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium">{food.name}</h4>
                                  {food.isTraditional && (
                                    <Badge variant="outline" className="text-xs">
                                      Traditional
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{food.description}</p>
                                <div className="text-xs text-muted-foreground">
                                  <strong>Ingredients:</strong> {food.ingredients.join(", ")}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Artifacts Section */}
                {selectedPlace.artifacts && selectedPlace.artifacts.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Gem className="w-5 h-5" />
                      Cultural Artifacts
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedPlace.artifacts.map((artifact, index) => (
                        <Card key={index}>
                          <CardContent className="p-4">
                            <div className="flex gap-3">
                              <div className="w-16 h-16 bg-gray-100 rounded flex-shrink-0">
                                {showImages ? (
                                  <img
                                    src={`/ceholder-svg-key-ucp01-height-64-width-64-text-.jpg?key=ucp01&height=64&width=64&text=${encodeURIComponent(artifact.name)}`}
                                    alt={artifact.name}
                                    className="w-16 h-16 object-cover rounded"
                                    onError={(e) => {
                                      console.log("[v0] Artifact image failed to load:", artifact.name)
                                      e.currentTarget.src = "/placeholder.svg?height=64&width=64"
                                    }}
                                  />
                                ) : (
                                  <div className="w-16 h-16 flex items-center justify-center bg-gray-50 rounded">
                                    <Gem className="w-6 h-6 text-gray-400" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium mb-1">{artifact.name}</h4>
                                <Badge variant="outline" className="text-xs mb-2">
                                  {artifact.period}
                                </Badge>
                                <p className="text-sm text-muted-foreground mb-2">{artifact.description}</p>
                                <div className="text-xs text-muted-foreground">
                                  <strong>Story:</strong> {artifact.story}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
