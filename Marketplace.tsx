import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ShoppingBag, Search, Filter, ArrowUpDown, Heart } from "lucide-react";

interface MarketItem {
  id: number;
  name: string;
  image: string;
  rarity: string;
  value: number;
  price: number;
  currency: string;
  seller: string;
  sellerAvatar: string;
  type: string;
}

const marketItems: MarketItem[] = [
  { id: 1, name: "Chroma Elderwood", image: "/weapons/chroma-godly.png", rarity: "chromatic", value: 18500, price: 150, currency: "USD", seller: "ProTrader", sellerAvatar: "PT", type: "knife" },
  { id: 2, name: "Ancient Vampire", image: "/weapons/ancient-knife.png", rarity: "ancient", value: 6750, price: 55, currency: "USD", seller: "MM2King", sellerAvatar: "MK", type: "knife" },
  { id: 3, name: "Fire Blaster", image: "/weapons/fire-gun.png", rarity: "godly", value: 405, price: 3.5, currency: "USD", seller: "GunDealer", sellerAvatar: "GD", type: "gun" },
  { id: 4, name: "Gold Digger", image: "/weapons/gold-knife.png", rarity: "legendary", value: 85, price: 0.75, currency: "USD", seller: "GoldHoarder", sellerAvatar: "GH", type: "knife" },
  { id: 5, name: "Ice Shard", image: "/weapons/ice-knife.png", rarity: "rare", value: 95, price: 0.85, currency: "USD", seller: "FrostBite", sellerAvatar: "FB", type: "knife" },
  { id: 6, name: "Vampire Fang", image: "/weapons/vampire-knife.png", rarity: "godly", value: 55, price: 0.45, currency: "USD", seller: "DarkLord", sellerAvatar: "DL", type: "knife" },
  { id: 7, name: "Toxic Waste", image: "/weapons/toxic-knife.png", rarity: "legendary", value: 50, price: 0.4, currency: "USD", seller: "ToxicBoy", sellerAvatar: "TB", type: "knife" },
  { id: 8, name: "Chroma Elderwood", image: "/weapons/chroma-godly.png", rarity: "chromatic", value: 18500, price: 0.025, currency: "BTC", seller: "CryptoWhale", sellerAvatar: "CW", type: "knife" },
  { id: 9, name: "Ancient Vampire", image: "/weapons/ancient-knife.png", rarity: "ancient", value: 6750, price: 0.008, currency: "BTC", seller: "BitcoinKing", sellerAvatar: "BK", type: "knife" },
  { id: 10, name: "Fire Blaster", image: "/weapons/fire-gun.png", rarity: "godly", value: 405, price: 0.12, currency: "ETH", seller: "ETHTrader", sellerAvatar: "ET", type: "gun" },
];

const rarityColors: Record<string, string> = {
  common: "bg-gray-500",
  uncommon: "bg-green-500",
  rare: "bg-blue-500",
  legendary: "bg-purple-500",
  godly: "bg-orange-500",
  ancient: "bg-red-500",
  chromatic: "bg-cyan-500",
};

const rarityOrder = ["common", "uncommon", "rare", "legendary", "godly", "ancient", "chromatic"];

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [filterRarity, setFilterRarity] = useState("all");
  const [filterCurrency, setFilterCurrency] = useState("all");
  const [sortBy, setSortBy] = useState("value");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filtered = marketItems
    .filter((item) => {
      if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterRarity !== "all" && item.rarity !== filterRarity) return false;
      if (filterCurrency !== "all" && item.currency !== filterCurrency) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "value") return b.value - a.value;
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "rarity") return rarityOrder.indexOf(b.rarity) - rarityOrder.indexOf(a.rarity);
      return 0;
    });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShoppingBag className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Marketplace</h1>
            <p className="text-sm text-muted-foreground">Buy and sell MM2 items with crypto</p>
          </div>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <ShoppingBag className="h-4 w-4 mr-1" />
          List Item
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-muted border-border"
          />
        </div>
        <Select value={filterRarity} onValueChange={setFilterRarity}>
          <SelectTrigger className="w-40 bg-muted border-border">
            <Filter className="h-4 w-4 mr-1" />
            <SelectValue placeholder="Rarity" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Rarities</SelectItem>
            <SelectItem value="common">Common</SelectItem>
            <SelectItem value="uncommon">Uncommon</SelectItem>
            <SelectItem value="rare">Rare</SelectItem>
            <SelectItem value="legendary">Legendary</SelectItem>
            <SelectItem value="godly">Godly</SelectItem>
            <SelectItem value="ancient">Ancient</SelectItem>
            <SelectItem value="chromatic">Chromatic</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterCurrency} onValueChange={setFilterCurrency}>
          <SelectTrigger className="w-40 bg-muted border-border">
            <SelectValue placeholder="Currency" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="all">All Currencies</SelectItem>
            <SelectItem value="USD">USD</SelectItem>
            <SelectItem value="BTC">Bitcoin</SelectItem>
            <SelectItem value="ETH">Ethereum</SelectItem>
            <SelectItem value="LTC">Litecoin</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40 bg-muted border-border">
            <ArrowUpDown className="h-4 w-4 mr-1" />
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent className="bg-card border-border">
            <SelectItem value="value">Highest Value</SelectItem>
            <SelectItem value="price">Lowest Price</SelectItem>
            <SelectItem value="rarity">Rarity</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filtered.map((item) => (
          <Card key={item.id} className="bg-card/50 border-border overflow-hidden group hover:border-primary/50 transition-colors">
            <CardContent className="p-4 space-y-3">
              <div className="relative aspect-square bg-muted/50 rounded-lg flex items-center justify-center">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-contain group-hover:scale-110 transition-transform" />
                <button
                  className="absolute top-2 right-2 p-1 rounded-md bg-card/80 hover:bg-card"
                  onClick={() => toggleFavorite(item.id)}
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                </button>
                <Badge className={`absolute bottom-2 left-2 ${rarityColors[item.rarity]} text-white text-xs`}>
                  {item.rarity}
                </Badge>
              </div>

              <div>
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">Value: {item.value.toLocaleString()}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {item.sellerAvatar}
                </div>
                <span className="text-xs text-muted-foreground">{item.seller}</span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-primary">
                    {item.price} {item.currency}
                  </p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Buy
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border">
                    <DialogHeader>
                      <DialogTitle>Confirm Purchase</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                        <div>
                          <p className="font-bold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.rarity}</p>
                        </div>
                      </div>
                      <div className="flex justify-between p-3 rounded-md bg-muted">
                        <span>Price</span>
                        <span className="font-bold">{item.price} {item.currency}</span>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        Confirm Purchase
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
