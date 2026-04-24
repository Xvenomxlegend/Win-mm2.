import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Users, DollarSign, Activity, Search, Ban, Check, AlertTriangle } from "lucide-react";
import { Navigate } from "react-router";

const stats = {
  totalUsers: 1245,
  activeUsers: 89,
  totalWagered: 450000,
  totalDeposits: 125000,
  totalWithdrawals: 98000,
  houseProfit: 27000,
};

const recentUsers = [
  { id: 1, name: "CryptoWhale", balance: 5000, wagered: 250000, status: "active" },
  { id: 2, name: "MM2King", balance: 3200, wagered: 185000, status: "active" },
  { id: 3, name: "ProGamer123", balance: 1500, wagered: 142000, status: "active" },
  { id: 4, name: "Suspicious1", balance: 0, wagered: 5000, status: "banned" },
  { id: 5, name: "NewPlayer", balance: 100, wagered: 0, status: "active" },
];

const pendingTransactions = [
  { id: 1, user: "CryptoWhale", type: "withdraw", amount: 500, currency: "USD", status: "pending" },
  { id: 2, user: "MM2King", type: "deposit", amount: 250, currency: "USD", status: "pending" },
  { id: 3, user: "ProGamer123", type: "withdraw", amount: 0.02, currency: "BTC", status: "pending" },
];

export default function Admin() {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return <Navigate to="/" />;
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-sm text-muted-foreground">Manage users, games, and transactions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <Users className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.totalUsers}</p>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <Activity className="h-5 w-5 text-green-500 mb-2" />
            <p className="text-2xl font-bold">{stats.activeUsers}</p>
            <p className="text-sm text-muted-foreground">Active Now</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <DollarSign className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.totalWagered.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Total Wagered</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <DollarSign className="h-5 w-5 text-green-500 mb-2" />
            <p className="text-2xl font-bold">{stats.totalDeposits.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Deposits</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <DollarSign className="h-5 w-5 text-red-500 mb-2" />
            <p className="text-2xl font-bold">{stats.totalWithdrawals.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Withdrawals</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <DollarSign className="h-5 w-5 text-yellow-500 mb-2" />
            <p className="text-2xl font-bold">{stats.houseProfit.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">House Profit</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users">
        <TabsList className="bg-muted border-border">
          <TabsTrigger value="users" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Users className="h-4 w-4 mr-1" />
            Users
          </TabsTrigger>
          <TabsTrigger value="transactions" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <DollarSign className="h-4 w-4 mr-1" />
            Transactions
          </TabsTrigger>
          <TabsTrigger value="games" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Activity className="h-4 w-4 mr-1" />
            Games
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="bg-muted border-border" />
              </div>
              <div className="space-y-2">
                {recentUsers.map((u) => (
                  <div key={u.id} className="flex items-center gap-4 p-3 rounded-md bg-muted/50">
                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                      {u.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{u.name}</p>
                      <p className="text-xs text-muted-foreground">${u.balance} balance | {u.wagered.toLocaleString()} wagered</p>
                    </div>
                    <Badge className={`${u.status === "active" ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"} border-0`}>
                      {u.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                      <Ban className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold">Pending Transactions</h3>
              <div className="space-y-2">
                {pendingTransactions.map((tx) => (
                  <div key={tx.id} className="flex items-center gap-4 p-3 rounded-md bg-muted/50">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${tx.type === "deposit" ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}>
                      {tx.type === "deposit" ? "+" : "-"}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{tx.user}</p>
                      <p className="text-xs text-muted-foreground">{tx.type} {tx.amount} {tx.currency}</p>
                    </div>
                    <Badge variant="secondary">{tx.status}</Badge>
                    <Button variant="ghost" size="sm" className="text-green-500">
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-500">
                      <AlertTriangle className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="games" className="space-y-4">
          <Card className="bg-card/50 border-border">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-bold">Game Statistics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">452</p>
                  <p className="text-sm text-muted-foreground">Coinflips Today</p>
                </div>
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">128</p>
                  <p className="text-sm text-muted-foreground">Jackpots Today</p>
                </div>
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">89</p>
                  <p className="text-sm text-muted-foreground">Roulette Spins</p>
                </div>
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">67</p>
                  <p className="text-sm text-muted-foreground">Crash Games</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
