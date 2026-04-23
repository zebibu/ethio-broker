import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowLeft, Star, Heart, Plus, Check, SlidersHorizontal,
  ChevronDown, RefreshCw, AlertCircle, ChevronLeft, ChevronRight,
  Wifi, Shield, Truck, Award, X,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
export type Lang = "en" | "am";

export interface CartProduct {
  id: string; name: string; price: string; priceNum: number;
  oldPrice: string; saved: string; condition: string;
  rating: number; reviews: number; img: string;
  specs?: string; description?: string; highlights?: string[];
}

// ── Per-product detail data ────────────────────────────────────────────────
const DETAIL_DATA: Record<string, { specs: string; description: string; highlights: string[] }> = {
  f1:  { specs:"A15 Bionic · 128 GB · SIM + eSIM",         description:"The iPhone 13 Pro pushes the boundaries of iPhone with a transformative triple-camera system and the most advanced chip ever in a smartphone.", highlights:["A15 Bionic chip","ProMotion 120Hz display","Triple 12MP camera","Up to 28hr battery","Ceramic Shield"] },
  f2:  { specs:"Snapdragon 8 Gen 3 · 128 GB · 5G",          description:"Galaxy AI is here. The Galaxy S24 brings the most intelligent mobile experience yet with on-device AI and a bright dynamic AMOLED display.", highlights:["Snapdragon 8 Gen 3","50MP triple camera","Bright AMOLED display","5G connectivity","7 years of OS updates"] },
  f3:  { specs:"Apple M1 · 16 GB · 512 GB SSD",             description:"MacBook Pro with M1 chip delivers up to 2.5x faster CPU performance and up to 5x faster graphics than the previous generation.", highlights:["Apple M1 chip","Up to 17hr battery","Liquid Retina XDR display","MagSafe charging","Active cooling"] },
  f4:  { specs:"H2 chip · ANC · Bluetooth 5.3",             description:"AirPods Pro (2nd gen) feature up to 2x more Active Noise Cancellation, Adaptive Audio, and Conversation Awareness.", highlights:["2x more ANC","Adaptive Audio","Personalised Spatial Audio","30hr battery with case","MagSafe charging"] },
  f5:  { specs:"Apple M1 · 10.9-inch · 64 GB",              description:"iPad Air with M1 chip is thin, light, and powerful with a beautiful Liquid Retina display and Touch ID built into the top button.", highlights:["Apple M1 chip","10.9-inch Liquid Retina","USB-C connector","Touch ID","Wi-Fi 6 ready"] },
  f6:  { specs:"Intel Core i7 · 16 GB · 512 GB SSD",        description:"The Dell XPS 13 packs incredible performance into the world's smallest 13-inch laptop with a near-borderless InfinityEdge display.", highlights:["Intel Core i7","InfinityEdge display","MagSafe-style charging","Thunderbolt 4","Up to 13hr battery"] },
  f7:  { specs:"AMD Zen 2 · 825 GB SSD · 4K 120fps",        description:"PlayStation 5 delivers a revolution in gaming with the DualSense wireless controller, ultra-fast SSD and ray-tracing.", highlights:["Custom AMD Zen 2 CPU","825 GB ultra-fast SSD","4K / 120fps gaming","DualSense haptics","Ray tracing support"] },
  f8:  { specs:"S8 chip · GPS · 44mm",                      description:"Apple Watch SE packs essential smartwatch features — fitness tracking, heart rate, emergency SOS — at a great price.", highlights:["S8 dual-core chip","Heart rate monitor","Emergency SOS","Water resistant 50m","Sleep tracking"] },
  s1:  { specs:"A17 Pro · 256 GB · 6.7-inch",               description:"iPhone 15 Pro Max with the A17 Pro chip and titanium design brings pro-level features including the Action button and USB 3 speeds.", highlights:["A17 Pro chip","Titanium design","48MP main camera","5x optical zoom","USB 3 speeds"] },
  s2:  { specs:"A16 Bionic · 128 GB · 6.1-inch",            description:"iPhone 14 Pro features the Dynamic Island, always-on display and a 48MP camera for the best iPhone photos yet.", highlights:["A16 Bionic","Dynamic Island","Always-on display","48MP ProRAW camera","Emergency SOS via satellite"] },
  s3:  { specs:"A15 Bionic · 128 GB · 6.1-inch",            description:"iPhone 13 has an advanced dual-camera system, Cinematic mode, and the powerful A15 Bionic chip in a compact design.", highlights:["A15 Bionic chip","Cinematic mode","Dual 12MP cameras","Super Retina XDR","Up to 19hr battery"] },
  s4:  { specs:"A14 Bionic · 64 GB · 6.1-inch",             description:"iPhone 12 introduced 5G, the Ceramic Shield front cover, and the A14 Bionic — the first chip built on 5nm.", highlights:["5G connectivity","A14 Bionic chip","Ceramic Shield","Night mode","MagSafe compatible"] },
  s5:  { specs:"Snapdragon 8 Gen 3 · 256 GB · 6.8-inch",    description:"Galaxy S24 Ultra with the integrated S Pen and 200MP camera is the most versatile smartphone ever made.", highlights:["200MP main camera","Integrated S Pen","Titanium frame","Galaxy AI features","5000 mAh battery"] },
  s6:  { specs:"Snapdragon 8 Gen 3 · 128 GB · 6.2-inch",    description:"Galaxy S24 is slim, powerful and packed with Galaxy AI — offering advanced photo editing and live translation.", highlights:["Snapdragon 8 Gen 3","50MP ProVisual Engine","Armor Aluminum frame","Galaxy AI","7 years of updates"] },
  s7:  { specs:"Snapdragon 8 Gen 2 · 128 GB · 6.1-inch",    description:"Galaxy S23 features the most powerful chip in a Galaxy, advanced night photography and 8K video.", highlights:["Snapdragon 8 Gen 2","50MP camera","8K video recording","5000 mAh battery","IP68 rated"] },
  s8:  { specs:"Google Tensor G3 · 128 GB · 6.7-inch",       description:"Pixel 8 Pro is Google's most advanced AI phone with real-time translation, photo magic eraser and a 50MP camera.", highlights:["Google Tensor G3","50MP main camera","Real-time translation","Magic Eraser","Temperature sensor"] },
  l1:  { specs:"Apple M2 · 8 GB · 256 GB SSD · 13.6-inch",  description:"MacBook Air with M2 chip features a redesigned fanless enclosure, Liquid Retina display and up to 18-hour battery life.", highlights:["Apple M2 chip","18hr battery","Fanless design","Liquid Retina display","MagSafe 3 charging"] },
  l2:  { specs:"Apple M2 · 8 GB · 256 GB SSD · 13-inch",    description:"MacBook Pro 13 with M2 combines the power of M2 with active cooling for sustained professional performance.", highlights:["Apple M2 chip","Active cooling","20hr battery","Touch Bar & Touch ID","MagSafe charging"] },
  l3:  { specs:"Apple M1 · 16 GB · 512 GB SSD · 13-inch",   description:"MacBook Pro M1 delivers groundbreaking performance and battery life with industry-leading CPU and GPU.", highlights:["Apple M1 chip","Up to 17hr battery","Liquid Retina XDR","Thunderbolt / USB 4","Active cooling"] },
  l4:  { specs:"Intel i7 · 16 GB · 512 GB SSD · 13-inch",   description:"Dell XPS 13 is the world's smallest 13-inch laptop featuring an InfinityEdge display and premium build quality.", highlights:["11th Gen Intel i7","InfinityEdge FHD+","Thunderbolt 4","Wi-Fi 6","Compact 2.6-lb design"] },
  l5:  { specs:"Intel i9 · 32 GB · 1 TB SSD · 15.6-inch",   description:"Dell XPS 15 is a powerhouse with a gorgeous OLED display and enough performance to handle photo and video editing.", highlights:["Intel Core i9","OLED touch display","NVIDIA RTX 4060","Thunderbolt 4","84Wh battery"] },
  l6:  { specs:"Intel i7 · 16 GB · 512 GB SSD · 14-inch",   description:"ThinkPad X1 Carbon is trusted by professionals for its legendary keyboard, durability and all-day battery life.", highlights:["Intel Core i7","MIL-SPEC durability","Legendary keyboard","Up to 15hr battery","Rapid Charge"] },
  l7:  { specs:"Intel i7 · 16 GB · 512 GB SSD · 13.5-inch", description:"HP Spectre x360 is a stunning 2-in-1 laptop with an OLED touchscreen, HP Tile tracking and sleek gem-cut design.", highlights:["2-in-1 convertible","OLED touchscreen","HP Tile built-in","Intel Evo certified","Backlit keyboard"] },
  l8:  { specs:"Intel i5 · 8 GB · 512 GB SSD · 14-inch",    description:"ASUS ZenBook 14 offers a premium experience with OLED display and number pad integrated into the touchpad.", highlights:["OLED display","NumberPad 2.0","ASUS AiSense camera","Wi-Fi 6E","1.39 kg ultralight"] },
  t1:  { specs:"Apple M2 · 256 GB · 12.9-inch",             description:"iPad Pro 12.9 with M2 chip features the dazzling Liquid Retina XDR display with ProMotion and Apple Pencil hover.", highlights:["Apple M2 chip","Liquid Retina XDR","ProMotion 120Hz","Thunderbolt USB 4","Apple Pencil hover"] },
  t2:  { specs:"Apple M1 · 64 GB · 10.9-inch",              description:"iPad Air with M1 chip is versatile and powerful — perfect for creativity, learning and entertainment on the go.", highlights:["Apple M1 chip","Touch ID top button","USB-C connector","5G capable","Wi-Fi 6 ready"] },
  t3:  { specs:"Apple A15 · 64 GB · 8.3-inch",              description:"iPad Mini packs incredible power into a compact design — perfect for reading, gaming and quick creative tasks.", highlights:["A15 Bionic chip","8.3-inch Liquid Retina","USB-C connector","Apple Pencil support","Wi-Fi 6"] },
  t4:  { specs:"Apple A13 · 64 GB · 10.2-inch",             description:"iPad 9th gen combines the power of A13 Bionic with a beautiful Retina display at the most affordable iPad price.", highlights:["A13 Bionic chip","10.2-inch Retina","True Tone display","Center Stage camera","Wi-Fi connectivity"] },
  t5:  { specs:"Snapdragon 8 Gen 2 · 256 GB · 11-inch",     description:"Galaxy Tab S9 features Dynamic AMOLED 2X display, the bundled S Pen and IP68 water resistance.", highlights:["Dynamic AMOLED 2X","Bundled S Pen","IP68 water resistant","Snapdragon 8 Gen 2","DeX mode support"] },
  t6:  { specs:"Snapdragon 8 Gen 1 · 128 GB · 10.6-inch",   description:"Galaxy Tab S8 brings a powerful Snapdragon processor and the included S Pen to an ultra-thin 10.6-inch form factor.", highlights:["Snapdragon 8 Gen 1","Bundled S Pen","45W fast charging","Dolby Atmos sound","Multi-window support"] },
  c1:  { specs:"AMD Zen 2 · 825 GB SSD · HDMI 2.1",         description:"PlayStation 5 redefines what it means to play with near-instant load times, haptic feedback and 4K gaming.", highlights:["Ultra-fast SSD","DualSense haptic feedback","4K / 120fps","Ray tracing","Backwards compatible"] },
  c2:  { specs:"AMD Zen 2 · 1 TB SSD · HDMI 2.1",           description:"Xbox Series X delivers 4K gaming at up to 120 FPS, ray tracing and Quick Resume for near-instant switching.", highlights:["12 TFLOPS GPU","Quick Resume","4K / 120fps","Xbox Game Pass ready","Smart Delivery"] },
  c3:  { specs:"NVIDIA Tegra · 64 GB · OLED screen",         description:"Nintendo Switch OLED features a vibrant 7-inch OLED screen, wide adjustable stand and a wired LAN port in the dock.", highlights:["7-inch OLED screen","Portable & docked modes","Wide adjustable stand","Wired LAN port","Enhanced audio"] },
  c4:  { specs:"AMD Zen 2 · 825 GB SSD · Digital only",     description:"PlayStation 5 Digital Edition delivers the same powerful PS5 experience without a disc drive for a lower price.", highlights:["Custom AMD CPU & GPU","Ultra-fast SSD","4K / 120fps","3D Audio","DualSense controller"] },
  c5:  { specs:"AMD Zen 2 · 512 GB SSD · 1440p",            description:"Xbox Series S is the smallest Xbox ever — perfect for digital gaming at 1440p with next-gen speed and performance.", highlights:["1440p gaming","4 TFLOPS GPU","Quick Resume","120fps capable","Game Pass ready"] },
  c6:  { specs:"NVIDIA Tegra · 32 GB · 6.2-inch",           description:"Nintendo Switch lets you play your favourite games at home on TV or on the go in handheld mode with detachable Joy-Con.", highlights:["Portable handheld mode","Detachable Joy-Con","Local multiplayer","eShop digital library","Motion controls"] },
  w1:  { specs:"Apple S9 · 49mm · Titanium",                description:"Apple Watch Ultra 2 is the most rugged Apple Watch ever, built for endurance athletes and adventurers with 60-hour battery.", highlights:["60hr battery life","Precision GPS","Titanium case","Action button","Depth & water rated"] },
  w2:  { specs:"Apple S9 · 45mm · Always-on",               description:"Apple Watch Series 9 is faster, brighter and features the new Double Tap gesture for one-hand control.", highlights:["S9 SiP chip","Double Tap gesture","Always-on Retina","Crash Detection","Carbon neutral"] },
  w3:  { specs:"Apple S8 · 44mm · GPS",                     description:"Apple Watch SE gives you the features that matter most — fitness, safety, communication — at a great value.", highlights:["S8 dual-core chip","Crash Detection","Heart rate alerts","Family Setup","Water resistant"] },
  w4:  { specs:"Exynos W930 · 44mm · AMOLED",               description:"Galaxy Watch 6 features advanced health tools, BioActive sensor and a sleek circular design with rotating bezel options.", highlights:["Advanced BioActive sensor","Sleep coaching","Body composition","Wear OS 4","5ATM + IP68"] },
  w5:  { specs:"Qualcomm 5100 · 40mm · AMOLED",             description:"Fitbit Sense 2 helps you manage stress, sleep and heart health with comprehensive daily wellness tracking.", highlights:["ECG app","Stress management","Sleep profiling","Built-in GPS","6-day battery"] },
  w6:  { specs:"Garmin Elevate · 45mm · MIP display",       description:"Garmin Forerunner is designed for runners with GPS pace guidance, VO2 Max estimation and race predictor features.", highlights:["GPS pace guidance","VO2 Max estimate","Race predictor","Structured workouts","14-day battery"] },
  a1:  { specs:"H2 chip · ANC · USB-C · Bluetooth 5.3",     description:"AirPods Pro 2nd gen feature up to 2x more ANC, Adaptive Audio that seamlessly transitions between modes.", highlights:["2x more ANC","Adaptive Audio","Transparency mode","Personalised Spatial Audio","30hr total battery"] },
  a2:  { specs:"H1 chip · AAC · Bluetooth 5.0",             description:"AirPods 3rd gen have a spatial audio with dynamic head tracking for an immersive listening experience.", highlights:["Spatial Audio","Dynamic head tracking","Force sensor controls","IPX4 water resistant","6hr listening time"] },
  a3:  { specs:"QN1 chip · 30hr · USB-C · 360 Reality",     description:"Sony WH-1000XM5 sets the gold standard in noise cancellation with eight microphones and an HD Noise Cancelling Processor.", highlights:["Industry-leading ANC","30hr battery","Multipoint connection","Speak-to-chat","360 Reality Audio"] },
  a4:  { specs:"QC chip · 24hr · Foldable",                 description:"Bose QC45 are the go-to headphones for quiet — with legendary Bose noise cancelling, clear calls and 24hr battery.", highlights:["Bose noise cancelling","24hr battery","Clear call quality","Comfortable fit","Foldable design"] },
  a5:  { specs:"Enhanced ANC · IPX7 · 29hr",                description:"Galaxy Buds2 Pro feature advanced ANC, Hi-Fi 24-bit audio and 360 audio with head tracking for concert-like sound.", highlights:["Advanced ANC","Hi-Fi 24-bit audio","360 audio","IPX7 water proof","29hr total battery"] },
  a6:  { specs:"Bluetooth 5.2 · ANC · 34hr",               description:"Jabra Evolve2 55 is a professional headset for hybrid work with best-in-class speakers and advanced mic performance.", highlights:["Professional-grade ANC","Jabra Advanced Anc","34hr battery","Multipoint connection","Flexible mic boom"] },
  ap1: { specs:"Suction 230 AW · HEPA · LCD screen",        description:"Dyson V15 Detect uses a laser to reveal invisible dust and intelligently adapts suction power to the task.", highlights:["Laser dust detection","HEPA filtration","LCD suction display","60-min runtime","Anti-tangle head"] },
  ap2: { specs:"Centrifusion · 19 bar · 1500 W",            description:"Nespresso Vertuo Next makes 5 cup sizes at the touch of a button using Centrifusion extraction technology.", highlights:["5 cup sizes","Centrifusion tech","19-bar pressure","Wi-Fi enabled","Collapsible drip tray"] },
  ap3: { specs:"7-in-1 · 1000 W · 6 Qt",                   description:"Instant Pot Duo is the world's best-selling multi-cooker — pressure cook, slow cook, rice cooker, steamer and more.", highlights:["7-in-1 multi-cooker","Up to 70% faster","Smart programs","Dishwasher safe","14 safety mechanisms"] },
  ap4: { specs:"2 HP · 2.0 L · Self-clean",                description:"Vitamix 5200 blends whole fruits and vegetables into smooth perfection for hot soups, ice cream and smoothies.", highlights:["2 HP motor","Variable speed control","Hot soup capable","Self-cleaning","Aircraft-grade container"] },
  ap5: { specs:"Obstacle avoid · PrecisionVision · Wi-Fi",   description:"iRobot Roomba j7+ avoids objects like socks and cords, then auto-empties itself so you don't have to.", highlights:["PrecisionVision AI","Avoids pet waste","Auto-empty base","Smart mapping","Voice assistant ready"] },
  ap6: { specs:"1650 W · 15 bar · PID control",             description:"Breville Barista Express grinds fresh beans and extracts espresso with precise temperature control — all in one machine.", highlights:["Built-in grinder","PID temperature control","15-bar pump","Steam wand","Dose control grinding"] },
  m1:  { specs:"27 MP · HyperSmooth 6.0 · 5.3K",           description:"GoPro Hero 11 Black shoots stunning 5.3K video and 27MP photos with the best stabilisation ever in a GoPro.", highlights:["5.3K60 video","HyperSmooth 6.0","27MP photos","Waterproof 10m","Horizon Lock"] },
  m2:  { specs:"1/1.3-inch · 48 MP · 4K · 34 min",          description:"DJI Mini 3 Pro is an ultralight sub-249g drone with professional 4K/60fps video and true vertical shooting.", highlights:["Sub-249g weight","4K/60fps video","True vertical shooting","Obstacle avoidance","34-min flight time"] },
  m3:  { specs:"300 ppi · IPX8 · 3 months battery",         description:"Kindle Paperwhite has a glare-free display, adjustable warm light and weeks of battery life in an IPX8 waterproof design.", highlights:["6.8-inch 300ppi display","Adjustable warm light","IPX8 waterproof","10 weeks battery","USB-C charging"] },
  m4:  { specs:"1080p HDR · 2-way audio · Motion alerts",    description:"Ring Video Doorbell 3 features HD video, motion detection zones and Two-Way Talk so you always know who's at your door.", highlights:["1080p HD video","Two-Way Talk","Motion zones","Night vision","Alexa compatible"] },
  m5:  { specs:"Qualcomm XR2 · 6 GB RAM · 256 GB",          description:"Meta Quest 2 is an all-in-one VR headset — no PC needed — with 90Hz refresh and hundreds of VR titles.", highlights:["All-in-one VR","90Hz refresh rate","Touch controllers","Hand tracking","Hundreds of titles"] },
  m6:  { specs:"4K HDR · 110° FOV · Eye tracking",           description:"PlayStation VR2 delivers next-gen VR with eye tracking, haptic feedback and a 4K HDR 110-degree field of view.", highlights:["4K HDR display","110° field of view","Eye tracking","Haptic feedback","Adaptive triggers"] },
};

// ── API Config ─────────────────────────────────────────────────────────────
const API_BASE   = "https://www.backmarket.com/ws/";
const AUTH_TOKEN = "MTcwZmMyNWUyNjBjYTdlMDllZjg4YzpCTVQtY2IyN2ZkMDg5MmNlYzQ0OTE2ZTMxZjFlNzQ4ZDJkMzVkMjA4NGYzMw==";
const PAGE_SIZE  = 20;

// ── Category Configuration ─────────────────────────────────────────────────
export const CATEGORY_CONFIG: Record<string, {
  label: Record<Lang, string>; apiSlug: string;
  color: string; icon: string; bannerColor: string; bannerGradient: string;
  headline: Record<Lang, string>; subhead: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
}> = {
  "best-offers": {
    label:{ en:"Best Offers", am:"ምርጥ ቅናሾች" },
    apiSlug:"",
    color:"#d4ed54",
    icon:"✦",
    bannerColor:"#d4ed54",
    bannerGradient:"linear-gradient(135deg,#d4ed54 0%,#f6ffbe 100%)",
    headline:{ en:"Today only: top picks at lower prices.", am:"ዛሬ ብቻ፡ ምርጥ ምርቶች በዝቅተኛ ዋጋ።" },
    subhead:{ en:"Handpicked deals refreshed daily for the best value.", am:"በየቀኑ የሚዘምኑ የተመረጡ ቅናሾች።" },
    highlights:{ en:["Limited-time drops", "Top-rated devices", "Fast shipping"], am:["የጊዜ ገደብ ቅናሾች", "ከፍተኛ ደረጃ ምርቶች", "ፈጣን ማጓጓዣ"] },
  },
  "smartphone": {
    label:{ en:"Smartphones", am:"ስማርትፎኖች" },
    apiSlug:"smartphones",
    color:"#DBEAFE",
    icon:"📱",
    bannerColor:"#EFF6FF",
    bannerGradient:"linear-gradient(135deg,#DBEAFE 0%,#F0F9FF 100%)",
    headline:{ en:"Flagship phones, trusted condition grades.", am:"ፍላግሺፕ ስልኮች በታመነ የሁኔታ ደረጃ።" },
    subhead:{ en:"iPhone, Galaxy and Pixel models with real savings.", am:"iPhone፣ Galaxy እና Pixel በእውነተኛ ቅናሽ።" },
    highlights:{ en:["Battery-tested", "Unlocked options", "Warranty included"], am:["የባትሪ ሙከራ", "Unlocked አማራጮች", "ዋስትና ተካትቷል"] },
  },
  "laptop": {
    label:{ en:"Laptops", am:"ላፕቶፖች" },
    apiSlug:"laptops",
    color:"#EDE9FE",
    icon:"💻",
    bannerColor:"#F5F3FF",
    bannerGradient:"linear-gradient(135deg,#EDE9FE 0%,#F3E8FF 100%)",
    headline:{ en:"Performance machines for work and study.", am:"ለስራና ለትምህርት ኃይለኛ ላፕቶፖች።" },
    subhead:{ en:"MacBook, XPS and ThinkPad models with verified specs.", am:"MacBook፣ XPS እና ThinkPad በተረጋገጠ መረጃ።" },
    highlights:{ en:["SSD-ready", "Productivity picks", "Student-friendly"], am:["SSD ዝግጁ", "ለስራ ተስማሚ", "ለተማሪ ተስማሚ"] },
  },
  "tablet": {
    label:{ en:"Tablets", am:"ታብሌቶች" },
    apiSlug:"tablets",
    color:"#FEF3C7",
    icon:"📟",
    bannerColor:"#FFFBEB",
    bannerGradient:"linear-gradient(135deg,#FEF3C7 0%,#FFF7ED 100%)",
    headline:{ en:"Portable power for notes, art and streaming.", am:"ለማስታወሻ፣ ስዕል እና መዝናኛ ቀላል ኃይል።" },
    subhead:{ en:"Find iPad and Android tablets in excellent condition.", am:"iPad እና Android ታብሌቶች በጥሩ ሁኔታ ያግኙ።" },
    highlights:{ en:["Stylus-ready", "Large displays", "Family-friendly"], am:["Stylus ዝግጁ", "ትልቅ ስክሪን", "ለቤተሰብ ተስማሚ"] },
  },
  "console": {
    label:{ en:"Consoles", am:"ኮንሶሎች" },
    apiSlug:"video-game-consoles",
    color:"#DCFCE7",
    icon:"🎮",
    bannerColor:"#F0FDF4",
    bannerGradient:"linear-gradient(135deg,#DCFCE7 0%,#ECFEFF 100%)",
    headline:{ en:"Game-ready consoles with big savings.", am:"ለጨዋታ ዝግጁ ኮንሶሎች በትልቅ ቅናሽ።" },
    subhead:{ en:"PS5, Xbox and Nintendo options tested before listing.", am:"PS5፣ Xbox እና Nintendo ከሙከራ በኋላ ተዘርዝረዋል።" },
    highlights:{ en:["Low-latency picks", "Bundle deals", "Top community ratings"], am:["ፈጣን አፈጻጸም", "Bundle ቅናሾች", "ከፍተኛ ደረጃ"] },
  },
  "smartwatch": {
    label:{ en:"Smartwatches", am:"ስማርት ሰዓቶች" },
    apiSlug:"smartwatches",
    color:"#FEE2E2",
    icon:"⌚",
    bannerColor:"#FFF5F5",
    bannerGradient:"linear-gradient(135deg,#FEE2E2 0%,#FFE4E6 100%)",
    headline:{ en:"Track your day with premium wearable tech.", am:"ቀንዎን በምርጥ የሚለበስ ቴክ ይቆጣጠሩ።" },
    subhead:{ en:"Apple Watch, Galaxy Watch and fitness-first models.", am:"Apple Watch፣ Galaxy Watch እና የፊትነስ ሞዴሎች።" },
    highlights:{ en:["Health sensors", "All-day battery", "Water resistant"], am:["የጤና ሴንሰሮች", "ሙሉ ቀን ባትሪ", "ውሃ መቋቋም"] },
  },
  "audio": {
    label:{ en:"Audio", am:"ኦዲዮ" },
    apiSlug:"headphones",
    color:"#E0E7FF",
    icon:"🎧",
    bannerColor:"#F0F0FF",
    bannerGradient:"linear-gradient(135deg,#E0E7FF 0%,#EEF2FF 100%)",
    headline:{ en:"Hear every detail with premium sound gear.", am:"በምርጥ የድምፅ መሳሪያ ዝርዝሩን ያዳምጡ።" },
    subhead:{ en:"From ANC headphones to travel earbuds at better prices.", am:"ከANC ሄድፎኖች እስከ የጉዞ ኢየርባድስ በቅናሽ ዋጋ።" },
    highlights:{ en:["Noise cancellation", "Studio clarity", "Comfort fit"], am:["የድምፅ መቆጣጠሪያ", "ግልጽ ድምፅ", "ምቹ መልክ"] },
  },
  "appliances": {
    label:{ en:"Appliances", am:"ቤት መሳሪያዎች" },
    apiSlug:"home-appliances",
    color:"#D1FAE5",
    icon:"🏠",
    bannerColor:"#ECFDF5",
    bannerGradient:"linear-gradient(135deg,#D1FAE5 0%,#ECFEFF 100%)",
    headline:{ en:"Smarter home essentials at lower cost.", am:"ለቤት ጠቃሚ መሳሪያዎች በዝቅተኛ ዋጋ።" },
    subhead:{ en:"Kitchen, cleaning and comfort tools that still feel new.", am:"የኩሽና፣ የጽዳት እና የምቾት መሳሪያዎች።" },
    highlights:{ en:["Home-ready picks", "Energy-aware options", "Reliable condition"], am:["ለቤት ተስማሚ", "የኃይል ቆጣቢ", "የታመነ ሁኔታ"] },
  },
  "more": {
    label:{ en:"More Products", am:"ተጨማሪ ምርቶች" },
    apiSlug:"",
    color:"#F3F4F6",
    icon:"✦",
    bannerColor:"#F9FAFB",
    bannerGradient:"linear-gradient(135deg,#F3F4F6 0%,#E5E7EB 100%)",
    headline:{ en:"Discover extra tech beyond the main categories.", am:"ከዋና ምድቦች በላይ ተጨማሪ ቴክ ያግኙ።" },
    subhead:{ en:"Cameras, VR, smart home and fresh limited drops.", am:"ካሜራ፣ VR፣ ስማርት ሆም እና አዲስ ቅናሾች።" },
    highlights:{ en:["Curated extras", "Niche gadgets", "New arrivals weekly"], am:["የተመረጡ አማራጮች", "ልዩ መሳሪያዎች", "በየሳምንቱ አዲስ ምርቶች"] },
  },
};

// ── Translations ───────────────────────────────────────────────────────────
const CT = {
  en: {
    back:"Back to store", results:"results", noResults:"No products found",
    noResultsSub:"Try adjusting your filters or browse another category.",
    loading:"Loading products…", apiError:"Showing curated demo products",
    apiErrorSub:"Live data unavailable in this environment",
    liveData:"Live data from Back Market",
    filterTitle:"Filters", condition:"Condition", all:"All",
    priceRange:"Price range", sortBy:"Sort by", relevance:"Relevance",
    priceLow:"Price: Low to High", priceHigh:"Price: High to Low",
    topRated:"Top Rated", page:"Page", of:"of",
    addToCart:"Add to cart", inCart:"In cart", veryPopular:"Very popular",
    priceDrop:"Price drop", reviews:"reviews", save:"Save",
    clearFilters:"Clear filters", showing:"Showing",
    trust:["Grade-based quality","30-day returns","Free delivery","1-year warranty"],
  },
  am: {
    back:"ወደ ሱቅ ተመለስ", results:"ውጤቶች", noResults:"ምርቶች አልተገኙም",
    noResultsSub:"ፍልተሮቹን ያስተካክሉ ወይም ሌላ ምድብ ያስሱ።",
    loading:"ምርቶች እየተጫኑ ነው…", apiError:"የቅድሚያ ምርቶች ታዩ",
    apiErrorSub:"ቀጥታ ውሂብ በዚህ አካባቢ አይገኝም",
    liveData:"ቀጥታ ውሂብ ከ Back Market",
    filterTitle:"ፍልተሮች", condition:"ሁኔታ", all:"ሁሉም",
    priceRange:"የዋጋ ክልል", sortBy:"ደርደር", relevance:"ተዛምዶ",
    priceLow:"ዋጋ፡ ዝቅ ወደ ከፍ", priceHigh:"ዋጋ፡ ከፍ ወደ ዝቅ",
    topRated:"ከፍተኛ ደረጃ", page:"ገጽ", of:"ከ",
    addToCart:"ወደ ጋሪ ጨምር", inCart:"በጋሪ ውስጥ", veryPopular:"በጣም ታዋቂ",
    priceDrop:"ዋጋ ቅናሽ", reviews:"ግምገማዎች", save:"ቆጥብ",
    clearFilters:"ፍልተሮችን አጽዳ", showing:"እያሳየ",
    trust:["ደረጃ ላይ የተሞሰረተ ጥራት","30-ቀን መመለስ","ነፃ ማጓጓዣ","1-ዓመት ዋስትና"],
  },
} as const;

const ACCENT = "#d4ed54";

// ── Fallback mock data per category ───────────────────────────────────────
const FALLBACK: Record<string, CartProduct[]> = {
  "best-offers": [
    { id:"f1",  name:"iPhone 13 Pro",       price:"$419", priceNum:419, oldPrice:"$457", saved:"Save $38", condition:"Excellent", rating:4.4, reviews:30735, img:"https://images.unsplash.com/photo-1596112879316-362ac068f965?w=400&q=80" },
    { id:"f2",  name:"Galaxy S24",          price:"$355", priceNum:355, oldPrice:"$374", saved:"Save $19", condition:"Good",      rating:4.6, reviews:2744,  img:"https://images.unsplash.com/photo-1662561466246-296d8d096200?w=400&q=80" },
    { id:"f3",  name:"MacBook Pro (M1)",   price:"$609", priceNum:609, oldPrice:"$705", saved:"Save $96", condition:"Excellent", rating:4.4, reviews:11660, img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"f4",  name:"AirPods Pro (2nd)",  price:"$159", priceNum:159, oldPrice:"$199", saved:"Save $40", condition:"Good",      rating:4.5, reviews:8923,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"f5",  name:"iPad Air 5th Gen",   price:"$399", priceNum:399, oldPrice:"$459", saved:"Save $60", condition:"Excellent", rating:4.6, reviews:7890,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"f6",  name:"Dell XPS 13",        price:"$699", priceNum:699, oldPrice:"$799", saved:"Save $100",condition:"Excellent", rating:4.6, reviews:3400,  img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"f7",  name:"PlayStation 5",      price:"$389", priceNum:389, oldPrice:"$499", saved:"Save $110",condition:"Good",      rating:4.9, reviews:18700, img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"f8",  name:"Apple Watch SE",     price:"$189", priceNum:189, oldPrice:"$229", saved:"Save $40", condition:"Good",      rating:4.4, reviews:4560,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
  ],
  smartphone: [
    { id:"s1", name:"iPhone 15 Pro Max",   price:"$849", priceNum:849, oldPrice:"$999", saved:"Save $150",condition:"Excellent", rating:4.8, reviews:12300, img:"https://images.unsplash.com/photo-1689718107000-b461449ea0e3?w=400&q=80" },
    { id:"s2", name:"iPhone 14 Pro",       price:"$689", priceNum:689, oldPrice:"$749", saved:"Save $60", condition:"Excellent", rating:4.7, reviews:15234, img:"https://images.unsplash.com/photo-1596112879316-362ac068f965?w=400&q=80" },
    { id:"s3", name:"iPhone 13",           price:"$389", priceNum:389, oldPrice:"$429", saved:"Save $40", condition:"Good",      rating:4.5, reviews:22000, img:"https://images.unsplash.com/photo-1689718107000-b461449ea0e3?w=400&q=80" },
    { id:"s4", name:"iPhone 12",           price:"$249", priceNum:249, oldPrice:"$279", saved:"Save $30", condition:"Good",      rating:4.3, reviews:22100, img:"https://images.unsplash.com/photo-1596112879316-362ac068f965?w=400&q=80" },
    { id:"s5", name:"Galaxy S24 Ultra",    price:"$849", priceNum:849, oldPrice:"$999", saved:"Save $150",condition:"Excellent", rating:4.7, reviews:8900,  img:"https://images.unsplash.com/photo-1662561466246-296d8d096200?w=400&q=80" },
    { id:"s6", name:"Galaxy S24",          price:"$355", priceNum:355, oldPrice:"$374", saved:"Save $19", condition:"Good",      rating:4.6, reviews:2744,  img:"https://images.unsplash.com/photo-1662561466246-296d8d096200?w=400&q=80" },
    { id:"s7", name:"Galaxy S23",          price:"$449", priceNum:449, oldPrice:"$499", saved:"Save $50", condition:"Excellent", rating:4.5, reviews:9123,  img:"https://images.unsplash.com/photo-1662561466246-296d8d096200?w=400&q=80" },
    { id:"s8", name:"Pixel 8 Pro",         price:"$529", priceNum:529, oldPrice:"$599", saved:"Save $70", condition:"Excellent", rating:4.6, reviews:4200,  img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
  ],
  laptop: [
    { id:"l1", name:"MacBook Air M2",      price:"$799", priceNum:799, oldPrice:"$899", saved:"Save $100",condition:"Excellent", rating:4.8, reviews:5600,  img:"https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?w=400&q=80" },
    { id:"l2", name:'MacBook Pro 13" M2',  price:"$899", priceNum:899, oldPrice:"$999", saved:"Save $100",condition:"Good",      rating:4.5, reviews:3210,  img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"l3", name:"MacBook Pro M1",      price:"$609", priceNum:609, oldPrice:"$705", saved:"Save $96", condition:"Excellent", rating:4.4, reviews:11660, img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"l4", name:"Dell XPS 13",         price:"$699", priceNum:699, oldPrice:"$799", saved:"Save $100",condition:"Excellent", rating:4.6, reviews:3400,  img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"l5", name:"Dell XPS 15",         price:"$1099",priceNum:1099,oldPrice:"$1299",saved:"Save $200",condition:"Good",      rating:4.7, reviews:2100,  img:"https://images.unsplash.com/photo-1734778266303-e1b0bfef7c5b?w=400&q=80" },
    { id:"l6", name:"ThinkPad X1 Carbon",  price:"$649", priceNum:649, oldPrice:"$799", saved:"Save $150",condition:"Good",      rating:4.5, reviews:1800,  img:"https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?w=400&q=80" },
    { id:"l7", name:"HP Spectre x360",     price:"$749", priceNum:749, oldPrice:"$899", saved:"Save $150",condition:"Excellent", rating:4.6, reviews:2300,  img:"https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?w=400&q=80" },
    { id:"l8", name:"ASUS ZenBook 14",     price:"$449", priceNum:449, oldPrice:"$549", saved:"Save $100",condition:"Good",      rating:4.4, reviews:1500,  img:"https://images.unsplash.com/photo-1657724773520-50c5d9ddcdbc?w=400&q=80" },
  ],
  tablet: [
    { id:"t1", name:"iPad Pro 12.9\" M2",  price:"$799", priceNum:799, oldPrice:"$949", saved:"Save $150",condition:"Excellent", rating:4.8, reviews:6700,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"t2", name:"iPad Air 5th Gen",    price:"$399", priceNum:399, oldPrice:"$459", saved:"Save $60", condition:"Excellent", rating:4.6, reviews:7890,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"t3", name:"iPad Mini 6",         price:"$349", priceNum:349, oldPrice:"$399", saved:"Save $50", condition:"Good",      rating:4.5, reviews:4300,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"t4", name:"iPad 9th Gen",        price:"$229", priceNum:229, oldPrice:"$279", saved:"Save $50", condition:"Good",      rating:4.3, reviews:9100,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"t5", name:"Samsung Tab S9",      price:"$549", priceNum:549, oldPrice:"$649", saved:"Save $100",condition:"Excellent", rating:4.6, reviews:3200,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
    { id:"t6", name:"Samsung Tab S8",      price:"$399", priceNum:399, oldPrice:"$479", saved:"Save $80", condition:"Good",      rating:4.4, reviews:2800,  img:"https://images.unsplash.com/photo-1636614223954-db6a663293ef?w=400&q=80" },
  ],
  console: [
    { id:"c1", name:"PlayStation 5",       price:"$389", priceNum:389, oldPrice:"$499", saved:"Save $110",condition:"Good",      rating:4.9, reviews:18700, img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"c2", name:"Xbox Series X",       price:"$349", priceNum:349, oldPrice:"$499", saved:"Save $150",condition:"Good",      rating:4.8, reviews:12300, img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"c3", name:"Nintendo Switch OLED",price:"$249", priceNum:249, oldPrice:"$349", saved:"Save $100",condition:"Excellent", rating:4.7, reviews:8900,  img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"c4", name:"PS5 Digital Edition", price:"$329", priceNum:329, oldPrice:"$449", saved:"Save $120",condition:"Good",      rating:4.8, reviews:9200,  img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"c5", name:"Xbox Series S",       price:"$199", priceNum:199, oldPrice:"$299", saved:"Save $100",condition:"Good",      rating:4.6, reviews:7800,  img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
    { id:"c6", name:"Nintendo Switch",     price:"$199", priceNum:199, oldPrice:"$299", saved:"Save $100",condition:"Good",      rating:4.6, reviews:15000, img:"https://images.unsplash.com/photo-1713989901182-0bbd9a981cc0?w=400&q=80" },
  ],
  smartwatch: [
    { id:"w1", name:"Apple Watch Ultra 2", price:"$549", priceNum:549, oldPrice:"$799", saved:"Save $250",condition:"Excellent", rating:4.8, reviews:3100,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
    { id:"w2", name:"Apple Watch Series 9",price:"$299", priceNum:299, oldPrice:"$399", saved:"Save $100",condition:"Good",      rating:4.7, reviews:5400,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
    { id:"w3", name:"Apple Watch SE 2nd",  price:"$189", priceNum:189, oldPrice:"$229", saved:"Save $40", condition:"Good",      rating:4.4, reviews:4560,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
    { id:"w4", name:"Galaxy Watch 6",      price:"$199", priceNum:199, oldPrice:"$249", saved:"Save $50", condition:"Excellent", rating:4.5, reviews:2900,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
    { id:"w5", name:"Fitbit Sense 2",      price:"$149", priceNum:149, oldPrice:"$199", saved:"Save $50", condition:"Good",      rating:4.3, reviews:3800,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
    { id:"w6", name:"Garmin Forerunner",   price:"$229", priceNum:229, oldPrice:"$299", saved:"Save $70", condition:"Excellent", rating:4.6, reviews:2100,  img:"https://images.unsplash.com/photo-1758348844355-2ef28345979d?w=400&q=80" },
  ],
  audio: [
    { id:"a1", name:"AirPods Pro 2nd Gen", price:"$159", priceNum:159, oldPrice:"$199", saved:"Save $40", condition:"Good",      rating:4.5, reviews:8923,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"a2", name:"AirPods 3rd Gen",     price:"$99",  priceNum:99,  oldPrice:"$129", saved:"Save $30", condition:"Good",      rating:4.4, reviews:12300, img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"a3", name:"Sony WH-1000XM5",    price:"$199", priceNum:199, oldPrice:"$279", saved:"Save $80", condition:"Excellent", rating:4.7, reviews:6700,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"a4", name:"Bose QC45",          price:"$179", priceNum:179, oldPrice:"$239", saved:"Save $60", condition:"Good",      rating:4.5, reviews:4500,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"a5", name:"Samsung Galaxy Buds2",price:"$79",  priceNum:79,  oldPrice:"$109", saved:"Save $30", condition:"Excellent", rating:4.3, reviews:5200,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
    { id:"a6", name:"Jabra Evolve2 55",   price:"$249", priceNum:249, oldPrice:"$329", saved:"Save $80", condition:"Good",      rating:4.6, reviews:1800,  img:"https://images.unsplash.com/photo-1592335509190-ac997442fbef?w=400&q=80" },
  ],
  appliances: [
    { id:"ap1", name:"Dyson V15 Detect",  price:"$349", priceNum:349, oldPrice:"$499", saved:"Save $150",condition:"Excellent", rating:4.7, reviews:7200,  img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
    { id:"ap2", name:"Nespresso Vertuo",  price:"$89",  priceNum:89,  oldPrice:"$129", saved:"Save $40", condition:"Good",      rating:4.5, reviews:9800,  img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
    { id:"ap3", name:"Instant Pot Duo",   price:"$59",  priceNum:59,  oldPrice:"$99",  saved:"Save $40", condition:"Excellent", rating:4.6, reviews:15000, img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
    { id:"ap4", name:"Vitamix 5200",      price:"$299", priceNum:299, oldPrice:"$499", saved:"Save $200",condition:"Good",      rating:4.8, reviews:4100,  img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
    { id:"ap5", name:"iRobot Roomba j7",  price:"$299", priceNum:299, oldPrice:"$449", saved:"Save $150",condition:"Excellent", rating:4.6, reviews:6300,  img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
    { id:"ap6", name:"Breville Barista",  price:"$449", priceNum:449, oldPrice:"$699", saved:"Save $250",condition:"Good",      rating:4.7, reviews:3400,  img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
  ],
  more: [
    { id:"m1", name:"GoPro Hero 11",      price:"$249", priceNum:249, oldPrice:"$329", saved:"Save $80", condition:"Excellent", rating:4.6, reviews:5100,  img:"https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&q=80" },
    { id:"m2", name:"DJI Mini 3 Pro",     price:"$499", priceNum:499, oldPrice:"$699", saved:"Save $200",condition:"Good",      rating:4.7, reviews:2800,  img:"https://images.unsplash.com/photo-1508614999368-9260051292e5?w=400&q=80" },
    { id:"m3", name:"Kindle Paperwhite",  price:"$89",  priceNum:89,  oldPrice:"$139", saved:"Save $50", condition:"Excellent", rating:4.5, reviews:8700,  img:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80" },
    { id:"m4", name:"Ring Video Doorbell",price:"$99",  priceNum:99,  oldPrice:"$149", saved:"Save $50", condition:"Good",      rating:4.4, reviews:12300, img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { id:"m5", name:"Oculus Quest 2",     price:"$199", priceNum:199, oldPrice:"$299", saved:"Save $100",condition:"Good",      rating:4.6, reviews:9400,  img:"https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=400&q=80" },
    { id:"m6", name:"PlayStation VR2",    price:"$299", priceNum:299, oldPrice:"$549", saved:"Save $250",condition:"Excellent", rating:4.5, reviews:3100,  img:"https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=400&q=80" },
  ],
};

// ── Normalize Back Market API response ─────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeBMProduct(item: any, index: number): CartProduct {
  let priceNum = 0;
  if (typeof item.price === "number") priceNum = item.price;
  else if (typeof item.price === "object" && item.price?.amount) priceNum = parseFloat(item.price.amount);
  else if (typeof item.min_price === "number") priceNum = item.min_price;

  let oldPriceNum = Math.round(priceNum * 1.18);
  if (typeof item.original_price === "number") oldPriceNum = item.original_price;
  else if (typeof item.original_price === "object" && item.original_price?.amount) oldPriceNum = parseFloat(item.original_price.amount);

  let rating = 4.5;
  let reviews = 0;
  if (typeof item.rating === "number") { rating = item.rating; }
  else if (item.rating?.average) { rating = item.rating.average; reviews = item.rating.count || 0; }
  else if (item.rating?.score) { rating = item.rating.score; reviews = item.rating.count || 0; }
  if (!reviews) reviews = item.review_count || item.reviews_count || item.nb_reviews || 0;

  let img = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80";
  if (item.image_urls?.length) img = item.image_urls[0];
  else if (item.images?.length) img = item.images[0]?.url || item.images[0];
  else if (item.image) img = item.image;
  else if (item.thumbnail) img = item.thumbnail;

  const condition = item.grade_label || item.grade || item.condition || "Good";
  const saved = oldPriceNum > priceNum ? `Save $${Math.round(oldPriceNum - priceNum)}` : "";

  return {
    id: String(item.id || item.uuid || item.sku || index),
    name: item.title || item.name || item.product_title || "Product",
    price: `$${priceNum}`,
    priceNum,
    oldPrice: `$${oldPriceNum}`,
    saved,
    condition,
    rating: Math.min(5, Math.max(0, rating)),
    reviews,
    img,
  };
}

// ── Fetch from Back Market ─────────────────────────────────────────────────
async function fetchBMProducts(apiSlug: string, page: number, sort: string): Promise<{ products: CartProduct[]; total: number }> {
  const params = new URLSearchParams({ page_size: String(PAGE_SIZE), page: String(page) });
  if (apiSlug) params.set("category", apiSlug);
  if (sort === "price_asc")  params.set("ordering", "price");
  if (sort === "price_desc") params.set("ordering", "-price");
  if (sort === "top_rated")  params.set("ordering", "-rating");

  // NOTE: Direct browser fetch is blocked by CORS in sandbox/iframe environments.
  // In production, route this through a server-side proxy or Next.js API route:
  //   const url = `${API_BASE}catalog/listings/?${params.toString()}`;
  //   const res = await fetch(`/api/backmarket?${params.toString()}`, {
  //     headers: { Authorization: `Basic ${AUTH_TOKEN}`, Accept: "application/json" },
  //   });
  // For now, resolve immediately with an empty result to trigger the fallback.
  throw new Error("CORS: use a server-side proxy for Back Market API in production.");
}

// ── Skeleton card ──────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{ border:"1px solid #E5E7EB", borderRadius:12, background:"#fff", overflow:"hidden" }}>
      <div style={{ height:200, background:"linear-gradient(90deg,#F3F4F6 25%,#E5E7EB 50%,#F3F4F6 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite" }} />
      <div style={{ padding:"14px 16px" }}>
        {[100,70,85,50].map((w,i) => (
          <div key={i} style={{ height:12, width:`${w}%`, background:"linear-gradient(90deg,#F3F4F6 25%,#E5E7EB 50%,#F3F4F6 75%)", backgroundSize:"200% 100%", borderRadius:6, marginBottom:10, animation:"shimmer 1.4s infinite" }} />
        ))}
      </div>
    </div>
  );
}

// ── Product Detail Modal ─────────────────────────────────────────────────
function CatProductDetail({ product, onClose, onCart, cartItems, onWishlist, wishlistItems, lang }: {
  product: CartProduct | null; onClose: () => void;
  onCart: (id: string, p: CartProduct) => void; cartItems: Set<string>;
  onWishlist?: (id: string) => void; wishlistItems?: Set<string>; lang: Lang;
}) {
  const t = CT[lang];
  useEffect(() => {
    if (product) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [product]);
  if (!product) return null;
  const detail = DETAIL_DATA[product.id];
  const specs = product.specs ?? detail?.specs ?? "";
  const description = product.description ?? detail?.description ?? "";
  const highlights = product.highlights ?? detail?.highlights ?? [];
  const inCart = cartItems.has(product.id);
  const wishlisted = wishlistItems ? wishlistItems.has(product.id) : false;
  const discPct = product.priceNum < parseInt(product.oldPrice.replace("$",""))
    ? Math.round((1 - product.priceNum / parseInt(product.oldPrice.replace("$",""))) * 100) : 0;
  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.5)", zIndex:400, backdropFilter:"blur(4px)" }} />
      <div style={{ position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"min(860px,94vw)", maxHeight:"90vh", background:"#fff", borderRadius:20, zIndex:401, boxShadow:"0 32px 80px rgba(0,0,0,0.22)", overflow:"hidden", display:"flex", flexDirection:"column" }}>
        {/* Top bar */}
        <div style={{ padding:"14px 22px", borderBottom:"1px solid #E5E7EB", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:12, background:"#D1FAE5", color:"#065F46", borderRadius:100, padding:"3px 10px", fontWeight:600 }}>✓ Certified refurbished</span>
            <span style={{ fontSize:12, background:"#EDE9FE", color:"#5B21B6", borderRadius:100, padding:"3px 10px", fontWeight:600 }}>{product.condition}</span>
          </div>
          <button onClick={onClose} style={{ background:"#F3F4F6", border:"none", borderRadius:8, padding:8, cursor:"pointer", display:"flex" }}><X size={18}/></button>
        </div>
        {/* Body */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", flex:1, overflow:"hidden" }}>
          {/* Image */}
          <div style={{ background:"#F9FAFB", display:"flex", alignItems:"center", justifyContent:"center", padding:28 }}>
            <img src={product.img} alt={product.name}
              style={{ width:"100%", maxHeight:320, objectFit:"cover", borderRadius:14 }}
              onError={e=>{(e.currentTarget as HTMLImageElement).src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80";}} />
          </div>
          {/* Detail */}
          <div style={{ overflowY:"auto", padding:"28px 28px 24px" }}>
            {product.saved && (
              <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:10 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background:"#10B981" }}/>
                <span style={{ fontSize:12, color:"#10B981", fontWeight:600 }}>{t.priceDrop}</span>
              </div>
            )}
            <h2 style={{ fontSize:22, fontWeight:800, color:"#111827", letterSpacing:"-0.5px", marginBottom:4 }}>{product.name}</h2>
            {specs && <p style={{ fontSize:12.5, color:"#6B7280", marginBottom:12 }}>{specs}</p>}
            {/* Stars */}
            <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:16 }}>
              <div style={{ display:"flex", gap:1 }}>
                {Array.from({length:5},(_,i)=>(
                  <Star key={i} size={13}
                    fill={i<Math.floor(product.rating)||(i===Math.floor(product.rating)&&product.rating%1>=0.5)?"#F59E0B":"none"}
                    color={i<Math.floor(product.rating)||(i===Math.floor(product.rating)&&product.rating%1>=0.5)?"#F59E0B":"#D1D5DB"} />
                ))}
              </div>
              <span style={{ fontSize:12.5, color:"#4B5563" }}>{product.rating} · {product.reviews.toLocaleString()} {t.reviews}</span>
            </div>
            {/* Price */}
            <div style={{ marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
                <span style={{ fontSize:28, fontWeight:900, color:"#111827" }}>{product.price}</span>
                <span style={{ fontSize:14, color:"#9CA3AF", textDecoration:"line-through" }}>{product.oldPrice}</span>
              </div>
              {product.saved && <div style={{ fontSize:13, color:"#10B981", fontWeight:600, marginTop:2 }}>{product.saved}</div>}
            </div>
            {/* Description */}
            {description && <p style={{ fontSize:13.5, color:"#374151", lineHeight:1.7, marginBottom:18 }}>{description}</p>}
            {/* Key Features */}
            {highlights.length > 0 && (
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:10 }}>Key Features</div>
                <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                  {highlights.map((h,i) => (
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:10, fontSize:13.5, color:"#374151" }}>
                      <div style={{ width:20, height:20, borderRadius:"50%", background:ACCENT, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <Check size={11} color="#111827" strokeWidth={3}/>
                      </div>
                      {h}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Trust badges */}
            <div style={{ background:"#F9FAFB", borderRadius:12, padding:"14px 16px", marginBottom:20, display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {([{icon:Shield,text:"30-day return guarantee"},{icon:Truck,text:"Fast free delivery"},{icon:Award,text:"1-year warranty included"},{icon:RefreshCw,text:"Certified quality"}] as const).map(({icon:Icon,text})=>(
                <div key={text} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12, color:"#374151" }}>
                  <Icon size={13} color="#10B981"/>{text}
                </div>
              ))}
            </div>
            {/* Action buttons */}
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>onCart(product.id,product)}
                style={{ flex:1, background:inCart?ACCENT:"#111827", color:inCart?"#111827":"#fff", border:"none", borderRadius:10, padding:"12px 0", fontSize:14.5, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                {inCart?<><Check size={15}/> In cart</>:<><Plus size={15}/> {t.addToCart}</>}
              </button>
              <button onClick={()=>onWishlist&&onWishlist(product.id)}
                style={{ width:46, height:46, borderRadius:10, border:"1.5px solid #E5E7EB", background:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Heart size={18} fill={wishlisted?"#EF4444":"none"} color={wishlisted?"#EF4444":"#9CA3AF"}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Product Card ───────────────────────────────────────────────────────────
function CatProductCard({ product, onCart, cartItems, lang, wishlistItems, onWishlist, onView }: {
  product: CartProduct; onCart:(id:string, p:CartProduct)=>void; cartItems:Set<string>; lang:Lang;
  wishlistItems?: Set<string>; onWishlist?: (id: string) => void; onView?: (p: CartProduct) => void;
}) {
  const wishlisted = wishlistItems ? wishlistItems.has(product.id) : false;
  const inCart = cartItems.has(product.id);
  const t = CT[lang];
  const discPct = product.priceNum < parseInt(product.oldPrice.replace("$",""))
    ? Math.round((1 - product.priceNum / parseInt(product.oldPrice.replace("$",""))) * 100) : 0;

  return (
    <div style={{ border:"1px solid #E5E7EB", borderRadius:12, background:"#fff", overflow:"hidden", position:"relative", transition:"box-shadow 0.2s,transform 0.2s", cursor:"pointer" }}
      onClick={()=>onView&&onView(product)}
      onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.boxShadow="0 8px 24px rgba(0,0,0,0.1)";(e.currentTarget as HTMLElement).style.transform="translateY(-2px)";}}
      onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.boxShadow="none";(e.currentTarget as HTMLElement).style.transform="translateY(0)";}}>
      {/* Badges */}
      {discPct >= 15 && (
        <div style={{ position:"absolute", top:10, left:10, background:"#EF4444", color:"#fff", fontSize:10.5, fontWeight:700, borderRadius:6, padding:"3px 8px", zIndex:2 }}>-{discPct}%</div>
      )}
      <button onClick={e=>{e.stopPropagation(); onWishlist ? onWishlist(product.id) : undefined;}}
        style={{ position:"absolute", top:10, right:10, background:"rgba(255,255,255,0.9)", border:"1px solid #E5E7EB", borderRadius:"50%", width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", zIndex:2 }}>
        <Heart size={14} fill={wishlisted?"#EF4444":"none"} color={wishlisted?"#EF4444":"#9CA3AF"} />
      </button>
      {/* Image */}
      <div style={{ height:200, background:"#F9FAFB", overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <img src={product.img} alt={product.name}
          style={{ width:"100%", height:"100%", objectFit:"cover" }}
          onError={e=>{(e.currentTarget as HTMLImageElement).src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80";}} />
      </div>
      <div style={{ padding:"14px 16px" }}>
        {product.saved && (
          <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:7 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"#10B981" }} />
            <span style={{ fontSize:11.5, color:"#10B981", fontWeight:600 }}>{t.priceDrop}</span>
          </div>
        )}
        <div style={{ fontSize:14, fontWeight:700, color:"#111827", marginBottom:3, lineHeight:1.3 }}>{product.name}</div>
        <div style={{ display:"inline-block", fontSize:10.5, background:"#F3F4F6", borderRadius:4, padding:"2px 7px", color:"#6B7280", marginBottom:8, fontWeight:500 }}>{product.condition}</div>
        {/* Stars */}
        <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:10 }}>
          <div style={{ display:"flex", gap:1 }}>
            {Array.from({length:5},(_,i)=>(
              <Star key={i} size={11}
                fill={i<Math.floor(product.rating)||(i===Math.floor(product.rating)&&product.rating%1>=0.5)?"#F59E0B":"none"}
                color={i<Math.floor(product.rating)||(i===Math.floor(product.rating)&&product.rating%1>=0.5)?"#F59E0B":"#D1D5DB"} />
            ))}
          </div>
          <span style={{ fontSize:11.5, color:"#4B5563" }}>{product.rating} · {product.reviews.toLocaleString()} {t.reviews}</span>
        </div>
        {/* Price */}
        <div style={{ marginBottom:12 }}>
          <div style={{ display:"flex", alignItems:"baseline", gap:6 }}>
            <span style={{ fontSize:19, fontWeight:800, color:"#111827" }}>{product.price}</span>
            <span style={{ fontSize:12, color:"#9CA3AF", textDecoration:"line-through" }}>{product.oldPrice}</span>
          </div>
          {product.saved && <div style={{ fontSize:12, color:"#10B981", fontWeight:600 }}>{product.saved}</div>}
        </div>
        <button onClick={e=>{e.stopPropagation();onCart(product.id, product);}}
          style={{ width:"100%", background:inCart?ACCENT:"#fff", border:`1.5px solid ${inCart?ACCENT:"#111827"}`, borderRadius:8, padding:"9px 0", fontSize:13.5, fontWeight:600, color:"#111827", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6, transition:"all 0.15s" }}
          onMouseEnter={e=>{if(!inCart)(e.currentTarget as HTMLElement).style.background="#F3F4F6";}}
          onMouseLeave={e=>{if(!inCart)(e.currentTarget as HTMLElement).style.background="#fff";}}>
          {inCart ? <><Check size={14}/> {t.inCart}</> : <><Plus size={14}/> {t.addToCart}</>}
        </button>
      </div>
    </div>
  );
}

// ── Main CategoryPage ──────────────────────────────────────────────────────
interface CategoryPageProps {
  category: string;
  lang: Lang;
  cartItems: Set<string>;
  onCart: (id: string, product: CartProduct) => void;
  onBack: () => void;
  wishlistItems?: Set<string>;
  onWishlist?: (id: string) => void;
}

export function CategoryPage({ category, lang, cartItems, onCart, onBack, wishlistItems, onWishlist }: CategoryPageProps) {
  const t = CT[lang];
  const cfg = CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG["more"];

  const [products, setProducts]   = useState<CartProduct[]>([]);
  const [total, setTotal]         = useState(0);
  const [loading, setLoading]     = useState(true);
  const [isLive, setIsLive]       = useState(false);
  const [page, setPage]           = useState(1);
  const [sort, setSort]           = useState("relevance");
  const [condFilter, setCondFilter] = useState("all");
  const [maxPrice, setMaxPrice]   = useState(2000);
  const [sortOpen, setSortOpen]   = useState(false);
  const [condOpen, setCondOpen]   = useState(false);
  const [selProduct, setSelProduct] = useState<CartProduct | null>(null);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchBMProducts(cfg.apiSlug, page, sort);
      if (res.products.length > 0) {
        setProducts(res.products);
        setTotal(res.total);
        setIsLive(true);
      } else {
        throw new Error("empty");
      }
    } catch {
      // Fallback to curated mock data
      const fallback = FALLBACK[category] ?? FALLBACK["more"];
      setProducts(fallback);
      setTotal(fallback.length);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  }, [category, cfg.apiSlug, page, sort]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  // Client-side filter
  const displayed = products.filter(p => {
    const condOk = condFilter === "all" || p.condition.toLowerCase().includes(condFilter.toLowerCase());
    const priceOk = p.priceNum <= maxPrice;
    return condOk && priceOk;
  });

  const sortOptions = [
    { id:"relevance",  label:t.relevance },
    { id:"price_asc",  label:t.priceLow },
    { id:"price_desc", label:t.priceHigh },
    { id:"top_rated",  label:t.topRated },
  ];
  const conditions = ["all","Excellent","Good","Fair"];

  return (
    <div style={{ background:"#fff", minHeight:"100vh" }}>

      {/* ── Category Banner ────────────────────────────────────────────── */}
      <div style={{ background:cfg.bannerGradient, borderBottom:"1px solid #E5E7EB", padding:"28px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <button onClick={onBack}
            style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.6)", border:"1px solid rgba(0,0,0,0.08)", borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:13.5, fontWeight:500, color:"#374151", marginBottom:20, backdropFilter:"blur(4px)" }}>
            <ArrowLeft size={14}/> {t.back}
          </button>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:16 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
                <div style={{ fontSize:28 }}>{cfg.icon}</div>
                <h1 style={{ fontSize:28, fontWeight:900, color:"#111827", letterSpacing:"-0.5px" }}>{cfg.label[lang]}</h1>
              </div>
              <div style={{ fontSize:20, fontWeight:800, color:"#111827", marginBottom:6, maxWidth:680 }}>
                {cfg.headline[lang]}
              </div>
              <div style={{ fontSize:14, color:"#4B5563", marginBottom:10, maxWidth:700, lineHeight:1.45 }}>
                {cfg.subhead[lang]}
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:8 }}>
                {cfg.highlights[lang].map((item, idx) => (
                  <span key={`${category}-hl-${idx}`} style={{ fontSize:11.5, color:"#1F2937", background:"rgba(255,255,255,0.65)", border:"1px solid rgba(0,0,0,0.08)", borderRadius:100, padding:"4px 10px", fontWeight:600 }}>
                    {item}
                  </span>
                ))}
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                {isLive ? (
                  <div style={{ display:"flex", alignItems:"center", gap:6, background:"#D1FAE5", borderRadius:100, padding:"4px 12px", fontSize:12, fontWeight:600, color:"#065F46" }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:"#10B981", animation:"pulse 2s infinite" }}/>
                    {t.liveData}
                  </div>
                ) : (
                  <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.6)", borderRadius:100, padding:"4px 12px", fontSize:12, fontWeight:500, color:"#6B7280" }}>
                    <Wifi size={11}/> {t.apiError}
                  </div>
                )}
                {!loading && (
                  <span style={{ fontSize:12.5, color:"#6B7280" }}>{t.showing} {displayed.length} {t.results}</span>
                )}
              </div>
            </div>
            {/* Trust badges */}
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              {([Shield, Truck, Award, RefreshCw] as const).map((Icon, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11.5, color:"#374151", fontWeight:500 }}>
                  <Icon size={13} color="#10B981"/> {t.trust[i]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"32px 24px", display:"grid", gridTemplateColumns:"220px 1fr", gap:32, alignItems:"start" }}>

        {/* ── Filter Sidebar ─────────────────────────────────────────── */}
        <div style={{ position:"sticky", top:90 }}>
          <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:14, padding:"20px", marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
              <div style={{ display:"flex", alignItems:"center", gap:7, fontSize:14, fontWeight:700, color:"#111827" }}>
                <SlidersHorizontal size={15}/> {t.filterTitle}
              </div>
              <button onClick={()=>{setCondFilter("all");setMaxPrice(2000);}} style={{ fontSize:11.5, color:"#6366F1", background:"none", border:"none", cursor:"pointer", fontWeight:600 }}>
                {t.clearFilters}
              </button>
            </div>

            {/* Condition filter */}
            <div style={{ marginBottom:20 }}>
              <button onClick={()=>setCondOpen(!condOpen)}
                style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", background:"none", border:"none", cursor:"pointer", fontSize:12.5, fontWeight:700, color:"#374151", padding:"0 0 10px 0" }}>
                {t.condition} <ChevronDown size={13} style={{ transform:condOpen?"rotate(180deg)":"none", transition:"0.2s" }}/>
              </button>
              {conditions.map(c => (
                <label key={c} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:"#374151", marginBottom:8, cursor:"pointer" }}>
                  <input type="radio" name="cond" checked={condFilter===c} onChange={()=>setCondFilter(c)} style={{ accentColor:"#111827" }}/>
                  <span style={{ fontWeight:condFilter===c?600:400 }}>{c==="all"?t.all:c}</span>
                </label>
              ))}
            </div>

            {/* Price filter */}
            <div>
              <div style={{ fontSize:12.5, fontWeight:700, color:"#374151", marginBottom:10 }}>{t.priceRange}</div>
              <input type="range" min={0} max={2000} step={50} value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}
                style={{ width:"100%", accentColor:"#111827" }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#6B7280", marginTop:4 }}>
                <span>$0</span><span style={{ fontWeight:600, color:"#111827" }}>${maxPrice}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Product Grid ───────────────────────────────────────────── */}
        <div>
          {/* Sort bar */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
            <span style={{ fontSize:14, color:"#6B7280" }}>
              {!loading && `${displayed.length} ${t.results}`}
            </span>
            {/* Sort dropdown */}
            <div style={{ position:"relative" }}>
              <button onClick={()=>setSortOpen(!sortOpen)}
                style={{ display:"flex", alignItems:"center", gap:8, background:"#fff", border:"1.5px solid #E5E7EB", borderRadius:9, padding:"9px 14px", fontSize:13.5, fontWeight:500, color:"#374151", cursor:"pointer" }}>
                {t.sortBy}: <span style={{ fontWeight:600, color:"#111827" }}>{sortOptions.find(s=>s.id===sort)?.label}</span>
                <ChevronDown size={13}/>
              </button>
              {sortOpen && (
                <div style={{ position:"absolute", right:0, top:"calc(100% + 6px)", background:"#fff", border:"1px solid #E5E7EB", borderRadius:10, boxShadow:"0 8px 24px rgba(0,0,0,0.12)", overflow:"hidden", zIndex:50, minWidth:200 }}>
                  {sortOptions.map(o => (
                    <button key={o.id} onClick={()=>{setSort(o.id);setSortOpen(false);setPage(1);}}
                      style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", padding:"11px 16px", background:sort===o.id?ACCENT:"#fff", border:"none", cursor:"pointer", fontSize:13.5, fontWeight:sort===o.id?700:400, color:"#111827", textAlign:"left" }}
                      onMouseEnter={e=>{if(sort!==o.id)(e.currentTarget.style.background="#F9FAFB");}}
                      onMouseLeave={e=>{if(sort!==o.id)(e.currentTarget.style.background="#fff");}}>
                      {o.label}
                      {sort===o.id && <Check size={13} strokeWidth={3}/>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* API error notice */}
          {!isLive && !loading && (
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 16px", background:"#FEF9C3", borderRadius:10, marginBottom:20, border:"1px solid #FDE68A" }}>
              <AlertCircle size={15} color="#92400E"/>
              <div>
                <span style={{ fontSize:13, fontWeight:600, color:"#92400E" }}>{t.apiError} — </span>
                <span style={{ fontSize:13, color:"#92400E" }}>{t.apiErrorSub}</span>
              </div>
            </div>
          )}

          {/* Grid */}
          {loading ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
              {Array.from({length:8}).map((_,i)=><SkeletonCard key={i}/>)}
            </div>
          ) : displayed.length === 0 ? (
            <div style={{ textAlign:"center", padding:"80px 20px" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>🔍</div>
              <h3 style={{ fontSize:20, fontWeight:700, color:"#111827", marginBottom:8 }}>{t.noResults}</h3>
              <p style={{ fontSize:14, color:"#6B7280" }}>{t.noResultsSub}</p>
              <button onClick={()=>{setCondFilter("all");setMaxPrice(2000);}} style={{ marginTop:16, background:"#111827", color:"#fff", border:"none", borderRadius:9, padding:"11px 24px", fontSize:14, fontWeight:600, cursor:"pointer" }}>{t.clearFilters}</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
              {displayed.map(p=>(
                <CatProductCard key={p.id} product={p} onCart={onCart} cartItems={cartItems} lang={lang} wishlistItems={wishlistItems} onWishlist={onWishlist} onView={setSelProduct}/>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginTop:40 }}>
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                style={{ width:36, height:36, borderRadius:"50%", border:"1.5px solid #E5E7EB", background:"#fff", cursor:page===1?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", opacity:page===1?0.4:1 }}>
                <ChevronLeft size={16}/>
              </button>
              {Array.from({length:Math.min(7, totalPages)}, (_, i) => {
                const p = i + Math.max(1, page - 3);
                if (p > totalPages) return null;
                return (
                  <button key={p} onClick={()=>setPage(p)}
                    style={{ width:36, height:36, borderRadius:"50%", border:`1.5px solid ${p===page?"#111827":"#E5E7EB"}`, background:p===page?"#111827":"#fff", color:p===page?"#fff":"#374151", cursor:"pointer", fontSize:14, fontWeight:p===page?700:400 }}>
                    {p}
                  </button>
                );
              })}
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                style={{ width:36, height:36, borderRadius:"50%", border:"1.5px solid #E5E7EB", background:"#fff", cursor:page===totalPages?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", opacity:page===totalPages?0.4:1 }}>
                <ChevronRight size={16}/>
              </button>
              <span style={{ fontSize:13, color:"#6B7280", marginLeft:8 }}>{t.page} {page} {t.of} {totalPages}</span>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
      `}</style>

      <CatProductDetail
        product={selProduct}
        onClose={()=>setSelProduct(null)}
        onCart={onCart}
        cartItems={cartItems}
        onWishlist={onWishlist}
        wishlistItems={wishlistItems}
        lang={lang}
      />
    </div>
  );
}