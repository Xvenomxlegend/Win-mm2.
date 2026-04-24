import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Crown, TrendingUp } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  user: string;
  avatar: string;
  wagered: number;
  won: number;
  profit: number;
  games: number;
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, user: "CryptoWhale", avatar: "CW", wagered: 250000, won: 185000, profit: -65000, games: 1205 },
  { rank: 2, user: "MM2King", avatar: "MK", wagered: 185000, won: 142000, profit: -43000, games: 892 },
  { rank: 3, user: "ProGamer123", avatar: "PG", wagered: 142000, won: 125000, profit: -17000, games: 756 },
  { rank: 4, user: "ShadowHunter", avatar: "SH", wagered: 98000, won: 87000, profit: -11000, games: 543 },
  { rank: 5, user: "LuckyBot", avatar: "LB", wagered: 87000, won: 95000, profit: 8000, games: 678 },
  { rank: 6, user: "TradeMaster", avatar: "TM", wagered: 76000, won: 68000, profit: -8000, games: 445 },
  { rank: 7, user: "ElitePlayer", avatar: "EP", wagered: 65000, won: 72000, profit: 7000, games: 389 },
  { rank: 8, user: "NoobSlayer", avatar: "NS", wagered: 54000, won: 48000, profit: -6000, games: 312 },
  { rank: 9, user: "KnifeCollector", avatar: "KC", wagered: 43000, won: 39000, profit: -4000, games: 267 },
  { rank: 10, user: "SpeedRunner", avatar: "SR", wagered: 32000, won: 35000, profit: 3000, games: 198 },
];

export default function Leaderboard() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Medal className="h-5 w-5 text-orange-400" />;
    return <span className="text-sm text-muted-foreground w-5 text-center">{rank}</span>;
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Leaderboard</h1>
          <p className="text-sm text-muted-foreground">Top players by total wagered</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {leaderboardData.slice(0, 3).map((entry) => (
          <Card key={entry.rank} className={`bg-card/50 border-border ${entry.rank === 1 ? "border-yellow-500/50" : entry.rank === 2 ? "border-gray-500/50" : "border-orange-500/50"}`}>
            <CardContent className="p-4 text-center">
              <div className="flex justify-center mb-2">
                {getRankIcon(entry.rank)}
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-lg font-bold text-primary mx-auto mb-2">
                {entry.avatar}
              </div>
              <p className="font-bold">{entry.user}</p>
              <p className="text-sm text-muted-foreground">{entry.wagered.toLocaleString()} wagered</p>
              <Badge className={`mt-2 ${entry.profit >= 0 ? "bg-green-500" : "bg-red-500"} text-white`}>
                <TrendingUp className="h-3 w-3 mr-1" />
                {entry.profit >= 0 ? "+" : ""}{entry.profit.toLocaleString()}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card/50 border-border">
        <CardContent className="p-6">
          <div className="space-y-2">
            {leaderboardData.map((entry) => (
              <div key={entry.rank} className="flex items-center gap-4 p-3 rounded-md bg-muted/50">
                <div className="w-8 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {entry.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{entry.user}</p>
                  <p className="text-xs text-muted-foreground">{entry.games} games</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{entry.wagered.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">wagered</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold">{entry.won.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">won</p>
                </div>
                <Badge className={`${entry.profit >= 0 ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"} border-0`}>
                  {entry.profit >= 0 ? "+" : ""}{entry.profit.toLocaleString()}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
