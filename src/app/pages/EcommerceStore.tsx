import React, { useState, useEffect, useRef } from "react";
import logoImg from "../assets/Logo di Ethio Broker.png";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  User,
  ChevronLeft,
  ChevronRight,
  Star,
  Tag,
  Mail,
  ChevronDown,
  X,
  Heart,
  Shield,
  RefreshCw,
  Truck,
  Award,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
  Check,
  MapPin,
  CreditCard,
  Package,
  Sparkles,
  Plus,
  ArrowRight,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  BarChart2,
  MessageCircle,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";
import { CategoryPage, CartProduct, CATEGORY_CONFIG } from "./CategoryPage";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { StripePayment } from "./StripePayment";
import { MarketplacePage } from "./MarketplacePage";
import {
  MyOrdersPage,
  WishlistPage,
  PurchaseProtectionPage,
  EarningsPayoutsPage,
} from "./AccountPages";

// ── Images ─────────────────────────────────────────────────────────────────
const PHONE_COLORS_IMG =
  "https://images.unsplash.com/photo-1689718107000-b461449ea0e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWZ1cmJpc2hlZCUyMGlwaG9uZSUyMHNtYXJ0cGhvbmUlMjBtdWx0aXBsZSUyMGNvbG9yc3xlbnwxfHx8fDE3NzM1ODE4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080";
const MACBOOK_IMG =
  "https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNib29rJTIwbGFwdG9wJTIwY29tcHV0ZXIlMjByZWZ1cmJpc2hlZHxlbnwxfHx8fDE3NzM1ODE4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IPAD_IMG =
  "https://images.unsplash.com/photo-1636614223954-db6a663293ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBpcGFkJTIwZWxlY3Ryb25pY3MlMjBnYWRnZXR8ZW58MXx8fHwxNzczNTgxODU3fDA&ixlib=rb-4.1.0&q=80&w=1080";
const WATCH_IMG =
  "https://images.unsplash.com/photo-1758348844355-2ef28345979d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwd2VhcmFibGUlMjBhcHBsZSUyMHdhdGNoJTIwdGVjaHxlbnwxfHx8fDE3NzM1ODE4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const ANDROID_IMG =
  "https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmRyb2lkJTIwc2Ftc3VuZyUyMHNtYXJ0cGhvbmUlMjB0ZWNoJTIwZGFya3xlbnwxfHx8fDE3NzM1ODE4NjB8MA&ixlib=rb-4.1.0&q=80&w=1080";
const AIRPODS_IMG =
  "https://images.unsplash.com/photo-1592335509190-ac997442fbef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb2RzJTIwZWFyYnVkcyUyMGhlYWRwaG9uZXMlMjB3aGl0ZXxlbnwxfHx8fDE3NzM1ODE4NjB8MA&ixlib=rb-4.1.0&q=80&w=1080";
const IPHONE13_IMG =
  "https://images.unsplash.com/photo-1596112879316-362ac068f965?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjAxMyUyMHBybyUyMGJsYWNrJTIwZ3JhcGhpdGV8ZW58MXx8fHwxNzczNTgxODYxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const LIFESTYLE_IMG =
  "https://images.unsplash.com/photo-1654350301609-4ca7fca4c6c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMHRhYmxlJTIwdGVubmlzJTIwcGluZyUyMHBvbmclMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzczNTgxODYyfDA&ixlib=rb-4.1.0&q=80&w=1080";
const SAMSUNG_IMG =
  "https://images.unsplash.com/photo-1662561466246-296d8d096200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYWxheHklMjBzYW1zdW5nJTIwczI0JTIwc21hcnRwaG9uZSUyMGJsYWNrfGVufDF8fHx8MTc3MzU4MTg2NHww&ixlib=rb-4.1.0&q=80&w=1080";
const MACBOOK_PRO_IMG =
  "https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNib29rJTIwcHJvJTIwbGFwdG9wJTIwc2lsdmVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MzU4MTg2NHww&ixlib=rb-4.1.0&q=80&w=1080";

const ACCENT = "#d4ed54";
const CATEGORY_ROUTE_KEYS = Object.keys(CATEGORY_CONFIG);

// ── Translations ───────────────────────────────────────────────────────────
type Lang = "en" | "am";
const T = {
  en: {
    whoWeAre: "Who we are",
    ourPromise: "Our Promise",
    assistance: "Assistance",
    signIn: "Sign In",
    createAccount: "Create Account",
    searchPlaceholder: "Search iPhone, MacBook, PlayStation…",
    navLinks: [
      "Best offers",
      "Smartphone",
      "Laptop",
      "Tablet",
      "Console",
      "Smartwatch",
      "Audio",
      "Appliances",
      "More",
    ],
    navKeys: [
      "best-offers",
      "smartphone",
      "laptop",
      "tablet",
      "console",
      "smartwatch",
      "audio",
      "appliances",
      "more",
    ],
    heroSlides: [
      {
        tag: "🍃 Certified Refurbished",
        h1: "We have them",
        h2: "in all colors.",
        sub: "Buy a refurbished iPhone 15. Costs less than new.",
        cta: "Save now",
      },
      {
        tag: "💻 Premium Selection",
        h1: "MacBook at",
        h2: "incredible prices.",
        sub: "Fully tested, certified and guaranteed. Up to 40% off retail.",
        cta: "Shop MacBooks",
      },
      {
        tag: "⌚ Smart Wearables",
        h1: "Your next watch,",
        h2: "without the markup.",
        sub: "Certified Apple Watch and Android smartwatches. Save up to 35%.",
        cta: "Explore watches",
      },
    ],
    mostSearched: "Most searched categories",
    bestOffers: "Our best offers",
    featuredDeals: "Featured Deals",
    viewAll: "View all",
    seeAll: "See all offers",
    onSale: "On sale",
    addToCart: "Add to cart",
    inCart: "In cart",
    priceDrop: "Price drop",
    veryPopular: "Very popular",
    keyFeatures: "Key Features",
    certifiedRefurb: "✓ Certified refurbished",
    cartTitle: "Your Cart",
    remove: "Remove",
    subtotal: "Subtotal",
    freeShipping: "🚚 Free shipping",
    tax: "Tax",
    total: "Total",
    secureCheckout: "🔒 Secure checkout · 30-day returns",
    checkoutTitle: "Checkout",
    shipping: "Shipping",
    payment: "Payment",
    review: "Review",
    done: "Done",
    shippingInfo: "Shipping Information",
    firstName: "First Name",
    lastName: "Last Name",
    emailAddress: "Email address",
    streetAddress: "Street Address",
    city: "City",
    zip: "ZIP Code",
    country: "Country",
    deliveryMethod: "Delivery Method",
    freeStd: "Free Standard Shipping",
    freeStdSub: "5–7 business days",
    express: "Express Shipping",
    expressSub: "2–3 business days",
    nextDay: "Next Day Delivery",
    nextDaySub: "Order before 2pm",
    continueToPay: "Continue to Payment",
    paymentMethod: "Payment Method",
    cardNum: "Card Number",
    cardName: "Cardholder Name",
    expiry: "Expiry Date",
    cvv: "CVV",
    paypalMsg:
      "You'll be redirected to PayPal to complete your purchase securely.",
    appleMsg:
      "Authenticate with Face ID or Touch ID to complete your purchase.",
    payEncrypted:
      "Your payment info is encrypted and secure. We never store card details.",
    back: "← Back",
    reviewOrder: "Review Order",
    reviewTitle: "Review Your Order",
    shippingTo: "Shipping to",
    placeOrder: "Place Order",
    placingOrder: "Placing order…",
    orderPlaced: "Order placed! 🎉",
    orderConfirm:
      "Your order has been confirmed. You'll receive a confirmation email shortly with tracking details.",
    orderSummary: "Order summary",
    totalPaid: "Total paid",
    continueShopping: "Continue shopping",
    moneyBack: "30-day money-back guarantee on all purchases.",
    trust: [
      "Grade-based quality",
      "30-day returns",
      "Free delivery",
      "1-year warranty",
    ],
    newsletter: "Get the best deals first",
    newsletterSub:
      "New arrivals, exclusive offers, and the latest tech — straight to your inbox.",
    emailPlaceholder: "Your email address",
    signUpBtn: "Sign up",
    subscribed: "Welcome aboard! Great deals incoming.",
    gradeQuality: "Grade-based quality check",
    thirtyDay: "30-day return guarantee",
    freeDelivery: "Fast free delivery",
    warranty: "1-year warranty included",
    certQuality: "Certified quality",
    footerCols: [
      {
        title: "Who we are",
        links: [
          "About TechRevive",
          "Student promotion",
          "Work with us",
          "Affiliates",
          "Press",
        ],
      },
      {
        title: "Assistance",
        links: [
          "Sell on TechRevive",
          "Payment",
          "Delivery",
          "Returns & refunds",
          "Warranty",
          "Help Center",
        ],
      },
      {
        title: "Legal",
        links: [
          "Terms of use",
          "Terms of sale",
          "Data protection",
          "Cookies",
          "Legal notes",
        ],
      },
      {
        title: "Follow us",
        links: ["Trustpilot", "Glassdoor", "Blog", "Newsletter"],
      },
    ],
    // Auth
    signInTitle: "Welcome back",
    signInSub: "Sign in to your TechRevive account",
    password: "Password",
    forgotPassword: "Forgot password?",
    noAccount: "Don't have an account?",
    createOne: "Create one",
    orContinue: "or continue with",
    createTitle: "Create account",
    createSub: "Join TechRevive and start saving today",
    confirmPassword: "Confirm Password",
    agreeTerms: "I agree to the Terms of Service and Privacy Policy",
    haveAccount: "Already have an account?",
    signInLink: "Sign in",
    signOut: "Sign out",
    myAccount: "My account",
    reviews: "reviews",
    itemsInCart: (n: number) => `${n} item${n !== 1 ? "s" : ""} in cart`,
    emptyCart: "Your cart is empty",
    emptyCartSub: "Add some products to get started",
    paySecure: "Secure Payments",
  },
  am: {
    whoWeAre: "ስለ እኛ",
    ourPromise: "የእኛ ቃል",
    assistance: "እርዳታ",
    signIn: "ግባ",
    createAccount: "መለያ ፍጠር",
    searchPlaceholder: "iPhone, MacBook, PlayStation ይፈልጉ…",
    navLinks: [
      "ምርጥ ቅናሾች",
      "ስማርትፎን",
      "ላፕቶፕ",
      "ታብሌት",
      "ኮንሶል",
      "ስማርት ሰዓት",
      "ኦዲዮ",
      "ቤት መሳሪያዎች",
      "ተጨማሪ",
    ],
    navKeys: [
      "best-offers",
      "smartphone",
      "laptop",
      "tablet",
      "console",
      "smartwatch",
      "audio",
      "appliances",
      "more",
    ],
    heroSlides: [
      {
        tag: "🍃 የተረጋገጠ ታድሶ",
        h1: "አለን",
        h2: "በሁሉም ቀለሞች።",
        sub: "የታደሰ iPhone 15 ግዛ። ከአዲሱ ያነሰ ዋጋ።",
        cta: "አሁን ቆጥብ",
      },
      {
        tag: "💻 ምርጥ ምርጫ",
        h1: "MacBook",
        h2: "በሚያስደንቅ ዋጋ።",
        sub: "ሙሉ ተሞክሯል፣ ተረጋግጧል። እስከ 40% ቅናሽ።",
        cta: "MacBook ግዛ",
      },
      {
        tag: "⌚ ስማርት ልብሶች",
        h1: "ቀጣዩ ሰዓትዎ፣",
        h2: "ያለ ጭማሪ ዋጋ።",
        sub: "የተረጋገጠ Apple Watch። እስከ 35% ቆጥብ።",
        cta: "ሰዓቶችን አስስ",
      },
    ],
    mostSearched: "በጣም የተፈለጉ ምድቦች",
    bestOffers: "ምርጥ ቅናሾቻችን",
    featuredDeals: "ተለዩ ቅናሾች",
    viewAll: "ሁሉንም ይመልከቱ",
    seeAll: "ሁሉንም ቅናሾች ይመልከቱ",
    onSale: "በቅናሽ",
    addToCart: "ወደ ጋሪ ጨምር",
    inCart: "በጋሪ ውስጥ",
    priceDrop: "ዋጋ ቅናሽ",
    veryPopular: "በጣም ታዋቂ",
    keyFeatures: "ዋና ባህሪያት",
    certifiedRefurb: "✓ የተረጋገጠ ታድሶ",
    cartTitle: "የእርስዎ ጋሪ",
    remove: "አስወግድ",
    subtotal: "ድምር",
    freeShipping: "🚚 ነፃ ማጓጓዣ",
    tax: "ቀረጥ",
    total: "ጠቅላላ",
    secureCheckout: "🔒 ደህንነቱ የተጠበቀ ክፍያ · 30-ቀን መመለስ",
    checkoutTitle: "ክፍያ",
    shipping: "ማጓጓዣ",
    payment: "ክፍያ",
    review: "ፍተሻ",
    done: "ተጠናቀቀ",
    shippingInfo: "የመላክ መረጃ",
    firstName: "ስም",
    lastName: "የአባት ስም",
    emailAddress: "ኢሜይል አድራሻ",
    streetAddress: "የጎዳና አድራሻ",
    city: "ከተማ",
    zip: "የፖስታ ኮድ",
    country: "አገር",
    deliveryMethod: "የማጓጓዣ ዘዴ",
    freeStd: "ነፃ መደበኛ ማጓጓዣ",
    freeStdSub: "5–7 የሥራ ቀናት",
    express: "ፈጣን ማጓጓዣ",
    expressSub: "2–3 የሥራ ቀናት",
    nextDay: "በቀጣዩ ቀን ማድረሻ",
    nextDaySub: "ከምሽቱ 2 ሰዓት በፊት ትዕዛዝ",
    continueToPay: "ወደ ክፍያ ቀጥል",
    paymentMethod: "የክፍያ ዘዴ",
    cardNum: "የካርድ ቁጥር",
    cardName: "የካርድ ባለቤት ስም",
    expiry: "ጊዜ ማብቂያ",
    cvv: "CVV",
    paypalMsg: "ክፍያዎን ለማጠናቀቅ ወደ PayPal ይዘዋወራሉ።",
    appleMsg: "ክፍያዎን ለማጠናቀቅ Face ID ወይም Touch ID ይጠቀሙ።",
    payEncrypted: "የክፍያ መረጃዎ ኢንክሪፕት ተደርጓል። የካርድ ዝርዝሮችን አናስቀምጥም።",
    back: "← ተመለስ",
    reviewOrder: "ትዕዛዙን ፈትሽ",
    reviewTitle: "ትዕዛዝዎን ይፈትሹ",
    shippingTo: "ወደሚላክ",
    placeOrder: "ትዕዛዝ ስጥ",
    placingOrder: "ትዕዛዝ እየተሰጠ...",
    orderPlaced: "ትዕዛዝ ተቀበለ! 🎉",
    orderConfirm: "ትዕዛዝዎ ተረጋግጧል። የክትትል ዝርዝሮች ያሉት ኢሜይል ይደርስዎታል።",
    orderSummary: "የትዕዛዝ ማጠቃለያ",
    totalPaid: "ጠቅላላ ክፍያ",
    continueShopping: "ግዢ ቀጥል",
    moneyBack: "ለሁሉም ግዢዎች 30-ቀን ገንዘብ መመለስ ዋስትና።",
    trust: ["ደረጃ ላይ የተሞሰረተ ጥራት", "30-ቀን መመለስ", "ነፃ ማጓጓዣ", "1-ዓመት ዋስትና"],
    newsletter: "ምርጥ ቅናሾቹን ቀድመው ይቀበሉ",
    newsletterSub: "አዲስ ምርቶች፣ ልዩ ቅናሾች — ቀጥታ ወደ ኢሜይልዎ።",
    emailPlaceholder: "የኢሜይል አድራሻዎ",
    signUpBtn: "ይምዝገቡ",
    subscribed: "እንኳን ደህና መጡ! ምርጥ ቅናሾች ይመጣሉ።",
    gradeQuality: "ደረጃ ላይ የተሞሰረተ ጥራት",
    thirtyDay: "30-ቀን መመለስ ዋስትና",
    freeDelivery: "ፈጣን ነፃ ማጓጓዣ",
    warranty: "1-ዓመት ዋስትና ተካትቷል",
    certQuality: "የተረጋገጠ ጥራት",
    footerCols: [
      {
        title: "ስለ እኛ",
        links: ["ስለ TechRevive", "የተማሪ ቅናሽ", "ከእኛ ጋር ሥሩ", "ተባባሪዎች", "ፕሬስ"],
      },
      {
        title: "እርዳታ",
        links: ["ምርቶችን ሸጥ", "ክፍያ", "ማጓጓዣ", "መመለስ", "ዋስትና", "የእርዳታ ማዕከል"],
      },
      {
        title: "ህጋዊ",
        links: ["የአጠቃቀም ደንቦች", "የሽያጭ ደንቦች", "የውሂብ ጥበቃ", "ኩኪዎች", "ህጋዊ ማስታወሻዎች"],
      },
      { title: "ተከተሉን", links: ["Trustpilot", "Glassdoor", "ብሎግ", "ቀጥሎ"] },
    ],
    // Auth
    signInTitle: "እንኳን ደህና መጡ",
    signInSub: "ወደ TechRevive መለያዎ ይግቡ",
    password: "የይለፍ ቃል",
    forgotPassword: "የይለፍ ቃሉን ረሱ?",
    noAccount: "መለያ የለዎትም?",
    createOne: "ፍጠር",
    orContinue: "ወይም ቀጥሉ",
    createTitle: "መለያ ፍጠር",
    createSub: "TechRevive ይቀላቀሉ እና ዛሬ ይቆጥቡ",
    confirmPassword: "የይለፍ ቃሉን ያረጋግጡ",
    agreeTerms: "የአገልግሎት ውሎችን እና የግላዊነት ፖሊሲን ተቀብያለሁ",
    haveAccount: "ቀድሞ መለያ አለዎት?",
    signInLink: "ይግቡ",
    signOut: "ውጣ",
    myAccount: "መለያዬ",
    reviews: "ግምገማዎች",
    itemsInCart: (n: number) => `${n} ምርት${n !== 1 ? "ዎች" : ""} በጋሪ ውስጥ`,
    emptyCart: "ጋሪዎ ባዶ ነው",
    emptyCartSub: "ምርቶችን ለመጀመር ጨምሩ",
    paySecure: "ደህንነቱ የተጠበቀ ክፍያ",
  },
} as const;

// ── Product Data ───────────────────────────────────────────────────────────
type TabKey =
  | "on-sale"
  | "macbook"
  | "ipad"
  | "iphone"
  | "android"
  | "windows"
  | "smartwatch"
  | "gaming";

export interface Product {
  id: string;
  tab: TabKey;
  name: string;
  specs: string;
  condition: string;
  rating: number;
  reviews: number;
  price: string;
  priceNum: number;
  oldPrice: string;
  saved: string;
  img: string;
  badge?: string;
  popular?: boolean;
  description?: string;
  highlights?: string[];
}

const PRODUCTS: Product[] = [
  {
    id: "p1",
    tab: "on-sale",
    name: "iPhone 13 Pro",
    specs: "Premium · Graphite · 128 GB · SIM + eSIM",
    condition: "Excellent",
    rating: 4.4,
    reviews: 30735,
    price: "$419",
    priceNum: 419,
    oldPrice: "$457",
    saved: "Save $38",
    img: IPHONE13_IMG,
    badge: "Price drop",
    description:
      "The iPhone 13 Pro pushes the boundaries of iPhone with a transformative triple-camera system.",
    highlights: [
      "A15 Bionic chip",
      "ProMotion 120Hz display",
      "Triple 12MP camera",
      "Up to 28hr battery",
      "Ceramic Shield",
    ],
  },
  {
    id: "p2",
    tab: "on-sale",
    name: "Galaxy S24",
    specs: "Good · Black · 128 GB · SIM + eSIM",
    condition: "Good",
    rating: 4.6,
    reviews: 2744,
    price: "$355",
    priceNum: 355,
    oldPrice: "$374",
    saved: "Save $19",
    img: SAMSUNG_IMG,
    badge: "Price drop",
    popular: true,
    description:
      "Galaxy AI is here. The most creative and connected smartphone experience yet.",
    highlights: [
      "Snapdragon 8 Gen 3",
      '6.2" Dynamic AMOLED',
      "50MP triple camera",
      "Galaxy AI",
      "IP68 rated",
    ],
  },
  {
    id: "p3",
    tab: "on-sale",
    name: "MacBook Pro (M1)",
    specs: "Excellent · QWERTY · Apple M1 · 8 GB · 256 GB",
    condition: "Excellent",
    rating: 4.4,
    reviews: 11660,
    price: "$609",
    priceNum: 609,
    oldPrice: "$705",
    saved: "Save $96",
    img: MACBOOK_PRO_IMG,
    badge: "Price drop",
    description:
      "MacBook Pro with M1 delivers incredible performance in a pro notebook.",
    highlights: [
      "Apple M1 chip",
      "8GB unified memory",
      "256GB SSD",
      "Up to 17hr battery",
      "Liquid Retina display",
    ],
  },
  {
    id: "p4",
    tab: "on-sale",
    name: "AirPods Pro (2nd)",
    specs: "Good · White · MagSafe Charging Case",
    condition: "Good",
    rating: 4.5,
    reviews: 8923,
    price: "$159",
    priceNum: 159,
    oldPrice: "$199",
    saved: "Save $40",
    img: AIRPODS_IMG,
    badge: "Price drop",
    description:
      "Up to 2× more Active Noise Cancellation. Adaptive Audio. Conversation Awareness.",
    highlights: [
      "Active Noise Cancellation",
      "Transparency mode",
      "Adaptive EQ",
      "Up to 30hr total",
      "H2 chip",
    ],
  },
  {
    id: "p5",
    tab: "iphone",
    name: "iPhone 14 Pro Max",
    specs: "Excellent · Deep Purple · 256 GB · eSIM",
    condition: "Excellent",
    rating: 4.7,
    reviews: 15234,
    price: "$689",
    priceNum: 689,
    oldPrice: "$749",
    saved: "Save $60",
    img: PHONE_COLORS_IMG,
    badge: "Price drop",
    description:
      "Dynamic Island. Always-On display. A monumental leap in camera capability.",
    highlights: [
      "Dynamic Island",
      "Always-On display",
      "48MP main camera",
      "A16 Bionic",
      "Emergency SOS via satellite",
    ],
  },
  {
    id: "p6",
    tab: "iphone",
    name: "iPhone 12",
    specs: "Good · Blue · 64 GB · Physical SIM",
    condition: "Good",
    rating: 4.3,
    reviews: 22100,
    price: "$249",
    priceNum: 249,
    oldPrice: "$279",
    saved: "Save $30",
    img: IPHONE13_IMG,
    description:
      "5G speed. A14 Bionic — the fastest chip in a smartphone. Super Retina XDR display.",
    highlights: [
      "5G capable",
      "A14 Bionic chip",
      "12MP dual camera",
      "Ceramic Shield",
      "MagSafe compatible",
    ],
  },
  {
    id: "p7",
    tab: "macbook",
    name: "MacBook Air (M2)",
    specs: "Excellent · Midnight · 8 GB · 256 GB SSD",
    condition: "Excellent",
    rating: 4.8,
    reviews: 5600,
    price: "$799",
    priceNum: 799,
    oldPrice: "$899",
    saved: "Save $100",
    img: MACBOOK_IMG,
    badge: "Price drop",
    popular: true,
    description:
      "Impossibly thin. Strikingly fast. The all-new design with MagSafe.",
    highlights: [
      "Apple M2 chip",
      '13.6" Liquid Retina',
      "MagSafe charging",
      "1080p FaceTime",
      "Up to 18hr battery",
    ],
  },
  {
    id: "p8",
    tab: "macbook",
    name: 'MacBook Pro 13" (M2)',
    specs: "Good · Silver · 8 GB · 512 GB SSD",
    condition: "Good",
    rating: 4.5,
    reviews: 3210,
    price: "$899",
    priceNum: 899,
    oldPrice: "$999",
    saved: "Save $100",
    img: MACBOOK_PRO_IMG,
    description:
      "More performance. More pro. The M2 chip brings even more power and capability.",
    highlights: [
      "Apple M2 chip",
      "Active cooling",
      "Touch Bar + Touch ID",
      "Up to 20hr battery",
      "Retina display",
    ],
  },
  {
    id: "p9",
    tab: "ipad",
    name: "iPad Air (5th Gen)",
    specs: "Excellent · Space Gray · 64 GB · Wi-Fi",
    condition: "Excellent",
    rating: 4.6,
    reviews: 7890,
    price: "$399",
    priceNum: 399,
    oldPrice: "$459",
    saved: "Save $60",
    img: IPAD_IMG,
    badge: "Price drop",
    description:
      "Thin and light. Powerful and colorful. The breakthrough M1 chip.",
    highlights: [
      "Apple M1 chip",
      '10.9" Liquid Retina',
      "USB-C connector",
      "Center Stage",
      "5G capable",
    ],
  },
  {
    id: "p10",
    tab: "android",
    name: "Samsung Galaxy S23",
    specs: "Excellent · Phantom Black · 128 GB",
    condition: "Excellent",
    rating: 4.5,
    reviews: 9123,
    price: "$449",
    priceNum: 449,
    oldPrice: "$499",
    saved: "Save $50",
    img: SAMSUNG_IMG,
    badge: "Price drop",
    description:
      "The 200MP camera captures 8K video and stunning detail in any light.",
    highlights: [
      "Snapdragon 8 Gen 2",
      "50MP triple camera",
      "3900mAh battery",
      "Compact design",
      "IP68",
    ],
  },
  {
    id: "p11",
    tab: "smartwatch",
    name: "Apple Watch SE (2nd)",
    specs: "Good · Midnight · 40mm · GPS",
    condition: "Good",
    rating: 4.4,
    reviews: 4560,
    price: "$189",
    priceNum: 189,
    oldPrice: "$229",
    saved: "Save $40",
    img: WATCH_IMG,
    description:
      "Essential health and safety features including Fall Detection and Emergency SOS.",
    highlights: [
      "S8 SiP chip",
      "Crash Detection",
      "Fall Detection",
      "Heart rate monitor",
      "Water resistant 50m",
    ],
  },
  {
    id: "p12",
    tab: "windows",
    name: "Dell XPS 13",
    specs: "Excellent · Silver · Intel Core i7 · 16 GB · 512 GB",
    condition: "Excellent",
    rating: 4.6,
    reviews: 3400,
    price: "$699",
    priceNum: 699,
    oldPrice: "$799",
    saved: "Save $100",
    img: MACBOOK_PRO_IMG,
    badge: "Price drop",
    description:
      "The world's best 13-inch laptop. Stunning InfinityEdge display.",
    highlights: [
      "Intel Core i7 12th Gen",
      "16GB LPDDR5",
      "512GB NVMe SSD",
      '13.4" FHD+ touch',
      "Intel Iris Xe",
    ],
  },
  {
    id: "p13",
    tab: "gaming",
    name: "PlayStation 5",
    specs: "Good · White · Disc Edition · Controller included",
    condition: "Good",
    rating: 4.9,
    reviews: 18700,
    price: "$389",
    priceNum: 389,
    oldPrice: "$499",
    saved: "Save $110",
    img: ANDROID_IMG,
    badge: "Price drop",
    popular: true,
    description:
      "Ultra-high speed SSD, haptic feedback, adaptive triggers and 3D Audio.",
    highlights: [
      "Custom AMD Zen 2 CPU",
      "Ultra-HD Blu-ray",
      "825GB custom SSD",
      "DualSense controller",
      "4K @ 120fps",
    ],
  },
];

const CATEGORIES = [
  { label: "iPhone", img: PHONE_COLORS_IMG },
  { label: "MacBook", img: MACBOOK_IMG },
  { label: "iPad", img: IPAD_IMG },
  { label: "Smartwatch", img: WATCH_IMG },
  { label: "Android", img: ANDROID_IMG },
  { label: "Laptops", img: MACBOOK_PRO_IMG },
  { label: "AirPods", img: AIRPODS_IMG },
  { label: "Black Friday 🔥", img: SAMSUNG_IMG },
];

type TabKey2 = TabKey;
const OFFER_TABS: { id: TabKey2; label: string; img: string }[] = [
  { id: "on-sale", label: "On sale", img: ACCENT },
  { id: "macbook", label: "MacBook", img: MACBOOK_IMG },
  { id: "ipad", label: "iPad", img: IPAD_IMG },
  { id: "iphone", label: "iPhone", img: PHONE_COLORS_IMG },
  { id: "android", label: "Android", img: ANDROID_IMG },
  { id: "windows", label: "Laptops", img: MACBOOK_PRO_IMG },
  { id: "smartwatch", label: "Smartwatch", img: WATCH_IMG },
  { id: "gaming", label: "Gaming", img: SAMSUNG_IMG },
];

// ── Helpers ────────────────────────────────────────────────────────────────
function inp(
  label: string,
  val: string,
  onChange: (v: string) => void,
  placeholder = "",
  type = "text",
  extra?: React.ReactNode,
) {
  return (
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
      <div style={{ position: "relative" }}>
        <input
          value={val}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          type={type}
          style={{
            width: "100%",
            border: "1.5px solid #D1D5DB",
            borderRadius: 8,
            padding: "10px 13px",
            fontSize: 14,
            color: "#111827",
            outline: "none",
            boxSizing: "border-box" as const,
            paddingRight: extra ? 40 : 13,
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#111827")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "#D1D5DB")}
        />
        {extra && (
          <div
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
            }}
          >
            {extra}
          </div>
        )}
      </div>
    </div>
  );
}

// ── StarRating ─────────────────────────────────────────────────────────────
function StarRating({
  rating,
  reviews,
  size = 11,
  lang,
}: {
  rating: number;
  reviews: number;
  size?: number;
  lang: Lang;
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <div style={{ display: "flex", gap: 1 }}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            size={size}
            fill={
              i < Math.floor(rating) ||
              (i === Math.floor(rating) && rating % 1 >= 0.5)
                ? "#F59E0B"
                : "none"
            }
            color={
              i < Math.floor(rating) ||
              (i === Math.floor(rating) && rating % 1 >= 0.5)
                ? "#F59E0B"
                : "#D1D5DB"
            }
          />
        ))}
      </div>
      <span style={{ fontSize: 11.5, color: "#4B5563", fontWeight: 500 }}>
        {rating} · {reviews.toLocaleString()} {T[lang].reviews}
      </span>
    </div>
  );
}

// ── Product Card ───────────────────────────────────────────────────────────
function ProductCard({
  product,
  onCart,
  cartItems,
  onView,
  lang,
  wishlistItems,
  onWishlist,
}: {
  product: Product;
  onCart: (id: string) => void;
  cartItems: Set<string>;
  onView: (p: Product) => void;
  lang: Lang;
  wishlistItems?: Set<string>;
  onWishlist?: (id: string) => void;
}) {
  const wishlisted = wishlistItems ? wishlistItems.has(product.id) : false;
  const inCart = cartItems.has(product.id);
  const t = T[lang];
  return (
    <div
      onClick={() => onView(product)}
      style={{
        border: "1px solid #E5E7EB",
        borderRadius: 12,
        background: "#fff",
        overflow: "hidden",
        position: "relative",
        transition: "box-shadow 0.2s,transform 0.2s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 24px rgba(0,0,0,0.1)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {product.popular && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "#7C3AED",
            color: "#fff",
            fontSize: 10.5,
            fontWeight: 600,
            borderRadius: 6,
            padding: "3px 8px",
            zIndex: 2,
          }}
        >
          {t.veryPopular}
        </div>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onWishlist?.(product.id);
        }}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          background: "rgba(255,255,255,0.9)",
          border: "1px solid #E5E7EB",
          borderRadius: "50%",
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 2,
        }}
      >
        <Heart
          size={14}
          fill={wishlisted ? "#EF4444" : "none"}
          color={wishlisted ? "#EF4444" : "#9CA3AF"}
        />
      </button>
      <div style={{ height: 180, background: "#F9FAFB", overflow: "hidden" }}>
        <img
          src={product.img}
          alt={product.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div style={{ padding: "14px 16px" }}>
        {product.badge && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginBottom: 7,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#10B981",
              }}
            />
            <span style={{ fontSize: 11.5, color: "#10B981", fontWeight: 600 }}>
              {t.priceDrop}
            </span>
          </div>
        )}
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: "#111827",
            marginBottom: 3,
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            fontSize: 11.5,
            color: "#6B7280",
            lineHeight: 1.5,
            marginBottom: 8,
          }}
        >
          {product.specs}
        </div>
        <StarRating
          rating={product.rating}
          reviews={product.reviews}
          lang={lang}
        />
        <div style={{ marginTop: 10, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontSize: 19, fontWeight: 800, color: "#111827" }}>
              {product.price}
            </span>
            <span
              style={{
                fontSize: 12,
                color: "#9CA3AF",
                textDecoration: "line-through",
              }}
            >
              {product.oldPrice}
            </span>
          </div>
          <div style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}>
            {product.saved}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCart(product.id);
          }}
          style={{
            width: "100%",
            background: inCart ? ACCENT : "#fff",
            border: `1.5px solid ${inCart ? ACCENT : "#111827"}`,
            borderRadius: 8,
            padding: "9px 0",
            fontSize: 13.5,
            fontWeight: 600,
            color: "#111827",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => {
            if (!inCart)
              (e.currentTarget as HTMLElement).style.background = "#F3F4F6";
          }}
          onMouseLeave={(e) => {
            if (!inCart)
              (e.currentTarget as HTMLElement).style.background = "#fff";
          }}
        >
          {inCart ? (
            <>
              <Check size={14} /> {t.inCart}
            </>
          ) : (
            <>
              <Plus size={14} /> {t.addToCart}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ── Cart Drawer ────────────────────────────────────────────────────────────
function CartDrawer({
  open,
  onClose,
  cartIds,
  onRemove,
  onCheckout,
  lang,
  extraProducts,
}: {
  open: boolean;
  onClose: () => void;
  cartIds: Set<string>;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  lang: Lang;
  extraProducts?: Map<string, CartProduct>;
}) {
  const t = T[lang];
  const items = [...cartIds]
    .map((id) => {
      const base = PRODUCTS.find((p) => p.id === id);
      if (base) return base as CartProduct;
      const ext = extraProducts?.get(id);
      if (ext) return ext;
      return null;
    })
    .filter(Boolean) as CartProduct[];
  const total = items.reduce((s, p) => s + p.priceNum, 0);
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            zIndex: 200,
            backdropFilter: "blur(2px)",
          }}
        />
      )}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: 420,
          maxWidth: "95vw",
          background: "#fff",
          zIndex: 201,
          boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingCart size={20} />
            <span style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>
              {t.cartTitle}
            </span>
            <span
              style={{
                background: "#111827",
                color: "#fff",
                borderRadius: 100,
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
              }}
            >
              {cartIds.size}
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
              borderRadius: 6,
              color: "#6B7280",
              display: "flex",
            }}
          >
            <X size={20} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {items.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 0",
                color: "#9CA3AF",
              }}
            >
              <ShoppingCart
                size={48}
                style={{ margin: "0 auto 16px", opacity: 0.3 }}
              />
              <p style={{ fontSize: 15, fontWeight: 500 }}>{t.emptyCart}</p>
              <p style={{ fontSize: 13, marginTop: 4 }}>{t.emptyCartSub}</p>
            </div>
          ) : (
            items.map((p) => (
              <div
                key={p.id}
                style={{
                  display: "flex",
                  gap: 12,
                  padding: "14px 0",
                  borderBottom: "1px solid #F3F4F6",
                }}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: 10,
                    objectFit: "cover",
                    flexShrink: 0,
                    border: "1px solid #E5E7EB",
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: "#111827",
                      marginBottom: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "#6B7280",
                      marginBottom: 6,
                    }}
                  >
                    {p.condition}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 800,
                        color: "#111827",
                      }}
                    >
                      {p.price}
                    </span>
                    <button
                      onClick={() => onRemove(p.id)}
                      style={{
                        background: "none",
                        border: "1px solid #E5E7EB",
                        borderRadius: 6,
                        padding: "4px 10px",
                        fontSize: 11.5,
                        color: "#EF4444",
                        cursor: "pointer",
                        fontWeight: 500,
                      }}
                    >
                      {t.remove}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div
            style={{
              padding: "20px 24px",
              borderTop: "1px solid #E5E7EB",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span style={{ fontSize: 13.5, color: "#6B7280" }}>
                {t.subtotal} ({cartIds.size})
              </span>
              <span
                style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}
              >
                ${total}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <span style={{ fontSize: 13, color: "#10B981" }}>
                {t.freeShipping}
              </span>
              <span style={{ fontSize: 13, color: "#10B981", fontWeight: 600 }}>
                $0
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 20,
                paddingTop: 12,
                borderTop: "1px solid #E5E7EB",
              }}
            >
              <span style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>
                {t.total}
              </span>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>
                ${total}
              </span>
            </div>
            <button
              onClick={onCheckout}
              style={{
                width: "100%",
                background: "#111827",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "14px",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#374151")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#111827")
              }
            >
              <Lock size={14} /> {t.checkoutTitle} · ${total}
            </button>
            <p
              style={{
                fontSize: 11.5,
                color: "#9CA3AF",
                textAlign: "center",
                marginTop: 10,
              }}
            >
              {t.secureCheckout}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

// ── Product Detail Modal ───────────────────────────────────────────────────
function ProductDetail({
  product,
  onClose,
  onCart,
  cartItems,
  onCheckout,
  lang,
}: {
  product: Product | null;
  onClose: () => void;
  onCart: (id: string) => void;
  cartItems: Set<string>;
  onCheckout: () => void;
  lang: Lang;
}) {
  const t = T[lang];
  const inCart = product ? cartItems.has(product.id) : false;
  useEffect(() => {
    if (product) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);
  if (!product) return null;
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 300,
          backdropFilter: "blur(4px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(820px,92vw)",
          maxHeight: "88vh",
          background: "#fff",
          borderRadius: 20,
          zIndex: 301,
          boxShadow: "0 32px 80px rgba(0,0,0,0.2)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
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
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span
              style={{
                fontSize: 12,
                background: "#D1FAE5",
                color: "#065F46",
                borderRadius: 100,
                padding: "3px 10px",
                fontWeight: 600,
              }}
            >
              {t.certifiedRefurb}
            </span>
            <span
              style={{
                fontSize: 12,
                background: "#EDE9FE",
                color: "#5B21B6",
                borderRadius: 100,
                padding: "3px 10px",
                fontWeight: 600,
              }}
            >
              {product.condition}
            </span>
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            flex: 1,
            overflow: "hidden",
          }}
        >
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
              src={product.img}
              alt={product.name}
              style={{
                width: "100%",
                maxHeight: 320,
                objectFit: "cover",
                borderRadius: 14,
              }}
            />
          </div>
          <div style={{ overflowY: "auto", padding: "28px" }}>
            {product.badge && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#10B981",
                  }}
                />
                <span
                  style={{ fontSize: 12, color: "#10B981", fontWeight: 600 }}
                >
                  {t.priceDrop}
                </span>
              </div>
            )}
            <h2
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "#111827",
                letterSpacing: "-0.5px",
                marginBottom: 4,
              }}
            >
              {product.name}
            </h2>
            <p
              style={{
                fontSize: 12.5,
                color: "#6B7280",
                marginBottom: 12,
                lineHeight: 1.5,
              }}
            >
              {product.specs}
            </p>
            <StarRating
              rating={product.rating}
              reviews={product.reviews}
              size={13}
              lang={lang}
            />
            <div style={{ marginTop: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span
                  style={{ fontSize: 28, fontWeight: 900, color: "#111827" }}
                >
                  {product.price}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    color: "#9CA3AF",
                    textDecoration: "line-through",
                  }}
                >
                  {product.oldPrice}
                </span>
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#10B981",
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                {product.saved}
              </div>
            </div>
            {product.description && (
              <p
                style={{
                  fontSize: 13.5,
                  color: "#374151",
                  lineHeight: 1.7,
                  marginBottom: 18,
                }}
              >
                {product.description}
              </p>
            )}
            {product.highlights && (
              <div style={{ marginBottom: 22 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#9CA3AF",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: 10,
                  }}
                >
                  {t.keyFeatures}
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  {product.highlights.map((h) => (
                    <div
                      key={h}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 13,
                        color: "#374151",
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: "50%",
                          background: ACCENT,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Check size={10} color="#111827" strokeWidth={3} />
                      </div>
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div
              style={{
                background: "#F9FAFB",
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 20,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {(
                [
                  { icon: Shield, text: t.thirtyDay },
                  { icon: Truck, text: t.freeDelivery },
                  { icon: Award, text: t.warranty },
                  { icon: RefreshCw, text: t.certQuality },
                ] as const
              ).map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12,
                    color: "#374151",
                  }}
                >
                  <Icon size={13} color="#10B981" />
                  {text}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => onCart(product.id)}
                style={{
                  flex: 1,
                  background: inCart ? ACCENT : "#111827",
                  border: "none",
                  borderRadius: 10,
                  padding: "13px",
                  fontSize: 14,
                  fontWeight: 700,
                  color: inCart ? "#111827" : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                {inCart ? (
                  <>
                    <Check size={15} /> {t.inCart}
                  </>
                ) : (
                  <>
                    <Plus size={15} /> {t.addToCart}
                  </>
                )}
              </button>
              {inCart && (
                <button
                  onClick={() => {
                    onClose();
                    onCheckout();
                  }}
                  style={{
                    flex: 1,
                    background: "#111827",
                    border: "none",
                    borderRadius: 10,
                    padding: "13px",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  {t.checkoutTitle} <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Checkout Modal ─────────────────────────────────────────────────────────
type CheckoutStep = "shipping" | "payment" | "review" | "done";

function CheckoutModal({
  open,
  onClose,
  cartIds,
  onClearCart,
  lang,
  extraProducts,
}: {
  open: boolean;
  onClose: () => void;
  cartIds: Set<string>;
  onClearCart: () => void;
  lang: Lang;
  extraProducts?: Map<string, CartProduct>;
}) {
  const t = T[lang];
  const [step, setStep] = useState<CheckoutStep>("shipping");
  const [sh, setSh] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "United States",
  });
  const [pay, setPay] = useState({
    card: "",
    name: "",
    expiry: "",
    cvv: "",
    method: "card" as "card" | "paypal" | "applepay",
  });
  const [placing, setPlacing] = useState(false);
  const items = [...cartIds]
    .map((id) => {
      const base = PRODUCTS.find((p) => p.id === id);
      if (base) return base as CartProduct;
      const ext = extraProducts?.get(id);
      if (ext) return ext;
      return null;
    })
    .filter(Boolean) as CartProduct[];
  const total = items.reduce((s, p) => s + p.priceNum, 0);
  const steps: CheckoutStep[] = ["shipping", "payment", "review"];
  const stepIdx = steps.indexOf(step);
  const stepLabels = [t.shipping, t.payment, t.review];

  const handlePlace = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setStep("done");
      onClearCart();
    }, 2200);
  };
  if (!open) return null;
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 400,
          backdropFilter: "blur(4px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(900px,94vw)",
          maxHeight: "90vh",
          background: "#fff",
          borderRadius: 20,
          zIndex: 401,
          boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 28px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img
              src={logoImg}
              alt="Ethio Broker"
              style={{ height: 50, width: "auto", objectFit: "contain" }}
            />
            <span style={{ fontSize: 16, fontWeight: 800 }}>
              {t.checkoutTitle}
            </span>
          </div>
          {step !== "done" && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {steps.map((s, i) => (
                <div
                  key={s}
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 5 }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background:
                          stepIdx > i || stepIdx === i ? "#111827" : "#E5E7EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {stepIdx > i ? (
                        <Check size={12} color="#fff" strokeWidth={3} />
                      ) : (
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: stepIdx === i ? "#fff" : "#9CA3AF",
                          }}
                        >
                          {i + 1}
                        </span>
                      )}
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: stepIdx === i ? 600 : 400,
                        color: stepIdx === i ? "#111827" : "#9CA3AF",
                      }}
                    >
                      {stepLabels[i]}
                    </span>
                  </div>
                  {i < 2 && <ChevronRight size={12} color="#D1D5DB" />}
                </div>
              ))}
            </div>
          )}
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

        <div
          style={{
            display: "grid",
            gridTemplateColumns: step === "done" ? "1fr" : "1fr 300px",
            flex: 1,
            overflow: "hidden",
          }}
        >
          <div style={{ overflowY: "auto", padding: "28px" }}>
            {/* DONE */}
            {step === "done" && (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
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
                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>
                  {t.orderPlaced}
                </h2>
                <p
                  style={{
                    fontSize: 15,
                    color: "#6B7280",
                    lineHeight: 1.7,
                    marginBottom: 24,
                    maxWidth: 380,
                    margin: "0 auto 24px",
                  }}
                >
                  {t.orderConfirm}
                </p>
                <button
                  onClick={onClose}
                  style={{
                    background: "#111827",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "13px 32px",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {t.continueShopping}
                </button>
              </div>
            )}

            {/* SHIPPING */}
            {step === "shipping" && (
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <MapPin size={18} color="#6366F1" /> {t.shippingInfo}
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                >
                  {inp(
                    t.firstName,
                    sh.firstName,
                    (v) => setSh((s) => ({ ...s, firstName: v })),
                    t.firstName,
                  )}
                  {inp(
                    t.lastName,
                    sh.lastName,
                    (v) => setSh((s) => ({ ...s, lastName: v })),
                    t.lastName,
                  )}
                </div>
                <div style={{ marginTop: 14 }}>
                  {inp(
                    t.emailAddress,
                    sh.email,
                    (v) => setSh((s) => ({ ...s, email: v })),
                    "john@example.com",
                    "email",
                  )}
                </div>
                <div style={{ marginTop: 14 }}>
                  {inp(
                    t.streetAddress,
                    sh.address,
                    (v) => setSh((s) => ({ ...s, address: v })),
                    "123 Main St",
                  )}
                </div>
                <div
                  style={{
                    marginTop: 14,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                  }}
                >
                  {inp(
                    t.city,
                    sh.city,
                    (v) => setSh((s) => ({ ...s, city: v })),
                    t.city,
                  )}
                  {inp(
                    t.zip,
                    sh.zip,
                    (v) => setSh((s) => ({ ...s, zip: v })),
                    "10001",
                  )}
                </div>
                <div style={{ marginTop: 14 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 5,
                    }}
                  >
                    {t.country}
                  </label>
                  <select
                    value={sh.country}
                    onChange={(e) =>
                      setSh((s) => ({ ...s, country: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      border: "1.5px solid #D1D5DB",
                      borderRadius: 8,
                      padding: "10px 13px",
                      fontSize: 14,
                      color: "#111827",
                      background: "#fff",
                      outline: "none",
                    }}
                  >
                    {[
                      "United States",
                      "Canada",
                      "United Kingdom",
                      "Germany",
                      "France",
                      "Australia",
                      "Ethiopia",
                    ].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div style={{ marginTop: 20 }}>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 10,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {t.deliveryMethod}
                  </div>
                  {[
                    { id: "free", l: t.freeStd, s: t.freeStdSub, p: "Free" },
                    {
                      id: "express",
                      l: t.express,
                      s: t.expressSub,
                      p: "$9.99",
                    },
                    { id: "next", l: t.nextDay, s: t.nextDaySub, p: "$19.99" },
                  ].map((o) => (
                    <label
                      key={o.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "12px 14px",
                        border: "1.5px solid #E5E7EB",
                        borderRadius: 10,
                        marginBottom: 8,
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        defaultChecked={o.id === "free"}
                        style={{ accentColor: "#111827" }}
                      />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: "#111827",
                          }}
                        >
                          {o.l}
                        </div>
                        <div style={{ fontSize: 12, color: "#6B7280" }}>
                          {o.s}
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: o.id === "free" ? "#10B981" : "#111827",
                        }}
                      >
                        {o.p}
                      </span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={() => setStep("payment")}
                  style={{
                    marginTop: 20,
                    width: "100%",
                    background: "#111827",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "13px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  {t.continueToPay} <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* PAYMENT — Stripe */}
            {step === "payment" && (
              <StripePayment
                amount={total}
                lang={lang}
                onSuccess={() => setStep("review")}
                onBack={() => setStep("shipping")}
              />
            )}

            {/* REVIEW */}
            {step === "review" && (
              <div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    marginBottom: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Package size={18} color="#6366F1" /> {t.reviewTitle}
                </h3>
                <div
                  style={{
                    background: "#F9FAFB",
                    borderRadius: 12,
                    padding: "16px",
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#374151",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {t.shippingTo}
                    </span>
                    <button
                      onClick={() => setStep("shipping")}
                      style={{
                        fontSize: 12,
                        color: "#6366F1",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      Edit
                    </button>
                  </div>
                  <p
                    style={{
                      fontSize: 13.5,
                      color: "#374151",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {sh.firstName || "—"} {sh.lastName}
                    <br />
                    {sh.address || "—"}, {sh.city} {sh.zip}
                    <br />
                    {sh.country} · {sh.email}
                  </p>
                </div>
                <div
                  style={{
                    background: "#F9FAFB",
                    borderRadius: 12,
                    padding: "16px",
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "#374151",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {t.payment}
                    </span>
                    <button
                      onClick={() => setStep("payment")}
                      style={{
                        fontSize: 12,
                        color: "#6366F1",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      Edit
                    </button>
                  </div>
                  <p style={{ fontSize: 13.5, color: "#374151", margin: 0 }}>
                    {pay.method === "card"
                      ? `💳 ···· ${pay.card.slice(-4) || "—"}`
                      : pay.method === "paypal"
                        ? "🅿️ PayPal"
                        : "🍎 Apple Pay"}
                  </p>
                </div>
                {items.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      marginBottom: 12,
                      padding: "12px",
                      background: "#F9FAFB",
                      borderRadius: 10,
                    }}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 8,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 600,
                          color: "#111827",
                        }}
                      >
                        {p.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11.5,
                          color: "#6B7280",
                          marginTop: 2,
                        }}
                      >
                        {p.condition}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        color: "#111827",
                        flexShrink: 0,
                      }}
                    >
                      {p.price}
                    </span>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => setStep("payment")}
                    style={{
                      flex: 0,
                      padding: "13px 20px",
                      border: "1.5px solid #E5E7EB",
                      borderRadius: 10,
                      background: "#fff",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      color: "#374151",
                    }}
                  >
                    {t.back}
                  </button>
                  <button
                    onClick={handlePlace}
                    disabled={placing}
                    style={{
                      flex: 1,
                      background: placing ? "#374151" : "#111827",
                      color: "#fff",
                      border: "none",
                      borderRadius: 10,
                      padding: "13px",
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: placing ? "wait" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    {placing ? (
                      <>
                        <Sparkles
                          size={16}
                          style={{ animation: "spin 1s linear infinite" }}
                        />
                        {t.placingOrder}
                      </>
                    ) : (
                      <>
                        <Lock size={14} />
                        {t.placeOrder} · ${total}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          {step !== "done" && (
            <div
              style={{
                background: "#F9FAFB",
                borderLeft: "1px solid #E5E7EB",
                padding: "28px 20px",
                overflowY: "auto",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: 16,
                }}
              >
                {t.orderSummary}
              </div>
              {items.map((p) => (
                <div
                  key={p.id}
                  style={{ display: "flex", gap: 10, marginBottom: 12 }}
                >
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <img
                      src={p.img}
                      alt={p.name}
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 8,
                        objectFit: "cover",
                        border: "1px solid #E5E7EB",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: -6,
                        right: -6,
                        background: "#111827",
                        color: "#fff",
                        borderRadius: "50%",
                        width: 18,
                        height: 18,
                        fontSize: 10,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      1
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#111827",
                        lineHeight: 1.3,
                        marginBottom: 2,
                      }}
                    >
                      {p.name}
                    </div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>
                      {p.condition}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#111827",
                        marginTop: 2,
                      }}
                    >
                      {p.price}
                    </div>
                  </div>
                </div>
              ))}
              <div
                style={{
                  borderTop: "1px solid #E5E7EB",
                  paddingTop: 14,
                  marginTop: 4,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#6B7280",
                    marginBottom: 6,
                  }}
                >
                  <span>{t.subtotal}</span>
                  <span>${total}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#10B981",
                    marginBottom: 6,
                  }}
                >
                  <span>{t.shipping}</span>
                  <span>Free</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "#10B981",
                    marginBottom: 14,
                  }}
                >
                  <span>{t.tax}</span>
                  <span>$0</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 16,
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  <span>{t.total}</span>
                  <span>${total}</span>
                </div>
              </div>
              <div
                style={{
                  marginTop: 16,
                  background: "#D1FAE5",
                  borderRadius: 10,
                  padding: "10px 12px",
                  fontSize: 12,
                  color: "#065F46",
                  display: "flex",
                  gap: 6,
                  alignItems: "flex-start",
                }}
              >
                <Shield size={13} style={{ marginTop: 1, flexShrink: 0 }} />
                {t.moneyBack}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Auth Modal ─────────────────────────────────────────────────────────────
type AuthMode = "signin" | "signup";
type AccountType = "buyer" | "seller";
interface AuthUser {
  name: string;
  email: string;
  accountType: AccountType;
}

const ACCOUNT_TYPES: {
  id: AccountType;
  emoji: string;
  label: string;
  labelAm: string;
  desc: string;
  descAm: string;
  color: string;
  bg: string;
  perks: string[];
  perksAm: string[];
}[] = [
  {
    id: "buyer",
    emoji: "🛍️",
    label: "Buyer Account",
    labelAm: "ገዥ መለያ",
    desc: "Browse & purchase verified tech from trusted sellers",
    descAm: "ከታመኑ ሻጮች የተረጋገጠ ቴክ ዕቃ ፈልጉ እና ግዙ",
    color: "#2563EB",
    bg: "#EFF6FF",
    perks: [
      "Browse all listings",
      "Make offers & negotiate",
      "Track your orders",
      "Buyer protection escrow",
    ],
    perksAm: ["ሁሉንም ዕቃዎች ያስሱ", "ቅናሽ ያቅርቡ", "ትዕዛዞችዎን ይከታተሉ", "የገዥ ጥበቃ"],
  },
  {
    id: "seller",
    emoji: "💰",
    label: "Seller Account",
    labelAm: "ሻጭ መለያ",
    desc: "List your used tech and reach thousands of buyers instantly",
    descAm: "ጥቅም ያልሰጠ ቴክ ዕቃ ዘርዝሩ ወዲያውኑ ሺዎች ደንበኞችን ያግኙ",
    color: "#6366F1",
    bg: "#EEF2FF",
    perks: [
      "List items for free",
      "Set prices & accept offers",
      "Seller dashboard & analytics",
      "Secure escrow payouts",
    ],
    perksAm: ["ዕቃዎችን ነፃ ዘርዝሩ", "ዋጋ ያስቀምጡ", "የሻጭ ዳሽቦርድ", "ደህንነቱ የተጠበቀ ክፍያ"],
  },
];

// ── Mock Google accounts ───────────────────────────────────────────────────
const GOOGLE_ACCOUNTS = [
  {
    name: "Abebe Kebede",
    email: "abebe.kebede@gmail.com",
    initials: "AK",
    color: "#4285F4",
  },
  {
    name: "Selam Tadesse",
    email: "selam.tadesse@gmail.com",
    initials: "ST",
    color: "#EA4335",
  },
  {
    name: "Yonas Haile",
    email: "yonas.haile@gmail.com",
    initials: "YH",
    color: "#34A853",
  },
];

// ── Google OAuth Popup ─────────────────────────────────────────────────────
function GoogleAuthPopup({
  onClose,
  onSelect,
  lang,
}: {
  onClose: () => void;
  onSelect: (name: string, email: string) => void;
  lang: Lang;
}) {
  const [loading, setLoading] = useState<string | null>(null);
  const pick = (acc: (typeof GOOGLE_ACCOUNTS)[0]) => {
    setLoading(acc.email);
    setTimeout(() => onSelect(acc.name, acc.email), 1600);
  };
  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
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
          width: "min(400px,94vw)",
          background: "#fff",
          borderRadius: 12,
          zIndex: 601,
          boxShadow: "0 8px 40px rgba(0,0,0,0.28)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "24px 24px 16px",
            borderBottom: "1px solid #E8EAED",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 12,
            }}
          >
            <svg width={40} height={40} viewBox="0 0 40 40">
              <path
                d="M39.2 20.45c0-1.4-.12-2.75-.36-4.04H20v7.65h10.79a9.23 9.23 0 0 1-4 6.06v5.03h6.47c3.78-3.48 5.94-8.6 5.94-14.7z"
                fill="#4285F4"
              />
              <path
                d="M20 40c5.4 0 9.94-1.79 13.26-4.85l-6.47-5.03c-1.79 1.2-4.09 1.91-6.79 1.91-5.22 0-9.64-3.53-11.22-8.27H2.1v5.2A20 20 0 0 0 20 40z"
                fill="#34A853"
              />
              <path
                d="M8.78 23.76A12.04 12.04 0 0 1 8.15 20c0-1.31.22-2.58.63-3.76V11.04H2.1A20 20 0 0 0 0 20c0 3.24.78 6.3 2.1 9l6.68-5.24z"
                fill="#FBBC04"
              />
              <path
                d="M20 7.96c2.94 0 5.58 1.01 7.66 3L33.3 5.3C29.93 2.15 25.4 0 20 0A20 20 0 0 0 2.1 11.04l6.68 5.2C10.36 11.49 14.78 7.96 20 7.96z"
                fill="#EA4335"
              />
            </svg>
          </div>
          <h3
            style={{
              textAlign: "center",
              fontSize: 20,
              fontWeight: 500,
              color: "#202124",
              margin: "0 0 4px",
            }}
          >
            Sign in with Google
          </h3>
          <p
            style={{
              textAlign: "center",
              fontSize: 13,
              color: "#5F6368",
              margin: 0,
            }}
          >
            Choose an account to continue to TechRevive
          </p>
        </div>
        <div>
          {GOOGLE_ACCOUNTS.map((acc) => (
            <button
              key={acc.email}
              onClick={() => pick(acc)}
              disabled={!!loading}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                width: "100%",
                padding: "14px 24px",
                background: loading === acc.email ? "#F8F9FA" : "#fff",
                border: "none",
                cursor: loading ? "wait" : "pointer",
                transition: "background 0.15s",
                textAlign: "left" as const,
              }}
              onMouseEnter={(e) => {
                if (!loading) e.currentTarget.style.background = "#F8F9FA";
              }}
              onMouseLeave={(e) => {
                if (loading !== acc.email)
                  e.currentTarget.style.background = "#fff";
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: acc.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {loading === acc.email ? (
                  <Sparkles
                    size={16}
                    style={{ animation: "spin 1s linear infinite" }}
                  />
                ) : (
                  acc.initials
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontSize: 14, fontWeight: 500, color: "#202124" }}
                >
                  {acc.name}
                </div>
                <div style={{ fontSize: 13, color: "#5F6368" }}>
                  {acc.email}
                </div>
              </div>
              {loading === acc.email && (
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #4285F4",
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          ))}
          <button
            onClick={onClose}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              width: "100%",
              padding: "14px 24px",
              background: "#fff",
              border: "none",
              cursor: "pointer",
              borderTop: "1px solid #E8EAED",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#F8F9FA")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "#F1F3F4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Plus size={18} color="#5F6368" />
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "#202124" }}>
              {lang === "en" ? "Use another account" : "ሌላ መለያ ተጠቀም"}
            </div>
          </button>
        </div>
        <div
          style={{
            padding: "12px 24px",
            borderTop: "1px solid #E8EAED",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#"
            style={{ fontSize: 12, color: "#5F6368", textDecoration: "none" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.textDecoration = "underline")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.textDecoration = "none")
            }
          >
            Privacy Policy
          </a>
          <a
            href="#"
            style={{ fontSize: 12, color: "#5F6368", textDecoration: "none" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.textDecoration = "underline")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.textDecoration = "none")
            }
          >
            Terms of Service
          </a>
        </div>
      </div>
    </>
  );
}

// ── Apple Auth Popup ───────────────────────────────────────────────────────
function AppleAuthPopup({
  onClose,
  onSuccess,
  lang,
}: {
  onClose: () => void;
  onSuccess: (name: string, email: string) => void;
  lang: Lang;
}) {
  const [appleEmail, setAppleEmail] = useState("");
  const [applePass, setApplePass] = useState("");
  const [step, setStep] = useState<"form" | "face" | "done">("form");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApple = () => {
    if (!appleEmail.includes("@")) {
      setErr(
        lang === "en"
          ? "Enter a valid Apple ID email."
          : "ትክክለኛ Apple ID ያስገቡ።",
      );
      return;
    }
    if (applePass.length < 4) {
      setErr(lang === "en" ? "Password too short." : "የይለፍ ቃሉ አጭር ነው።");
      return;
    }
    setErr("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("face");
      setTimeout(() => {
        setStep("done");
        setTimeout(() => onSuccess(appleEmail.split("@")[0], appleEmail), 900);
      }, 2000);
    }, 400);
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.6)",
          zIndex: 600,
          backdropFilter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(380px,94vw)",
          background: "#1C1C1E",
          borderRadius: 16,
          zIndex: 601,
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          overflow: "hidden",
          color: "#fff",
        }}
      >
        <div
          style={{
            padding: "28px 28px 20px",
            textAlign: "center" as const,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 10 }}>🍎</div>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>
            {lang === "en" ? "Sign in with Apple ID" : "Apple ID ሲኒ ፍቃድ"}
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
            {lang === "en" ? "Sign in to TechRevive" : "Apple ID ዘንድ ይግቡ"}
          </div>
        </div>
        <div style={{ padding: "24px 28px" }}>
          {step === "form" && (
            <>
              <div style={{ marginBottom: 14 }}>
                <input
                  value={appleEmail}
                  onChange={(e) => setAppleEmail(e.target.value)}
                  placeholder="Apple ID (email)"
                  type="email"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 10,
                    padding: "12px 14px",
                    fontSize: 14,
                    color: "#fff",
                    outline: "none",
                    boxSizing: "border-box" as const,
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.4)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                />
              </div>
              <div style={{ marginBottom: 16 }}>
                <input
                  value={applePass}
                  onChange={(e) => setApplePass(e.target.value)}
                  placeholder={lang === "en" ? "Password" : "የይለፍ ቃል"}
                  type="password"
                  style={{
                    width: "100%",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 10,
                    padding: "12px 14px",
                    fontSize: 14,
                    color: "#fff",
                    outline: "none",
                    boxSizing: "border-box" as const,
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.4)")
                  }
                  onBlur={(e) =>
                    (e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.15)")
                  }
                  onKeyDown={(e) => e.key === "Enter" && handleApple()}
                />
              </div>
              {err && (
                <div
                  style={{
                    background: "rgba(255,59,48,0.18)",
                    border: "1px solid rgba(255,59,48,0.4)",
                    borderRadius: 8,
                    padding: "9px 13px",
                    fontSize: 12.5,
                    color: "#FF6B6B",
                    marginBottom: 14,
                  }}
                >
                  {err}
                </div>
              )}
              <button
                onClick={handleApple}
                disabled={loading}
                style={{
                  width: "100%",
                  background: "#0071E3",
                  border: "none",
                  borderRadius: 10,
                  padding: "13px",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#fff",
                  cursor: "pointer",
                  marginBottom: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {loading ? (
                  <>
                    <Sparkles
                      size={15}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    {lang === "en" ? "Signing in…" : "እየገባ…"}
                  </>
                ) : lang === "en" ? (
                  "Sign In"
                ) : (
                  "ግባ"
                )}
              </button>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 12.5,
                    color: "#0071E3",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {lang === "en" ? "Forgot Apple ID?" : "Apple ID ረሱ?"}
                </button>
                <button
                  onClick={onClose}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 12.5,
                    color: "rgba(255,255,255,0.45)",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {lang === "en" ? "Cancel" : "ሰርዝ"}
                </button>
              </div>
            </>
          )}
          {step === "face" && (
            <div style={{ textAlign: "center" as const, padding: "16px 0" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🔐</div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
                {lang === "en" ? "Verifying your identity…" : "ማንነትዎን እያረጋገጠ…"}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 20,
                }}
              >
                {lang === "en" ? "Face ID / Touch ID" : "Face ID / Touch ID"}
              </div>
              <div
                style={{ display: "flex", gap: 6, justifyContent: "center" }}
              >
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#0071E3",
                      animation: `pulse ${0.6 + i * 0.2}s ease-in-out infinite alternate`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          {step === "done" && (
            <div style={{ textAlign: "center" as const, padding: "16px 0" }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "#32D74B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                }}
              >
                <Check size={28} color="#fff" strokeWidth={3} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>
                {lang === "en" ? "Signed in!" : "ገብቷል!"}
              </div>
            </div>
          )}
        </div>
        <div
          style={{ padding: "10px 28px 18px", textAlign: "center" as const }}
        >
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
            Privacy Policy · Terms of Service
          </span>
        </div>
      </div>
    </>
  );
}

// ── Forgot Password Flow ───────────────────────────────────────────────────
function ForgotPasswordModal({
  onClose,
  onBack,
  lang,
}: {
  onClose: () => void;
  onBack: () => void;
  lang: Lang;
}) {
  const [step, setStep] = useState<"email" | "sent" | "reset" | "done">(
    "email",
  );
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showCon, setShowCon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const sendLink = () => {
    if (!email.includes("@")) {
      setErr(
        lang === "en" ? "Enter a valid email address." : "ትክክለኛ ኢሜይል አስገቡ።",
      );
      return;
    }
    setErr("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("sent");
    }, 1600);
  };
  const verifyCode = () => {
    if (code.length < 4) {
      setErr(lang === "en" ? "Enter the 6-digit code." : "6-አሃዝ ኮዱን ያስገቡ።");
      return;
    }
    setErr("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("reset");
    }, 1200);
  };
  const resetPw = () => {
    if (newPw.length < 8) {
      setErr(
        lang === "en"
          ? "Password must be at least 8 characters."
          : "ቢያንስ 8 ቁምፊ ያስፈልጋል።",
      );
      return;
    }
    if (newPw !== confirmPw) {
      setErr(lang === "en" ? "Passwords do not match." : "የይለፍ ቃሎቹ አይዛመዱም።");
      return;
    }
    setErr("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("done");
    }, 1400);
  };

  const pwStrength =
    newPw.length === 0
      ? 0
      : newPw.length < 6
        ? 1
        : newPw.length < 8
          ? 2
          : newPw.length < 12
            ? 3
            : 4;
  const sColors = ["#E5E7EB", "#EF4444", "#F59E0B", "#10B981", "#059669"];
  const sLabels = [
    ["", "Weak", "Fair", "Good", "Strong"],
    ["", "ደካማ", "መካከለኛ", "ጥሩ", "ጠንካራ"],
  ];

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 600,
          backdropFilter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(460px,94vw)",
          background: "#fff",
          borderRadius: 20,
          zIndex: 601,
          boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
          overflow: "hidden",
          maxHeight: "96vh",
          overflowY: "auto" as const,
        }}
      >
        <div
          style={{
            height: 4,
            background: "linear-gradient(90deg,#6366F1,#8B5CF6)",
          }}
        />
        <div style={{ padding: "32px 36px 36px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: step !== "done" ? 16 : 28,
            }}
          >
            {step !== "done" ? (
              <button
                onClick={
                  step === "email"
                    ? onBack
                    : () => setStep(step === "sent" ? "email" : "sent")
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  color: "#6B7280",
                  fontWeight: 500,
                  padding: 0,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#111827")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
              >
                <ChevronLeft size={14} />
                {lang === "en" ? "Back" : "ተመለስ"}
              </button>
            ) : (
              <div />
            )}
            <button
              onClick={onClose}
              style={{
                background: "#F3F4F6",
                border: "none",
                borderRadius: 8,
                padding: 7,
                cursor: "pointer",
                display: "flex",
              }}
            >
              <X size={16} />
            </button>
          </div>
          {/* Progress bar */}
          {step !== "done" && (
            <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
              {(["email", "sent", "reset"] as const).map((s, i) => (
                <div
                  key={s}
                  style={{
                    flex: 1,
                    height: 3,
                    borderRadius: 2,
                    background:
                      ["email", "sent", "reset"].indexOf(step) >= i
                        ? "#6366F1"
                        : "#E5E7EB",
                    transition: "background 0.3s",
                  }}
                />
              ))}
            </div>
          )}

          {step === "email" && (
            <>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: "#EEF2FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Lock size={24} color="#6366F1" />
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 6,
                }}
              >
                {lang === "en" ? "Forgot your password?" : "የይለፍ ቃልዎን ረሱ?"}
              </h2>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#6B7280",
                  marginBottom: 24,
                  lineHeight: 1.6,
                }}
              >
                {lang === "en"
                  ? "Enter your email and we'll send you a 6-digit code."
                  : "ኢሜይልዎን ያስገቡ፣ 6-አሃዝ ኮድ ይልካሎ።"}
              </p>
              {inp(
                lang === "en" ? "Email address" : "ኢሜይል አድራሻ",
                email,
                setEmail,
                "you@example.com",
                "email",
              )}
              {err && (
                <div
                  style={{
                    marginTop: 10,
                    background: "#FEE2E2",
                    borderRadius: 8,
                    padding: "9px 13px",
                    fontSize: 12.5,
                    color: "#991B1B",
                  }}
                >
                  {err}
                </div>
              )}
              <button
                onClick={sendLink}
                disabled={loading}
                style={{
                  marginTop: 18,
                  width: "100%",
                  background: "#6366F1",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {loading ? (
                  <>
                    <Sparkles
                      size={15}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    {lang === "en" ? "Sending…" : "እየተላከ…"}
                  </>
                ) : (
                  <>
                    <Mail size={15} />
                    {lang === "en" ? "Send Reset Code" : "ኮድ ላክ"}
                  </>
                )}
              </button>
            </>
          )}

          {step === "sent" && (
            <>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: "#D1FAE5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Mail size={24} color="#059669" />
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 6,
                }}
              >
                {lang === "en" ? "Check your inbox" : "ኢሜይልዎን ይፈትሹ"}
              </h2>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#6B7280",
                  marginBottom: 8,
                  lineHeight: 1.6,
                }}
              >
                {lang === "en" ? "We sent a 6-digit code to:" : "6-አሃዝ ኮድ ወደ:"}
              </p>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: 20,
                  background: "#F9FAFB",
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "1px solid #E5E7EB",
                }}
              >
                {email}
              </div>
              <div style={{ marginBottom: 16 }}>
                <label
                  style={{
                    display: "block",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: 8,
                  }}
                >
                  {lang === "en" ? "Verification code" : "የማረጋገጫ ኮድ"}
                </label>
                <input
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="000000"
                  maxLength={6}
                  style={{
                    width: "100%",
                    border: `1.5px solid ${code.length === 6 ? "#6366F1" : "#D1D5DB"}`,
                    borderRadius: 10,
                    padding: "13px 16px",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#111827",
                    letterSpacing: 8,
                    textAlign: "center" as const,
                    outline: "none",
                    boxSizing: "border-box" as const,
                    fontFamily: "monospace",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) =>
                    (e.currentTarget.style.borderColor = "#6366F1")
                  }
                  onBlur={(e) => {
                    if (code.length < 6)
                      e.currentTarget.style.borderColor = "#D1D5DB";
                  }}
                />
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: "#9CA3AF",
                  marginBottom: 16,
                  textAlign: "center" as const,
                }}
              >
                {lang === "en" ? "Didn't receive it? " : "ኮዱ አልደረሰዎትም? "}
                <button
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => setLoading(false), 1200);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 12.5,
                    color: "#6366F1",
                    cursor: "pointer",
                    fontWeight: 600,
                    padding: 0,
                  }}
                >
                  {lang === "en" ? "Resend" : "እንደገና ላክ"}
                </button>
              </p>
              {err && (
                <div
                  style={{
                    marginBottom: 12,
                    background: "#FEE2E2",
                    borderRadius: 8,
                    padding: "9px 13px",
                    fontSize: 12.5,
                    color: "#991B1B",
                  }}
                >
                  {err}
                </div>
              )}
              <button
                onClick={verifyCode}
                disabled={loading}
                style={{
                  width: "100%",
                  background: "#6366F1",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {loading ? (
                  <>
                    <Sparkles
                      size={15}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    {lang === "en" ? "Verifying…" : "እያረጋገጠ…"}
                  </>
                ) : lang === "en" ? (
                  "Verify Code →"
                ) : (
                  "ኮዱን አረጋግጥ →"
                )}
              </button>
            </>
          )}

          {step === "reset" && (
            <>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: "#EEF2FF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Lock size={24} color="#6366F1" />
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 6,
                }}
              >
                {lang === "en" ? "Create new password" : "አዲስ የይለፍ ቃል"}
              </h2>
              <p
                style={{
                  fontSize: 13.5,
                  color: "#6B7280",
                  marginBottom: 24,
                  lineHeight: 1.6,
                }}
              >
                {lang === "en"
                  ? "At least 8 characters."
                  : "ቢያንስ 8 ቁምፊ ያስፈልጋል።"}
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {inp(
                  lang === "en" ? "New Password" : "አዲስ የይለፍ ቃል",
                  newPw,
                  setNewPw,
                  "••••••••",
                  "password",
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      color: "#9CA3AF",
                      display: "flex",
                    }}
                  >
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>,
                )}
                {inp(
                  lang === "en" ? "Confirm Password" : "ያረጋግጡ",
                  confirmPw,
                  setConfirmPw,
                  "••••••••",
                  "password",
                  <button
                    type="button"
                    onClick={() => setShowCon(!showCon)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      color: "#9CA3AF",
                      display: "flex",
                    }}
                  >
                    {showCon ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>,
                )}
              </div>
              <div style={{ marginTop: 12, marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 5 }}>
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 3,
                        borderRadius: 2,
                        background:
                          i <= pwStrength ? sColors[pwStrength] : "#E5E7EB",
                        transition: "background 0.3s",
                      }}
                    />
                  ))}
                </div>
                {newPw.length > 0 && (
                  <div
                    style={{
                      fontSize: 11.5,
                      color: sColors[pwStrength],
                      fontWeight: 600,
                    }}
                  >
                    {sLabels[lang === "en" ? 0 : 1][pwStrength]}
                  </div>
                )}
              </div>
              {err && (
                <div
                  style={{
                    marginBottom: 12,
                    background: "#FEE2E2",
                    borderRadius: 8,
                    padding: "9px 13px",
                    fontSize: 12.5,
                    color: "#991B1B",
                  }}
                >
                  {err}
                </div>
              )}
              <button
                onClick={resetPw}
                disabled={loading}
                style={{
                  width: "100%",
                  background: "#6366F1",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {loading ? (
                  <>
                    <Sparkles
                      size={15}
                      style={{ animation: "spin 1s linear infinite" }}
                    />
                    {lang === "en" ? "Resetting…" : "እያቀናበረ…"}
                  </>
                ) : lang === "en" ? (
                  "Reset Password"
                ) : (
                  "የይለፍ ቃሉን ቀይር"
                )}
              </button>
            </>
          )}

          {step === "done" && (
            <div style={{ textAlign: "center" as const, padding: "12px 0" }}>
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
                <Check size={34} color="#111827" strokeWidth={3} />
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 8,
                }}
              >
                {lang === "en" ? "Password reset!" : "የይለፍ ቃሉ ተቀይሯል!"}
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: "#6B7280",
                  marginBottom: 28,
                  lineHeight: 1.6,
                }}
              >
                {lang === "en"
                  ? "Your password has been updated. Sign in with your new password."
                  : "የይለፍ ቃልዎ ተቀይሯል። አዲሱን ይጠቀሙ።"}
              </p>
              <button
                onClick={onBack}
                style={{
                  width: "100%",
                  background: "#111827",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {lang === "en" ? "Back to Sign In" : "ወደ ምዝገባ ተመለስ"}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function AuthModal({
  mode,
  onClose,
  onSuccess,
  lang,
  onSwitch,
}: {
  mode: AuthMode;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  lang: Lang;
  onSwitch: (m: AuthMode) => void;
}) {
  const t = T[lang];
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [accountType, setAccountType] = useState<AccountType>("buyer");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signupStep, setSignupStep] = useState(0);
  const [popup, setPopup] = useState<null | "google" | "apple" | "forgot">(
    null,
  );

  const f = (k: keyof typeof form) => (v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = () => {
    setError("");
    if (mode === "signup") {
      if (!form.firstName || !form.lastName || !form.email || !form.password) {
        setError(
          lang === "en" ? "Please fill in all fields." : "ሁሉንም መስኮች ይሙሉ።",
        );
        return;
      }
      if (form.password !== form.confirm) {
        setError(
          lang === "en" ? "Passwords do not match." : "የይለፍ ቃሎቹ አይዛመዱም።",
        );
        return;
      }
      if (!agreed) {
        setError(lang === "en" ? "Please agree to the terms." : "ውሎቹን ይቀበሉ።");
        return;
      }
    } else {
      if (!form.email || !form.password) {
        setError(
          lang === "en"
            ? "Please enter your email and password."
            : "ኢሜይልዎን እና የይለፍ ቃልዎን ያስገቡ።",
        );
        return;
      }
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess({
        name:
          mode === "signup"
            ? `${form.firstName} ${form.lastName}`
            : form.email.split("@")[0],
        email: form.email,
        accountType: mode === "signup" ? accountType : "buyer",
      });
    }, 1400);
  };

  const handleOAuthSuccess = (name: string, email: string) => {
    setPopup(null);
    setTimeout(() => onSuccess({ name, email, accountType }), 100);
  };

  const isSignUp = mode === "signup";
  const title = isSignUp ? t.createTitle : t.signInTitle;
  const sub = isSignUp ? t.createSub : t.signInSub;
  const selType = ACCOUNT_TYPES.find((a) => a.id === accountType)!;

  return (
    <>
      {popup === "google" && (
        <GoogleAuthPopup
          lang={lang}
          onClose={() => setPopup(null)}
          onSelect={handleOAuthSuccess}
        />
      )}
      {popup === "apple" && (
        <AppleAuthPopup
          lang={lang}
          onClose={() => setPopup(null)}
          onSuccess={handleOAuthSuccess}
        />
      )}
      {popup === "forgot" && (
        <ForgotPasswordModal
          lang={lang}
          onClose={onClose}
          onBack={() => setPopup(null)}
        />
      )}

      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 500,
          backdropFilter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "min(520px,96vw)",
          background: "#fff",
          borderRadius: 20,
          zIndex: 501,
          boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
          overflow: "hidden",
          maxHeight: "96vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            height: 5,
            background: `linear-gradient(90deg,${ACCENT},#a8e063)`,
          }}
        />
        <div style={{ padding: "32px 36px 36px" }}>
          {/* Logo + close */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <img
              src={logoImg}
              alt="Ethio Broker"
              style={{ height: 60, width: "auto", objectFit: "contain" }}
            />
            <button
              onClick={onClose}
              style={{
                background: "#F3F4F6",
                border: "none",
                borderRadius: 8,
                padding: 7,
                cursor: "pointer",
                display: "flex",
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* ── SIGNUP Step 0: Account Type Picker ── */}
          {isSignUp && signupStep === 0 ? (
            <>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 4,
                }}
              >
                {lang === "en" ? "Choose your account type" : "የመለያ አይነት ይምረጡ"}
              </h2>
              <p style={{ fontSize: 13.5, color: "#6B7280", marginBottom: 24 }}>
                {lang === "en"
                  ? "You can switch roles later from your profile settings."
                  : "ከፕሮፋይል ቅንብሮች ውስጥ ሚናዎን ቆይቶ መቀየር ይችላሉ።"}
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  marginBottom: 28,
                }}
              >
                {ACCOUNT_TYPES.map((type) => {
                  const selected = accountType === type.id;
                  return (
                    <label
                      key={type.id}
                      onClick={() => setAccountType(type.id)}
                      style={{
                        border: `2px solid ${selected ? type.color : "#E5E7EB"}`,
                        borderRadius: 16,
                        padding: "18px 20px",
                        cursor: "pointer",
                        background: selected ? type.bg : "#fff",
                        transition: "all 0.15s",
                        display: "block",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 14,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            flexShrink: 0,
                          }}
                        >
                          <div
                            style={{
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              border: `2px solid ${selected ? type.color : "#D1D5DB"}`,
                              background: selected ? type.color : "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {selected && (
                              <Check size={11} color="#fff" strokeWidth={3} />
                            )}
                          </div>
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 12,
                              background: selected ? type.color : "#F3F4F6",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 22,
                            }}
                          >
                            {type.emoji}
                          </div>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: 15,
                              fontWeight: 800,
                              color: selected ? type.color : "#111827",
                              marginBottom: 3,
                            }}
                          >
                            {lang === "en" ? type.label : type.labelAm}
                          </div>
                          <div
                            style={{
                              fontSize: 12.5,
                              color: "#6B7280",
                              lineHeight: 1.5,
                              marginBottom: 10,
                            }}
                          >
                            {lang === "en" ? type.desc : type.descAm}
                          </div>
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap" as const,
                              gap: 6,
                            }}
                          >
                            {(lang === "en" ? type.perks : type.perksAm).map(
                              (p) => (
                                <span
                                  key={p}
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 4,
                                    fontSize: 11,
                                    fontWeight: 600,
                                    color: selected ? type.color : "#6B7280",
                                    background: selected ? type.bg : "#F9FAFB",
                                    borderRadius: 100,
                                    padding: "3px 9px",
                                    border: `1px solid ${selected ? type.color + "33" : "#E5E7EB"}`,
                                  }}
                                >
                                  <Check size={9} strokeWidth={3} />
                                  {p}
                                </span>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
              <button
                onClick={() => setSignupStep(1)}
                style={{
                  width: "100%",
                  background: selType.color,
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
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
                {lang === "en"
                  ? `Continue as ${selType.label}`
                  : `${selType.labelAm} ቀጥል`}{" "}
                →
              </button>
              <p
                style={{
                  textAlign: "center",
                  fontSize: 13,
                  color: "#6B7280",
                  marginTop: 16,
                }}
              >
                {t.haveAccount}{" "}
                <button
                  onClick={() => onSwitch("signin")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 13,
                    color: "#111827",
                    fontWeight: 700,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  {t.signInLink}
                </button>
              </p>
            </>
          ) : (
            /* ── SIGNIN or SIGNUP Step 1: Form ── */
            <>
              {isSignUp && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 18,
                    padding: "10px 14px",
                    background: selType.bg,
                    borderRadius: 10,
                    border: `1px solid ${selType.color}33`,
                  }}
                >
                  <button
                    onClick={() => setSignupStep(0)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: selType.color,
                      fontSize: 12,
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      padding: 0,
                    }}
                  >
                    ← {lang === "en" ? "Back" : "ተመለስ"}
                  </button>
                  <div style={{ flex: 1, textAlign: "center" }}>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: selType.color,
                      }}
                    >
                      {selType.emoji}{" "}
                      {lang === "en" ? selType.label : selType.labelAm}
                    </span>
                    <span
                      style={{ fontSize: 12, color: "#9CA3AF", marginLeft: 8 }}
                    >
                      {lang === "en" ? "selected" : "ተመርጧል"}
                    </span>
                  </div>
                </div>
              )}
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 4,
                }}
              >
                {title}
              </h2>
              <p style={{ fontSize: 13.5, color: "#6B7280", marginBottom: 24 }}>
                {sub}
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                {/* Google */}
                <button
                  onClick={() => setPopup("google")}
                  style={{
                    padding: "11px 10px",
                    border: "1.5px solid #E5E7EB",
                    borderRadius: 10,
                    background: "#fff",
                    color: "#374151",
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "box-shadow 0.15s,border-color 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#4285F4";
                    e.currentTarget.style.boxShadow =
                      "0 2px 8px rgba(66,133,244,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E5E7EB";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <svg width={17} height={17} viewBox="0 0 48 48">
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                  </svg>
                  Google
                </button>
                {/* Apple */}
                <button
                  onClick={() => setPopup("apple")}
                  style={{
                    padding: "11px 10px",
                    border: "none",
                    borderRadius: 10,
                    background: "#111827",
                    color: "#fff",
                    fontSize: 13.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#374151")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#111827")
                  }
                >
                  <svg
                    width={15}
                    height={17}
                    viewBox="0 0 814 1000"
                    fill="white"
                  >
                    <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46.7 790.7 0 663 0 541.8c0-207.5 135.4-317.3 267.7-317.3 70.2 0 128.6 46.2 172.2 46.2 42.8 0 109.3-49 187.2-49 30.1 0 108.2 2.6 168.6 71.3zm-56.7-194.5c33.5-39.5 58.2-94.8 58.2-150.1 0-7.7-.6-15.4-1.9-21.7-54.5 2-118.4 36.2-157.3 81.3-31.4 35.8-61 89.8-61 145.7 0 8.3 1.3 16.6 1.9 19.1 3.2.6 8.3 1.3 13.5 1.3 49.3 0 109.3-32.8 146.6-75.6z" />
                  </svg>
                  Apple
                </button>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
                <span style={{ fontSize: 12, color: "#9CA3AF" }}>
                  {t.orContinue}
                </span>
                <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {isSignUp && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                    }}
                  >
                    {inp(
                      t.firstName,
                      form.firstName,
                      f("firstName"),
                      t.firstName,
                    )}
                    {inp(t.lastName, form.lastName, f("lastName"), t.lastName)}
                  </div>
                )}
                {inp(
                  t.emailAddress,
                  form.email,
                  f("email"),
                  "you@example.com",
                  "email",
                )}
                {inp(
                  t.password,
                  form.password,
                  f("password"),
                  "••••••••",
                  "password",
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    style={{
                      background: "none",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      color: "#9CA3AF",
                      display: "flex",
                    }}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>,
                )}
                {isSignUp &&
                  inp(
                    t.confirmPassword,
                    form.confirm,
                    f("confirm"),
                    "••••••••",
                    "password",
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        color: "#9CA3AF",
                        display: "flex",
                      }}
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>,
                  )}
              </div>
              {!isSignUp && (
                <div style={{ textAlign: "right", marginTop: 8 }}>
                  <button
                    onClick={() => setPopup("forgot")}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: 12.5,
                      color: "#6366F1",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#4F46E5")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "#6366F1")
                    }
                  >
                    {t.forgotPassword}
                  </button>
                </div>
              )}
              {isSignUp && (
                <label
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    marginTop: 12,
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    style={{
                      marginTop: 2,
                      accentColor: "#111827",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12.5,
                      color: "#6B7280",
                      lineHeight: 1.5,
                    }}
                  >
                    {t.agreeTerms}
                  </span>
                </label>
              )}
              {error && (
                <div
                  style={{
                    marginTop: 12,
                    background: "#FEE2E2",
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 12.5,
                    color: "#991B1B",
                  }}
                >
                  {error}
                </div>
              )}
              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  marginTop: 20,
                  width: "100%",
                  background: loading ? "#374151" : "#111827",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "14px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: loading ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.currentTarget.style.background = "#374151";
                }}
                onMouseLeave={(e) => {
                  if (!loading) e.currentTarget.style.background = "#111827";
                }}
              >
                {loading ? (
                  <>
                    <Sparkles
                      size={16}
                      style={{ animation: "spin 1s linear infinite" }}
                    />{" "}
                    {lang === "en" ? "Please wait…" : "ይጠብቁ…"}
                  </>
                ) : isSignUp ? (
                  t.createAccount
                ) : (
                  t.signIn
                )}
              </button>
              <p
                style={{
                  textAlign: "center",
                  fontSize: 13,
                  color: "#6B7280",
                  marginTop: 18,
                }}
              >
                {isSignUp ? t.haveAccount : t.noAccount}{" "}
                <button
                  onClick={() => onSwitch(isSignUp ? "signin" : "signup")}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 13,
                    color: "#111827",
                    fontWeight: 700,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                >
                  {isSignUp ? t.signInLink : t.createOne}
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ── Main Store ─────────────────────────────────────────────────────────────
interface EcommerceStoreProps {
  initialPage?: string | null;
}

export function EcommerceStore({ initialPage = null }: EcommerceStoreProps) {
  const navigate = useNavigate();
  const [lang, setLang] = useState<Lang>("en");
  const [activePage, setActivePage] = useState<string | null>(initialPage);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<TabKey>("on-sale");
  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState<Set<string>>(new Set());
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());
  // Extra product cache for CategoryPage items not in the PRODUCTS array
  const [extraProducts, setExtraProducts] = useState<Map<string, CartProduct>>(
    new Map(),
  );
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [selProduct, setSelProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [userMenu, setUserMenu] = useState(false);
  const [langMenu, setLangMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const t = T[lang];
  const hero = t.heroSlides[heroSlide];

  const searchResults =
    search.trim().length > 0
      ? PRODUCTS.filter((p) => {
          const q = search.toLowerCase().trim();
          return (
            p.name.toLowerCase().includes(q) ||
            p.specs.toLowerCase().includes(q) ||
            (p.description || "").toLowerCase().includes(q) ||
            p.tab.toLowerCase().includes(q)
          );
        })
      : [];

  // Close dropdowns on outside click
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      )
        setUserMenu(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchFocused(false);
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      )
        setLangMenu(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleCart = (id: string) => {
    setCartItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast(lang === "en" ? "Removed from cart" : "ከጋሪ ወጣ");
      } else {
        next.add(id);
        showToast(lang === "en" ? "Added to cart! 🛒" : "ወደ ጋሪ ተጨምሯል! 🛒");
      }
      return next;
    });
  };

  const handleWishlist = (id: string) => {
    setWishlistItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast(lang === "en" ? "Removed from wishlist ♡" : "ከምኞት ዝርዝር ወጣ ♡");
      } else {
        next.add(id);
        showToast(
          lang === "en" ? "Saved to wishlist ♥" : "ወደ ምኞት ዝርዝር ተጨምሯል ♥",
        );
      }
      return next;
    });
  };

  // Handler for category page cart adds (caches the product so CartDrawer can display it)
  const handleCatCart = (id: string, product: CartProduct) => {
    setExtraProducts((prev) => {
      const next = new Map(prev);
      next.set(id, product);
      return next;
    });
    handleCart(id);
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setSelProduct(null);
    setCheckoutOpen(true);
  };
  const handleSubscribe = () => {
    if (!email) return;
    setSubscribed(true);
    showToast(t.subscribed);
  };
  const prevSlide = () =>
    setHeroSlide((i) => (i - 1 + t.heroSlides.length) % t.heroSlides.length);
  const nextSlide = () => setHeroSlide((i) => (i + 1) % t.heroSlides.length);

  const HERO_BG = ["#d4ed54", "#c8f5e1", "#fef3c7"];
  const HERO_IMGS = [PHONE_COLORS_IMG, MACBOOK_IMG, WATCH_IMG];

  return (
    <div
      style={{
        fontFamily: "'Inter',-apple-system,sans-serif",
        background: "#fff",
        color: "#111827",
        minHeight: "100vh",
      }}
    >
      {/* Toast */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#111827",
            color: "#fff",
            padding: "12px 24px",
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 500,
            zIndex: 9999,
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            whiteSpace: "nowrap",
            animation: "fadeIn 0.2s ease",
          }}
        >
          {toast}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cartIds={cartItems}
        onRemove={handleCart}
        onCheckout={handleCheckout}
        lang={lang}
        extraProducts={extraProducts}
      />

      {/* Product Detail */}
      <ProductDetail
        product={selProduct}
        onClose={() => setSelProduct(null)}
        onCart={handleCart}
        cartItems={cartItems}
        onCheckout={handleCheckout}
        lang={lang}
      />

      {/* Checkout */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartIds={cartItems}
        onClearCart={() => setCartItems(new Set())}
        lang={lang}
        extraProducts={extraProducts}
      />

      {/* Auth */}
      {authMode && (
        <AuthModal
          mode={authMode}
          lang={lang}
          onClose={() => setAuthMode(null)}
          onSuccess={(u) => {
            setUser(u);
            setAuthMode(null);
            showToast(
              lang === "en"
                ? `Welcome, ${u.name}! 👋`
                : `እንኳን ደህና መጡ, ${u.name}! 👋`,
            );
          }}
          onSwitch={(m) => setAuthMode(m)}
        />
      )}

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div
        style={{
          background: "#F9FAFB",
          borderBottom: "1px solid #E5E7EB",
          fontSize: 12,
          color: "#6B7280",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "7px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <span style={{ cursor: "pointer" }}>{t.whoWeAre}</span>
            <span
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Shield size={11} />
              {t.ourPromise}
            </span>
            <button
              onClick={() => setShowAnalytics(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: "#111827",
                border: "none",
                borderRadius: 6,
                padding: "4px 10px",
                cursor: "pointer",
                fontSize: 11.5,
                fontWeight: 600,
                color: "#d4ed54",
              }}
            >
              <BarChart2 size={11} />
              {lang === "am" ? "ትንታኔ" : "Analytics"}
            </button>
            <button
              onClick={() => {
                setActivePage("marketplace");
                setShowAnalytics(false);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: "#6366F1",
                border: "none",
                borderRadius: 6,
                padding: "4px 10px",
                cursor: "pointer",
                fontSize: 11.5,
                fontWeight: 600,
                color: "#fff",
              }}
            >
              🤝 {lang === "am" ? "ዕቃ ሸጥ/ግዛ" : "Marketplace"}
            </button>
          </div>
          {/* Language switcher */}
          <div ref={langMenuRef} style={{ position: "relative" }}>
            <button
              onClick={() => setLangMenu(!langMenu)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: 12,
                color: "#6B7280",
                padding: "3px 8px",
                borderRadius: 6,
                fontWeight: 500,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#F3F4F6")
              }
              onMouseLeave={(e) => {
                if (!langMenu) e.currentTarget.style.background = "none";
              }}
            >
              <span>{lang === "en" ? "🇺🇸" : "🇪🇹"}</span>
              <span style={{ fontWeight: 600, color: "#374151" }}>
                {lang === "en" ? "EN" : "AM"}
              </span>
              <ChevronDown
                size={11}
                style={{
                  transition: "transform 0.2s",
                  transform: langMenu ? "rotate(180deg)" : "rotate(0)",
                }}
              />
            </button>
            {langMenu && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "calc(100% + 6px)",
                  background: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: 10,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                  overflow: "hidden",
                  zIndex: 100,
                  minWidth: 150,
                }}
              >
                {(
                  [
                    { code: "en", flag: "🇺🇸", label: "English" },
                    { code: "am", flag: "🇪🇹", label: "አማርኛ" },
                  ] as const
                ).map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setLangMenu(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      padding: "11px 16px",
                      background: lang === l.code ? ACCENT : "#fff",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 13.5,
                      fontWeight: lang === l.code ? 700 : 400,
                      color: "#111827",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => {
                      if (lang !== l.code)
                        e.currentTarget.style.background = "#F9FAFB";
                    }}
                    onMouseLeave={(e) => {
                      if (lang !== l.code)
                        e.currentTarget.style.background = "#fff";
                    }}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                    {lang === l.code && (
                      <Check
                        size={13}
                        style={{ marginLeft: "auto" }}
                        color="#111827"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header
        style={{
          background: "#fff",
          borderBottom: "1px solid #E5E7EB",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 24px",
            height: 70,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
              cursor: "pointer",
            }}
            onClick={() => {
              setActivePage(null);
              setShowAnalytics(false);
              navigate("/");
            }}
          >
            <img
              src={logoImg}
              alt="Ethio Broker"
              style={{ height: 56, width: "auto", objectFit: "contain" }}
            />
          </div>
          {/* Search */}
          <div
            ref={searchRef}
            style={{ flex: 1, maxWidth: 580, position: "relative" }}
          >
            <Search
              size={15}
              color="#9CA3AF"
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 1,
                pointerEvents: "none",
              }}
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={t.searchPlaceholder}
              onFocus={() => setSearchFocused(true)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setSearch("");
                  setSearchFocused(false);
                }
              }}
              style={{
                width: "100%",
                height: 44,
                paddingLeft: 40,
                paddingRight: search ? 40 : 16,
                border: "1.5px solid #D1D5DB",
                borderRadius: 8,
                fontSize: 14,
                color: "#374151",
                outline: "none",
                background: "#fff",
                boxSizing: "border-box" as const,
                transition: "border-color 0.15s",
              }}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#D1D5DB")}
            />
            {/* Clear button */}
            {search && (
              <button
                onClick={() => {
                  setSearch("");
                  setSearchFocused(false);
                }}
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "#E5E7EB",
                  border: "none",
                  borderRadius: "50%",
                  width: 22,
                  height: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <X size={12} color="#6B7280" />
              </button>
            )}
            {/* Dropdown */}
            {searchFocused && search.trim().length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 6px)",
                  left: 0,
                  right: 0,
                  background: "#fff",
                  border: "1px solid #E5E7EB",
                  borderRadius: 12,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.14)",
                  zIndex: 200,
                  overflow: "hidden",
                }}
              >
                {searchResults.length === 0 ? (
                  <div
                    style={{
                      padding: "20px 16px",
                      textAlign: "center",
                      color: "#9CA3AF",
                      fontSize: 13.5,
                    }}
                  >
                    {lang === "en"
                      ? `No results for "${search}"`
                      : `"${search}" አልተገኘም`}
                  </div>
                ) : (
                  <>
                    {searchResults.slice(0, 5).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setSelProduct(p);
                          setSearchFocused(false);
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          width: "100%",
                          padding: "10px 14px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          textAlign: "left" as const,
                          transition: "background 0.12s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#F9FAFB")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "none")
                        }
                      >
                        <img
                          src={p.img}
                          alt={p.name}
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 8,
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: "#111827",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {p.name}
                          </div>
                          <div
                            style={{
                              fontSize: 11.5,
                              color: "#9CA3AF",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {p.specs}
                          </div>
                        </div>
                        <div
                          style={{ flexShrink: 0, textAlign: "right" as const }}
                        >
                          <div
                            style={{
                              fontSize: 14,
                              fontWeight: 700,
                              color: "#111827",
                            }}
                          >
                            {p.price}
                          </div>
                          <div
                            style={{
                              fontSize: 11,
                              color: "#10B981",
                              fontWeight: 500,
                            }}
                          >
                            {p.saved}
                          </div>
                        </div>
                      </button>
                    ))}
                    {searchResults.length > 5 && (
                      <button
                        onClick={() => setSearchFocused(false)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          width: "100%",
                          padding: "11px 14px",
                          background: "#F9FAFB",
                          border: "none",
                          borderTop: "1px solid #E5E7EB",
                          cursor: "pointer",
                          fontSize: 13,
                          fontWeight: 600,
                          color: "#6366F1",
                        }}
                      >
                        {lang === "en"
                          ? `See all ${searchResults.length} results`
                          : `ሁሉንም ${searchResults.length} ውጤቶች ይመልከቱ`}{" "}
                        <ChevronRight size={14} />
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
          {/* Right */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              flexShrink: 0,
              marginLeft: "auto",
            }}
          >
            <button
              style={{
                background: "none",
                border: "none",
                fontSize: 13.5,
                color: "#374151",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: 8,
                fontWeight: 500,
              }}
            >
              {t.assistance}
            </button>
            {/* User */}
            {user ? (
              <div ref={userMenuRef} style={{ position: "relative" }}>
                <button
                  onClick={() => setUserMenu(!userMenu)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    background: userMenu ? "#F3F4F6" : "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "6px 10px",
                    borderRadius: 8,
                  }}
                >
                  {/* Avatar ring — blue for buyer, indigo for seller */}
                  <div style={{ position: "relative" }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background:
                          user.accountType === "seller" ? "#6366F1" : "#2563EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontSize: 13,
                        fontWeight: 800,
                        border: `2px solid ${user.accountType === "seller" ? "#6366F1" : "#2563EB"}`,
                        boxShadow: `0 0 0 2px #fff, 0 0 0 4px ${user.accountType === "seller" ? "#6366F1" : "#2563EB"}`,
                      }}
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    {/* Role badge dot */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: -2,
                        right: -2,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background:
                          user.accountType === "seller" ? "#6366F1" : "#2563EB",
                        border: "2px solid #fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 7,
                      }}
                    >
                      {user.accountType === "seller" ? "💰" : "🛍"}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#374151",
                        maxWidth: 90,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {user.name}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color:
                          user.accountType === "seller" ? "#6366F1" : "#2563EB",
                        textTransform: "uppercase",
                        letterSpacing: "0.4px",
                      }}
                    >
                      {user.accountType}
                    </span>
                  </div>
                  <ChevronDown size={12} color="#6B7280" />
                </button>
                {userMenu && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "calc(100% + 8px)",
                      background: "#fff",
                      border: "1px solid #E5E7EB",
                      borderRadius: 14,
                      boxShadow: "0 8px 32px rgba(0,0,0,0.14)",
                      padding: "8px",
                      minWidth: 220,
                      zIndex: 100,
                    }}
                  >
                    {/* Profile header */}
                    <div
                      style={{
                        padding: "10px 14px 12px",
                        borderBottom: "1px solid #F3F4F6",
                        marginBottom: 4,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 8,
                        }}
                      >
                        <div
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: "50%",
                            background:
                              user.accountType === "seller"
                                ? "#6366F1"
                                : "#2563EB",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#fff",
                            fontSize: 15,
                            fontWeight: 800,
                          }}
                        >
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 13.5,
                              fontWeight: 700,
                              color: "#111827",
                            }}
                          >
                            {user.name}
                          </div>
                          <div style={{ fontSize: 11, color: "#9CA3AF" }}>
                            {user.email}
                          </div>
                        </div>
                      </div>
                      {/* Account type badge */}
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          background:
                            user.accountType === "seller"
                              ? "#EEF2FF"
                              : "#EFF6FF",
                          borderRadius: 100,
                          padding: "4px 10px",
                          border: `1px solid ${user.accountType === "seller" ? "#C7D2FE" : "#BFDBFE"}`,
                        }}
                      >
                        <span style={{ fontSize: 12 }}>
                          {user.accountType === "seller" ? "💰" : "🛍️"}
                        </span>
                        <span
                          style={{
                            fontSize: 11.5,
                            fontWeight: 700,
                            color:
                              user.accountType === "seller"
                                ? "#6366F1"
                                : "#2563EB",
                          }}
                        >
                          {user.accountType === "seller"
                            ? lang === "en"
                              ? "Seller Account"
                              : "ሻጭ መለያ"
                            : lang === "en"
                              ? "Buyer Account"
                              : "ገዥ መለያ"}
                        </span>
                      </div>
                    </div>

                    {/* Role-specific menu items */}
                    {user.accountType === "seller" ? (
                      <>
                        {(
                          [
                            {
                              icon: Package,
                              label: lang === "en" ? "My Listings" : "ዕቃዎቼ",
                              action: () => {
                                setActivePage("marketplace");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: MessageCircle,
                              label:
                                lang === "en" ? "Offers Received" : "የደረሱ ቅናሾች",
                              action: () => {
                                setActivePage("marketplace");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: BarChart2,
                              label:
                                lang === "en"
                                  ? "Seller Dashboard"
                                  : "የሻጭ ዳሽቦርድ",
                              action: () => {
                                setActivePage("marketplace");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: CreditCard,
                              label:
                                lang === "en" ? "Earnings & Payouts" : "ገቢ",
                              action: () => {
                                setActivePage("earnings");
                                setUserMenu(false);
                              },
                            },
                          ] as {
                            icon: React.ElementType;
                            label: string;
                            action: () => void;
                          }[]
                        ).map((item) => (
                          <button
                            key={item.label}
                            onClick={item.action}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 9,
                              width: "100%",
                              padding: "9px 14px",
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              fontSize: 13,
                              color: "#374151",
                              borderRadius: 8,
                              textAlign: "left" as const,
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#F9FAFB")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "none")
                            }
                          >
                            <item.icon size={14} color="#6B7280" />
                            {item.label}
                          </button>
                        ))}
                      </>
                    ) : (
                      <>
                        {(
                          [
                            {
                              icon: ClipboardList,
                              label: lang === "en" ? "My Orders" : "ትዕዛዞቼ",
                              action: () => {
                                setActivePage("my-orders");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: Heart,
                              label: lang === "en" ? "Wishlist" : "ምኞት ዝርዝር",
                              action: () => {
                                setActivePage("wishlist");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: MessageCircle,
                              label: lang === "en" ? "My Offers" : "ቅናሾቼ",
                              action: () => {
                                setActivePage("marketplace");
                                setUserMenu(false);
                              },
                            },
                            {
                              icon: ShieldCheck,
                              label:
                                lang === "en"
                                  ? "Purchase Protection"
                                  : "የግዢ ጥበቃ",
                              action: () => {
                                setActivePage("purchase-protection");
                                setUserMenu(false);
                              },
                            },
                          ] as {
                            icon: React.ElementType;
                            label: string;
                            action: () => void;
                          }[]
                        ).map((item) => (
                          <button
                            key={item.label}
                            onClick={item.action}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 9,
                              width: "100%",
                              padding: "9px 14px",
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              fontSize: 13,
                              color: "#374151",
                              borderRadius: 8,
                              textAlign: "left" as const,
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#F9FAFB")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "none")
                            }
                          >
                            <item.icon size={14} color="#6B7280" />
                            {item.label}
                          </button>
                        ))}
                      </>
                    )}

                    {/* Switch role */}
                    <div
                      style={{
                        borderTop: "1px solid #F3F4F6",
                        marginTop: 4,
                        paddingTop: 4,
                      }}
                    >
                      <button
                        onClick={() => {
                          setUser({
                            ...user,
                            accountType:
                              user.accountType === "buyer" ? "seller" : "buyer",
                          });
                          setUserMenu(false);
                          showToast(
                            user.accountType === "buyer"
                              ? lang === "en"
                                ? "Switched to Seller account 💰"
                                : "ሻጭ መለያ ተቀይሯል 💰"
                              : lang === "en"
                                ? "Switched to Buyer account 🛍️"
                                : "ገዥ መለያ ተቀይሯል 🛍️",
                          );
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 9,
                          width: "100%",
                          padding: "9px 14px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 13,
                          color: "#6366F1",
                          borderRadius: 8,
                          textAlign: "left" as const,
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#F5F3FF")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "none")
                        }
                      >
                        <RefreshCw size={13} />
                        {lang === "en"
                          ? `Switch to ${user.accountType === "buyer" ? "Seller" : "Buyer"}`
                          : `${user.accountType === "buyer" ? "ሻጭ" : "ገዥ"} ሂድ`}
                      </button>
                      <button
                        onClick={() => {
                          setUser(null);
                          setUserMenu(false);
                          showToast(lang === "en" ? "Signed out" : "ወጥቷል");
                        }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 9,
                          width: "100%",
                          padding: "9px 14px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontSize: 13,
                          color: "#EF4444",
                          borderRadius: 8,
                          textAlign: "left" as const,
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#FEF2F2")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "none")
                        }
                      >
                        <LogOut size={13} />
                        {t.signOut}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => setAuthMode("signin")}
                  style={{
                    background: "none",
                    border: "1.5px solid #D1D5DB",
                    borderRadius: 8,
                    padding: "7px 14px",
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "#374151",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#111827";
                    e.currentTarget.style.color = "#111827";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#D1D5DB";
                    e.currentTarget.style.color = "#374151";
                  }}
                >
                  {t.signIn}
                </button>
                <button
                  onClick={() => setAuthMode("signup")}
                  style={{
                    background: "#111827",
                    border: "none",
                    borderRadius: 8,
                    padding: "7px 14px",
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: "#fff",
                    cursor: "pointer",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#374151")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "#111827")
                  }
                >
                  {t.createAccount}
                </button>
              </div>
            )}
            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: 8,
                color: "#374151",
                display: "flex",
                position: "relative",
              }}
            >
              <ShoppingCart size={20} />
              {cartItems.size > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: 3,
                    right: 3,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "#111827",
                    color: ACCENT,
                    fontSize: 9.5,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cartItems.size}
                </span>
              )}
            </button>
          </div>
        </div>
        {/* Nav */}
        <div style={{ borderTop: "1px solid #E5E7EB" }}>
          <div
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              padding: "0 24px",
              display: "flex",
              alignItems: "center",
              overflowX: "auto",
              scrollbarWidth: "none" as any,
            }}
          >
            {t.navLinks.map((link, i) => {
              const key =
                (t as any).navKeys?.[i] ??
                link.toLowerCase().replace(/\s+/g, "-");
              const isActive = activePage === key;
              return (
                <button
                  key={link}
                  onClick={() => {
                    setActivePage(key);
                    if (CATEGORY_ROUTE_KEYS.includes(key)) {
                      navigate(`/category/${key}`);
                    }
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 13.5,
                    fontWeight: isActive ? 700 : i === 0 ? 600 : 400,
                    color: isActive ? "#111827" : "#4B5563",
                    cursor: "pointer",
                    padding: "11px 14px",
                    whiteSpace: "nowrap",
                    borderBottom: isActive
                      ? `2px solid ${ACCENT}`
                      : "2px solid transparent",
                    transition: "color 0.15s,border-color 0.15s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#111827")
                  }
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.color = "#4B5563";
                  }}
                >
                  {i === 0 && <span style={{ marginRight: 4 }}>✦</span>}
                  {link}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ── Analytics Dashboard ─────────────────────────────────────────── */}
      {showAnalytics && (
        <AnalyticsDashboard
          lang={lang}
          onBack={() => setShowAnalytics(false)}
        />
      )}

      {/* ── Marketplace ─────────────────────────────────────────────────── */}
      {!showAnalytics && activePage === "marketplace" && (
        <MarketplacePage
          lang={lang}
          onBack={() => setActivePage(null)}
          user={user}
          onSignIn={() => setAuthMode("signup")}
        />
      )}

      {/* ── Account Pages ────────────────────────────────────────────────── */}
      {!showAnalytics && activePage === "my-orders" && (
        <MyOrdersPage lang={lang} onBack={() => setActivePage(null)} />
      )}
      {!showAnalytics && activePage === "wishlist" && (
        <WishlistPage
          lang={lang}
          onBack={() => setActivePage(null)}
          products={PRODUCTS}
          wishlistItems={wishlistItems}
          onWishlist={handleWishlist}
          onCart={handleCart}
          cartItems={cartItems}
          onViewProduct={(p) => {
            setSelProduct(p);
            setActivePage(null);
          }}
        />
      )}
      {!showAnalytics && activePage === "purchase-protection" && (
        <PurchaseProtectionPage
          lang={lang}
          onBack={() => setActivePage(null)}
        />
      )}
      {!showAnalytics && activePage === "earnings" && (
        <EarningsPayoutsPage
          lang={lang}
          onBack={() => setActivePage(null)}
          userName={user?.name}
        />
      )}

      {/* ── Category Page ───────────────────────────────────────────────── */}
      {!showAnalytics &&
        activePage &&
        ![
          "marketplace",
          "my-orders",
          "wishlist",
          "purchase-protection",
          "earnings",
        ].includes(activePage) && (
          <CategoryPage
            category={activePage}
            lang={lang}
            cartItems={cartItems}
            onCart={handleCatCart}
            onBack={() => {
              setActivePage(null);
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            wishlistItems={wishlistItems}
            onWishlist={handleWishlist}
          />
        )}

      {/* ── Store Home (hidden when a category page or analytics is active) */}
      <div
        style={{ display: activePage || showAnalytics ? "none" : "block" }}
        id="store-home"
      >
        {search.trim() ? (
          /* ── Search Results ───────────────────────────────────────────── */
          <section style={{ padding: "48px 24px", minHeight: 400 }}>
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 28,
                }}
              >
                <div>
                  <h2
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#111827",
                      letterSpacing: "-0.4px",
                      marginBottom: 4,
                    }}
                  >
                    {lang === "en"
                      ? `Results for "${search}"`
                      : `"${search}" ውጤቶች`}
                  </h2>
                  <p style={{ fontSize: 13.5, color: "#6B7280" }}>
                    {searchResults.length > 0
                      ? lang === "en"
                        ? `${searchResults.length} product${searchResults.length !== 1 ? "s" : ""} found`
                        : `${searchResults.length} ምርቶች ተገኝተዋል`
                      : lang === "en"
                        ? "No products found"
                        : "ምርት አልተገኘም"}
                  </p>
                </div>
                <button
                  onClick={() => setSearch("")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    background: "#F3F4F6",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 14px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#374151",
                    cursor: "pointer",
                  }}
                >
                  <X size={13} /> {lang === "en" ? "Clear search" : "ፍለጋ አጽዳ"}
                </button>
              </div>
              {searchResults.length > 0 ? (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 16,
                  }}
                >
                  {searchResults.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onCart={handleCart}
                      cartItems={cartItems}
                      onView={setSelProduct}
                      lang={lang}
                      wishlistItems={wishlistItems}
                      onWishlist={handleWishlist}
                    />
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    padding: "64px 24px",
                    color: "#9CA3AF",
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 8,
                    }}
                  >
                    {lang === "en" ? "No results found" : "ምንም ውጤት አልተገኘም"}
                  </div>
                  <div
                    style={{ fontSize: 14, color: "#9CA3AF", marginBottom: 24 }}
                  >
                    {lang === "en"
                      ? `We couldn't find anything matching "${search}". Try different keywords.`
                      : `"${search}" የሚዛመድ ምርት አልተገኘም። ሌሎች ቃላት ሞክሩ።`}
                  </div>
                  <button
                    onClick={() => setSearch("")}
                    style={{
                      background: "#111827",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "12px 24px",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {lang === "en" ? "Browse all products" : "ሁሉንም ምርቶች ይመልከቱ"}
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <>
            {/* ── Hero ────────────────────────────────────────────────────────── */}
            <section
              style={{
                background: HERO_BG[heroSlide],
                transition: "background 0.5s",
              }}
            >
              <div
                style={{
                  maxWidth: 1280,
                  margin: "0 auto",
                  padding: "52px 24px 0",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  alignItems: "center",
                  minHeight: 320,
                  gap: 40,
                }}
              >
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "rgba(255,255,255,0.5)",
                      borderRadius: 100,
                      padding: "4px 12px",
                      fontSize: 12.5,
                      fontWeight: 500,
                      color: "#374151",
                      marginBottom: 20,
                    }}
                  >
                    {hero.tag}
                  </div>
                  <h1
                    style={{
                      fontSize: "clamp(32px,4.5vw,54px)",
                      fontWeight: 900,
                      lineHeight: 1.1,
                      letterSpacing: "-1.5px",
                      marginBottom: 16,
                      color: "#111827",
                    }}
                  >
                    {hero.h1}
                    <br />
                    <em>{hero.h2}</em>
                  </h1>
                  <p
                    style={{
                      fontSize: 15,
                      color: "#374151",
                      marginBottom: 28,
                      lineHeight: 1.6,
                    }}
                  >
                    {hero.sub}
                  </p>
                  <button
                    style={{
                      background: "#111827",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                      padding: "14px 28px",
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#374151")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "#111827")
                    }
                  >
                    {hero.cta}
                  </button>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <img
                    src={HERO_IMGS[heroSlide]}
                    alt="hero"
                    style={{
                      width: "90%",
                      maxWidth: 500,
                      height: 280,
                      objectFit: "cover",
                      borderRadius: 16,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  maxWidth: 1280,
                  margin: "0 auto",
                  padding: "20px 24px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", gap: 8 }}>
                  {[0, 1, 2].map((i) => (
                    <button
                      key={i}
                      onClick={() => setHeroSlide(i)}
                      style={{
                        width: i === heroSlide ? 24 : 8,
                        height: 8,
                        borderRadius: 100,
                        background:
                          i === heroSlide ? "#111827" : "rgba(17,24,39,0.25)",
                        border: "none",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        padding: 0,
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={prevSlide}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.7)",
                      border: "1px solid rgba(0,0,0,0.12)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={nextSlide}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: "#111827",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ChevronRight size={16} color="#fff" />
                  </button>
                </div>
              </div>
            </section>

            {/* ── Trust badges ────────────────────────────────────────────────── */}
            <section
              style={{
                background: "#F9FAFB",
                borderBottom: "1px solid #E5E7EB",
              }}
            >
              <div
                style={{
                  maxWidth: 1280,
                  margin: "0 auto",
                  padding: "16px 24px",
                  display: "grid",
                  gridTemplateColumns: "repeat(4,1fr)",
                  gap: 16,
                }}
              >
                {(
                  [
                    { icon: Award, text: t.gradeQuality },
                    { icon: Shield, text: t.thirtyDay },
                    { icon: Truck, text: t.freeDelivery },
                    { icon: RefreshCw, text: t.warranty },
                  ] as const
                ).map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 7,
                        background: ACCENT,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={14} color="#111827" />
                    </div>
                    <span
                      style={{
                        fontSize: 12.5,
                        color: "#374151",
                        fontWeight: 500,
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Categories ──────────────────────────────────────────────────── */}
            <section style={{ padding: "56px 24px" }}>
              <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#111827",
                    marginBottom: 28,
                    letterSpacing: "-0.4px",
                  }}
                >
                  {t.mostSearched}
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 16,
                  }}
                >
                  {CATEGORIES.map((cat) => (
                    <div
                      key={cat.label}
                      style={{
                        borderRadius: 14,
                        overflow: "hidden",
                        cursor: "pointer",
                        aspectRatio: "1",
                        position: "relative",
                        transition: "transform 0.2s,box-shadow 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.transform =
                          "translateY(-4px)";
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          "0 12px 32px rgba(0,0,0,0.12)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.transform =
                          "translateY(0)";
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          "none";
                      }}
                    >
                      <img
                        src={cat.img}
                        alt={cat.label}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top,rgba(0,0,0,0.5),transparent 60%)",
                          display: "flex",
                          alignItems: "flex-end",
                          padding: 14,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13.5,
                            fontWeight: 700,
                            color: "#fff",
                          }}
                        >
                          {cat.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── Best Offers ─────────────────────────────────────────────────── */}
            <section style={{ padding: "0 24px 64px" }}>
              <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                <h2
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#111827",
                    marginBottom: 20,
                    letterSpacing: "-0.4px",
                  }}
                >
                  {t.bestOffers}
                </h2>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "280px 1fr",
                    gap: 24,
                    alignItems: "start",
                  }}
                >
                  <div
                    style={{
                      borderRadius: 14,
                      overflow: "hidden",
                      height: "100%",
                      minHeight: 480,
                    }}
                  >
                    <img
                      src={LIFESTYLE_IMG}
                      alt="offers"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        marginBottom: 20,
                        overflowX: "auto",
                        paddingBottom: 4,
                        scrollbarWidth: "none" as any,
                      }}
                    >
                      {OFFER_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 4,
                            padding: "8px 12px",
                            borderRadius: 10,
                            border:
                              activeTab === tab.id
                                ? "2px solid #111827"
                                : "1.5px solid #E5E7EB",
                            background: activeTab === tab.id ? ACCENT : "#fff",
                            cursor: "pointer",
                            minWidth: 70,
                            flexShrink: 0,
                            transition: "all 0.15s",
                          }}
                        >
                          {tab.id === "on-sale" ? (
                            <div
                              style={{
                                width: 36,
                                height: 36,
                                borderRadius: 8,
                                background:
                                  activeTab === tab.id ? "#111827" : "#F3F4F6",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Tag
                                size={16}
                                color={
                                  activeTab === tab.id ? ACCENT : "#4B5563"
                                }
                              />
                            </div>
                          ) : (
                            <img
                              src={tab.img}
                              alt={tab.label}
                              style={{
                                width: 36,
                                height: 36,
                                borderRadius: 8,
                                objectFit: "cover",
                              }}
                            />
                          )}
                          <span
                            style={{
                              fontSize: 10.5,
                              fontWeight: 500,
                              color: "#374151",
                              textAlign: "center",
                            }}
                          >
                            {tab.id === "on-sale" ? t.onSale : tab.label}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 14,
                      }}
                    >
                      {PRODUCTS.filter((p) => p.tab === activeTab)
                        .slice(0, 3)
                        .map((p) => (
                          <ProductCard
                            key={p.id}
                            product={p}
                            onCart={handleCart}
                            cartItems={cartItems}
                            onView={setSelProduct}
                            lang={lang}
                            wishlistItems={wishlistItems}
                            onWishlist={handleWishlist}
                          />
                        ))}
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <button
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          background: "#111827",
                          color: "#fff",
                          border: "none",
                          borderRadius: 8,
                          padding: "10px 20px",
                          fontSize: 13.5,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#374151")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "#111827")
                        }
                      >
                        {t.seeAll} <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── Featured Deals ───────────────────────────────────────────────── */}
            <section style={{ padding: "0 24px 72px", background: "#F9FAFB" }}>
              <div style={{ maxWidth: 1280, margin: "0 auto", paddingTop: 56 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 24,
                  }}
                >
                  <h2
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#111827",
                      letterSpacing: "-0.4px",
                    }}
                  >
                    {t.featuredDeals}
                  </h2>
                  <button
                    style={{
                      fontSize: 13,
                      color: "#6B7280",
                      background: "none",
                      border: "1px solid #D1D5DB",
                      borderRadius: 7,
                      padding: "7px 16px",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    {t.viewAll}
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 16,
                  }}
                >
                  {PRODUCTS.slice(0, 8).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onCart={handleCart}
                      cartItems={cartItems}
                      onView={setSelProduct}
                      lang={lang}
                      wishlistItems={wishlistItems}
                      onWishlist={handleWishlist}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        )}{" "}
        {/* end search ternary */}
        {/* ── Newsletter ───────────────────────────────────────────────────── */}
        <section
          style={{
            borderTop: "1px solid #E5E7EB",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <div
            style={{
              maxWidth: 1280,
              margin: "0 auto",
              padding: "48px 24px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 40,
              alignItems: "center",
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: 8,
                  letterSpacing: "-0.4px",
                }}
              >
                {t.newsletter}
              </h3>
              <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6 }}>
                {t.newsletterSub}
              </p>
            </div>
            <div>
              {subscribed ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "16px 20px",
                    background: "#D1FAE5",
                    borderRadius: 10,
                    color: "#065F46",
                    fontWeight: 600,
                  }}
                >
                  ✓ {t.subscribed}
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    borderRadius: 8,
                    overflow: "hidden",
                    border: "1.5px solid #D1D5DB",
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 14,
                    }}
                  >
                    <Mail size={15} color="#9CA3AF" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      style={{
                        flex: 1,
                        border: "none",
                        outline: "none",
                        fontSize: 14,
                        padding: "12px 10px",
                        color: "#374151",
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                    />
                  </div>
                  <button
                    onClick={handleSubscribe}
                    style={{
                      background: "#111827",
                      color: "#fff",
                      border: "none",
                      padding: "0 24px",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "#374151")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "#111827")
                    }
                  >
                    {t.signUpBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
        {/* ── Footer ──────────────────────────────────────────────────────── */}
        <footer style={{ background: "#fff", padding: "48px 24px 24px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5,1fr)",
                gap: 40,
                marginBottom: 40,
              }}
            >
              {t.footerCols.map((col) => (
                <div key={col.title}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#111827",
                      marginBottom: 14,
                    }}
                  >
                    {col.title}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {col.links.map((link) => (
                      <a
                        key={link}
                        href="#"
                        style={{
                          fontSize: 13,
                          color: "#6B7280",
                          textDecoration: "none",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "#111827")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "#6B7280")
                        }
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#111827",
                    marginBottom: 14,
                  }}
                >
                  {t.paySecure}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    alignItems: "center",
                  }}
                >
                  {/* VISA */}
                  <div
                    title="Visa"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#fff" />
                      <text
                        x="50%"
                        y="54%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial Black,sans-serif"
                        fontWeight="900"
                        fontSize="13"
                        fill="#1A1F71"
                        letterSpacing="0.5"
                      >
                        VISA
                      </text>
                    </svg>
                  </div>
                  {/* Mastercard */}
                  <div
                    title="Mastercard"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#fff" />
                      <circle cx="20" cy="16" r="9" fill="#EB001B" />
                      <circle cx="32" cy="16" r="9" fill="#F79E1B" />
                      <path
                        d="M26 9.3a9 9 0 0 1 0 13.4A9 9 0 0 1 26 9.3z"
                        fill="#FF5F00"
                      />
                    </svg>
                  </div>
                  {/* AMEX */}
                  <div
                    title="American Express"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#2671B8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#2671B8" />
                      <text
                        x="50%"
                        y="54%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial,sans-serif"
                        fontWeight="700"
                        fontSize="9.5"
                        fill="#fff"
                        letterSpacing="0.3"
                      >
                        AMEX
                      </text>
                    </svg>
                  </div>
                  {/* PayPal */}
                  <div
                    title="PayPal"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#fff" />
                      <text
                        x="50%"
                        y="48%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial,sans-serif"
                        fontWeight="800"
                        fontSize="10"
                        fill="#003087"
                      >
                        Pay
                      </text>
                      <text
                        x="50%"
                        y="72%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial,sans-serif"
                        fontWeight="800"
                        fontSize="10"
                        fill="#009CDE"
                      >
                        Pal
                      </text>
                    </svg>
                  </div>
                  {/* Apple Pay */}
                  <div
                    title="Apple Pay"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#000" />
                      <path
                        d="M20.5 10.5c.8-1 1.3-2.3 1.2-3.5-1.2.1-2.6.8-3.4 1.8-.7.9-1.3 2.2-1.1 3.4 1.3.1 2.5-.7 3.3-1.7z"
                        fill="#fff"
                      />
                      <path
                        d="M21.7 12.4c-1.8-.1-3.3 1-4.2 1-1 0-2.4-1-3.9-.9-2 0-3.8 1.1-4.8 2.9-2 3.5-.5 8.7 1.5 11.5.9 1.4 2.1 2.9 3.6 2.8 1.4-.1 2-1 3.7-1s2.3.9 3.9.9c1.5 0 2.5-1.3 3.5-2.7.7-1 1.2-2.2 1.5-3.4-2-.9-3.4-2.8-3.5-5a5.4 5.4 0 0 1 2.7-4.5c-1-.5-2-1.5-2-1.6z"
                        fill="#fff"
                      />
                      <text
                        x="33"
                        y="19"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial,sans-serif"
                        fontWeight="600"
                        fontSize="7.5"
                        fill="#fff"
                      >
                        Pay
                      </text>
                    </svg>
                  </div>
                  {/* Klarna */}
                  <div
                    title="Klarna"
                    style={{
                      width: 52,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #E5E7EB",
                      background: "#FFB3C7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg viewBox="0 0 52 32" width="52" height="32">
                      <rect width="52" height="32" rx="5" fill="#FFB3C7" />
                      <text
                        x="50%"
                        y="54%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        fontFamily="Arial,sans-serif"
                        fontWeight="800"
                        fontSize="10"
                        fill="#17120E"
                        letterSpacing="0.2"
                      >
                        Klarna
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{ height: 1, background: "#E5E7EB", marginBottom: 24 }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img
                  src={logoImg}
                  alt="Ethio Broker"
                  style={{ height: 44, width: "auto", objectFit: "contain" }}
                />
                <span style={{ fontSize: 13, color: "#6B7280" }}>
                  © 2026 Ethio Broker. All rights reserved.
                </span>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {[Instagram, Linkedin, Facebook, Twitter].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "1.5px solid #E5E7EB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#6B7280",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "#111827";
                      (e.currentTarget as HTMLElement).style.color = "#111827";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "#E5E7EB";
                      (e.currentTarget as HTMLElement).style.color = "#6B7280";
                    }}
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
      {/* end store home wrapper */}

      <style>{`
        @keyframes fadeIn{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse{from{opacity:0.4;transform:scale(0.85)}to{opacity:1;transform:scale(1)}}
      `}</style>
    </div>
  );
}
