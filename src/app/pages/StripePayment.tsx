import { useState, useEffect, useRef } from "react";
import { Lock, CheckCircle, AlertCircle, Loader } from "lucide-react";

type Lang = "en" | "am";

interface StripePaymentProps {
  amount: number;
  lang: Lang;
  onSuccess: () => void;
  onBack: () => void;
}

// ── Card brand detection ────────────────────────────────────────────────────
function detectBrand(num: string): "visa" | "mastercard" | "amex" | "discover" | "unknown" {
  const n = num.replace(/\s/g, "");
  if (/^4/.test(n))              return "visa";
  if (/^5[1-5]|^2[2-7]/.test(n)) return "mastercard";
  if (/^3[47]/.test(n))          return "amex";
  if (/^6(?:011|5)/.test(n))     return "discover";
  return "unknown";
}

// ── Format card number ──────────────────────────────────────────────────────
function fmtCard(raw: string, isAmex: boolean): string {
  const d = raw.replace(/\D/g, "");
  if (isAmex) {
    const p = [d.slice(0,4), d.slice(4,10), d.slice(10,15)].filter(Boolean);
    return p.join(" ");
  }
  const chunks = [];
  for (let i = 0; i < d.length && i < 16; i += 4) chunks.push(d.slice(i, i+4));
  return chunks.join(" ");
}

function fmtExpiry(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 4);
  if (d.length >= 3) return `${d.slice(0,2)}/${d.slice(2)}`;
  return d;
}

// ── Card brand SVG logos ───────────────────────────────────────────────────
function CardLogo({ brand, size = 32 }: { brand: string; size?: number }) {
  if (brand === "visa") return (
    <svg width={size} height={size * 0.65} viewBox="0 0 48 30" fill="none">
      <rect width="48" height="30" rx="4" fill="#1A1F71"/>
      <text x="5" y="22" fontFamily="Arial" fontWeight="700" fontSize="14" fill="#fff">VISA</text>
    </svg>
  );
  if (brand === "mastercard") return (
    <svg width={size} height={size * 0.65} viewBox="0 0 48 30" fill="none">
      <rect width="48" height="30" rx="4" fill="#252525"/>
      <circle cx="18" cy="15" r="9" fill="#EB001B"/>
      <circle cx="30" cy="15" r="9" fill="#F79E1B"/>
      <path d="M24 8.4a9 9 0 010 13.2A9 9 0 0124 8.4z" fill="#FF5F00"/>
    </svg>
  );
  if (brand === "amex") return (
    <svg width={size} height={size * 0.65} viewBox="0 0 48 30" fill="none">
      <rect width="48" height="30" rx="4" fill="#2E77BC"/>
      <text x="4" y="19" fontFamily="Arial" fontWeight="800" fontSize="9" fill="#fff">AMERICAN</text>
      <text x="4" y="27" fontFamily="Arial" fontWeight="800" fontSize="9" fill="#fff">EXPRESS</text>
    </svg>
  );
  if (brand === "discover") return (
    <svg width={size} height={size * 0.65} viewBox="0 0 48 30" fill="none">
      <rect width="48" height="30" rx="4" fill="#fff" stroke="#E5E7EB"/>
      <circle cx="34" cy="15" r="9" fill="#F76F20"/>
      <text x="4" y="19" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#231F20">DISCOVER</text>
    </svg>
  );
  return null;
}

// ── Stripe wordmark ────────────────────────────────────────────────────────
function StripeLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.42} viewBox="0 0 60 25" fill="none">
      <path d="M27.3 8.8c0-1.5 1.2-2.1 3.2-2.1 2.9 0 6.5.9 9.4 2.4V3.4C37.1 1.3 34.3.4 30.5.4c-6.4 0-10.7 3.4-10.7 9 0 8.8 12.1 7.4 12.1 11.2 0 1.8-1.5 2.3-3.7 2.3-3.2 0-7.3-1.3-10.5-3.1v5.8c3.6 1.5 7.2 2.2 10.5 2.2 6.6 0 11.2-3.3 11.2-8.9-.1-9.5-12.1-7.8-12.1-10.1z" fill="#635BFF"/>
      <text x="2" y="18" fontFamily="Arial" fontWeight="800" fontSize="11" fill="#635BFF">stripe</text>
    </svg>
  );
}

const T: Record<Lang, Record<string, string>> = {
  en: {
    title:"Payment",
    card:"Card",
    googlePay:"Google Pay",
    applePay:"Apple Pay",
    cardNumber:"Card number",
    cardName:"Cardholder name",
    expiry:"Expiry",
    cvc:"CVC",
    pay:"Pay",
    processing:"Processing…",
    success:"Payment successful!",
    error:"Card declined. Try a different card.",
    secure:"Your payment is encrypted and secure",
    poweredBy:"Powered by",
    testCard:"Test card: 4242 4242 4242 4242",
    namePlaceholder:"Name on card",
    expiryPlaceholder:"MM/YY",
    cvcPlaceholder:"123",
    back:"Back",
    or:"or pay with card",
    save:"Save card for future purchases",
    billing:"Billing address same as shipping",
  },
  am: {
    title:"ክፍያ",
    card:"ካርድ",
    googlePay:"ጉግል ፔይ",
    applePay:"አፕል ፔይ",
    cardNumber:"የካርድ ቁጥር",
    cardName:"የካርድ ባለቤት ስም",
    expiry:"የሚያልቅበት",
    cvc:"CVC",
    pay:"ክፈል",
    processing:"እየተሰራ ነው…",
    success:"ክፍያ ተሳካ!",
    error:"ካርድ ተቀባይነት አልነበረም። ሌላ ካርድ ሞክሩ።",
    secure:"ክፍያዎ ተጠብቆ ምስጠራ ተደርጓል",
    poweredBy:"አቅርቦት ፣",
    testCard:"የሙከራ ካርድ: 4242 4242 4242 4242",
    namePlaceholder:"በካርዱ ላይ ያለ ስም",
    expiryPlaceholder:"MM/YY",
    cvcPlaceholder:"123",
    back:"ተመለስ",
    or:"ወይም ካርድ ይጠቀሙ",
    save:"ካርዱን ለወደፊቱ ግዢዎች ያስቀምጡ",
    billing:"የደረሰኝ አድራሻ ከመላኪያ ጋር ተመሳሳይ",
  },
};

export function StripePayment({ amount, lang, onSuccess, onBack }: StripePaymentProps) {
  const t = T[lang];
  const [method, setMethod] = useState<"card"|"google"|"apple">("card");
  const [cardNum, setCardNum]     = useState("");
  const [cardName, setCardName]   = useState("");
  const [expiry, setExpiry]       = useState("");
  const [cvc, setCvc]             = useState("");
  const [saveCard, setSaveCard]   = useState(false);
  const [billing, setBilling]     = useState(true);
  const [focused, setFocused]     = useState<string|null>(null);
  const [errors, setErrors]       = useState<Record<string,string>>({});
  const [status, setStatus]       = useState<"idle"|"processing"|"success"|"error">("idle");
  const [flipped, setFlipped]     = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const brand   = detectBrand(cardNum);
  const isAmex  = brand === "amex";
  const maxCvc  = isAmex ? 4 : 3;
  const maxCard = isAmex ? 17 : 19; // including spaces

  const validate = () => {
    const e: Record<string,string> = {};
    const raw = cardNum.replace(/\s/g,"");
    if (raw.length < (isAmex ? 15 : 16)) e.cardNum = lang==="am" ? "ትክክለኛ ቁጥር አስገቡ" : "Enter a valid card number";
    if (!cardName.trim()) e.cardName = lang==="am" ? "ስም ያስፈልጋል" : "Name is required";
    const [mm, yy] = expiry.split("/");
    if (!mm || !yy || parseInt(mm) > 12 || parseInt(mm) < 1) e.expiry = lang==="am" ? "ትክክለኛ ቀን አስገቡ" : "Enter valid expiry";
    if (cvc.length < maxCvc) e.cvc = lang==="am" ? "ትክክለኛ CVC" : "Enter valid CVC";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = () => {
    if (method !== "card") {
      setStatus("processing");
      timerRef.current = setTimeout(() => { setStatus("success"); setTimeout(onSuccess, 1000); }, 2000);
      return;
    }
    if (!validate()) return;
    setStatus("processing");
    timerRef.current = setTimeout(() => {
      // Simulate: test card 4242... succeeds, anything else fails
      const raw = cardNum.replace(/\s/g,"");
      if (raw === "4242424242424242" || raw === "5555555555554444") {
        setStatus("success");
        setTimeout(onSuccess, 900);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    }, 2200);
  };

  // ── Card preview ──────────────────────────────────────────────────────────
  const maskedNum = cardNum
    ? cardNum.padEnd(isAmex ? 17 : 19, "·").slice(0, isAmex ? 17 : 19)
    : (isAmex ? "···· ······ ·····" : "···· ···· ···· ····");

  const inputStyle = (field: string) => ({
    width:"100%", border:`1.5px solid ${focused===field?"#635BFF":errors[field]?"#EF4444":"#E5E7EB"}`,
    borderRadius:8, padding:"11px 13px", fontSize:14, color:"#111827", outline:"none",
    boxSizing:"border-box" as const, background:"#fff",
    boxShadow: focused===field ? "0 0 0 3px rgba(99,91,255,0.12)" : "none",
    transition:"border-color 0.15s, box-shadow 0.15s",
  });

  const labelStyle = { display:"block" as const, fontSize:12, fontWeight:600, color:"#374151", marginBottom:5 };

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

      {/* ── Stripe header ───────────────────────────────────────────────── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingBottom:16, borderBottom:"1px solid #F3F4F6" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:28, height:28, background:"#635BFF", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Lock size={13} color="#fff"/>
          </div>
          <span style={{ fontSize:15, fontWeight:700, color:"#111827" }}>{t.title}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"#9CA3AF" }}>
          {t.poweredBy} <StripeLogo size={36}/>
        </div>
      </div>

      {/* ── Method tabs ─────────────────────────────────────────────────── */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
        {([
          { id:"google" as const, label: t.googlePay, icon:"🇬 G Pay" },
          { id:"apple"  as const, label: t.applePay,  icon:"🍎 Pay" },
          { id:"card"   as const, label: t.card,       icon:"💳" },
        ]).map(m => (
          <button key={m.id} onClick={()=>setMethod(m.id)}
            style={{ padding:"10px 8px", border:`2px solid ${method===m.id?"#635BFF":"#E5E7EB"}`, borderRadius:10, background:method===m.id?"#F5F3FF":"#fff", cursor:"pointer", fontSize:12.5, fontWeight:600, color:method===m.id?"#635BFF":"#374151", display:"flex", alignItems:"center", justifyContent:"center", gap:5, transition:"all 0.15s" }}>
            {m.icon}
          </button>
        ))}
      </div>

      {/* ── Google / Apple Pay placeholder ──────────────────────────────── */}
      {method !== "card" && (
        <div style={{ textAlign:"center", padding:"32px 20px", background:"#F9FAFB", borderRadius:12, border:"1.5px dashed #E5E7EB" }}>
          <div style={{ fontSize:40, marginBottom:10 }}>{method==="google"?"G":"🍎"}</div>
          <div style={{ fontSize:14, fontWeight:600, color:"#111827", marginBottom:4 }}>
            {method==="google" ? t.googlePay : t.applePay}
          </div>
          <div style={{ fontSize:12.5, color:"#6B7280" }}>
            {lang==="am" ? "ቀጥ ያለ ክፍያ" : "One-tap secure payment"}
          </div>
        </div>
      )}

      {/* ── or divider ──────────────────────────────────────────────────── */}
      {method !== "card" && (
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ flex:1, height:1, background:"#E5E7EB" }}/>
          <span style={{ fontSize:12, color:"#9CA3AF" }}>{t.or}</span>
          <div style={{ flex:1, height:1, background:"#E5E7EB" }}/>
        </div>
      )}

      {/* ── Card preview (mini animated card) ──────────────────────────── */}
      {(method === "card" || method !== "card") && (
        <div style={{ perspective:1000 }}>
          <div style={{ position:"relative", height:100, transition:"transform 0.6s", transformStyle:"preserve-3d", transform:flipped?"rotateY(180deg)":"rotateY(0)" }}>
            {/* Front */}
            <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", background:"linear-gradient(135deg,#635BFF 0%,#4F46E5 100%)", borderRadius:14, padding:"16px 20px", display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ width:36, height:28, background:"rgba(255,255,255,0.3)", borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ width:22, height:16, background:"linear-gradient(135deg,#FFD700,#FFA500)", borderRadius:2 }}/>
                </div>
                {brand !== "unknown" && <CardLogo brand={brand} size={38}/>}
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:"rgba(255,255,255,0.9)", letterSpacing:2, fontFamily:"monospace" }}>
                  {maskedNum}
                </div>
                <div style={{ display:"flex", gap:20, marginTop:6 }}>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)" }}>{cardName || (lang==="am"?"ስም":"FULL NAME")}</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)" }}>{expiry || "MM/YY"}</div>
                </div>
              </div>
            </div>
            {/* Back */}
            <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", transform:"rotateY(180deg)", background:"linear-gradient(135deg,#374151 0%,#1F2937 100%)", borderRadius:14, overflow:"hidden" }}>
              <div style={{ height:28, background:"#111827", marginTop:20 }}/>
              <div style={{ padding:"10px 16px", textAlign:"right" }}>
                <div style={{ background:"#fff", borderRadius:4, padding:"4px 10px", fontSize:12, fontWeight:700, color:"#111827", display:"inline-block", letterSpacing:2 }}>
                  {cvc || "•••"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Card Form ───────────────────────────────────────────────────── */}
      {method === "card" && (
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

          {/* Card number */}
          <div>
            <label style={labelStyle}>{t.cardNumber}</label>
            <div style={{ position:"relative" }}>
              <input
                value={cardNum}
                onChange={e => setCardNum(fmtCard(e.target.value, isAmex))}
                onFocus={()=>setFocused("cardNum")}
                onBlur={()=>setFocused(null)}
                maxLength={maxCard}
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                style={{ ...inputStyle("cardNum"), paddingRight:brand!=="unknown"?52:13 }}
              />
              {brand !== "unknown" && (
                <div style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)" }}>
                  <CardLogo brand={brand} size={32}/>
                </div>
              )}
            </div>
            {errors.cardNum && <div style={{ fontSize:11.5, color:"#EF4444", marginTop:4 }}>{errors.cardNum}</div>}
            <div style={{ fontSize:11, color:"#9CA3AF", marginTop:5 }}>💡 {t.testCard}</div>
          </div>

          {/* Name */}
          <div>
            <label style={labelStyle}>{t.cardName}</label>
            <input value={cardName} onChange={e=>setCardName(e.target.value)} placeholder={t.namePlaceholder}
              onFocus={()=>setFocused("cardName")} onBlur={()=>setFocused(null)}
              style={inputStyle("cardName")}/>
            {errors.cardName && <div style={{ fontSize:11.5, color:"#EF4444", marginTop:4 }}>{errors.cardName}</div>}
          </div>

          {/* Expiry + CVC */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={labelStyle}>{t.expiry}</label>
              <input value={expiry} onChange={e=>setExpiry(fmtExpiry(e.target.value))} placeholder="MM/YY"
                inputMode="numeric" maxLength={5}
                onFocus={()=>setFocused("expiry")} onBlur={()=>setFocused(null)}
                style={inputStyle("expiry")}/>
              {errors.expiry && <div style={{ fontSize:11.5, color:"#EF4444", marginTop:4 }}>{errors.expiry}</div>}
            </div>
            <div>
              <label style={labelStyle}>{t.cvc}</label>
              <input value={cvc}
                onChange={e=>setCvc(e.target.value.replace(/\D/g,"").slice(0, maxCvc))}
                placeholder={t.cvcPlaceholder} inputMode="numeric" maxLength={maxCvc}
                onFocus={()=>{setFocused("cvc");setFlipped(true);}}
                onBlur={()=>{setFocused(null);setFlipped(false);}}
                style={inputStyle("cvc")}/>
              {errors.cvc && <div style={{ fontSize:11.5, color:"#EF4444", marginTop:4 }}>{errors.cvc}</div>}
            </div>
          </div>

          {/* Options */}
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {[
              { val:saveCard, setter:setSaveCard, label:t.save },
              { val:billing,  setter:setBilling,  label:t.billing },
            ].map(({val, setter, label}) => (
              <label key={label} style={{ display:"flex", alignItems:"center", gap:8, fontSize:12.5, color:"#374151", cursor:"pointer" }}>
                <input type="checkbox" checked={val} onChange={e=>setter(e.target.checked)} style={{ accentColor:"#635BFF", width:14, height:14 }}/>
                {label}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* ── Status messages ──────────────────────────────────────────────── */}
      {status === "error" && (
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", background:"#FEF2F2", borderRadius:9, border:"1px solid #FECACA" }}>
          <AlertCircle size={14} color="#EF4444"/>
          <span style={{ fontSize:13, color:"#991B1B" }}>{t.error}</span>
        </div>
      )}
      {status === "success" && (
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", background:"#ECFDF5", borderRadius:9, border:"1px solid #A7F3D0" }}>
          <CheckCircle size={14} color="#10B981"/>
          <span style={{ fontSize:13, color:"#065F46", fontWeight:600 }}>{t.success}</span>
        </div>
      )}

      {/* ── Pay button ──────────────────────────────────────────────────── */}
      <button onClick={handlePay} disabled={status==="processing"||status==="success"}
        style={{ width:"100%", background:status==="success"?"#10B981":"#635BFF", border:"none", borderRadius:10, padding:"14px", fontSize:15, fontWeight:700, color:"#fff", cursor:status==="processing"?"wait":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, transition:"background 0.2s", opacity:status==="processing"?0.85:1 }}>
        {status === "processing" ? (
          <><Loader size={16} style={{ animation:"spin 1s linear infinite" }}/> {t.processing}</>
        ) : status === "success" ? (
          <><CheckCircle size={16}/> {t.success}</>
        ) : (
          <><Lock size={14}/> {t.pay} ${amount}</>
        )}
      </button>

      {/* ── Secure notice + card logos ──────────────────────────────────── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
        <Lock size={11} color="#9CA3AF"/>
        <span style={{ fontSize:11.5, color:"#9CA3AF" }}>{t.secure}</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
        <CardLogo brand="visa"       size={34}/>
        <CardLogo brand="mastercard" size={34}/>
        <CardLogo brand="amex"       size={34}/>
        <CardLogo brand="discover"   size={34}/>
      </div>

      {/* Back */}
      <button onClick={onBack}
        style={{ background:"none", border:"none", color:"#6B7280", fontSize:13, cursor:"pointer", padding:"4px 0", textDecoration:"underline" }}>
        ← {t.back}
      </button>

      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}