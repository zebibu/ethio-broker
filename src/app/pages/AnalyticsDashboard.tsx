import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  ArrowLeft, TrendingUp, ShoppingBag, Users, DollarSign,
  ArrowUpRight, ArrowDownRight, BarChart2, Package, Star,
} from "lucide-react";

type Lang = "en" | "am";

const ACCENT = "#d4ed54";
const COLORS = ["#6366F1","#10B981","#F59E0B","#EF4444","#8B5CF6","#06B6D4","#F97316","#84CC16"];

// ── Mock data ──────────────────────────────────────────────────────────────
const MONTHLY_REVENUE = [
  { month:"Jan", revenue:42800, orders:198, customers:143 },
  { month:"Feb", revenue:38500, orders:176, customers:127 },
  { month:"Mar", revenue:51200, orders:241, customers:189 },
  { month:"Apr", revenue:47900, orders:219, customers:162 },
  { month:"May", revenue:63400, orders:298, customers:211 },
  { month:"Jun", revenue:71800, orders:334, customers:248 },
  { month:"Jul", revenue:68200, orders:316, customers:234 },
  { month:"Aug", revenue:74500, orders:351, customers:263 },
  { month:"Sep", revenue:82100, orders:388, customers:291 },
  { month:"Oct", revenue:79600, orders:372, customers:278 },
  { month:"Nov", revenue:94300, orders:441, customers:329 },
  { month:"Dec", revenue:108700, orders:512, customers:384 },
];

const CATEGORY_SALES = [
  { name:"Smartphone", sales:38400, units:192 },
  { name:"Laptop",     sales:52100, units:87  },
  { name:"Tablet",     sales:21800, units:109 },
  { name:"Console",    sales:18600, units:93  },
  { name:"Audio",      sales:12400, units:207 },
  { name:"Smartwatch", sales:9800,  units:82  },
  { name:"Appliances", sales:7200,  units:48  },
];

const DEVICE_SHARE = [
  { name:"Smartphone", value:38 },
  { name:"Laptop",     value:26 },
  { name:"Tablet",     value:14 },
  { name:"Console",    value:10 },
  { name:"Audio",      value:8  },
  { name:"Other",      value:4  },
];

const TOP_PRODUCTS = [
  { name:"iPhone 14 Pro",     revenue:28400, units:47, rating:4.7, trend:+12 },
  { name:"MacBook Air M2",    revenue:23100, units:29, rating:4.8, trend:+8  },
  { name:"Galaxy S24 Ultra",  revenue:19800, units:26, rating:4.7, trend:+15 },
  { name:"AirPods Pro 2nd",   revenue:11200, units:71, rating:4.5, trend:-3  },
  { name:"iPad Pro 12.9\"",   revenue:10700, units:14, rating:4.8, trend:+6  },
];

const RECENT_TXN = [
  { id:"TRV-8821", customer:"Selam T.",   product:"iPhone 14 Pro",    amount:689,  status:"paid",    date:"Mar 15" },
  { id:"TRV-8820", customer:"Abebe M.",   product:"MacBook Air M2",   amount:799,  status:"paid",    date:"Mar 15" },
  { id:"TRV-8819", customer:"Yonas K.",   product:"Galaxy S24",       amount:355,  status:"shipped", date:"Mar 14" },
  { id:"TRV-8818", customer:"Mekdes G.",  product:"AirPods Pro 2nd",  amount:159,  status:"paid",    date:"Mar 14" },
  { id:"TRV-8817", customer:"Daniel A.",  product:"iPad Air 5th Gen", amount:399,  status:"pending", date:"Mar 13" },
  { id:"TRV-8816", customer:"Tigist B.",  product:"Apple Watch SE",   amount:189,  status:"paid",    date:"Mar 13" },
  { id:"TRV-8815", customer:"Henok F.",   product:"Dell XPS 13",      amount:699,  status:"refund",  date:"Mar 12" },
];

const KPIS = [
  { label:{ en:"Total Revenue",    am:"ጠቅላላ ገቢ"   }, value:"$823K",  change:+18.4, icon:DollarSign, color:"#6366F1", bg:"#EEF2FF" },
  { label:{ en:"Total Orders",     am:"ጠቅላላ ትዕዛዞች" }, value:"3,826",  change:+12.1, icon:ShoppingBag, color:"#10B981", bg:"#ECFDF5" },
  { label:{ en:"Active Customers", am:"ንቁ ደንበኞች"  }, value:"2,841",  change:+9.3,  icon:Users,       color:"#F59E0B", bg:"#FFFBEB" },
  { label:{ en:"Avg Order Value",  am:" አማካይ ዋጋ"  }, value:"$215",   change:+5.7,  icon:TrendingUp,  color:"#EF4444", bg:"#FEF2F2" },
];

// ── Tooltip ────────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#fff", border:"1px solid #E5E7EB", borderRadius:10, padding:"10px 14px", boxShadow:"0 4px 16px rgba(0,0,0,0.1)" }}>
      <div style={{ fontSize:12, fontWeight:700, color:"#111827", marginBottom:6 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ fontSize:12, color:p.color, display:"flex", gap:8, alignItems:"center" }}>
          <span style={{ width:8, height:8, borderRadius:"50%", background:p.color, display:"inline-block" }}/>
          <span style={{ color:"#6B7280" }}>{p.name}:</span>
          <span style={{ fontWeight:700, color:"#111827" }}>
            {p.name === "revenue" ? `$${p.value.toLocaleString()}` : p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Status badge ───────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    paid:    { bg:"#DCFCE7", color:"#166534", label:"Paid"    },
    shipped: { bg:"#DBEAFE", color:"#1E40AF", label:"Shipped" },
    pending: { bg:"#FEF9C3", color:"#854D0E", label:"Pending" },
    refund:  { bg:"#FEE2E2", color:"#991B1B", label:"Refund"  },
  };
  const s = map[status] ?? map.pending;
  return (
    <span style={{ background:s.bg, color:s.color, fontSize:11, fontWeight:600, borderRadius:100, padding:"3px 9px" }}>
      {s.label}
    </span>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export function AnalyticsDashboard({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const [activeMetric, setActiveMetric] = useState<"revenue"|"orders"|"customers">("revenue");
  const [chartTab, setChartTab] = useState<"revenue"|"category"|"share">("revenue");

  return (
    <div style={{ background:"#F9FAFB", minHeight:"100vh" }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div style={{ background:"#111827", padding:"18px 32px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <button onClick={onBack}
            style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:8, padding:"7px 14px", color:"#fff", fontSize:13, fontWeight:500, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
            <ArrowLeft size={13}/> {lang === "am" ? "ወደ ሱቅ" : "Back to Store"}
          </button>
          <div style={{ width:1, height:28, background:"rgba(255,255,255,0.15)" }}/>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:32, height:32, background:ACCENT, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <BarChart2 size={17} color="#111827"/>
            </div>
            <div>
              <div style={{ color:"#fff", fontWeight:800, fontSize:15, lineHeight:1.2 }}>
                {lang === "am" ? "የሽያጭ ትንታኔ" : "Sales Analytics"}
              </div>
              <div style={{ color:"rgba(255,255,255,0.5)", fontSize:11 }}>TechRevive · {lang === "am" ? "የፋይናንስ ዳሽቦርድ" : "Financial Dashboard"}</div>
            </div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:8, padding:"6px 14px", fontSize:12, color:"rgba(255,255,255,0.7)" }}>
            {lang === "am" ? "ጥር 1 – ታህሳስ 31, 2025" : "Jan 1 – Dec 31, 2025"}
          </div>
          <div style={{ background:ACCENT, borderRadius:8, padding:"6px 14px", fontSize:12, fontWeight:700, color:"#111827" }}>Live</div>
        </div>
      </div>

      <div style={{ maxWidth:1320, margin:"0 auto", padding:"28px 24px" }}>

        {/* ── KPI Cards ──────────────────────────────────────────────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
          {KPIS.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} style={{ background:"#fff", borderRadius:14, padding:"20px 22px", border:"1px solid #E5E7EB", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
                  <div style={{ width:40, height:40, borderRadius:10, background:kpi.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon size={18} color={kpi.color}/>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, fontWeight:600, color:kpi.change >= 0 ? "#10B981" : "#EF4444" }}>
                    {kpi.change >= 0 ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>}
                    {Math.abs(kpi.change)}%
                  </div>
                </div>
                <div style={{ fontSize:26, fontWeight:900, color:"#111827", letterSpacing:"-0.5px" }}>{kpi.value}</div>
                <div style={{ fontSize:12.5, color:"#6B7280", marginTop:4 }}>{kpi.label[lang]}</div>
              </div>
            );
          })}
        </div>

        {/* ── Charts Row ─────────────────────────────────────────────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:16, marginBottom:24 }}>

          {/* Left: Main Chart */}
          <div style={{ background:"#fff", borderRadius:14, padding:"22px", border:"1px solid #E5E7EB", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#111827" }}>
                {lang === "am" ? "የወር ትንታኔ" : "Monthly Overview"}
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {(["revenue","category","share"] as const).map(tab => (
                  <button key={tab} onClick={()=>setChartTab(tab)}
                    style={{ padding:"5px 12px", borderRadius:7, border:"1.5px solid #E5E7EB", background:chartTab===tab?"#111827":"#fff", color:chartTab===tab?"#fff":"#6B7280", fontSize:12, fontWeight:600, cursor:"pointer" }}>
                    {tab === "revenue" ? (lang==="am"?"ገቢ":"Revenue") : tab === "category" ? (lang==="am"?"ምድቦች":"By Category") : (lang==="am"?"ድርሻ":"Market Share")}
                  </button>
                ))}
              </div>
            </div>

            {chartTab === "revenue" && (
              <>
                <div style={{ display:"flex", gap:16, marginBottom:16 }}>
                  {(["revenue","orders","customers"] as const).map(m => (
                    <button key={m} onClick={()=>setActiveMetric(m)}
                      style={{ padding:"4px 11px", borderRadius:100, border:`1.5px solid ${activeMetric===m?"#111827":"#E5E7EB"}`, background:activeMetric===m?ACCENT:"transparent", color:"#111827", fontSize:12, fontWeight:activeMetric===m?700:400, cursor:"pointer" }}>
                      {m === "revenue" ? (lang==="am"?"ገቢ":"Revenue") : m === "orders" ? (lang==="am"?"ትዕዛዞች":"Orders") : (lang==="am"?"ደንበኞች":"Customers")}
                    </button>
                  ))}
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={MONTHLY_REVENUE} margin={{ top:4, right:4, left:0, bottom:0 }}>
                    <defs>
                      <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#6366F1" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
                    <XAxis dataKey="month" tick={{ fontSize:11, fill:"#9CA3AF" }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fontSize:11, fill:"#9CA3AF" }} axisLine={false} tickLine={false}
                      tickFormatter={v => activeMetric==="revenue" ? `$${(v/1000).toFixed(0)}K` : v.toString()}/>
                    <Tooltip content={<CustomTooltip/>}/>
                    <Area type="monotone" dataKey={activeMetric} stroke="#6366F1" strokeWidth={2.5}
                      fill="url(#colorMetric)" dot={false} activeDot={{ r:5, fill:"#6366F1" }}/>
                  </AreaChart>
                </ResponsiveContainer>
              </>
            )}

            {chartTab === "category" && (
              <ResponsiveContainer width="100%" height={290}>
                <BarChart data={CATEGORY_SALES} margin={{ top:4, right:4, left:0, bottom:0 }} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false}/>
                  <XAxis dataKey="name" tick={{ fontSize:11, fill:"#9CA3AF" }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fontSize:11, fill:"#9CA3AF" }} axisLine={false} tickLine={false}
                    tickFormatter={v => `$${(v/1000).toFixed(0)}K`}/>
                  <Tooltip content={<CustomTooltip/>}/>
                  <Bar dataKey="sales" name="revenue" radius={[6,6,0,0]}>
                    {CATEGORY_SALES.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}

            {chartTab === "share" && (
              <div style={{ display:"flex", alignItems:"center", gap:24 }}>
                <ResponsiveContainer width={240} height={260}>
                  <PieChart>
                    <Pie data={DEVICE_SHARE} dataKey="value" cx="50%" cy="50%" innerRadius={60} outerRadius={110} paddingAngle={3}>
                      {DEVICE_SHARE.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
                    </Pie>
                    <Tooltip formatter={(v: any) => [`${v}%`, ""]}/>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ flex:1 }}>
                  {DEVICE_SHARE.map((d, i) => (
                    <div key={d.name} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                      <div style={{ width:10, height:10, borderRadius:2, background:COLORS[i % COLORS.length], flexShrink:0 }}/>
                      <span style={{ flex:1, fontSize:13, color:"#374151" }}>{d.name}</span>
                      <div style={{ width:120, height:6, background:"#F3F4F6", borderRadius:3, overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${d.value * 2.5}%`, background:COLORS[i % COLORS.length], borderRadius:3 }}/>
                      </div>
                      <span style={{ fontSize:12, fontWeight:700, color:"#111827", width:32, textAlign:"right" }}>{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Top Products */}
          <div style={{ background:"#fff", borderRadius:14, padding:"22px", border:"1px solid #E5E7EB", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize:15, fontWeight:700, color:"#111827", marginBottom:18, display:"flex", alignItems:"center", gap:7 }}>
              <Star size={15} color="#F59E0B" fill="#F59E0B"/>
              {lang === "am" ? "ምርጥ ምርቶች" : "Top Products"}
            </div>
            {TOP_PRODUCTS.map((p, i) => (
              <div key={p.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 0", borderBottom: i < TOP_PRODUCTS.length - 1 ? "1px solid #F3F4F6" : "none" }}>
                <div style={{ width:28, height:28, borderRadius:8, background:i===0?ACCENT:i===1?"#EDE9FE":i===2?"#DCFCE7":"#F3F4F6", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#111827", flexShrink:0 }}>
                  {i+1}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12.5, fontWeight:600, color:"#111827", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize:11, color:"#9CA3AF", marginTop:1 }}>{p.units} {lang==="am"?"ክፍሎች":"units"} · ⭐{p.rating}</div>
                </div>
                <div style={{ textAlign:"right", flexShrink:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:"#111827" }}>${p.revenue.toLocaleString()}</div>
                  <div style={{ fontSize:11, fontWeight:600, color:p.trend>=0?"#10B981":"#EF4444" }}>
                    {p.trend>=0?"+":""}{p.trend}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Second Row: Category bar + Recent transactions ──────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:16 }}>

          {/* Recent Transactions */}
          <div style={{ background:"#fff", borderRadius:14, padding:"22px", border:"1px solid #E5E7EB", boxShadow:"0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#111827", display:"flex", alignItems:"center", gap:7 }}>
                <Package size={15} color="#6366F1"/>
                {lang === "am" ? "የቅርብ ጊዜ ግብይቶች" : "Recent Transactions"}
              </div>
              <div style={{ fontSize:12, color:"#6366F1", fontWeight:600, cursor:"pointer" }}>
                {lang === "am" ? "ሁሉንም ይመልከቱ" : "View all"}
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ borderBottom:"2px solid #F3F4F6" }}>
                    {["Order ID","Customer","Product","Amount","Status","Date"].map(h => (
                      <th key={h} style={{ padding:"8px 12px", textAlign:"left", fontSize:11, fontWeight:700, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.5px", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RECENT_TXN.map((tx, i) => (
                    <tr key={tx.id} style={{ borderBottom:"1px solid #F9FAFB", background:i%2===0?"#fff":"#FAFAFA" }}>
                      <td style={{ padding:"12px 12px", fontSize:12.5, fontWeight:600, color:"#6366F1" }}>{tx.id}</td>
                      <td style={{ padding:"12px 12px", fontSize:13, color:"#374151", fontWeight:500 }}>{tx.customer}</td>
                      <td style={{ padding:"12px 12px", fontSize:13, color:"#374151" }}>{tx.product}</td>
                      <td style={{ padding:"12px 12px", fontSize:13, fontWeight:700, color:"#111827" }}>${tx.amount}</td>
                      <td style={{ padding:"12px 12px" }}><StatusBadge status={tx.status}/></td>
                      <td style={{ padding:"12px 12px", fontSize:12, color:"#9CA3AF" }}>{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
