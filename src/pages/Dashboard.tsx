import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Users,
  Camera,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Check,
  X,
  Upload,
  Clock,
  Mountain,
  Trophy,
  Activity,
  Shield,
  CloudSun,
  Flame,
  User,
  Star,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-mountain.jpg";
import kayaking from "@/assets/kayaking.jpg";
import rockClimbing from "@/assets/rock-climbing.jpg";
import campingNight from "@/assets/camping-night.jpg";
import hikingGroup from "@/assets/hiking-group.jpg";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("events");

  const upcomingEvents = [
    {
      id: 1,
      title: "Summit Trail Expedition",
      date: "Jan 25, 2026",
      time: "6:00 AM",
      location: "Rocky Mountain Park",
      image: heroImage,
      status: "confirmed",
      difficulty: "Moderate",
    },
    {
      id: 2,
      title: "Sunrise Kayaking",
      date: "Jan 28, 2026",
      time: "5:30 AM",
      location: "Crystal Lake",
      image: kayaking,
      status: "pending",
      difficulty: "Easy",
    },
    {
      id: 3,
      title: "Rock Climbing Workshop",
      date: "Feb 5, 2026",
      time: "9:00 AM",
      location: "Boulder Canyon",
      image: rockClimbing,
      status: "available",
      difficulty: "Advanced",
    },
    {
      id: 4,
      title: "Night Sky Camping",
      date: "Feb 10, 2026",
      time: "4:00 PM",
      location: "Starlight Valley",
      image: campingNight,
      status: "available",
      difficulty: "Beginner",
    },
  ];

  const tripDetails = [
    {
      id: 1,
      title: "Summit Trail Expedition",
      date: "Jan 25, 2026",
      meetingPoint: "Trailhead Parking Lot A",
      leader: "Sarah Johnson",
      checklist: ["Hiking boots", "Water (2L)", "Snacks", "Rain jacket", "First aid kit"],
      notes: "Expect early morning cold. Trail has some steep sections.",
    },
  ];

  const photos = [
    { id: 1, src: heroImage, event: "Mountain Trek", date: "Dec 15, 2025" },
    { id: 2, src: kayaking, event: "Lake Adventure", date: "Dec 10, 2025" },
    { id: 3, src: campingNight, event: "Stargazing Camp", date: "Dec 5, 2025" },
    { id: 4, src: rockClimbing, event: "Climbing Day", date: "Nov 28, 2025" },
    { id: 5, src: hikingGroup, event: "Forest Hike", date: "Nov 20, 2025" },
    { id: 6, src: heroImage, event: "Sunset Peak", date: "Nov 15, 2025" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-success text-success-foreground">Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
      default:
        return <Badge variant="outline" className="border-primary text-primary">Available</Badge>;
    }
  };

  return (
<div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg hero-gradient flex items-center justify-center">
              <Mountain className="w-6 h-6 text-primary-foreground" />
            </div>
<span className="font-heading text-lg font-bold text-foreground block">
              Adventure Club
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <Settings className="w-5 h-5 text-muted-foreground" />
            <LogOut className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-10">

        {/* PROFILE + MEMBERSHIP */}
        <div className="grid lg:grid-cols-3 gap-6">
<div className="bg-white border border-border rounded-2xl shadow-sm hover:shadow-md transition p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="font-bold text-lg">Alex Johnson</h2>
                <p className="text-sm text-muted-foreground">Elite Member</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Adventure Level: <span className="font-semibold">Trailblazer</span>
            </div>
            <div className="bg-muted h-2 rounded-full">
              <div className="bg-primary h-2 rounded-full w-3/4"></div>
            </div>
          </div>

          <div className="card-adventure p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-success" />
              <h3 className="font-semibold">Membership Active</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Valid until Dec 2026
            </p>
            <Button size="sm">Upgrade Plan</Button>
          </div>

          <div className="card-adventure p-6 space-y-3">
            <div className="flex items-center gap-2">
              <CloudSun className="w-5 h-5 text-secondary" />
              <h3 className="font-semibold">Weather Forecast</h3>
            </div>
            <p className="text-sm">Rocky Mountain Park</p>
            <p className="text-2xl font-bold">12°C</p>
            <p className="text-sm text-muted-foreground">Clear skies</p>
          </div>
        </div>

        {/* STATS (UNCHANGED) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Calendar, label: "Events Joined", value: "24" },
            { icon: MapPin, label: "Trails Explored", value: "18" },
            { icon: Camera, label: "Photos Shared", value: "156" },
            { icon: Users, label: "Friends Made", value: "42" },
          ].map((stat) => (
            <div key={stat.label} className="card-adventure p-5">
              <stat.icon className="w-6 h-6 text-primary mb-3" />
              <div className="font-heading text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ACHIEVEMENTS + ACTIVITY */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card-adventure p-6">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Achievements</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-muted p-4 rounded-lg">
                <Flame className="w-5 h-5 text-orange-500 mb-2" />
                10 Hikes Completed
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <Star className="w-5 h-5 text-yellow-500 mb-2" />
                5 Peaks Conquered
              </div>
            </div>
          </div>

          <div className="card-adventure p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Recent Activity</h3>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>✔ Joined Summit Trail Expedition</li>
              <li>📸 Uploaded 12 new photos</li>
              <li>🏕 Completed Forest Hike</li>
              <li>🔥 Earned “Trailblazer” Badge</li>
            </ul>
          </div>
        </div>

        {/* TABS (YOUR ORIGINAL FULL FEATURES REMAIN) */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-muted p-1 rounded-xl">
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="trips">Trip Details</TabsTrigger>
            <TabsTrigger value="photos">Photos</TabsTrigger>
          </TabsList>

          {/* EVENTS */}
          <TabsContent value="events" className="space-y-4 mt-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="card-adventure p-4 flex gap-4">
                <img src={event.image} className="w-32 h-24 object-cover rounded-lg" />
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-bold">{event.title}</h3>
                    {getStatusBadge(event.status)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {event.date} • {event.time} • {event.location}
                  </p>
                </div>
              </div>
            ))}
          </TabsContent>

          {/* TRIPS */}
          <TabsContent value="trips" className="mt-6 space-y-4">
            {tripDetails.map((trip) => (
              <div key={trip.id} className="card-adventure p-6">
                <h3 className="font-bold text-lg">{trip.title}</h3>
                <p className="text-sm text-muted-foreground">{trip.notes}</p>
              </div>
            ))}
          </TabsContent>

          {/* PHOTOS */}
          <TabsContent value="photos" className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {photos.map((photo) => (
                <div key={photo.id} className="rounded-xl overflow-hidden">
                  <img src={photo.src} className="w-full h-40 object-cover" />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
};

export default Dashboard;
