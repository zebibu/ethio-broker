import React, { useState } from "react";
import {
  ChevronLeft, Package, Heart, MessageCircle, ShieldCheck, CreditCard,
  Truck, CheckCircle, Clock, RefreshCw, AlertCircle, Star,
  TrendingUp, DollarSign, Download,
  ShoppingCart, Check, Banknote, Copy,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid,
} from "recharts";
import type { Product } from "./EcommerceStore";

type Lang = "en" | "am";
const ACCENT = "#d4ed54";

// ── helpers ─────────────────────────────────────────────────────────────────
function copyText(text: string) {
  const el = document.createElement("textarea");
  el.value = text;
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
}

function Badge({ label, color, bg }: { label: string; color: string; bg: string }) {
  return (
    <span style={{ fontSize: 11, fontWeight: 700, color, background: bg, padding: "3px 10px", borderRadius: 100 }}>
      {label}
    </span>
  );
}

function PageShell({
  title, subtitle, icon: Icon, iconColor, iconBg, onBack, lang, children,
}: {
  title: string; subtitle: string; icon: React.ElementType;
  iconColor: string; iconBg: string; onBack: () => void; lang: Lang; children: React.ReactNode;
}) {
  return (
    <div style={{ minHeight: "100vh", background: "#F9FAFB" }}>
      {/* Header band */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", height: 64, display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={onBack}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "1.5px solid #E5E7EB", borderRadius: 8, padding: "7px 14px", fontSize: 13.5, fontWeight: 600, color: "#374151", cursor: "pointer" }}>
            <ChevronLeft size={15} /> {lang === "en" ? "Back" : "ተመለስ"}
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={18} color={iconColor} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#111827", letterSpacing: "-0.3px" }}>{title}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF" }}>{subtitle}</div>
            </div>
          </div>
        </div>
      </div>
      {/* Content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MY ORDERS
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_ORDERS = [
  {
    id: "TR-284910", date: "Mar 12, 2026", status: "delivered",
    product: "iPhone 13 Pro", specs: "Premium · Graphite · 128 GB", price: "$419",
    img: "https://images.unsplash.com/photo-1640955014216-75201056c829?w=80&q=80",
    tracking: "1Z999AA10123456784",
  },
  {
    id: "TR-271055", date: "Mar 4, 2026", status: "shipped",
    product: "MacBook Air (M2)", specs: "Excellent · Midnight · 8 GB · 256 GB", price: "$799",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=80&q=80",
    tracking: "1Z999AA10123456700",
  },
  {
    id: "TR-259832", date: "Feb 20, 2026", status: "processing",
    product: "AirPods Pro (2nd)", specs: "Good · White · MagSafe", price: "$159",
    img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=80&q=80",
    tracking: "1Z999AA10123456633",
  },
  {
    id: "TR-248721", date: "Jan 15, 2026", status: "delivered",
    product: "Samsung Galaxy S23", specs: "Excellent · Phantom Black · 128 GB", price: "$449",
    img: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=80&q=80",
    tracking: "1Z999AA10123456500",
  },
];

const STATUS_META: Record<string, { label: string; labelAm: string; color: string; bg: string; icon: React.ElementType }> = {
  delivered:  { label: "Delivered",  labelAm: "ደርሷል",    color: "#059669", bg: "#D1FAE5", icon: CheckCircle },
  shipped:    { label: "Shipped",    labelAm: "ተላከ",      color: "#2563EB", bg: "#DBEAFE", icon: Truck      },
  processing: { label: "Processing", labelAm: "እየተሰናዳ",   color: "#D97706", bg: "#FEF3C7", icon: Clock      },
  cancelled:  { label: "Cancelled",  labelAm: "ተሰርዟል",   color: "#EF4444", bg: "#FEE2E2", icon: AlertCircle},
};

export function MyOrdersPage({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "delivered" | "shipped" | "processing">("all");

  const filtered = filter === "all" ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  const handleCopy = (text: string, id: string) => {
    copyText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <PageShell
      title={lang === "en" ? "My Orders" : "ትዕዛዞቼ"}
      subtitle={lang === "en" ? `${MOCK_ORDERS.length} orders total` : `${MOCK_ORDERS.length} ትዕዛዞች`}
      icon={Package} iconColor="#2563EB" iconBg="#DBEAFE"
      onBack={onBack} lang={lang}
    >
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 28 }}>
        {[
          { label: lang === "en" ? "Total Orders" : "ጠቅላላ",  val: "4",      icon: Package,     color: "#2563EB", bg: "#DBEAFE" },
          { label: lang === "en" ? "Delivered"    : "ደርሷል",  val: "2",      icon: CheckCircle, color: "#059669", bg: "#D1FAE5" },
          { label: lang === "en" ? "In Transit"   : "ጉዞ ላይ", val: "1",      icon: Truck,       color: "#D97706", bg: "#FEF3C7" },
          { label: lang === "en" ? "Total Spent"  : "ወጪ",    val: "$1,826", icon: CreditCard,  color: "#7C3AED", bg: "#EDE9FE" },
        ].map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB", padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <s.icon size={18} color={s.color} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {(["all","delivered","shipped","processing"] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: "7px 16px", borderRadius: 8, border: `1.5px solid ${filter === f ? "#111827" : "#E5E7EB"}`, background: filter === f ? "#111827" : "#fff", color: filter === f ? "#fff" : "#6B7280", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {f === "all"
              ? (lang === "en" ? "All" : "ሁሉ")
              : (lang === "en" ? STATUS_META[f]?.label : STATUS_META[f]?.labelAm) ?? f}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center" as const, padding: "60px 20px", color: "#9CA3AF" }}>
            <Package size={40} style={{ margin: "0 auto 12px", opacity: 0.3, display: "block" }} />
            <div style={{ fontSize: 15, fontWeight: 600, color: "#374151" }}>
              {lang === "en" ? "No orders in this category" : "በዚህ ምድብ ምንም ትዕዛዝ የለም"}
            </div>
          </div>
        ) : filtered.map(order => {
          const sm = STATUS_META[order.status];
          const StatusIcon = sm.icon;
          return (
            <div key={order.id} style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", padding: "20px 24px", display: "flex", gap: 20, alignItems: "flex-start" }}>
              <img src={order.img} alt={order.product} style={{ width: 72, height: 72, borderRadius: 12, objectFit: "cover", flexShrink: 0, background: "#F3F4F6" }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{order.product}</div>
                    <div style={{ fontSize: 12.5, color: "#9CA3AF", marginTop: 2 }}>{order.specs}</div>
                  </div>
                  <div style={{ textAlign: "right" as const }}>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#111827" }}>{order.price}</div>
                    <div style={{ fontSize: 11.5, color: "#9CA3AF", marginTop: 2 }}>{order.date}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" as const, marginTop: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 700, color: sm.color, background: sm.bg, padding: "4px 10px", borderRadius: 100 }}>
                    <StatusIcon size={11} /> {lang === "en" ? sm.label : sm.labelAm}
                  </div>
                  <span style={{ fontSize: 11.5, color: "#9CA3AF" }}>Order #{order.id}</span>
                  <button onClick={() => handleCopy(order.tracking, order.id)}
                    style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#6366F1", background: "#F5F3FF", border: "none", borderRadius: 6, padding: "3px 8px", cursor: "pointer", fontWeight: 600 }}>
                    {copiedId === order.id ? <Check size={11} /> : <Copy size={11} />}
                    {copiedId === order.id ? (lang === "en" ? "Copied!" : "ተቀዳ!") : (lang === "en" ? "Copy tracking" : "ትራኪንግ ቅዳ")}
                  </button>
                </div>
              </div>
              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
                {order.status === "delivered" && (
                  <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: ACCENT, border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 700, color: "#111827", cursor: "pointer" }}>
                    <Star size={12} /> {lang === "en" ? "Review" : "ግምት"}
                  </button>
                )}
                {order.status === "shipped" && (
                  <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#DBEAFE", border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 700, color: "#2563EB", cursor: "pointer" }}>
                    <Truck size={12} /> {lang === "en" ? "Track" : "ክትትል"}
                  </button>
                )}
                <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "#F3F4F6", border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 600, color: "#374151", cursor: "pointer" }}>
                  <RefreshCw size={12} /> {lang === "en" ? "Return" : "መለስ"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// WISHLIST
// ─────────────────────────────────────────────────────────────────────────────
export function WishlistPage({
  lang, onBack, products, wishlistItems, onWishlist, onCart, cartItems, onViewProduct,
}: {
  lang: Lang; onBack: () => void; products: Product[];
  wishlistItems: Set<string>; onWishlist: (id: string) => void;
  onCart: (id: string) => void; cartItems: Set<string>;
  onViewProduct: (p: Product) => void;
}) {
  const wishlisted = products.filter(p => wishlistItems.has(p.id));

  return (
    <PageShell
      title={lang === "en" ? "My Wishlist" : "ምኞት ዝርዝር"}
      subtitle={lang === "en" ? `${wishlisted.length} saved item${wishlisted.length !== 1 ? "s" : ""}` : `${wishlisted.length} የተቀመጡ`}
      icon={Heart} iconColor="#EF4444" iconBg="#FEE2E2"
      onBack={onBack} lang={lang}
    >
      {wishlisted.length === 0 ? (
        <div style={{ textAlign: "center" as const, padding: "80px 24px" }}>
          <div style={{ width: 80, height: 80, background: "#FEE2E2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <Heart size={36} color="#EF4444" />
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 8 }}>
            {lang === "en" ? "Your wishlist is empty" : "ምኞት ዝርዝርዎ ባዶ ነው"}
          </div>
          <div style={{ fontSize: 14, color: "#9CA3AF", marginBottom: 24 }}>
            {lang === "en" ? "Tap the ♡ on any product to save it here." : "ምርቶቹን ያስቀምጡ።"}
          </div>
          <button onClick={onBack}
            style={{ background: "#111827", color: "#fff", border: "none", borderRadius: 9, padding: "12px 28px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            {lang === "en" ? "Browse Products" : "ምርቶችን ይዳስሱ"}
          </button>
        </div>
      ) : (
        <>
          {/* Summary bar */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5E7EB", padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 13.5, color: "#374151", fontWeight: 600 }}>
              {lang === "en" ? `${wishlisted.length} item${wishlisted.length !== 1 ? "s" : ""} saved` : `${wishlisted.length} ምርቶች ተቀምጠዋል`}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#9CA3AF" }}>
              <Heart size={13} fill="#EF4444" color="#EF4444" />
              {lang === "en" ? "Tap ♡ to remove" : "ለማስወጣት ♡ ይጫኑ"}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
            {wishlisted.map(p => {
              const inCart = cartItems.has(p.id);
              return (
                <div key={p.id} style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", overflow: "hidden", position: "relative", transition: "box-shadow 0.2s, transform 0.2s" }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.boxShadow="0 8px 24px rgba(0,0,0,0.1)";(e.currentTarget as HTMLElement).style.transform="translateY(-2px)";}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.boxShadow="none";(e.currentTarget as HTMLElement).style.transform="translateY(0)";}}>
                  {/* Remove from wishlist */}
                  <button onClick={() => onWishlist(p.id)}
                    style={{ position: "absolute", top: 10, right: 10, zIndex: 2, background: "rgba(255,255,255,0.9)", border: "1px solid #E5E7EB", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Heart size={14} fill="#EF4444" color="#EF4444" />
                  </button>
                  {/* Image */}
                  <div onClick={() => onViewProduct(p)} style={{ height: 180, background: "#F9FAFB", overflow: "hidden", cursor: "pointer" }}>
                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", marginBottom: 4 }}>{p.condition}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 3, lineHeight: 1.3 }}>{p.name}</div>
                    <div style={{ fontSize: 11.5, color: "#9CA3AF", marginBottom: 8 }}>{p.specs}</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 12 }}>
                      <span style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>{p.price}</span>
                      <span style={{ fontSize: 12, color: "#9CA3AF", textDecoration: "line-through" }}>{p.oldPrice}</span>
                      <span style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>{p.saved}</span>
                    </div>
                    <button onClick={() => onCart(p.id)}
                      style={{ width: "100%", background: inCart ? ACCENT : "#fff", border: `1.5px solid ${inCart ? ACCENT : "#111827"}`, borderRadius: 8, padding: "9px 0", fontSize: 13.5, fontWeight: 600, color: "#111827", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                      {inCart ? <><Check size={14} /> {lang === "en" ? "In Cart" : "በጋሪ"}</> : <><ShoppingCart size={14} /> {lang === "en" ? "Add to Cart" : "ወደ ጋሪ"}</>}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </PageShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PURCHASE PROTECTION
// ─────────────────────────────────────────────────────────────────────────────
const PROTECTION_FEATURES = [
  {
    icon: ShieldCheck, color: "#059669", bg: "#D1FAE5",
    title: "30-Day Money-Back Guarantee",
    titleAm: "30 ቀን የገንዘብ መልስ ዋስትና",
    desc: "Not happy with your purchase? Return it within 30 days for a full refund, no questions asked.",
    descAm: "ምርቱ ካልወደዱ በ30 ቀናት ውስጥ ይመልሱ። ሙሉ ገንዘቡ ይመለሳል።",
  },
  {
    icon: CheckCircle, color: "#2563EB", bg: "#DBEAFE",
    title: "Verified Condition Guarantee",
    titleAm: "የሁኔታ ማረጋገጫ",
    desc: "Every product is inspected and graded by certified technicians before shipping.",
    descAm: "እያንዳንዱ ምርት ከተላከ በፊት በምስክርነት ቴክኒሽያኖች ይታያል።",
  },
  {
    icon: Truck, color: "#7C3AED", bg: "#EDE9FE",
    title: "Free Return Shipping",
    titleAm: "ነፃ የመልስ ማጓጓዣ",
    desc: "If something's wrong, we'll cover the return shipping. Just contact us and we'll arrange it.",
    descAm: "ችግር ካለ፣ የመልስ ትራንስፖርቱን እኛ እንሸፍናለን።",
  },
  {
    icon: CreditCard, color: "#D97706", bg: "#FEF3C7",
    title: "Secure Payment Protection",
    titleAm: "ደህንነቱ የተጠበቀ ክፍያ",
    desc: "All payments are encrypted and processed through PCI-DSS compliant systems.",
    descAm: "ሁሉም ክፍያዎች ምስጠራ ተደርገዋል።",
  },
  {
    icon: RefreshCw, color: "#6366F1", bg: "#EEF2FF",
    title: "1-Year Warranty on All Devices",
    titleAm: "1 ዓመት ዋስትና",
    desc: "Every refurbished device includes a 12-month TechRevive warranty for peace of mind.",
    descAm: "እያንዳንዱ ምርት 12 ወር TechRevive ዋስትና አለው።",
  },
  {
    icon: MessageCircle, color: "#0891B2", bg: "#CFFAFE",
    title: "24/7 Customer Support",
    titleAm: "24/7 የደንበኛ ድጋፍ",
    desc: "Our team is available around the clock to help with any issues or questions.",
    descAm: "ቡድናችን ሁልጊዜ ዝግጁ ነው።",
  },
];

export function PurchaseProtectionPage({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  return (
    <PageShell
      title={lang === "en" ? "Purchase Protection" : "የግዢ ጥበቃ"}
      subtitle={lang === "en" ? "Your buying confidence, guaranteed" : "የግዢ ዋስትናዎ"}
      icon={ShieldCheck} iconColor="#059669" iconBg="#D1FAE5"
      onBack={onBack} lang={lang}
    >
      {/* Hero banner */}
      <div style={{ background: "linear-gradient(135deg,#111827 0%,#1E3A5F 100%)", borderRadius: 20, padding: "36px 40px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", bottom: -50, right: 80, width: 120, height: 120, borderRadius: "50%", background: "rgba(212,237,84,0.1)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <div style={{ width: 56, height: 56, background: ACCENT, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ShieldCheck size={28} color="#111827" />
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.4px" }}>
              {lang === "en" ? "TechRevive Buyer Guarantee" : "TechRevive የገዥ ዋስትና"}
            </div>
            <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.65)", marginTop: 4 }}>
              {lang === "en" ? "Shop with total confidence — we've got your back." : "ሙሉ እምነት ይግዙ — እኛ ጋርዎ ነን።"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" as const }}>
          {["30-Day Returns", "1-Year Warranty", "Secure Payments", "Free Return Shipping"].map(t => (
            <span key={t} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", borderRadius: 100, padding: "6px 14px", fontSize: 12.5, fontWeight: 600 }}>
              <Check size={12} color={ACCENT} /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* Features grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 28 }}>
        {PROTECTION_FEATURES.map(f => (
          <div key={f.title} style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", padding: "22px 24px", display: "flex", gap: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <f.icon size={20} color={f.color} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 6 }}>
                {lang === "en" ? f.title : f.titleAm}
              </div>
              <div style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6 }}>
                {lang === "en" ? f.desc : f.descAm}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Claims CTA */}
      <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", padding: "24px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 4 }}>
            {lang === "en" ? "Need to file a claim?" : "ቅሬታ ማቅረብ ፈልገዋል?"}
          </div>
          <div style={{ fontSize: 13, color: "#6B7280" }}>
            {lang === "en" ? "Our support team responds within 2 hours." : "ቡድናችን በ2 ሰዓት ውስጥ ይመልሳል።"}
          </div>
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 8, background: "#111827", color: "#fff", border: "none", borderRadius: 10, padding: "12px 22px", fontSize: 13.5, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" as const }}>
          <MessageCircle size={15} /> {lang === "en" ? "Contact Support" : "ድጋፍ ያግኙ"}
        </button>
      </div>
    </PageShell>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// EARNINGS & PAYOUTS  (Seller)
// ─────────────────────────────────────────────────────────────────────────────
const EARNINGS_DATA = [
  { month: "Oct", gross: 1100, net: 1045, payouts: 900  },
  { month: "Nov", gross: 1450, net: 1378, payouts: 1200 },
  { month: "Dec", gross: 2100, net: 1995, payouts: 1800 },
  { month: "Jan", gross: 1750, net: 1663, payouts: 1500 },
  { month: "Feb", gross: 1990, net: 1891, payouts: 1700 },
  { month: "Mar", gross: 2340, net: 2223, payouts: 2100 },
];

const PAYOUT_HISTORY = [
  { id: "PO-4921", date: "Mar 10, 2026", amount: "$2,100.00", status: "completed", method: "Bank Transfer", ref: "BT-8821-92" },
  { id: "PO-4388", date: "Feb 10, 2026", amount: "$1,700.00", status: "completed", method: "Bank Transfer", ref: "BT-7744-51" },
  { id: "PO-3971", date: "Jan 12, 2026", amount: "$1,500.00", status: "completed", method: "PayPal",        ref: "PP-6623-40" },
  { id: "PO-3544", date: "Dec 8, 2025",  amount: "$1,800.00", status: "completed", method: "Bank Transfer", ref: "BT-5580-32" },
];

export function EarningsPayoutsPage({ lang, onBack, userName }: { lang: Lang; onBack: () => void; userName?: string }) {
  const [tab, setTab] = useState<"overview" | "payouts">("overview");
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const totalGross  = EARNINGS_DATA.reduce((s, d) => s + d.gross, 0);
  const totalNet    = EARNINGS_DATA.reduce((s, d) => s + d.net, 0);
  const totalPayout = PAYOUT_HISTORY.reduce((s, p) => s + parseFloat(p.amount.replace(/[$,]/g, "")), 0);
  const pending     = totalNet - totalPayout;

  const handleCopyRef = (ref: string) => {
    copyText(ref);
    setCopiedRef(ref);
    setTimeout(() => setCopiedRef(null), 1800);
  };

  return (
    <PageShell
      title={lang === "en" ? "Earnings & Payouts" : "ገቢ እና ክፍያ"}
      subtitle={lang === "en" ? `Welcome, ${userName ?? "Seller"}` : `እንኳን ደህና መጡ, ${userName ?? "ሻጭ"}`}
      icon={DollarSign} iconColor="#059669" iconBg="#D1FAE5"
      onBack={onBack} lang={lang}
    >
      {/* KPI cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 28 }}>
        {[
          { label: lang === "en" ? "Gross Revenue"  : "ጠቅላላ ገቢ",   val: `$${totalGross.toLocaleString()}`,  icon: TrendingUp, color: "#2563EB", bg: "#DBEAFE", trend: "+18%" },
          { label: lang === "en" ? "Net Earnings"   : "ወጪ ቀሪ ገቢ",  val: `$${totalNet.toLocaleString()}`,    icon: DollarSign, color: "#059669", bg: "#D1FAE5", trend: "+18%" },
          { label: lang === "en" ? "Total Payouts"  : "የተከፈለ",       val: `$${totalPayout.toLocaleString()}`, icon: Banknote,   color: "#7C3AED", bg: "#EDE9FE", trend: null   },
          { label: lang === "en" ? "Pending Payout" : "በመጠባበቅ ላይ", val: `$${pending.toFixed(0)}`,           icon: Clock,      color: "#D97706", bg: "#FEF3C7", trend: null   },
        ].map(s => (
          <div key={s.label} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB", padding: "20px 20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={17} color={s.color} />
              </div>
              {s.trend && (
                <span style={{ fontSize: 11, fontWeight: 700, color: "#059669", background: "#D1FAE5", borderRadius: 100, padding: "2px 8px" }}>
                  {s.trend}
                </span>
              )}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", letterSpacing: "-0.5px" }}>{s.val}</div>
            <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Broker fee notice */}
      <div style={{ background: "#FFFBEB", border: "1px solid #FDE68A", borderRadius: 12, padding: "14px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
        <AlertCircle size={16} color="#D97706" />
        <div style={{ fontSize: 13, color: "#92400E" }}>
          {lang === "en"
            ? "TechRevive charges a transparent 5% broker/escrow fee on all sales. Net earnings reflect this deduction."
            : "TechRevive 5% ኮሚሽን ይሰበስባል። ወጪ ቀሪ ገቢ ይህንን ያሳያል።"}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {(["overview", "payouts"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "8px 20px", borderRadius: 8, border: `1.5px solid ${tab === t ? "#111827" : "#E5E7EB"}`, background: tab === t ? "#111827" : "#fff", color: tab === t ? "#fff" : "#6B7280", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {t === "overview" ? (lang === "en" ? "Earnings Overview" : "ገቢ አጠቃላይ") : (lang === "en" ? "Payout History" : "የክፍያ ታሪክ")}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          {/* Area chart */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", padding: "24px", marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 20 }}>
              {lang === "en" ? "Monthly Revenue (last 6 months)" : "ወርሃዊ ገቢ (ባለፉት 6 ወሮች)"}
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={EARNINGS_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#2563EB" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#059669" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
                <CartesianGrid stroke="#F3F4F6" strokeDasharray="4 4" />
                <Area type="monotone" dataKey="gross" stroke="#2563EB" strokeWidth={2} fill="url(#grossGrad)" name="Gross" />
                <Area type="monotone" dataKey="net"   stroke="#059669" strokeWidth={2} fill="url(#netGrad)"   name="Net" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bar chart — payouts */}
          <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", padding: "24px" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 20 }}>
              {lang === "en" ? "Payouts Received" : "የደረሱ ክፍያዎች"}
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={EARNINGS_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", fontSize: 13 }} />
                <CartesianGrid stroke="#F3F4F6" strokeDasharray="4 4" />
                <Bar dataKey="payouts" fill={ACCENT} radius={[6, 6, 0, 0]} name="Payouts" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab === "payouts" && (
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E5E7EB", overflow: "hidden" }}>
          {/* Request payout button */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid #F3F4F6" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
                {lang === "en" ? "Available for payout" : "ለክፍያ ዝግጁ"}: <span style={{ color: "#059669" }}>${pending.toFixed(0)}</span>
              </div>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>
                {lang === "en" ? "Processed within 2 business days" : "በ2 የስራ ቀናት ይሰናዳል"}
              </div>
            </div>
            <button style={{ display: "flex", alignItems: "center", gap: 8, background: "#111827", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              <Download size={14} /> {lang === "en" ? "Request Payout" : "ክፍያ ጠይቅ"}
            </button>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto" as const }}>
            <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
              <thead>
                <tr style={{ background: "#F9FAFB" }}>
                  {(lang === "en"
                    ? ["Payout ID", "Date", "Amount", "Method", "Reference", "Status"]
                    : ["የክፍያ መለያ", "ቀን", "መጠን", "ዘዴ", "ማጣቀሻ", "ሁኔታ"]
                  ).map(h => (
                    <th key={h} style={{ padding: "11px 20px", textAlign: "left" as const, fontSize: 12, fontWeight: 700, color: "#9CA3AF", borderBottom: "1px solid #E5E7EB" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PAYOUT_HISTORY.map((p, i) => (
                  <tr key={p.id} style={{ borderBottom: i < PAYOUT_HISTORY.length - 1 ? "1px solid #F3F4F6" : "none" }}>
                    <td style={{ padding: "14px 20px", fontSize: 13.5, fontWeight: 700, color: "#111827" }}>{p.id}</td>
                    <td style={{ padding: "14px 20px", fontSize: 13, color: "#6B7280" }}>{p.date}</td>
                    <td style={{ padding: "14px 20px", fontSize: 14, fontWeight: 800, color: "#059669" }}>{p.amount}</td>
                    <td style={{ padding: "14px 20px", fontSize: 13, color: "#374151" }}>{p.method}</td>
                    <td style={{ padding: "14px 20px" }}>
                      <button onClick={() => handleCopyRef(p.ref)}
                        style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, color: "#6366F1", background: "#F5F3FF", border: "none", borderRadius: 6, padding: "3px 9px", cursor: "pointer", fontWeight: 600 }}>
                        {copiedRef === p.ref ? <Check size={11} /> : <Copy size={11} />}
                        {copiedRef === p.ref ? (lang === "en" ? "Copied!" : "ተቀዳ!") : p.ref}
                      </button>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <Badge label={lang === "en" ? "Completed" : "ተጠናቋል"} color="#059669" bg="#D1FAE5" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </PageShell>
  );
}
