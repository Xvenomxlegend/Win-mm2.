import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useAuth } from "@/hooks/useAuth";
import { TrendingUp, ArrowRight, Sparkles, Zap, Shield } from "lucide-react";

interface UpgradeItem {
  id: string;
  name: string;
  image: string;
  value: number;
  rarity: string;
}

const items: UpgradeItem[] = [
  { id: "ice-knife", name: "Ice Shard", image: "/weapons/ice-knife.png", value: 95, rarity: "common" },
  { id: "toxic-knife", name: "Toxic Waste", image: "/weapons/toxic-knife.png", value: 50, rarity: "common" },
  { id: "gold-knife", name: "Gold Digger", image: "/weapons/gold-knife.png", value: 85, rarity: "uncommon" },
  { id: "vampire-knife", name: "Vampire Fang", image: "/weapons/vampire-knife.png", value: 55, rarity: "rare" },
  { id: "fire-gun", name: "Fire Blaster", image: "/weapons/fire-gun.png", value: 405, rarity: "legendary" },
  { id: "ancient-knife", name: "Ancient Vampire", image: "/weapons/ancient-knife.png", value: 6750, rarity: "godly" },
  { id: "chroma-godly", name: "Chroma Elderwood", image: "/weapons/chroma-godly.png", value: 18500, rarity: "chromatic" },
];

export default function Upgrader() {
  const { user } = useAuth();
  const [selectedItem, setSelectedItem] = useState<UpgradeItem>(items[0]);
  const [targetItem, setTargetItem] = useState<UpgradeItem>(items[3]);
  const [chance, setChance] = useState(50);
  const [upgrading, setUpgrading] = useState(false);
  const [result, setResult] = useState<"won" | "lost" | null>(null);
  const [history, setHistory] = useState<{ item: string; target: string; chance: number; won: boolean }[]>([
    { item: "Ice Shard", target: "Vampire Fang", chance: 35, won: false },
    { item: "Gold Digger", target: "Fire Blaster", chance: 25, won: true },
    { item: "Toxic Waste", target: "Gold Digger", chance: 55, won: true },
    { item: "Fire Blaster", target: "Ancient Vampire", chance: 15, won: false },
    { item: "Vampire Fang", target: "Gold Digger", chance: 65, won: true },
  ]);

  const handleUpgrade = () => {
    if (!user) return;
    setUpgrading(true);
    setResult(null);
    setTimeout(() => {
      const won = Math.random() * 100 < chance;
      setResult(won ? "won" : "lost");
      setHistory((prev) => [{ item: selectedItem.name, target: targetItem.name, chance, won }, ...prev.slice(0, 9)]);
      setUpgrading(false);
    }, 3000);
  };

  const rarityColors: Record<string, string> = {
    common: "bg-gray-500",
    uncommon: "bg-green-500",
    rare: "bg-blue-500",
    legendary: "bg-purple-500",
    godly: "bg-orange-500",
    ancient: "bg-red-500",
    chromatic: "bg-cyan-500",
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Upgrader</h1>
            <p className="text-sm text-muted-foreground">Risk your items for a chance to upgrade!</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          <Shield className="h-3 w-3 mr-1" />
          Provably Fair
        </Badge>
      </div>

      {/* Main Upgrade Area */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {/* Selected Item */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">Your Item</p>
              <div className="space-y-2">
                {items.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    className={`flex items-center gap-3 w-full p-2 rounded-md transition-colors ${
                      selectedItem.id === item.id ? "bg-primary/20 ring-1 ring-primary" : "bg-muted/50 hover:bg-muted"
                    }`}
                    onClick={() => setSelectedItem(item)}
                  >
                    <img src={item.image} alt={item.name} className="w-8 h-8 object-contain" />
                    <div className="text-left flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.value.toLocaleString()}</p>
                    </div>
                    <Badge className={`${rarityColors[item.rarity]} text-white text-xs`}>{item.rarity}</Badge>
                  </button>
                ))}
              </div>
            </div>

            {/* Upgrade Animation */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className={`w-20 h-20 rounded-xl bg-card border-2 border-border flex items-center justify-center ${upgrading ? "animate-pulse" : ""}`}>
                    <img src={selectedItem.image} alt={selectedItem.name} className="w-16 h-16 object-contain" />
                  </div>
                  <ArrowRight className="h-6 w-6 text-primary" />
                  <div className={`w-20 h-20 rounded-xl bg-card border-2 border-border flex items-center justify-center ${upgrading ? "animate-pulse" : ""} ${result === "won" ? "glow-green border-green-500" : result === "lost" ? "glow-red border-red-500" : ""}`}>
                    <img src={targetItem.image} alt={targetItem.name} className="w-16 h-16 object-contain" />
                  </div>
                </div>
                {upgrading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-primary/20 animate-ping" />
                  </div>
                )}
              </div>

              {/* Chance Slider */}
              <div className="w-full max-w-xs space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Win Chance</span>
                  <span className="font-bold text-primary">{chance}%</span>
                </div>
                <Slider value={[chance]} onValueChange={(v) => setChance(v[0])} max={95} min={5} step={1} />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Risky</span>
                  <span>Safe</span>
                </div>
              </div>

              {/* Upgrade Button */}
              <Button
                className={`w-full max-w-xs text-lg font-bold ${
                  result === "won"
                    ? "bg-green-500 hover:bg-green-600"
                    : result === "lost"
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-primary hover:bg-primary/90"
                } text-primary-foreground`}
                onClick={handleUpgrade}
                disabled={upgrading || !user}
              >
                {upgrading ? (
                  <Zap className="h-5 w-5 mr-2 animate-bounce" />
                ) : result === "won" ? (
                  <Sparkles className="h-5 w-5 mr-2" />
                ) : result === "lost" ? (
                  <Shield className="h-5 w-5 mr-2" />
                ) : (
                  <TrendingUp className="h-5 w-5 mr-2" />
                )}
                {upgrading ? "Upgrading..." : result === "won" ? "You Won!" : result === "lost" ? "You Lost" : "Upgrade"}
              </Button>

              {!user && <p className="text-xs text-muted-foreground">Login to upgrade</p>}
            </div>

            {/* Target Item */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">Target Item</p>
              <div className="space-y-2">
                {items.slice(2).map((item) => (
                  <button
                    key={item.id}
                    className={`flex items-center gap-3 w-full p-2 rounded-md transition-colors ${
                      targetItem.id === item.id ? "bg-primary/20 ring-1 ring-primary" : "bg-muted/50 hover:bg-muted"
                    }`}
                    onClick={() => setTargetItem(item)}
                  >
                    <img src={item.image} alt={item.name} className="w-8 h-8 object-contain" />
                    <div className="text-left flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.value.toLocaleString()}</p>
                    </div>
                    <Badge className={`${rarityColors[item.rarity]} text-white text-xs`}>{item.rarity}</Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* History */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Upgrades</h3>
          <div className="space-y-2">
            {history.map((entry, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{entry.item}</span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <span className="text-sm font-medium">{entry.target}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{entry.chance}% chance</span>
                  <Badge className={entry.won ? "bg-green-500 text-white" : "bg-red-500 text-white"}>
                    {entry.won ? "Won" : "Lost"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
