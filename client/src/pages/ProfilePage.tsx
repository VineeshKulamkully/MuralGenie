import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Settings, 
  Download, 
  CreditCard, 
  Heart, 
  Palette,
  Crown,
  HelpCircle,
  LogOut
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Mock user data
const mockUser = {
  name: "Alex Chen",
  email: "alex.chen@example.com",
  avatar: "/api/placeholder/80/80",
  joinDate: "January 2024",
  totalArtworks: 12,
  purchasedArtworks: 5,
  favoriteArtworks: 8,
  totalSpent: 89.94,
  subscription: "Premium" as const,
};

const menuItems = [
  {
    icon: Download,
    label: "My Downloads",
    description: "Access your purchased high-res artworks",
    badge: mockUser.purchasedArtworks.toString(),
  },
  {
    icon: Heart,
    label: "Favorites",
    description: "Artworks you've saved for later",
    badge: mockUser.favoriteArtworks.toString(),
  },
  {
    icon: CreditCard,
    label: "Billing & Payments",
    description: "Manage your subscription and payment methods",
  },
  {
    icon: Settings,
    label: "Settings",
    description: "App preferences and account settings",
  },
  {
    icon: HelpCircle,
    label: "Help & Support",
    description: "Get help and contact support",
  },
];

export default function ProfilePage() {
  const handleMenuClick = (label: string) => {
    console.log('Menu clicked:', label);
  };

  const handleUpgrade = () => {
    console.log('Upgrade subscription clicked');
  };

  const handleSignOut = () => {
    console.log('Sign out clicked');
  };

  return (
    <div className="container max-w-2xl mx-auto p-4 space-y-6 pb-20 md:pb-6">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={mockUser.avatar} alt={mockUser.name} />
            <AvatarFallback className="text-lg">
              {mockUser.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold">{mockUser.name}</h1>
              {mockUser.subscription === "Premium" && (
                <Badge variant="default" className="gap-1">
                  <Crown className="h-3 w-3" />
                  Premium
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{mockUser.email}</p>
            <p className="text-xs text-muted-foreground">
              Member since {mockUser.joinDate}
            </p>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Palette className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold">{mockUser.totalArtworks}</span>
            </div>
            <p className="text-xs text-muted-foreground">Created</p>
          </div>
        </Card>
        
        <Card className="p-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Download className="h-4 w-4 text-green-600" />
              <span className="text-2xl font-bold">{mockUser.purchasedArtworks}</span>
            </div>
            <p className="text-xs text-muted-foreground">Purchased</p>
          </div>
        </Card>
        
        <Card className="p-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="text-2xl font-bold">{mockUser.favoriteArtworks}</span>
            </div>
            <p className="text-xs text-muted-foreground">Favorites</p>
          </div>
        </Card>
        
        <Card className="p-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <CreditCard className="h-4 w-4 text-blue-600" />
              <span className="text-2xl font-bold">${mockUser.totalSpent}</span>
            </div>
            <p className="text-xs text-muted-foreground">Spent</p>
          </div>
        </Card>
      </div>

      {/* Subscription Status */}
      {mockUser.subscription !== "Premium" && (
        <Card className="p-6 bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-medium flex items-center gap-2">
                <Crown className="h-4 w-4 text-yellow-500" />
                Upgrade to Premium
              </h3>
              <p className="text-sm text-muted-foreground">
                Unlimited generations, priority processing, and more
              </p>
            </div>
            <Button onClick={handleUpgrade} data-testid="button-upgrade">
              Upgrade
            </Button>
          </div>
        </Card>
      )}

      {/* Menu Items */}
      <Card className="divide-y">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => handleMenuClick(item.label)}
              className="w-full p-4 text-left hover-elevate transition-colors"
              data-testid={`button-menu-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                {item.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </div>
            </button>
          );
        })}
      </Card>

      {/* Sign Out */}
      <Card className="p-4">
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className="w-full justify-start gap-3 text-destructive hover:text-destructive"
          data-testid="button-sign-out"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </Card>
    </div>
  );
}