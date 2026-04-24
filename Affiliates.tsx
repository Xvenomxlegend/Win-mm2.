import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Users, Gift, Copy, Check, TrendingUp, DollarSign, Percent } from "lucide-react";

export default function Affiliates() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);
  const affiliateCode = user?.affiliateCode || "WIN50";
  const affiliateLink = `https://winmm2.bet/ref/${affiliateCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(affiliateLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = {
    referrals: 12,
    totalEarnings: 450.50,
    wageredByRefs: 12500,
    commissionRate: 5,
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Affiliates</h1>
            <p className="text-sm text-muted-foreground">Earn by inviting friends</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          <Percent className="h-3 w-3 mr-1" />
          {stats.commissionRate}% Commission
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <Users className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.referrals}</p>
            <p className="text-sm text-muted-foreground">Total Referrals</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <DollarSign className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">${stats.totalEarnings.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground">Total Earnings</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <TrendingUp className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.wageredByRefs.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Wagered by Refs</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 border-border">
          <CardContent className="p-4">
            <Percent className="h-5 w-5 text-primary mb-2" />
            <p className="text-2xl font-bold">{stats.commissionRate}%</p>
            <p className="text-sm text-muted-foreground">Commission Rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Referral Link */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold">Your Referral Link</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Share this link with friends and earn {stats.commissionRate}% of their wagered amount!
          </p>
          <div className="flex items-center gap-2">
            <Input value={affiliateLink} readOnly className="bg-muted border-border" />
            <Button variant="ghost" size="icon" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Input value={affiliateCode} readOnly className="w-32 bg-muted border-border text-center font-bold" />
            <p className="text-sm text-muted-foreground">Or use code at signup</p>
          </div>
        </CardContent>
      </Card>

      {/* Race Banner */}
      <Card className="bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border-primary/30">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-primary">Weekly Race</h3>
              <p className="text-sm text-muted-foreground">Wager the most to win exclusive prizes!</p>
              <div className="mt-3 space-y-1">
                <p className="text-sm"><span className="text-primary font-bold">1st:</span> Chroma Godly + $500</p>
                <p className="text-sm"><span className="text-primary font-bold">2nd:</span> Ancient Knife + $250</p>
                <p className="text-sm"><span className="text-primary font-bold">3rd:</span> Godly Gun + $100</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Ends in</p>
              <p className="text-2xl font-bold text-primary">2d 14h 32m</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Free Box */}
      <Card className="bg-card/50 border-border">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold">Free Daily Box</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Open a free box every 24 hours for a chance to win MM2 items!
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={!user}>
            <Gift className="h-4 w-4 mr-1" />
            Open Free Box
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
