import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { Flame, Timer, Users, Diamond, Sparkles, Plus } from "lucide-react";

interface JackpotEntry {
  id: number;
  user: string;
  avatar: string;
  item: string;
  itemImage: string;
  value: number;
  percent: number;
  color: string;
}

interface JackpotPool {
  id: number;
  name: string;
  minValue: number;
  maxValue: number;
  totalValue: number;
  entries: JackpotEntry[];
  timer: number;
  status: "waiting" | "rolling" | "completed";
  winner?: string;
}

const demoPools: JackpotPool[] = [
  {
    id: 1,
    name: "Low Tier",
    minValue: 0,
    maxValue: 100,
    totalValue: 47,
    timer: 120,
    status: "waiting",
    entries: [
      { id: 1, user: "Player1", avatar: "P1", item: "Ice Shard", itemImage: "/weapons/ice-knife.png", value: 15, percent: 31.9, color: "bg-blue-500" },
      { id: 2, user: "Player2", avatar: "P2", item: "Toxic Waste", itemImage: "/weapons/toxic-knife.png", value: 12, percent: 25.5, color: "bg-green-500" },
      { id: 3, user: "Player3", avatar: "P3", item: "Gold Digger", itemImage: "/weapons/gold-knife.png", value: 20, percent: 42.6, color: "bg-yellow-500" },
    ],
  },
  {
    id: 2,
    name: "Mid Tier",
    minValue: 100,
    maxValue: 1000,
    totalValue: 650,
    timer: 85,
    status: "waiting",
    entries: [
      { id: 4, user: "Elite1", avatar: "E1", item: "Fire Blaster", itemImage: "/weapons/fire-gun.png", value: 250, percent: 38.5, color: "bg-red-500" },
      { id: 5, user: "Elite2", avatar: "E2", item: "Vampire Fang", itemImage: "/weapons/vampire-knife.png", value: 180, percent: 27.7, color: "bg-purple-500" },
      { id: 6, user: "Elite3", avatar: "E3", item: "Gold Digger", itemImage: "/weapons/gold-knife.png", value: 220, percent: 33.8, color: "bg-yellow-500" },
    ],
  },
  {
    id: 3,
    name: "High Tier",
    minValue: 1000,
    maxValue: 50000,
    totalValue: 15200,
    timer: 45,
    status: "waiting",
    entries: [
      { id: 7, user: "Whale1", avatar: "W1", item: "Chroma Elderwood", itemImage: "/weapons/chroma-godly.png", value: 8500, percent: 55.9, color: "bg-cyan-500" },
      { id: 8, user: "Whale2", avatar: "W2", item: "Ancient Vampire", itemImage: "/weapons/ancient-knife.png", value: 4500, percent: 29.6, color: "bg-pink-500" },
      { id: 9, user: "Whale3", avatar: "W3", item: "Gold Digger", itemImage: "/weapons/gold-knife.png", value: 2200, percent: 14.5, color: "bg-yellow-500" },
    ],
  },
];

export default function Jackpot() {
  const { user } = useAuth();
  const [pools, setPools] = useState<JackpotPool[]>(demoPools);
  const [selectedPool, setSelectedPool] = useState<number>(1);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPools((prev) =>
        prev.map((pool) => {
          if (pool.status === "waiting" && pool.timer > 0) {
            return { ...pool, timer: pool.timer - 1 };
          }
          if (pool.status === "waiting" && pool.timer === 0) {
            return { ...pool, status: "rolling" };
          }
          return pool;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRoll = (poolId: number) => {
    setRolling(true);
    setPools((prev) => prev.map((p) => (p.id === poolId ? { ...p, status: "rolling" } : p)));
    setTimeout(() => {
      const pool = pools.find((p) => p.id === poolId);
      if (pool) {
        const rand = Math.random() * 100;
        let cumulative = 0;
        let win = pool.entries[0].user;
        for (const entry of pool.entries) {
          cumulative += entry.percent;
          if (rand <= cumulative) {
            win = entry.user;
            break;
          }
        }
        setPools((prev) =>
          prev.map((p) => (p.id === poolId ? { ...p, status: "completed", winner: win, timer: 120 } : p))
        );
      }
      setRolling(false);
    }, 4000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Flame className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Jackpot</h1>
            <p className="text-sm text-muted-foreground">Deposit items and win the entire pool!</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          <Diamond className="h-3 w-3 mr-1" />
          MM2
        </Badge>
      </div>

      <div className="grid gap-6">
        {pools.map((pool) => (
          <Card key={pool.id} className={`bg-card/50 border-border overflow-hidden ${selectedPool === pool.id ? "ring-1 ring-primary" : ""}`}>
            <CardContent className="p-6 space-y-4">
              {/* Pool Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold">{pool.name}</h2>
                  <Badge variant="secondary" className="text-xs">
                    {pool.minValue} - {pool.maxValue === 50000 ? "50K" : pool.maxValue}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Timer className="h-4 w-4" />
                    {formatTime(pool.timer)}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {pool.entries.length}
                  </div>
                  <p className="text-lg font-bold text-primary">{pool.totalValue.toLocaleString()}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="flex h-4 rounded-full overflow-hidden bg-muted">
                {pool.entries.map((entry) => (
                  <div
                    key={entry.id}
                    className={`${entry.color} transition-all duration-500`}
                    style={{ width: `${entry.percent}%` }}
                  />
                ))}
              </div>

              {/* Entries */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {pool.entries.map((entry) => (
                  <div key={entry.id} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                    <div className={`h-8 w-8 rounded-full ${entry.color} flex items-center justify-center text-xs font-bold text-white`}>
                      {entry.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{entry.user}</p>
                      <p className="text-xs text-muted-foreground">{entry.value.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
                {/* Empty slots */}
                {Array.from({ length: Math.max(0, 8 - pool.entries.length) }).map((_, i) => (
                  <div key={`empty-${i}`} className="flex items-center justify-center p-2 rounded-md bg-muted/30 border border-dashed border-border">
                    <Plus className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>

              {/* Rolling Animation */}
              {pool.status === "rolling" && rolling && (
                <div className="flex items-center justify-center py-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-primary animate-spin flex items-center justify-center">
                      <Sparkles className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute inset-0 w-16 h-16 rounded-full bg-primary/20 animate-ping" />
                  </div>
                </div>
              )}

              {/* Winner Display */}
              {pool.winner && (
                <div className="text-center py-2 bg-primary/10 rounded-md">
                  <p className="text-sm text-muted-foreground">Winner</p>
                  <p className="text-lg font-bold text-primary">{pool.winner}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-end gap-2">
                {pool.status === "waiting" && user && (
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setSelectedPool(pool.id)}>
                    <Plus className="h-4 w-4 mr-1" />
                    Deposit
                  </Button>
                )}
                {pool.status === "rolling" && !rolling && (
                  <Button onClick={() => handleRoll(pool.id)}>
                    <Sparkles className="h-4 w-4 mr-1" />
                    Roll
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
