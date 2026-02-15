import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";

import heroImage from "@/assets/hero-mountain.jpg";
import kayaking from "@/assets/kayaking.jpg";
import rockClimbing from "@/assets/rock-climbing.jpg";
import campingNight from "@/assets/camping-night.jpg";
import hikingGroup from "@/assets/hiking-group.jpg";
import waterfall from "@/assets/waterfalls.jpg";
import winterTrail from "@/assets/forest-trail-run.jpg";
import firstAid from "@/assets/Winter-Hiking.jpg";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["All", "Hiking", "Camping", "Gear", "Safety", "Stories"];

const posts = [
  {
    id: 1,
    title: "10 Essential Hiking Tips for Beginners",
    excerpt:
      "Starting your hiking journey? Here are the most important things every beginner should know before hitting the trails.",
    image: hikingGroup,
    author: "Sarah Johnson",
    date: "Jan 10, 2026",
    category: "Hiking",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Best Camping Spots in the Mountain Region",
    excerpt:
      "Discover hidden gems and popular destinations for your next overnight adventure under the stars.",
    image: campingNight,
    author: "Mike Chen",
    date: "Jan 8, 2026",
    category: "Camping",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Gear Review: Top Kayaks for 2026",
    excerpt:
      "We tested the latest kayaks on the market. Here's what you need to know before making your purchase.",
    image: kayaking,
    author: "Emma Williams",
    date: "Jan 5, 2026",
    category: "Gear",
    readTime: "8 min read",
  },
  {
    id: 4,
    title: "Wilderness First Aid: A Complete Guide",
    excerpt:
      "Essential first aid knowledge every outdoor enthusiast should have before venturing into the wild.",
    image: heroImage,
    author: "David Park",
    date: "Jan 3, 2026",
    category: "Safety",
    readTime: "10 min read",
  },
  {
    id: 5,
    title: "My Journey to Summit Peak",
    excerpt:
      "A personal account of conquering one of the region's most challenging peaks after years of preparation.",
    image: rockClimbing,
    author: "Sarah Johnson",
    date: "Dec 28, 2025",
    category: "Stories",
    readTime: "12 min read",
  },
  {
    id: 6,
    title: "Winter Hiking: Staying Warm and Safe",
    excerpt:
      "Cold weather shouldn't stop your adventures. Learn how to prepare for winter trail conditions.",
    image: heroImage,
    author: "Mike Chen",
    date: "Dec 25, 2025",
    category: "Hiking",
    readTime: "6 min read",
  },
  {
    id: 7,
    title: "Top 5 Hidden Waterfalls You Must Explore",
    excerpt:
      "Escape the crowded tourist spots and discover breathtaking hidden waterfalls perfect for your next adventure.",
    image: heroImage,
    author: "Emma Williams",
    date: "Jan 12, 2026",
    category: "Stories",
    readTime: "6 min read",
  },
];


  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      post.category.toLowerCase() === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = posts[0];

  return (
    <Layout>
      {/* HERO */}
      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4">
          <span className="text-secondary font-semibold uppercase text-sm">
            Adventure Blog
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Stories, Tips & Inspiration
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Expert advice, gear reviews, and inspiring stories from our outdoor
            community.
          </p>
        </div>
      </section>

      {/* SEARCH (Moved Below Hero - Removed Sticky) */}
      <section className="py-8 bg-muted/40 border-b">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={
                    selectedCategory === category.toLowerCase()
                      ? "default"
                      : "outline"
                  }
                  size="sm"
                  onClick={() =>
                    setSelectedCategory(category.toLowerCase())
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-12 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <Link to={`/blog/${featuredPost.id}`} className="block group">
            <div className="grid md:grid-cols-2 gap-8 items-center bg-card rounded-xl p-6 shadow-md">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="rounded-xl object-cover w-full h-64 md:h-full"
              />
              <div>
                <Badge className="mb-4">{featuredPost.category}</Badge>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-4">
                  {featuredPost.excerpt}
                </p>
                <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <User size={14} /> {featuredPost.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {featuredPost.date}
                  </span>
                </div>
                <span className="text-primary flex items-center gap-1 font-semibold">
                  Read Article <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          {filteredPosts.length > 1 ? (
            <div className="grid gap-8 justify-center 
              grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">

              {filteredPosts.slice(1).map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="bg-card rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-bold mb-2 hover:text-primary transition">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Tag className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-bold mb-2">
                No articles found
              </h3>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
