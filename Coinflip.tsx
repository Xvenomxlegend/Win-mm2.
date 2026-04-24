import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { Sword, Plus, History, Eye, Sparkles, Timer, ChevronRight, Diamond } from "lucide-react";

interface CoinflipRoom {
  id: number;
  creator: string;
  creatorAvatar: string;
  creatorSide: "heads" | "tails";
  item: string;
  itemImage: string;
  value: number;
  status: "waiting" | "active" | "completed";
  winner?: string;
  joiner?: string;
  joinerAvatar?: string;
  timer?: number;
}

const demoRooms: CoinflipRoom[] = [
  { id: 1, creator: "ShadowHunter", creatorAvatar: "SH", creatorSide: "heads", item: "Chroma Elderwood", itemImage: "/weapons/chroma-godly.png", value: 18500, status: "waiting" },
  { id: 2, creator: "MM2Pro", creatorAvatar: "MP", creatorSide: "tails", item: "Ancient Vampire", itemImage: "/weapons/ancient-knife.png", value: 6750, status: "waiting" },
  { id: 3, creator: "KnifeKing", creatorAvatar: "KK", creatorSide: "heads", item: "Ice Shard", itemImage: "/weapons/ice-knife.png", value: 95, status: "waiting" },
  { id: 4, creator: "LuckyBot", creatorAvatar: "LB", creatorSide: "tails", item: "Gold Digger", itemImage: "/weapons/gold-knife.png", value: 85, status: "waiting" },
  { id: 5, creator: "CryptoWhale", creatorAvatar: "CW", creatorSide: "heads", item: "Vampire Fang", itemImage: "/weapons/vampire-knife.png", value: 55, status: "active", joiner: "NoobSlayer", joinerAvatar: "NS", timer: 3 },
  { id: 6, creator: "ProGamer", creatorAvatar: "PG", creatorSide: "tails", item: "Toxic Waste", itemImage: "/weapons/toxic-knife.png", value: 50, status: "waiting" },
  { id: 7, creator: "TradeMaster", creatorAvatar: "TM", creatorSide: "heads", item: "Fire Blaster", itemImage: "/weapons/fire-gun.png", value: 405, status: "completed", winner: "TradeMaster", joiner: "LuckyGuy", joinerAvatar: "LG" },
  { id: 8, creator: "ElitePlayer", creatorAvatar: "EP", creatorSide: "tails", item: "Gold Digger", itemImage: "/weapons/gold-knife.png", value: 325, status: "completed", winner: "ElitePlayer", joiner: "Rookie", joinerAvatar: "RO" },
];

export default function Coinflip() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState<CoinflipRoom[]>(demoRooms);
  const [activeTab, setActiveTab] = useState<"active" | "history">("active");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("chroma-godly");
  const [selectedSide, setSelectedSide] = useState<"heads" | "tails">("heads");
  const [animatingRoom, setAnimatingRoom] = useState<number | null>(null);
  const [coinResult, setCoinResult] = useState<"heads" | "tails" | null>(null);
  const [flipping, setFlipping] = useState(false);

  const activeRooms = rooms.filter((r) => r.status === "waiting" || r.status === "active");
  const historyRooms = rooms.filter((r) => r.status === "completed");

  useEffect(() => {
    const interval = setInterval(() => {
      setRooms((prev) =>
        prev.map((room) => {
          if (room.status === "active" && room.timer && room.timer > 0) {
            return { ...room, timer: room.timer - 1 };
          }
          if (room.status === "active" && room.timer === 0) {
            return { ...room, status: "completed", winner: Math.random() > 0.5 ? room.creator : room.joiner };
          }
          return room;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleJoin = (roomId: number) => {
    if (!user) return;
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId ? { ...room, status: "active", joiner: user.name || "You", joinerAvatar: "YO", timer: 5 } : room
      )
    );
  };

  const handleCreate = () => {
    if (!user) return;
    const newRoom: CoinflipRoom = {
      id: rooms.length + 1,
      creator: user.name || "You",
      creatorAvatar: "YO",
      creatorSide: selectedSide,
      item: selectedItem === "chroma-godly" ? "Chroma Elderwood" : selectedItem === "ancient-knife" ? "Ancient Vampire" : "Ice Shard",
      itemImage: `/weapons/${selectedItem}.png`,
      value: selectedItem === "chroma-godly" ? 18500 : selectedItem === "ancient-knife" ? 6750 : 95,
      status: "waiting",
    };
    setRooms((prev) => [newRoom, ...prev]);
    setCreateOpen(false);
  };

  const handleFlip = (roomId: number) => {
    setAnimatingRoom(roomId);
    setFlipping(true);
    setTimeout(() => {
      const result = Math.random() > 0.5 ? "heads" : "tails";
      setCoinResult(result);
      setFlipping(false);
      setTimeout(() => {
        setRooms((prev) =>
          prev.map((room) => {
            if (room.id === roomId) {
              const winner = result === room.creatorSide ? room.creator : room.joiner || "Unknown";
              return { ...room, status: "completed", winner };
            }
            return room;
          })
        );
        setAnimatingRoom(null);
        setCoinResult(null);
      }, 2000);
    }, 3000);
  };

  const totalItems = activeRooms.length;
  const totalValue = activeRooms.reduce((sum, r) => sum + r.value, 0);

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Stats Banner */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{activeRooms.length}</p>
            <p className="text-sm text-muted-foreground">Active Games</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-primary">{totalValue.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Value</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-foreground">{totalItems}</p>
            <p className="text-sm text-muted-foreground">Items Staked</p>
          </CardContent>
        </Card>
      </div>

      {/* Race Banner */}
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/30 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold text-primary">Race is now active! Win a Chroma Evergreen, wager now!</p>
              <p className="text-xs text-muted-foreground">Click <Link to="/affiliates" className="text-primary underline">here</Link> for all the prizes!</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-primary" />
        </div>
      </div>

      {/* Game Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
            <Diamond className="h-3 w-3 mr-1" />
            MM2
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Plus className="h-4 w-4 mr-1" />
                Create
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle>Create Coinflip</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Item</label>
                  <Select value={selectedItem} onValueChange={setSelectedItem}>
                    <SelectTrigger className="bg-muted border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="chroma-godly">Chroma Elderwood - 18,500</SelectItem>
                      <SelectItem value="ancient-knife">Ancient Vampire - 6,750</SelectItem>
                      <SelectItem value="ice-knife">Ice Shard - 95</SelectItem>
                      <SelectItem value="gold-knife">Gold Digger - 85</SelectItem>
                      <SelectItem value="fire-gun">Fire Blaster - 405</SelectItem>
                      <SelectItem value="vampire-knife">Vampire Fang - 55</SelectItem>
                      <SelectItem value="toxic-knife">Toxic Waste - 50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Side</label>
                  <div className="flex gap-2">
                    <Button
                      variant={selectedSide === "heads" ? "default" : "outline"}
                      className={`flex-1 ${selectedSide === "heads" ? "bg-primary text-primary-foreground" : "border-border"}`}
                      onClick={() => setSelectedSide("heads")}
                    >
                      <Sword className="h-4 w-4 mr-1" />
                      Heads (CT)
                    </Button>
                    <Button
                      variant={selectedSide === "tails" ? "default" : "outline"}
                      className={`flex-1 ${selectedSide === "tails" ? "bg-primary text-primary-foreground" : "border-border"}`}
                      onClick={() => setSelectedSide("tails")}
                    >
                      <Sword className="h-4 w-4 mr-1" />
                      Tails (T)
                    </Button>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" onClick={handleCreate}>
                  Create Game
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="outline" className="border-border" onClick={() => setActiveTab("history")}>
            <History className="h-4 w-4 mr-1" />
            History
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "active" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setActiveTab("active")}
        >
          Active Games
        </button>
        <button
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "history" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>
      </div>

      {/* Room List */}
      <div className="space-y-3">
        {(activeTab === "active" ? activeRooms : historyRooms).map((room) => (
          <Card key={room.id} className="bg-card/50 border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center p-4 gap-4">
                {/* Creator */}
                <div className="flex items-center gap-2 min-w-[120px]">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {room.creatorAvatar}
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-primary/50 flex items-center justify-center">
                    <img src={room.itemImage} alt={room.item} className="w-6 h-6 object-contain" />
                  </div>
                </div>

                {/* VS Animation */}
                <div className="flex-1 flex items-center justify-center">
                  {animatingRoom === room.id ? (
                    <div className={`w-12 h-12 rounded-full border-4 border-primary flex items-center justify-center ${flipping ? "animate-spin" : ""}`}>
                      <span className="text-lg font-bold text-primary">{coinResult ? coinResult[0].toUpperCase() : "?"}</span>
                    </div>
                  ) : room.status === "active" ? (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                          {room.creatorAvatar}
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold text-primary">VS</span>
                        {room.timer && room.timer > 0 && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Timer className="h-3 w-3" />
                            {room.timer}s
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                          {room.joinerAvatar}
                        </div>
                      </div>
                    </div>
                  ) : room.status === "completed" ? (
                    <div className="flex items-center gap-2">
                      <Badge className={room.winner === room.creator ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}>
                        {room.creator}
                      </Badge>
                      <span className="text-xs text-muted-foreground">vs</span>
                      <Badge className={room.winner === room.joiner ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}>
                        {room.joiner}
                      </Badge>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-sm">Waiting for opponent...</span>
                    </div>
                  )}
                </div>

                {/* Value & Actions */}
                <div className="flex items-center gap-4 min-w-[180px] justify-end">
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">{room.value.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{(room.value * 0.95).toFixed(0)} - {(room.value * 1.05).toFixed(0)}</p>
                  </div>
                  {room.status === "waiting" && (
                    <Button
                      size="sm"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => user ? handleJoin(room.id) : null}
                      disabled={!user}
                    >
                      Join
                    </Button>
                  )}
                  {room.status === "active" && !animatingRoom && (
                    <Button size="sm" variant="outline" className="border-border" onClick={() => handleFlip(room.id)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  )}
                  {room.status === "completed" && (
                    <Badge className="bg-primary/20 text-primary border-0">
                      <Sparkles className="h-3 w-3 mr-1" />
                      {room.winner} Won
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
