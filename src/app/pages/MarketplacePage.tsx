import { useState } from "react";
import {
  ArrowLeft,
  Search,
  Star,
  Shield,
  Package,
  Plus,
  X,
  Check,
  MessageCircle,
  TrendingUp,
  DollarSign,
  Eye,
  Clock,
  MapPin,
  Truck,
  Lock,
  CheckCircle,
  Handshake,
  Filter,
  Heart,
  Zap,
  RefreshCw,
  ChevronRight,
  Award,
  AlertCircle,
  Tag,
} from "lucide-react";
const logoImg =
  "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";

type Lang = "en" | "am";
type AccountType = "buyer" | "seller";
interface AuthUser {
  name: string;
  email: string;
  accountType: AccountType;
}
const BROKER_FEE_RATE = 0.05;
const ACCENT = "#d4ed54";

// ── Types ──────────────────────────────────────────────────────────────────
interface Seller {
  id: string;
  name: string;
  rating: number;
  sales: number;
  avatar: string;
  joined: string;
  verified: boolean;
  location: string;
}
interface Listing {
  id: string;
  title: string;
  category: string;
  condition: "Like New" | "Excellent" | "Good" | "Fair";
  price: number;
  negotiable: boolean;
  img: string;
  seller: Seller;
  description: string;
  specs: string;
  location: string;
  posted: string;
  views: number;
  status: "active" | "sold" | "pending";
  offersCount: number;
}
interface Offer {
  id: string;
  listingId: string;
  listingTitle: string;
  buyerName: string;
  buyerAvatar: string;
  amount: number;
  message: string;
  status: "pending" | "accepted" | "declined" | "countered";
  time: string;
  counterAmount?: number;
}

// ── Constants ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Smartphone",
  "Laptop",
  "Tablet",
  "Console",
  "Audio",
  "Smartwatch",
  "Appliances",
];
const CONDITIONS = ["Like New", "Excellent", "Good", "Fair"] as const;
const CONDITION_STYLE: Record<string, { bg: string; color: string }> = {
  "Like New": { bg: "#DCFCE7", color: "#166534" },
  Excellent: { bg: "#DBEAFE", color: "#1E40AF" },
  Good: { bg: "#FEF9C3", color: "#854D0E" },
  Fair: { bg: "#FEE2E2", color: "#991B1B" },
};
const AVATAR_COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
  "#F97316",
];

// ── Mock Data ──────────────────────────────────────────────────────────────
const MOCK_SELLERS: Seller[] = [
  {
    id: "s1",
    name: "Yonas K.",
    rating: 4.9,
    sales: 47,
    avatar: "YK",
    joined: "Jan 2023",
    verified: true,
    location: "Addis Ababa",
  },
  {
    id: "s2",
    name: "Mekdes G.",
    rating: 4.7,
    sales: 23,
    avatar: "MG",
    joined: "Jun 2023",
    verified: true,
    location: "Dire Dawa",
  },
  {
    id: "s3",
    name: "Daniel A.",
    rating: 4.5,
    sales: 12,
    avatar: "DA",
    joined: "Mar 2024",
    verified: false,
    location: "Hawassa",
  },
  {
    id: "s4",
    name: "Tigist B.",
    rating: 4.8,
    sales: 31,
    avatar: "TB",
    joined: "Sep 2023",
    verified: true,
    location: "Mekelle",
  },
  {
    id: "s5",
    name: "Henok F.",
    rating: 4.6,
    sales: 19,
    avatar: "HF",
    joined: "Nov 2023",
    verified: true,
    location: "Bahir Dar",
  },
  {
    id: "s6",
    name: "Selam T.",
    rating: 4.3,
    sales: 7,
    avatar: "ST",
    joined: "Feb 2025",
    verified: false,
    location: "Gondar",
  },
];

const INITIAL_LISTINGS: Listing[] = [
  {
    id: "L1",
    title: "iPhone 13 Pro — 256GB Graphite",
    category: "Smartphone",
    condition: "Excellent",
    price: 520,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1596112879316-362ac068f965?w=480",
    seller: MOCK_SELLERS[0],
    description:
      "Perfect working condition, minimal scratches. Original box included, charged less than 200 times. Battery health 91%.",
    specs: "A15 Bionic · 256GB · 6GB RAM",
    location: "Addis Ababa",
    posted: "2 days ago",
    views: 284,
    status: "active",
    offersCount: 3,
  },
  {
    id: "L2",
    title: "MacBook Air M1 — 8GB/256GB Space Gray",
    category: "Laptop",
    condition: "Good",
    price: 720,
    negotiable: false,
    img: "https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?w=480",
    seller: MOCK_SELLERS[1],
    description:
      "Used for university, no dents. Battery cycles: 340. macOS Sonoma installed.",
    specs: "Apple M1 · 8GB · 256GB SSD",
    location: "Dire Dawa",
    posted: "5 days ago",
    views: 412,
    status: "active",
    offersCount: 5,
  },
  {
    id: "L3",
    title: "Samsung Galaxy S23 — 128GB Phantom Black",
    category: "Smartphone",
    condition: "Like New",
    price: 395,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1662561466246-296d8d096200?w=480",
    seller: MOCK_SELLERS[2],
    description:
      "Only used 3 months, screen protector on since day one. Full box with accessories.",
    specs: "Snapdragon 8 Gen 2 · 128GB · 8GB RAM",
    location: "Hawassa",
    posted: "1 day ago",
    views: 198,
    status: "active",
    offersCount: 1,
  },
  {
    id: "L4",
    title: 'iPad Pro 11" M2 — 256GB Wi-Fi',
    category: "Tablet",
    condition: "Excellent",
    price: 650,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=480",
    seller: MOCK_SELLERS[3],
    description:
      "Used with Apple Pencil for sketching. Screen is perfect. Original charging cable included.",
    specs: "Apple M2 · 256GB · 11-inch Liquid Retina",
    location: "Mekelle",
    posted: "3 days ago",
    views: 156,
    status: "active",
    offersCount: 2,
  },
  {
    id: "L5",
    title: "Sony WH-1000XM5 Headphones",
    category: "Audio",
    condition: "Like New",
    price: 189,
    negotiable: false,
    img: "https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=480",
    seller: MOCK_SELLERS[4],
    description:
      "Used only 10 times. Excellent ANC. Carrying case and all cables included.",
    specs: "30h battery · ANC · Bluetooth 5.2",
    location: "Bahir Dar",
    posted: "1 week ago",
    views: 89,
    status: "active",
    offersCount: 0,
  },
  {
    id: "L6",
    title: "Apple Watch Series 8 — 45mm Midnight",
    category: "Smartwatch",
    condition: "Good",
    price: 245,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=480",
    seller: MOCK_SELLERS[5],
    description:
      "Minor scuffs on casing, screen is perfect. Silicone band included. Battery health 88%.",
    specs: "Always-on Retina · GPS · ECG sensor",
    location: "Gondar",
    posted: "4 days ago",
    views: 127,
    status: "active",
    offersCount: 1,
  },
  {
    id: "L7",
    title: 'MacBook Pro 14" M3 — 16GB/512GB',
    category: "Laptop",
    condition: "Excellent",
    price: 1280,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=480",
    seller: MOCK_SELLERS[0],
    description:
      "Purchased 6 months ago for freelance work. Comes with charger and sleeve. Zero defects.",
    specs: 'Apple M3 · 16GB · 512GB SSD · 14.2" Liquid Retina XDR',
    location: "Addis Ababa",
    posted: "2 weeks ago",
    views: 203,
    status: "active",
    offersCount: 4,
  },
  {
    id: "L8",
    title: "PlayStation 5 — Disc Edition + 2 Controllers",
    category: "Console",
    condition: "Excellent",
    price: 390,
    negotiable: false,
    img: "https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=480",
    seller: MOCK_SELLERS[3],
    description:
      "Bought 2023, used casually on weekends. 2 DualSense controllers. All original cables.",
    specs: "AMD Zen 2 · 825GB SSD · 4K @ 120fps",
    location: "Mekelle",
    posted: "6 days ago",
    views: 347,
    status: "active",
    offersCount: 6,
  },
];

const MY_SELLER: Seller = {
  id: "me",
  name: "Abebe M.",
  rating: 4.6,
  sales: 8,
  avatar: "AM",
  joined: "Mar 2025",
  verified: false,
  location: "Addis Ababa",
};
const MY_LISTINGS_INIT: Listing[] = [
  {
    id: "MY1",
    title: "iPhone 12 — 64GB Blue",
    category: "Smartphone",
    condition: "Good",
    price: 299,
    negotiable: true,
    img: "https://images.unsplash.com/photo-1596112879316-362ac068f965?w=480",
    seller: MY_SELLER,
    description:
      "Good condition, minor scuffs on corners. Battery health 84%. Original charger.",
    specs: "A14 Bionic · 64GB",
    location: "Addis Ababa",
    posted: "3 days ago",
    views: 74,
    status: "active",
    offersCount: 2,
  },
  {
    id: "MY2",
    title: "Logitech MX Master 3 Mouse",
    category: "Appliances",
    condition: "Like New",
    price: 59,
    negotiable: false,
    img: "https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=480",
    seller: MY_SELLER,
    description: "Barely used, still in original box with all accessories.",
    specs: "Wireless · USB-C · 70-day battery",
    location: "Addis Ababa",
    posted: "1 week ago",
    views: 41,
    status: "sold",
    offersCount: 1,
  },
];

const OFFERS_INIT: Offer[] = [
  {
    id: "O1",
    listingId: "MY1",
    listingTitle: "iPhone 12 — 64GB Blue",
    buyerName: "Biruk A.",
    buyerAvatar: "BA",
    amount: 270,
    message:
      "I'll pick it up today if you accept! Can meet anywhere in the city.",
    status: "pending",
    time: "2 hours ago",
  },
  {
    id: "O2",
    listingId: "MY1",
    listingTitle: "iPhone 12 — 64GB Blue",
    buyerName: "Sara M.",
    buyerAvatar: "SM",
    amount: 285,
    message: "Best I can do. Phone needed urgently for work.",
    status: "pending",
    time: "5 hours ago",
  },
  {
    id: "O3",
    listingId: "MY2",
    listingTitle: "Logitech MX Master 3",
    buyerName: "Dawit G.",
    buyerAvatar: "DG",
    amount: 55,
    message: "Can we do $55? I can pick up today.",
    status: "accepted",
    time: "2 days ago",
  },
];

const SALES_HISTORY = [
  {
    id: "SH1",
    title: "Samsung Galaxy Tab A8",
    buyer: "Almaz T.",
    amount: 149,
    fee: 7.45,
    net: 141.55,
    date: "Feb 28, 2025",
  },
  {
    id: "SH2",
    title: "Kindle Paperwhite 11th",
    buyer: "Tesfaye K.",
    amount: 89,
    fee: 4.45,
    net: 84.55,
    date: "Jan 15, 2025",
  },
  {
    id: "SH3",
    title: "AirPods 3rd Gen",
    buyer: "Hiwot B.",
    amount: 110,
    fee: 5.5,
    net: 104.5,
    date: "Dec 10, 2024",
  },
];

// ── Helper Components ──────────────────────────────────────────────────────
function Avatar({
  initials,
  size = 36,
  idx = 0,
}: {
  initials: string;
  size?: number;
  idx?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: AVATAR_COLORS[idx % AVATAR_COLORS.length],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.33,
        fontWeight: 800,
        color: "#fff",
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          color={i <= Math.round(rating) ? "#F59E0B" : "#E5E7EB"}
          fill={i <= Math.round(rating) ? "#F59E0B" : "none"}
        />
      ))}
      <span style={{ fontSize: size, color: "#6B7280", marginLeft: 3 }}>
        {rating}
      </span>
    </span>
  );
}

function CondBadge({ condition }: { condition: string }) {
  const s = CONDITION_STYLE[condition] ?? CONDITION_STYLE["Good"];
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        fontSize: 11,
        fontWeight: 700,
        borderRadius: 100,
        padding: "3px 9px",
      }}
    >
      {condition}
    </span>
  );
}

function BrokerBadge({ compact }: { compact?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        background: "#EEF2FF",
        borderRadius: 6,
        padding: compact ? "3px 7px" : "5px 10px",
      }}
    >
      <Shield size={compact ? 10 : 12} color="#6366F1" />
      <span
        style={{
          fontSize: compact ? 10 : 11,
          fontWeight: 600,
          color: "#6366F1",
        }}
      >
        {compact ? "Escrow" : "Broker Protected"}
      </span>
    </div>
  );
}

// ── Listing Card ───────────────────────────────────────────────────────────
function ListingCard({
  listing,
  onView,
  onOffer,
  wishlist,
  onWishlist,
}: {
  listing: Listing;
  onView: () => void;
  onOffer: () => void;
  wishlist: Set<string>;
  onWishlist: (id: string) => void;
}) {
  const fee = Math.round(listing.price * BROKER_FEE_RATE);
  const wished = wishlist.has(listing.id);
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        border: "1px solid #E5E7EB",
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.15s, transform 0.15s",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 8px 24px rgba(0,0,0,0.12)";
        (e.currentTarget as HTMLDivElement).style.transform =
          "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          "0 1px 4px rgba(0,0,0,0.05)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
      }}
      onClick={onView}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          height: 180,
          overflow: "hidden",
          background: "#F9FAFB",
        }}
      >
        <img
          src={listing.img}
          alt={listing.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{ position: "absolute", top: 10, left: 10 }}>
          <CondBadge condition={listing.condition} />
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWishlist(listing.id);
          }}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            background: "rgba(255,255,255,0.9)",
            border: "none",
            borderRadius: "50%",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          <Heart
            size={14}
            color={wished ? "#EF4444" : "#9CA3AF"}
            fill={wished ? "#EF4444" : "none"}
          />
        </button>
        {listing.status === "sold" && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                background: "#EF4444",
                color: "#fff",
                fontWeight: 800,
                fontSize: 14,
                borderRadius: 8,
                padding: "6px 18px",
                letterSpacing: 1,
              }}
            >
              SOLD
            </span>
          </div>
        )}
      </div>
      {/* Body */}
      <div
        style={{
          padding: "14px 16px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 700,
              color: "#111827",
              lineHeight: 1.35,
              marginBottom: 4,
            }}
          >
            {listing.title}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontSize: 11,
              color: "#9CA3AF",
            }}
          >
            <MapPin size={10} />
            {listing.location} · <Clock size={10} />
            {listing.posted}
          </div>
        </div>
        {/* Seller */}
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <Avatar
            initials={listing.seller.avatar}
            size={26}
            idx={MOCK_SELLERS.indexOf(listing.seller)}
          />
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {listing.seller.name}
              {listing.seller.verified && (
                <CheckCircle size={11} color="#10B981" />
              )}
            </div>
            <Stars rating={listing.seller.rating} size={10} />
          </div>
        </div>
        {/* Price + meta */}
        <div style={{ marginTop: "auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 6,
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 900, color: "#111827" }}>
              ${listing.price}
            </span>
            {listing.negotiable && (
              <span
                style={{
                  fontSize: 11,
                  color: "#10B981",
                  fontWeight: 600,
                  background: "#ECFDF5",
                  borderRadius: 100,
                  padding: "1px 7px",
                }}
              >
                Negotiable
              </span>
            )}
          </div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 8 }}>
            +${fee} platform fee · Escrow protected
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <BrokerBadge compact />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 11,
                color: "#9CA3AF",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Eye size={10} />
                {listing.views}
              </span>
              {listing.offersCount > 0 && (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    color: "#6366F1",
                    fontWeight: 600,
                  }}
                >
                  <MessageCircle size={10} />
                  {listing.offersCount}
                </span>
              )}
            </div>
          </div>
        </div>
        {/* CTA */}
        {listing.status === "active" && (
          <div
            style={{ display: "flex", gap: 7 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onOffer}
              style={{
                flex: 1,
                padding: "9px",
                border: "1.5px solid #6366F1",
                borderRadius: 9,
                background: "#fff",
                color: "#6366F1",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Make Offer
            </button>
            <button
              onClick={onView}
              style={{
                flex: 1,
                padding: "9px",
                background: "#111827",
                border: "none",
                borderRadius: 9,
                color: "#fff",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Buy Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Listing Detail Modal ───────────────────────────────────────────────────
function ListingDetailModal({
  listing,
  onClose,
  onOffer,
}: {
  listing: Listing;
  onClose: () => void;
  onOffer: () => void;
}) {
  const fee = Math.round(listing.price * BROKER_FEE_RATE);
  const sellerIdx = MOCK_SELLERS.indexOf(listing.seller);
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 500,
          backdropFilter: "blur(4px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(860px,94vw)",
          maxHeight: "92vh",
          background: "#fff",
          borderRadius: 20,
          zIndex: 501,
          boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <CondBadge condition={listing.condition} />
            <BrokerBadge />
            {listing.negotiable && (
              <span
                style={{
                  fontSize: 11,
                  color: "#10B981",
                  fontWeight: 600,
                  background: "#ECFDF5",
                  borderRadius: 100,
                  padding: "3px 9px",
                }}
              >
                Negotiable
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#F3F4F6",
              border: "none",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              display: "flex",
            }}
          >
            <X size={18} />
          </button>
        </div>
        {/* Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            flex: 1,
            overflow: "hidden",
          }}
        >
          {/* Left: image */}
          <div
            style={{
              background: "#F9FAFB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <img
              src={listing.img}
              alt={listing.title}
              style={{
                width: "100%",
                maxHeight: 320,
                objectFit: "cover",
                borderRadius: 14,
              }}
            />
          </div>
          {/* Right: details */}
          <div style={{ overflowY: "auto", padding: "28px" }}>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#111827",
                marginBottom: 6,
                lineHeight: 1.3,
              }}
            >
              {listing.title}
            </h2>
            <div
              style={{
                fontSize: 12,
                color: "#9CA3AF",
                marginBottom: 14,
                display: "flex",
                gap: 8,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <MapPin size={11} />
                {listing.location}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Clock size={11} />
                {listing.posted}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Eye size={11} />
                {listing.views} views
              </span>
            </div>
            {/* Price */}
            <div
              style={{
                background: "#F9FAFB",
                borderRadius: 12,
                padding: "16px",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{ fontSize: 28, fontWeight: 900, color: "#111827" }}
                >
                  ${listing.price}
                </span>
                {listing.negotiable && (
                  <span
                    style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}
                  >
                    · Negotiable
                  </span>
                )}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                  fontSize: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#6B7280",
                  }}
                >
                  <span>Item price</span>
                  <span style={{ fontWeight: 600, color: "#111827" }}>
                    ${listing.price}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#6B7280",
                  }}
                >
                  <span>Broker fee (5%)</span>
                  <span style={{ fontWeight: 600, color: "#6366F1" }}>
                    ${fee}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#111827",
                    fontWeight: 700,
                    fontSize: 13,
                    gridColumn: "1/-1",
                    paddingTop: 6,
                    borderTop: "1px solid #E5E7EB",
                  }}
                >
                  <span>You pay total</span>
                  <span>${listing.price + fee}</span>
                </div>
              </div>
            </div>
            {/* Seller card */}
            <div
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#9CA3AF",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: 10,
                }}
              >
                Seller
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar
                  initials={listing.seller.avatar}
                  size={40}
                  idx={sellerIdx >= 0 ? sellerIdx : 0}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#111827",
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    {listing.seller.name}
                    {listing.seller.verified && (
                      <span
                        style={{
                          background: "#DCFCE7",
                          color: "#166534",
                          fontSize: 10,
                          fontWeight: 700,
                          borderRadius: 100,
                          padding: "1px 7px",
                        }}
                      >
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <Stars rating={listing.seller.rating} size={11} />
                </div>
                <div
                  style={{ textAlign: "right", fontSize: 11, color: "#9CA3AF" }}
                >
                  <div
                    style={{ fontWeight: 700, color: "#111827", fontSize: 13 }}
                  >
                    {listing.seller.sales} sales
                  </div>
                  <div>Since {listing.seller.joined}</div>
                </div>
              </div>
            </div>
            {/* Description */}
            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#9CA3AF",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Description
              </div>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#374151",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {listing.description}
              </p>
            </div>
            {/* Specs */}
            <div
              style={{
                background: "#F9FAFB",
                borderRadius: 10,
                padding: "10px 14px",
                marginBottom: 18,
                fontSize: 12.5,
                color: "#374151",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Zap size={13} color="#6366F1" />
              {listing.specs}
            </div>
            {/* Broker protection */}
            <div
              style={{
                background: "#EEF2FF",
                borderRadius: 12,
                padding: "14px",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#4338CA",
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Shield size={14} /> TechRevive Broker Protection
              </div>
              {[
                [
                  "Escrow Payment",
                  "Your money is held securely until delivery is confirmed",
                ],
                [
                  "Dispute Resolution",
                  "Our team mediates any issues between buyer and seller",
                ],
                [
                  "Identity Verified",
                  "Both parties are verified before funds are released",
                ],
              ].map(([t, d]) => (
                <div
                  key={t}
                  style={{ display: "flex", gap: 8, marginBottom: 6 }}
                >
                  <Check
                    size={12}
                    color="#6366F1"
                    style={{ marginTop: 2, flexShrink: 0 }}
                  />
                  <div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#374151",
                      }}
                    >
                      {t} —{" "}
                    </span>
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{d}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* CTA */}
            {listing.status === "active" && (
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={onOffer}
                  style={{
                    flex: 1,
                    padding: "13px",
                    border: "2px solid #6366F1",
                    borderRadius: 10,
                    background: "#fff",
                    color: "#6366F1",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                  }}
                >
                  <MessageCircle size={15} /> Make Offer
                </button>
                <button
                  onClick={onClose}
                  style={{
                    flex: 1,
                    padding: "13px",
                    background: "#111827",
                    border: "none",
                    borderRadius: 10,
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                  }}
                >
                  <Lock size={13} /> Buy Now · ${listing.price + fee}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ── Make Offer Modal ───────────────────────────────────────────────────────
function MakeOfferModal({
  listing,
  onClose,
  onSubmit,
}: {
  listing: Listing;
  onClose: () => void;
  onSubmit: (amount: number, msg: string) => void;
}) {
  const [amount, setAmount] = useState(Math.round(listing.price * 0.9));
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const fee = Math.round(amount * BROKER_FEE_RATE);

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      onSubmit(amount, msg);
      onClose();
    }, 1400);
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 600,
          backdropFilter: "blur(4px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(440px,94vw)",
          background: "#fff",
          borderRadius: 20,
          zIndex: 601,
          boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
          padding: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 17,
              color: "#111827",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Handshake size={18} color="#6366F1" /> Make an Offer
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#F3F4F6",
              border: "none",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              display: "flex",
            }}
          >
            <X size={16} />
          </button>
        </div>
        {sent ? (
          <div style={{ textAlign: "center", padding: "30px 0" }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: ACCENT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Check size={28} color="#111827" strokeWidth={3} />
            </div>
            <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 6 }}>
              Offer Sent!
            </div>
            <p style={{ fontSize: 13.5, color: "#6B7280" }}>
              The seller will be notified. TechRevive will handle the escrow
              once they accept.
            </p>
          </div>
        ) : (
          <>
            {/* Listing mini card */}
            <div
              style={{
                display: "flex",
                gap: 10,
                background: "#F9FAFB",
                borderRadius: 10,
                padding: "10px 12px",
                marginBottom: 20,
              }}
            >
              <img
                src={listing.img}
                alt={listing.title}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  objectFit: "cover",
                }}
              />
              <div>
                <div
                  style={{ fontSize: 12.5, fontWeight: 600, color: "#111827" }}
                >
                  {listing.title}
                </div>
                <div style={{ fontSize: 12, color: "#9CA3AF" }}>
                  Listed at{" "}
                  <strong style={{ color: "#111827" }}>${listing.price}</strong>
                </div>
              </div>
            </div>
            {/* Amount */}
            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: 6,
                }}
              >
                Your Offer Amount (USD)
              </label>
              <div style={{ position: "relative" }}>
                <span
                  style={{
                    position: "absolute",
                    left: 13,
                    top: "50%",
                    transform: "translateY(-50%)",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  $
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) =>
                    setAmount(Math.max(1, parseInt(e.target.value) || 0))
                  }
                  min={1}
                  max={listing.price * 1.2}
                  style={{
                    width: "100%",
                    border: "1.5px solid #6366F1",
                    borderRadius: 9,
                    padding: "11px 13px 11px 26px",
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#111827",
                    outline: "none",
                    boxSizing: "border-box",
                    boxShadow: "0 0 0 3px rgba(99,91,255,0.1)",
                  }}
                />
              </div>
              {/* Range slider */}
              <input
                type="range"
                min={Math.round(listing.price * 0.5)}
                max={listing.price}
                value={amount}
                onChange={(e) => setAmount(parseInt(e.target.value))}
                style={{ width: "100%", marginTop: 10, accentColor: "#6366F1" }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  color: "#9CA3AF",
                }}
              >
                <span>${Math.round(listing.price * 0.5)} (50%)</span>
                <span>${listing.price} (full)</span>
              </div>
            </div>
            {/* Fee breakdown */}
            <div
              style={{
                background: "#F5F3FF",
                borderRadius: 10,
                padding: "10px 14px",
                marginBottom: 16,
                fontSize: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                  color: "#6B7280",
                }}
              >
                <span>Offer amount</span>
                <span style={{ fontWeight: 600, color: "#111827" }}>
                  ${amount}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                  color: "#6B7280",
                }}
              >
                <span>Broker fee (5%)</span>
                <span style={{ fontWeight: 600, color: "#6366F1" }}>
                  ${fee}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 6,
                  borderTop: "1px solid #DDD6FE",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                <span>Total if accepted</span>
                <span>${amount + fee}</span>
              </div>
            </div>
            {/* Message */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: 6,
                }}
              >
                Message to seller (optional)
              </label>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={2}
                placeholder="Hi! I'm interested because..."
                style={{
                  width: "100%",
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 9,
                  padding: "10px 13px",
                  fontSize: 13.5,
                  color: "#111827",
                  outline: "none",
                  resize: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
            {/* Escrow note */}
            <div
              style={{
                display: "flex",
                gap: 7,
                background: "#ECFDF5",
                borderRadius: 9,
                padding: "9px 12px",
                marginBottom: 18,
                fontSize: 12,
                color: "#065F46",
              }}
            >
              <Shield size={13} style={{ marginTop: 1, flexShrink: 0 }} />{" "}
              Payment is held in escrow by TechRevive — released only after you
              confirm receipt.
            </div>
            <button
              onClick={handleSend}
              style={{
                width: "100%",
                background: "#6366F1",
                border: "none",
                borderRadius: 10,
                padding: "13px",
                fontSize: 15,
                fontWeight: 700,
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Handshake size={16} /> Send Offer · ${amount}
            </button>
          </>
        )}
      </div>
    </>
  );
}

// ── Sell Form ──────────────────────────────────────────────────────────────
const SELL_STEPS = ["Details", "Condition", "Pricing", "Review"];

function SellTab({
  onSubmit,
  lang,
}: {
  onSubmit: (l: Listing) => void;
  lang: Lang;
}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    category: "Smartphone",
    title: "",
    brand: "",
    model: "",
    condition: "Good" as (typeof CONDITIONS)[number],
    description: "",
    specs: "",
    price: "",
    negotiable: true,
    shipping: "local",
  });
  const [done, setDone] = useState(false);

  const upd = (k: string, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));
  const fee = form.price
    ? Math.round(parseFloat(form.price) * BROKER_FEE_RATE)
    : 0;
  const net = form.price ? parseFloat(form.price) - fee : 0;

  const inp = (label: string, key: string, placeholder: string) => (
    <div>
      <label
        style={{
          display: "block",
          fontSize: 12,
          fontWeight: 600,
          color: "#374151",
          marginBottom: 5,
        }}
      >
        {label}
      </label>
      <input
        value={(form as any)[key]}
        onChange={(e) => upd(key, e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          border: "1.5px solid #E5E7EB",
          borderRadius: 8,
          padding: "10px 13px",
          fontSize: 14,
          color: "#111827",
          outline: "none",
          boxSizing: "border-box",
        }}
      />
    </div>
  );

  const handleSubmit = () => {
    const newL: Listing = {
      id: `NEW-${Date.now()}`,
      title: form.title || `${form.brand} ${form.model}`,
      category: form.category,
      condition: form.condition,
      price: parseFloat(form.price) || 0,
      negotiable: form.negotiable,
      img: "https://images.unsplash.com/photo-1596112879316-362ac068f965?w=480",
      seller: MY_SELLER,
      description: form.description,
      specs: form.specs,
      location: "Addis Ababa",
      posted: "Just now",
      views: 0,
      status: "active",
      offersCount: 0,
    };
    setDone(true);
    setTimeout(() => {
      onSubmit(newL);
      setDone(false);
      setStep(0);
      setForm({
        category: "Smartphone",
        title: "",
        brand: "",
        model: "",
        condition: "Good",
        description: "",
        specs: "",
        price: "",
        negotiable: true,
        shipping: "local",
      });
    }, 1600);
  };

  if (done)
    return (
      <div style={{ textAlign: "center", padding: "60px 20px" }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: ACCENT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
          }}
        >
          <Check size={36} color="#111827" strokeWidth={3} />
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
          Listing Published!
        </div>
        <p
          style={{
            fontSize: 14,
            color: "#6B7280",
            maxWidth: 360,
            margin: "0 auto",
          }}
        >
          Your item is now live on TechRevive Marketplace. Buyers can make
          offers and TechRevive will broker the transaction securely.
        </p>
      </div>
    );

  return (
    <div style={{ maxWidth: 620, margin: "0 auto" }}>
      {/* Progress */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32 }}>
        {SELL_STEPS.map((s, i) => (
          <div
            key={s}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
            }}
          >
            {i > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  right: "50%",
                  left: "-50%",
                  height: 2,
                  background: i <= step ? "#6366F1" : "#E5E7EB",
                }}
              />
            )}
            {i < SELL_STEPS.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  left: "50%",
                  right: "-50%",
                  height: 2,
                  background: i < step ? "#6366F1" : "#E5E7EB",
                }}
              />
            )}
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background:
                  i < step ? "#6366F1" : i === step ? "#111827" : "#E5E7EB",
                border: `2px solid ${i <= step ? "#6366F1" : "#E5E7EB"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
                marginBottom: 6,
              }}
            >
              {i < step ? (
                <Check size={14} color="#fff" strokeWidth={3} />
              ) : (
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: i === step ? "#fff" : "#9CA3AF",
                  }}
                >
                  {i + 1}
                </span>
              )}
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: i === step ? 700 : 400,
                color: i === step ? "#111827" : "#9CA3AF",
              }}
            >
              {s}
            </span>
          </div>
        ))}
      </div>

      {/* Step 0: Details */}
      {step === 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
            📦 Item Details
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 5,
              }}
            >
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => upd("category", e.target.value)}
              style={{
                width: "100%",
                border: "1.5px solid #E5E7EB",
                borderRadius: 8,
                padding: "10px 13px",
                fontSize: 14,
                color: "#111827",
                background: "#fff",
                outline: "none",
                boxSizing: "border-box" as const,
              }}
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          {inp(
            "Listing Title",
            "title",
            "e.g. iPhone 14 Pro 256GB Deep Purple",
          )}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            {inp("Brand", "brand", "e.g. Apple, Samsung")}
            {inp("Model", "model", "e.g. iPhone 14 Pro")}
          </div>
          {inp("Technical Specs", "specs", "e.g. A16 Bionic · 256GB · 6GB RAM")}
        </div>
      )}

      {/* Step 1: Condition */}
      {step === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
            🔍 Condition & Description
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 10,
              }}
            >
              Item Condition
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {CONDITIONS.map((c) => {
                const s = CONDITION_STYLE[c];
                return (
                  <label
                    key={c}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      padding: "12px 14px",
                      border: `2px solid ${form.condition === c ? s.color : "#E5E7EB"}`,
                      borderRadius: 10,
                      cursor: "pointer",
                      background: form.condition === c ? s.bg : "#fff",
                    }}
                  >
                    <input
                      type="radio"
                      name="cond"
                      checked={form.condition === c}
                      onChange={() => upd("condition", c)}
                      style={{ marginTop: 2, accentColor: s.color }}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: s.color,
                        }}
                      >
                        {c}
                      </div>
                      <div
                        style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}
                      >
                        {c === "Like New"
                          ? "Flawless, barely used"
                          : c === "Excellent"
                            ? "Minor signs of use"
                            : c === "Good"
                              ? "Visible wear, fully functional"
                              : "Heavy use, works fine"}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 5,
              }}
            >
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => upd("description", e.target.value)}
              rows={5}
              placeholder="Describe your item honestly — battery health, scratches, accessories included, reason for selling..."
              style={{
                width: "100%",
                border: "1.5px solid #E5E7EB",
                borderRadius: 9,
                padding: "11px 13px",
                fontSize: 13.5,
                color: "#111827",
                outline: "none",
                resize: "vertical",
                boxSizing: "border-box" as const,
              }}
            />
          </div>
          {/* Photo upload mock */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 6,
              }}
            >
              Photos
            </label>
            <div
              style={{
                border: "2px dashed #E5E7EB",
                borderRadius: 12,
                padding: "28px",
                textAlign: "center",
                cursor: "pointer",
                background: "#F9FAFB",
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>📷</div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: "#374151",
                  marginBottom: 3,
                }}
              >
                Upload up to 8 photos
              </div>
              <div style={{ fontSize: 12, color: "#9CA3AF" }}>
                High quality photos get 3× more offers
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Pricing */}
      {step === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
            💰 Pricing & Delivery
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 5,
              }}
            >
              Your Asking Price (USD)
            </label>
            <div style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: 13,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontWeight: 700,
                  color: "#9CA3AF",
                  fontSize: 16,
                }}
              >
                $
              </span>
              <input
                type="number"
                value={form.price}
                onChange={(e) => upd("price", e.target.value)}
                placeholder="0"
                style={{
                  width: "100%",
                  border: "1.5px solid #6366F1",
                  borderRadius: 9,
                  padding: "11px 13px 11px 28px",
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#111827",
                  outline: "none",
                  boxSizing: "border-box" as const,
                  boxShadow: "0 0 0 3px rgba(99,91,255,0.1)",
                }}
              />
            </div>
          </div>
          {form.price && parseFloat(form.price) > 0 && (
            <div
              style={{
                background: "#F5F3FF",
                borderRadius: 12,
                padding: "14px 16px",
                fontSize: 12,
              }}
            >
              <div
                style={{ fontWeight: 700, color: "#4338CA", marginBottom: 8 }}
              >
                Your Earnings Breakdown
              </div>
              {[
                ["Asking price", `$${form.price}`],
                ["Broker fee (5%)", `-$${fee}`],
                ["You receive", `$${net.toFixed(2)}`],
              ].map(([l, v], i) => (
                <div
                  key={l}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                    paddingTop: i === 2 ? 6 : 0,
                    borderTop: i === 2 ? "1px solid #DDD6FE" : "none",
                  }}
                >
                  <span
                    style={{
                      color: i === 2 ? "#4338CA" : "#6B7280",
                      fontWeight: i === 2 ? 700 : 400,
                    }}
                  >
                    {l}
                  </span>
                  <span
                    style={{
                      fontWeight: i === 2 ? 800 : 600,
                      color:
                        i === 2 ? "#4338CA" : i === 1 ? "#EF4444" : "#111827",
                    }}
                  >
                    {v}
                  </span>
                </div>
              ))}
              <div style={{ marginTop: 8, fontSize: 11, color: "#6366F1" }}>
                💡 The 5% broker fee covers escrow, fraud protection, and
                dispute resolution.
              </div>
            </div>
          )}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
              padding: "12px 14px",
              border: `2px solid ${form.negotiable ? "#10B981" : "#E5E7EB"}`,
              borderRadius: 10,
              background: form.negotiable ? "#ECFDF5" : "#fff",
            }}
          >
            <input
              type="checkbox"
              checked={form.negotiable}
              onChange={(e) => upd("negotiable", e.target.checked)}
              style={{ accentColor: "#10B981", width: 16, height: 16 }}
            />
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>
                Open to Offers / Negotiable
              </div>
              <div style={{ fontSize: 11.5, color: "#6B7280" }}>
                Allow buyers to submit lower offers for your consideration
              </div>
            </div>
          </label>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 12,
                fontWeight: 600,
                color: "#374151",
                marginBottom: 8,
              }}
            >
              Delivery Method
            </label>
            {[
              {
                id: "local",
                l: "Local pickup only",
                s: "Meet in person to exchange",
              },
              {
                id: "ship",
                l: "Shipping available",
                s: "TechRevive arranges secure shipping",
              },
              { id: "both", l: "Both options", s: "Buyer's choice" },
            ].map((o) => (
              <label
                key={o.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "11px 14px",
                  border: `2px solid ${form.shipping === o.id ? "#6366F1" : "#E5E7EB"}`,
                  borderRadius: 10,
                  marginBottom: 8,
                  cursor: "pointer",
                  background: form.shipping === o.id ? "#EEF2FF" : "#fff",
                }}
              >
                <input
                  type="radio"
                  name="ship"
                  checked={form.shipping === o.id}
                  onChange={() => upd("shipping", o.id)}
                  style={{ accentColor: "#6366F1" }}
                />
                <div>
                  <div
                    style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}
                  >
                    {o.l}
                  </div>
                  <div style={{ fontSize: 11.5, color: "#6B7280" }}>{o.s}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
            ✅ Review Your Listing
          </div>
          <div
            style={{
              border: "1px solid #E5E7EB",
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                background: "#F9FAFB",
                padding: "16px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 10,
                  background: "#E5E7EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                }}
              >
                📦
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#111827",
                    marginBottom: 4,
                  }}
                >
                  {form.title || `${form.brand} ${form.model}` || "Your Item"}
                </div>
                <div
                  style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}
                >
                  <CondBadge condition={form.condition} />
                  <span
                    style={{
                      background: "#F3F4F6",
                      color: "#374151",
                      fontSize: 11,
                      fontWeight: 600,
                      borderRadius: 100,
                      padding: "3px 9px",
                    }}
                  >
                    {form.category}
                  </span>
                  {form.negotiable && (
                    <span
                      style={{
                        background: "#ECFDF5",
                        color: "#166534",
                        fontSize: 11,
                        fontWeight: 600,
                        borderRadius: 100,
                        padding: "3px 9px",
                      }}
                    >
                      Negotiable
                    </span>
                  )}
                </div>
              </div>
              <div style={{ fontWeight: 900, fontSize: 22, color: "#111827" }}>
                ${form.price || "—"}
              </div>
            </div>
            {[
              ["Description", form.description || "—"],
              ["Specs", form.specs || "—"],
              ["Location", MY_SELLER.location],
              ["Delivery", form.shipping],
            ].map(([l, v]) => (
              <div
                key={l}
                style={{
                  padding: "10px 16px",
                  borderTop: "1px solid #F3F4F6",
                  display: "flex",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#9CA3AF",
                    width: 90,
                    flexShrink: 0,
                  }}
                >
                  {l}
                </span>
                <span style={{ fontSize: 12.5, color: "#374151" }}>{v}</span>
              </div>
            ))}
          </div>
          {form.price && (
            <div
              style={{
                background: "#EEF2FF",
                borderRadius: 12,
                padding: "14px 16px",
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#4338CA",
                  marginBottom: 6,
                }}
              >
                Earnings if sold at asking price
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: "#4338CA" }}>
                ${net.toFixed(2)}{" "}
                <span
                  style={{ fontSize: 12, fontWeight: 400, color: "#6366F1" }}
                >
                  after 5% broker fee
                </span>
              </div>
            </div>
          )}
          <div
            style={{
              background: "#FFFBEB",
              border: "1px solid #FDE68A",
              borderRadius: 10,
              padding: "12px 14px",
              fontSize: 12.5,
              color: "#92400E",
              display: "flex",
              gap: 8,
            }}
          >
            <AlertCircle size={14} style={{ marginTop: 1, flexShrink: 0 }} /> By
            submitting, you agree that TechRevive acts as a neutral broker.
            Funds will be held in escrow until the buyer confirms receipt of the
            item.
          </div>
        </div>
      )}

      {/* Nav buttons */}
      <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
        {step > 0 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            style={{
              padding: "12px 22px",
              border: "1.5px solid #E5E7EB",
              borderRadius: 10,
              background: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              color: "#374151",
            }}
          >
            ← Back
          </button>
        )}
        {step < 3 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            style={{
              flex: 1,
              padding: "12px",
              background: "#111827",
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            Continue <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            style={{
              flex: 1,
              padding: "12px",
              background: "#6366F1",
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Zap size={16} /> Publish Listing
          </button>
        )}
      </div>
    </div>
  );
}

// ── Seller Dashboard ───────────────────────────────────────────────────────
function DashboardTab({
  myListings,
  offers,
  onOfferAction,
  lang,
}: {
  myListings: Listing[];
  offers: Offer[];
  onOfferAction: (id: string, action: "accepted" | "declined") => void;
  lang: Lang;
}) {
  const [sub, setSub] = useState<"listings" | "offers" | "history">("listings");
  const totalEarned = SALES_HISTORY.reduce((s, x) => s + x.net, 0);
  const pendingOffers = offers.filter((o) => o.status === "pending").length;
  const activeListings = myListings.filter((l) => l.status === "active").length;

  const STATS = [
    {
      label: "Active Listings",
      value: activeListings,
      icon: Package,
      color: "#6366F1",
      bg: "#EEF2FF",
    },
    {
      label: "Pending Offers",
      value: pendingOffers,
      icon: MessageCircle,
      color: "#F59E0B",
      bg: "#FFFBEB",
    },
    {
      label: "Total Earned",
      value: `$${totalEarned.toFixed(0)}`,
      icon: DollarSign,
      color: "#10B981",
      bg: "#ECFDF5",
    },
    {
      label: "Completed Sales",
      value: SALES_HISTORY.length,
      icon: Award,
      color: "#8B5CF6",
      bg: "#F5F3FF",
    },
  ];

  return (
    <div>
      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
          marginBottom: 24,
        }}
      >
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              style={{
                background: "#fff",
                borderRadius: 12,
                padding: "16px 18px",
                border: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: s.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <Icon size={17} color={s.color} />
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#111827" }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 3 }}>
                {s.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sub-tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {(
          [
            ["listings", "My Listings"],
            ["offers", "Offers Received"],
            ["history", "Sales History"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSub(id)}
            style={{
              padding: "8px 16px",
              borderRadius: 9,
              border: `1.5px solid ${sub === id ? "#111827" : "#E5E7EB"}`,
              background: sub === id ? "#111827" : "#fff",
              color: sub === id ? "#fff" : "#6B7280",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {label}
            {id === "offers" && pendingOffers > 0 && (
              <span
                style={{
                  marginLeft: 6,
                  background: "#EF4444",
                  color: "#fff",
                  borderRadius: 100,
                  fontSize: 10,
                  fontWeight: 800,
                  padding: "1px 5px",
                }}
              >
                {pendingOffers}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* My Listings */}
      {sub === "listings" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {myListings.map((l) => (
            <div
              key={l.id}
              style={{
                background: "#fff",
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                padding: "14px 16px",
                display: "flex",
                gap: 14,
                alignItems: "center",
              }}
            >
              <img
                src={l.img}
                alt={l.title}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 9,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontWeight: 700, color: "#111827", fontSize: 13.5 }}
                >
                  {l.title}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    marginTop: 5,
                    flexWrap: "wrap" as const,
                  }}
                >
                  <CondBadge condition={l.condition} />
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                    · {l.views} views · {l.offersCount} offers
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div
                  style={{ fontWeight: 900, fontSize: 18, color: "#111827" }}
                >
                  ${l.price}
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    borderRadius: 100,
                    padding: "2px 9px",
                    background:
                      l.status === "active"
                        ? "#DCFCE7"
                        : l.status === "sold"
                          ? "#FEE2E2"
                          : "#FEF9C3",
                    color:
                      l.status === "active"
                        ? "#166534"
                        : l.status === "sold"
                          ? "#991B1B"
                          : "#854D0E",
                  }}
                >
                  {l.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
          {myListings.length === 0 && (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#9CA3AF" }}
            >
              <Package size={32} style={{ opacity: 0.3, marginBottom: 10 }} />
              <br />
              No listings yet
            </div>
          )}
        </div>
      )}

      {/* Offers Received */}
      {sub === "offers" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {offers.map((o, oi) => (
            <div
              key={o.id}
              style={{
                background: "#fff",
                borderRadius: 12,
                border: "1px solid #E5E7EB",
                padding: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  marginBottom: o.status === "pending" ? 14 : 0,
                }}
              >
                <Avatar initials={o.buyerAvatar} size={38} idx={oi} />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 2,
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 13.5,
                        color: "#111827",
                      }}
                    >
                      {o.buyerName}
                    </span>
                    <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                      {o.time}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        borderRadius: 100,
                        padding: "2px 8px",
                        background:
                          o.status === "pending"
                            ? "#FEF9C3"
                            : o.status === "accepted"
                              ? "#DCFCE7"
                              : "#FEE2E2",
                        color:
                          o.status === "pending"
                            ? "#854D0E"
                            : o.status === "accepted"
                              ? "#166534"
                              : "#991B1B",
                        marginLeft: "auto",
                      }}
                    >
                      {o.status.toUpperCase()}
                    </span>
                  </div>
                  <div
                    style={{ fontSize: 12, color: "#6B7280", marginBottom: 6 }}
                  >
                    For:{" "}
                    <strong style={{ color: "#111827" }}>
                      {o.listingTitle}
                    </strong>
                  </div>
                  <div
                    style={{ fontSize: 20, fontWeight: 900, color: "#6366F1" }}
                  >
                    ${o.amount}
                  </div>
                  {o.message && (
                    <p
                      style={{
                        fontSize: 12.5,
                        color: "#374151",
                        margin: "6px 0 0",
                        lineHeight: 1.5,
                      }}
                    >
                      "{o.message}"
                    </p>
                  )}
                </div>
              </div>
              {o.status === "pending" && (
                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: 12,
                    paddingTop: 12,
                    borderTop: "1px solid #F3F4F6",
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      background: "#F9FAFB",
                      borderRadius: 8,
                      padding: "8px 12px",
                      fontSize: 11.5,
                      color: "#6B7280",
                    }}
                  >
                    <Shield
                      size={11}
                      color="#6366F1"
                      style={{ marginRight: 4 }}
                    />{" "}
                    TechRevive will hold ${o.amount} in escrow until you ship.
                  </div>
                  <button
                    onClick={() => onOfferAction(o.id, "declined")}
                    style={{
                      padding: "8px 16px",
                      border: "1.5px solid #E5E7EB",
                      borderRadius: 8,
                      background: "#fff",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      color: "#EF4444",
                    }}
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => onOfferAction(o.id, "accepted")}
                    style={{
                      padding: "8px 16px",
                      background: "#10B981",
                      border: "none",
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: "pointer",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Check size={13} /> Accept
                  </button>
                </div>
              )}
            </div>
          ))}
          {offers.length === 0 && (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#9CA3AF" }}
            >
              <MessageCircle
                size={32}
                style={{ opacity: 0.3, marginBottom: 10 }}
              />
              <br />
              No offers received yet
            </div>
          )}
        </div>
      )}

      {/* Sales History */}
      {sub === "history" && (
        <div>
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              border: "1px solid #E5E7EB",
              overflow: "hidden",
            }}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F3F4F6" }}>
                  {[
                    "Item",
                    "Buyer",
                    "Sale Price",
                    "Fee (5%)",
                    "You Got",
                    "Date",
                  ].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "12px 14px",
                        textAlign: "left",
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#9CA3AF",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SALES_HISTORY.map((s, i) => (
                  <tr
                    key={s.id}
                    style={{
                      borderBottom: "1px solid #F9FAFB",
                      background: i % 2 === 0 ? "#fff" : "#FAFAFA",
                    }}
                  >
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#111827",
                      }}
                    >
                      {s.title}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 13,
                        color: "#374151",
                      }}
                    >
                      {s.buyer}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#111827",
                      }}
                    >
                      ${s.amount}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 13,
                        color: "#EF4444",
                        fontWeight: 600,
                      }}
                    >
                      -${s.fee}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#10B981",
                      }}
                    >
                      ${s.net}
                    </td>
                    <td
                      style={{
                        padding: "12px 14px",
                        fontSize: 12,
                        color: "#9CA3AF",
                      }}
                    >
                      {s.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div
            style={{
              marginTop: 14,
              background: "#EEF2FF",
              borderRadius: 10,
              padding: "12px 16px",
              fontSize: 13,
              color: "#4338CA",
              fontWeight: 600,
            }}
          >
            Total Earned: <strong>${totalEarned.toFixed(2)}</strong> · Broker
            fees paid:{" "}
            <strong>
              ${SALES_HISTORY.reduce((s, x) => s + x.fee, 0).toFixed(2)}
            </strong>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Marketplace Page (Main) ────────────────────────────────────────────────
export function MarketplacePage({
  lang,
  onBack,
  user,
  onSignIn,
}: {
  lang: Lang;
  onBack: () => void;
  user?: AuthUser | null;
  onSignIn?: () => void;
}) {
  const isSeller = user?.accountType === "seller";
  const isBuyer = user?.accountType === "buyer";

  const [tab, setTab] = useState<"browse" | "sell" | "dashboard">(
    isSeller ? "sell" : "browse",
  );
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [myListings, setMyListings] = useState<Listing[]>(MY_LISTINGS_INIT);
  const [offers, setOffers] = useState<Offer[]>(OFFERS_INIT);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [condFilter, setCondFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [offerListing, setOfferListing] = useState<Listing | null>(null);

  const toggleWishlist = (id: string) =>
    setWishlist((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const filtered = listings
    .filter(
      (l) =>
        (catFilter === "All" || l.category === catFilter) &&
        (condFilter === "All" || l.condition === condFilter) &&
        l.price <= maxPrice &&
        (query === "" ||
          l.title.toLowerCase().includes(query.toLowerCase()) ||
          l.seller.name.toLowerCase().includes(query.toLowerCase())),
    )
    .sort((a, b) =>
      sortBy === "price-asc"
        ? a.price - b.price
        : sortBy === "price-desc"
          ? b.price - a.price
          : sortBy === "rating"
            ? b.seller.rating - a.seller.rating
            : b.views - a.views,
    );

  const handleNewListing = (l: Listing) => {
    setMyListings((prev) => [l, ...prev]);
    setListings((prev) => [l, ...prev]);
    setTab("dashboard");
  };

  const handleOfferAction = (id: string, action: "accepted" | "declined") => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: action } : o)),
    );
  };

  const handleOfferSubmit = (amount: number, msg: string) => {
    if (!offerListing) return;
    setOffers((prev) => [
      ...prev,
      {
        id: `O-${Date.now()}`,
        listingId: offerListing.id,
        listingTitle: offerListing.title,
        buyerName: "You",
        buyerAvatar: "ME",
        amount,
        message: msg,
        status: "pending",
        time: "Just now",
      },
    ]);
  };

  const pendingOffers = offers.filter((o) => o.status === "pending").length;
  const TABS = [
    {
      id: "browse" as const,
      label: "🛍️ Browse Listings",
      sub: lang === "am" ? "ዕቃዎችን ያስሱ" : "Find deals from real sellers",
      show: true,
    },
    {
      id: "sell" as const,
      label: "💰 Sell Your Tech",
      sub: lang === "am" ? "ዕቃዎን ዘርዝሩ" : "List in minutes, earn fast",
      show: isSeller || !user,
    },
    {
      id: "dashboard" as const,
      label: "📊 My Dashboard",
      sub: `${pendingOffers} pending offer${pendingOffers !== 1 ? "s" : ""}`,
      show: isSeller,
    },
  ].filter((t) => t.show);

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div
        style={{
          background: "linear-gradient(135deg,#111827 0%,#1e1b4b 100%)",
          padding: "0",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            padding: "16px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={onBack}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8,
              padding: "7px 14px",
              color: "#fff",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            <ArrowLeft size={13} /> {lang === "am" ? "ወደ ሱቅ" : "Back to Store"}
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.95)",
                borderRadius: 12,
                padding: "4px 10px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={logoImg}
                alt="Ethio Broker"
                style={{ height: 60, width: "auto", objectFit: "contain" }}
              />
            </div>
            <div>
              <div
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 11,
                  marginTop: 2,
                }}
              >
                {lang === "am"
                  ? "የቴክ ዕቃ ዳሰሳ ቦታ"
                  : "Peer-to-peer tech exchange · Broker protected"}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* User role chip */}
            {user ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 100,
                  padding: "5px 12px",
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: isSeller ? "#6366F1" : "#2563EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 800,
                    color: "#fff",
                  }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>
                  {user.name}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    background: isSeller ? "#6366F1" : "#2563EB",
                    color: "#fff",
                    borderRadius: 100,
                    padding: "2px 7px",
                    fontWeight: 700,
                  }}
                >
                  {isSeller
                    ? lang === "am"
                      ? "ሻጭ"
                      : "Seller"
                    : lang === "am"
                      ? "ገዥ"
                      : "Buyer"}
                </span>
              </div>
            ) : (
              <button
                onClick={onSignIn}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 8,
                  padding: "6px 13px",
                  color: "#fff",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {lang === "am" ? "ይግቡ / ይምዝገቡ" : "Sign in to get started"}
              </button>
            )}
            <div
              style={{
                background: ACCENT,
                borderRadius: 8,
                padding: "5px 12px",
                fontSize: 11.5,
                fontWeight: 700,
                color: "#111827",
              }}
            >
              5% Broker Fee
            </div>
            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: 8,
                padding: "5px 12px",
                fontSize: 11.5,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              {listings.length} Active Listings
            </div>
          </div>
        </div>

        {/* Hero banner — role-specific */}
        {user ? (
          /* Logged-in: personalised banner */
          <div style={{ padding: "10px 32px 24px" }}>
            <div
              style={{
                background: "rgba(255,255,255,0.06)",
                borderRadius: 16,
                padding: "20px 24px",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: isSeller ? "#6366F1" : "#2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {isSeller ? "💰" : "🛍️"}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: "#fff",
                    marginBottom: 3,
                  }}
                >
                  {isSeller
                    ? lang === "am"
                      ? `እንኳን ደህና መጡ, ${user.name}! ዕቃዎን ለሺዎች ደንበኞች ያሳዩ።`
                      : `Welcome back, ${user.name}! Ready to make a sale today?`
                    : lang === "am"
                      ? `ሰላም ${user.name}! ለእርስዎ ምርጥ ዕቃዎች እዚህ ናቸው።`
                      : `Hey ${user.name}! Great deals waiting for you below.`}
                </div>
                <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)" }}>
                  {isSeller
                    ? lang === "am"
                      ? "ዕቃዎን ይዘርዝሩ፣ ቅናሾችን ይቀበሉ፣ TechRevive ደህንነቱ የተጠበቀ ክፍያ ያስተናግዳል"
                      : "List items · Accept offers · TechRevive handles secure escrow payments"
                    : lang === "am"
                      ? "ከታመኑ ሻጮች ቅናሽ ያቅርቡ · TechRevive ገዥዎን ይጠብቃል"
                      : "Browse · Make offers · TechRevive buyer protection on every purchase"}
                </div>
              </div>
              {isSeller ? (
                <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{ fontSize: 18, fontWeight: 900, color: ACCENT }}
                    >
                      {myListings.filter((l) => l.status === "active").length}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Active
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: "#F59E0B",
                      }}
                    >
                      {offers.filter((o) => o.status === "pending").length}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Offers
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: "#10B981",
                      }}
                    >
                      $141
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Earned
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 10, flexShrink: 0 }}>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{ fontSize: 18, fontWeight: 900, color: ACCENT }}
                    >
                      {wishlist.size}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Wishlist
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: "#F59E0B",
                      }}
                    >
                      {offers.filter((o) => o.buyerName === "You").length}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Offers
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: "center",
                      padding: "10px 16px",
                      background: "rgba(255,255,255,0.08)",
                      borderRadius: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: "#10B981",
                      }}
                    >
                      {filtered.length}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 2,
                      }}
                    >
                      Listings
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Guest: how-it-works banner */
          <div
            style={{
              padding: "10px 32px 28px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 20,
            }}
          >
            {[
              {
                icon: "🛒",
                title: "Buyers",
                desc: "Browse genuine listings from verified sellers. TechRevive escrow means you pay only when you're happy.",
              },
              {
                icon: "🤝",
                title: "TechRevive Broker",
                desc: "We hold funds in escrow, verify identities, resolve disputes, and charge just 5% per successful sale.",
              },
              {
                icon: "💸",
                title: "Sellers",
                desc: "List for free, set your price, accept offers. Get paid directly to your wallet after buyer confirms receipt.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 14,
                  padding: "16px 20px",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#fff",
                    marginBottom: 5,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: "rgba(255,255,255,0.6)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: "flex", padding: "0 32px" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: "14px 24px",
                border: "none",
                background: "none",
                cursor: "pointer",
                borderBottom: `3px solid ${tab === t.id ? ACCENT : "transparent"}`,
                marginBottom: -1,
                transition: "border-color 0.15s",
              }}
            >
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: tab === t.id ? "#fff" : "rgba(255,255,255,0.5)",
                }}
              >
                {t.label}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: tab === t.id ? ACCENT : "rgba(255,255,255,0.3)",
                  marginTop: 2,
                }}
              >
                {t.sub}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px" }}>
        {/* BROWSE TAB */}
        {tab === "browse" && (
          <div>
            {/* Buyer: My Offers strip */}
            {isBuyer &&
              offers.filter((o) => o.buyerName === "You").length > 0 && (
                <div
                  style={{
                    background: "#EFF6FF",
                    borderRadius: 14,
                    padding: "16px 20px",
                    marginBottom: 20,
                    border: "1px solid #BFDBFE",
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#1E40AF",
                      marginBottom: 12,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <MessageCircle size={14} />{" "}
                    {lang === "am" ? "የእኛ ቅናሾቼ" : "My Offers"} (
                    {offers.filter((o) => o.buyerName === "You").length})
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      flexWrap: "wrap" as const,
                    }}
                  >
                    {offers
                      .filter((o) => o.buyerName === "You")
                      .map((o, i) => (
                        <div
                          key={o.id}
                          style={{
                            background: "#fff",
                            borderRadius: 10,
                            padding: "10px 14px",
                            border: "1px solid #BFDBFE",
                            minWidth: 200,
                            flex: "0 0 auto",
                          }}
                        >
                          <div
                            style={{
                              fontSize: 12,
                              fontWeight: 600,
                              color: "#111827",
                              marginBottom: 4,
                            }}
                          >
                            {o.listingTitle}
                          </div>
                          <div
                            style={{
                              fontSize: 18,
                              fontWeight: 900,
                              color: "#2563EB",
                            }}
                          >
                            ${o.amount}
                          </div>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginTop: 6,
                            }}
                          >
                            <span style={{ fontSize: 10, color: "#9CA3AF" }}>
                              {o.time}
                            </span>
                            <span
                              style={{
                                fontSize: 10,
                                fontWeight: 700,
                                borderRadius: 100,
                                padding: "2px 7px",
                                background:
                                  o.status === "pending"
                                    ? "#FEF9C3"
                                    : o.status === "accepted"
                                      ? "#DCFCE7"
                                      : "#FEE2E2",
                                color:
                                  o.status === "pending"
                                    ? "#854D0E"
                                    : o.status === "accepted"
                                      ? "#166534"
                                      : "#991B1B",
                              }}
                            >
                              {o.status.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            {/* Seller: quick action strip */}
            {isSeller && (
              <div
                style={{
                  background: "#EEF2FF",
                  borderRadius: 14,
                  padding: "14px 20px",
                  marginBottom: 20,
                  border: "1px solid #C7D2FE",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#4338CA",
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                  }}
                >
                  <Package size={14} />{" "}
                  {lang === "am" ? "ሻጭ ዳሽቦርድ ለማየት" : "You have"}{" "}
                  <strong>
                    {offers.filter((o) => o.status === "pending").length}
                  </strong>{" "}
                  {lang === "am" ? "" : "pending offers"} —{" "}
                  <strong>
                    {myListings.filter((l) => l.status === "active").length}
                  </strong>{" "}
                  {lang === "am" ? "" : "active listings"}
                </div>
                <button
                  onClick={() => setTab("dashboard")}
                  style={{
                    background: "#6366F1",
                    border: "none",
                    borderRadius: 8,
                    padding: "7px 16px",
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {lang === "am" ? "ዳሽቦርድ" : "Open Dashboard"} →
                </button>
              </div>
            )}
            {/* Search + filters */}
            <div
              style={{
                display: "flex",
                gap: 10,
                marginBottom: 16,
                flexWrap: "wrap" as const,
              }}
            >
              <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
                <Search
                  size={15}
                  style={{
                    position: "absolute",
                    left: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9CA3AF",
                  }}
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search listings, sellers..."
                  style={{
                    width: "100%",
                    border: "1.5px solid #E5E7EB",
                    borderRadius: 10,
                    padding: "10px 13px 10px 36px",
                    fontSize: 14,
                    color: "#111827",
                    outline: "none",
                    boxSizing: "border-box" as const,
                    background: "#fff",
                  }}
                />
              </div>
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                style={{
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: "#111827",
                  background: "#fff",
                  outline: "none",
                }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <select
                value={condFilter}
                onChange={(e) => setCondFilter(e.target.value)}
                style={{
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: "#111827",
                  background: "#fff",
                  outline: "none",
                }}
              >
                <option value="All">Any Condition</option>
                {CONDITIONS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 13,
                  color: "#111827",
                  background: "#fff",
                  outline: "none",
                }}
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Best Rated Sellers</option>
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "10px 16px",
                  background: showFilters ? "#111827" : "#fff",
                  color: showFilters ? "#fff" : "#374151",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <Filter size={13} /> Filters
              </button>
            </div>

            {/* Price filter */}
            {showFilters && (
              <div
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "16px 20px",
                  border: "1px solid #E5E7EB",
                  marginBottom: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#374151",
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  Max Price: <strong>${maxPrice}</strong>
                </span>
                <input
                  type="range"
                  min={50}
                  max={2000}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  style={{ flex: 1, accentColor: "#6366F1" }}
                />
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>$2000</span>
              </div>
            )}

            {/* Results bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: 13.5, color: "#6B7280" }}>
                <strong style={{ color: "#111827" }}>{filtered.length}</strong>{" "}
                listings found
                {catFilter !== "All" && (
                  <>
                    {" "}
                    in <strong style={{ color: "#6366F1" }}>{catFilter}</strong>
                  </>
                )}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <BrokerBadge />
                <div
                  style={{
                    fontSize: 11.5,
                    color: "#6B7280",
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <Truck size={11} />
                  All transactions broker-protected
                </div>
              </div>
            </div>

            {/* Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
                gap: 18,
              }}
            >
              {filtered.map((l) => (
                <ListingCard
                  key={l.id}
                  listing={l}
                  wishlist={wishlist}
                  onWishlist={toggleWishlist}
                  onView={() => setSelectedListing(l)}
                  onOffer={() => setOfferListing(l)}
                />
              ))}
            </div>
            {filtered.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#9CA3AF",
                }}
              >
                <Search size={40} style={{ opacity: 0.2, marginBottom: 12 }} />
                <br />
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
                  No listings found
                </div>
                <div style={{ fontSize: 13 }}>
                  Try different filters or{" "}
                  <button
                    onClick={() => setTab("sell")}
                    style={{
                      color: "#6366F1",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                  >
                    sell your own item
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SELL TAB */}
        {tab === "sell" && (
          <div>
            {/* Guest / Buyer locked screen */}
            {!user && (
              <div
                style={{
                  maxWidth: 480,
                  margin: "60px auto",
                  textAlign: "center",
                  padding: "0 20px",
                }}
              >
                <div style={{ fontSize: 56, marginBottom: 16 }}>🔐</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
                  {lang === "am"
                    ? "ዕቃ ለመሸጥ ሻጭ መለያ ያስፈልጋል"
                    : "Seller account required"}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "#6B7280",
                    marginBottom: 24,
                    lineHeight: 1.7,
                  }}
                >
                  {lang === "am"
                    ? "ዕቃዎን ለዝርዝር ማስቀመጥ የሻጭ መለያ ያስፈልጋል። ይመዝገቡ እና ዛሬ ይጀምሩ!"
                    : "To list items and reach thousands of buyers you need a free Seller account. Create one in 60 seconds!"}
                </p>
                <button
                  onClick={onSignIn}
                  style={{
                    background: "#6366F1",
                    border: "none",
                    borderRadius: 12,
                    padding: "14px 32px",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {lang === "am"
                    ? "ሻጭ መለያ ፍጠር"
                    : "Create Seller Account — Free"}
                </button>
                <div style={{ marginTop: 14, fontSize: 12, color: "#9CA3AF" }}>
                  Already a seller?{" "}
                  <button
                    onClick={onSignIn}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#6366F1",
                      fontWeight: 600,
                      cursor: "pointer",
                      fontSize: 12,
                    }}
                  >
                    Sign in
                  </button>
                </div>
              </div>
            )}
            {user && !isSeller && (
              <div
                style={{
                  maxWidth: 480,
                  margin: "60px auto",
                  textAlign: "center",
                  padding: "0 20px",
                }}
              >
                <div style={{ fontSize: 56, marginBottom: 16 }}>💰</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
                  {lang === "am"
                    ? "ሻጭ መለያ ያስፈልጋል"
                    : "Switch to a Seller Account"}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "#6B7280",
                    marginBottom: 24,
                    lineHeight: 1.7,
                  }}
                >
                  {lang === "am"
                    ? "አሁን እርስዎ የገዥ መለያ አለዎት። ዕቃዎን ለሽያጭ ለማስቀመጥ ወደ ሻጭ መለያ ይቀይሩ።"
                    : "You're signed in as a Buyer. To list items for sale, switch your account to Seller from the profile menu in the top navigation."}
                </p>
                <div
                  style={{
                    background: "#EEF2FF",
                    borderRadius: 12,
                    padding: "16px 20px",
                    fontSize: 13,
                    color: "#4338CA",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                  }}
                >
                  <Shield size={15} style={{ marginTop: 2, flexShrink: 0 }} />{" "}
                  Go to your profile avatar → "Switch to Seller" to unlock
                  listing features while keeping your purchase history.
                </div>
              </div>
            )}
            {user && isSeller && (
              <div style={{ maxWidth: 680, margin: "0 auto" }}>
                {/* How it works */}
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "20px 24px",
                    border: "1px solid #E5E7EB",
                    marginBottom: 28,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 15,
                      marginBottom: 14,
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                    }}
                  >
                    <TrendingUp size={16} color="#6366F1" /> How Selling Works
                    on TechRevive
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr 1fr",
                      gap: 12,
                    }}
                  >
                    {[
                      [
                        "1",
                        "List Free",
                        "No upfront cost — listing is always free",
                      ],
                      [
                        "2",
                        "Receive Offers",
                        "Buyers contact you with offers or buy directly",
                      ],
                      [
                        "3",
                        "Confirm & Ship",
                        "Accept deal; TechRevive holds buyer's payment in escrow",
                      ],
                      [
                        "4",
                        "Get Paid",
                        "Funds released to you once buyer confirms receipt",
                      ],
                    ].map(([n, t, d]) => (
                      <div key={n} style={{ textAlign: "center" }}>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            background: ACCENT,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 8px",
                            fontSize: 14,
                            fontWeight: 900,
                            color: "#111827",
                          }}
                        >
                          {n}
                        </div>
                        <div
                          style={{
                            fontSize: 12.5,
                            fontWeight: 700,
                            color: "#111827",
                            marginBottom: 3,
                          }}
                        >
                          {t}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "#9CA3AF",
                            lineHeight: 1.4,
                          }}
                        >
                          {d}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <SellTab onSubmit={handleNewListing} lang={lang} />
              </div>
            )}
          </div>
        )}

        {/* DASHBOARD TAB — Seller only */}
        {tab === "dashboard" && isSeller && (
          <DashboardTab
            myListings={myListings}
            offers={offers}
            onOfferAction={handleOfferAction}
            lang={lang}
          />
        )}
      </div>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      {selectedListing && (
        <ListingDetailModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onOffer={() => {
            setOfferListing(selectedListing);
            setSelectedListing(null);
          }}
        />
      )}
      {offerListing && user ? (
        <MakeOfferModal
          listing={offerListing}
          onClose={() => setOfferListing(null)}
          onSubmit={handleOfferSubmit}
        />
      ) : offerListing && !user ? (
        /* Sign-in gate for guest users trying to make an offer */
        <>
          <div
            onClick={() => setOfferListing(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              zIndex: 600,
              backdropFilter: "blur(4px)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: "min(400px,92vw)",
              background: "#fff",
              borderRadius: 20,
              zIndex: 601,
              boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
              padding: "36px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, marginBottom: 14 }}>🔐</div>
            <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 8 }}>
              {lang === "am" ? "ቅናሽ ለማቅረብ ይግቡ" : "Sign in to make an offer"}
            </div>
            <p
              style={{
                fontSize: 13.5,
                color: "#6B7280",
                marginBottom: 24,
                lineHeight: 1.6,
              }}
            >
              {lang === "am"
                ? "ቅናሽ ለማቅረብ TechRevive ወደ መለያዎ ይግቡ። TechRevive ደህንነቱ ያስተናግዳል።"
                : "You need a TechRevive account to make offers. Your payment is protected by our escrow system."}
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => setOfferListing(null)}
                style={{
                  flex: 1,
                  padding: "12px",
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  background: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "#374151",
                }}
              >
                {lang === "am" ? "ተመለስ" : "Cancel"}
              </button>
              <button
                onClick={() => {
                  setOfferListing(null);
                  onSignIn?.();
                }}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#2563EB",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                {lang === "am" ? "ይምዝገቡ / ይግቡ" : "Sign In / Register"}
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
