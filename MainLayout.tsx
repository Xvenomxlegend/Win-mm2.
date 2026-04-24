import { Outlet, Link, useLocation } from "react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Sword,
  Flame,
  TrendingUp,
  CircleDot,
  Zap,
  ShoppingBag,
  Wallet,
  Trophy,
  Users,
  MessageSquare,
  Menu,
  X,
  LogIn,
  LogOut,
  User,
  Shield,
  ChevronRight,
  Gem,
  Gift,
} from "lucide-react";

const navItems = [
  { path: "/", label: "Coinflip", icon: Sword },
  { path: "/jackpot", label: "Jackpot", icon: Flame },
  { path: "/upgrader", label: "Upgrader", icon: TrendingUp },
  { path: "/roulette", label: "Roulette", icon: CircleDot },
  { path: "/crash", label: "Crash", icon: Zap },
  { path: "/marketplace", label: "Marketplace", icon: ShoppingBag },
  { path: "/wallet", label: "Wallet", icon: Wallet },
  { path: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { path: "/affiliates", label: "Affiliates", icon: Users },
];

const chatMessages = [
  { id: 1, user: "ProGamer123", message: "Just won a Chroma on coinflip!", color: "text-yellow-400" },
  { id: 2, user: "MM2King", message: "Anyone want to 1v1?", color: "text-green-400" },
  { id: 3, user: "TraderX", message: "Selling ancient knife cheap", color: "text-blue-400" },
  { id: 4, user: "LuckyBot", message: "Jackpot is heating up!", color: "text-purple-400" },
  { id: 5, user: "NewPlayer", message: "How do I deposit?", color: "text-gray-400" },
  { id: 6, user: "CryptoWhale", message: "Just deposited 0.5 BTC", color: "text-orange-400" },
  { id: 7, user: "KnifeCollector", message: "Looking for vampire set", color: "text-red-400" },
  { id: 8, user: "WinStreak", message: "5 wins in a row baby!", color: "text-emerald-400" },
  { id: 9, user: "Admin", message: "Race event starting soon!", color: "text-cyan-400" },
  { id: 10, user: "NoobSlayer", message: "GG everyone", color: "text-pink-400" },
];

export default function MainLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const [chatInput, setChatInput] = useState("");

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="w-64 h-full bg-sidebar-background border-r border-border" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <Link to="/" className="flex items-center gap-2">
                <img src="/logo.png" alt="winMM2" className="h-8 w-auto" />
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <ScrollArea className="h-[calc(100vh-70px)]">
              <div className="p-2 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/20 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                      {item.path === "/" && (
                        <Badge variant="secondary" className="ml-auto text-xs">HOT</Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </div>
      )}

      {/* Left sidebar - Navigation */}
      <aside className="hidden lg:flex w-64 flex-col bg-sidebar-background border-r border-border">
        <div className="flex items-center gap-2 p-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="winMM2" className="h-10 w-auto" />
          </Link>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Games
            </div>
            {navItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary/15 text-primary border-l-2 border-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {item.path === "/" && (
                    <Badge className="ml-auto text-xs bg-primary/20 text-primary border-0">HOT</Badge>
                  )}
                </Link>
              );
            })}
            <Separator className="my-2 bg-border" />
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Features
            </div>
            {navItems.slice(5).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary/15 text-primary border-l-2 border-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            {user?.role === "admin" && (
              <>
                <Separator className="my-2 bg-border" />
                <Link
                  to="/admin"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === "/admin"
                      ? "bg-destructive/20 text-destructive border-l-2 border-destructive"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  Admin Panel
                </Link>
              </>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border">
          {user ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.name || "User"}</p>
                  <p className="text-xs text-muted-foreground">${Number(user.balance || 0).toFixed(2)}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <Link to="/login">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
            </Link>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-card/50">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 lg:hidden">
              <img src="/logo.png" alt="winMM2" className="h-8 w-auto" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 border border-primary/20">
                  <Gem className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-primary">${Number(user.balance || 0).toFixed(2)}</span>
                </div>
                <Link to="/wallet">
                  <Button size="sm" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                    <Wallet className="h-4 w-4 mr-1" />
                    Deposit
                  </Button>
                </Link>
              </>
            )}
            {!user && (
              <Link to="/login">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <LogIn className="h-4 w-4 mr-1" />
                  Login
                </Button>
              </Link>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex"
              onClick={() => setChatOpen(!chatOpen)}
            >
              <MessageSquare className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <div className="flex flex-1 overflow-hidden">
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>

          {/* Right sidebar - Chat */}
          {chatOpen && (
            <aside className="hidden lg:flex w-72 flex-col bg-sidebar-background border-l border-border">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold">Chat</span>
                </div>
                <Badge variant="secondary" className="text-xs">128 online</Badge>
              </div>
              <ScrollArea className="flex-1 px-3 py-2">
                <div className="space-y-2">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="text-sm">
                      <span className={`font-semibold ${msg.color}`}>{msg.user}:</span>{" "}
                      <span className="text-muted-foreground">{msg.message}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-3 border-t border-border space-y-2">
                <Input
                  placeholder="Type a message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="bg-muted border-0 text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && chatInput.trim()) {
                      setChatInput("");
                    }
                  }}
                />
                <div className="flex gap-2">
                  <Link to="/affiliates" className="flex-1">
                    <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground hover:text-primary">
                      <Gift className="h-3 w-3 mr-1" />
                      Free Box
                    </Button>
                  </Link>
                  <Link to="/wallet" className="flex-1">
                    <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground hover:text-primary">
                      <ChevronRight className="h-3 w-3 mr-1" />
                      Balance
                    </Button>
                  </Link>
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}
