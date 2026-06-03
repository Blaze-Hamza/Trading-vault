import { useState, useEffect, useRef } from "react";
import {
  Shield, BarChart2, Users, Pin, DollarSign, Activity, Zap,
  Plus, X, Minus, TrendingUp, Download, Send, RefreshCw,
  CheckCircle2, AlertTriangle, Star, Lock, BookOpen,
  Search, Filter, Eye, ChevronDown, ChevronUp, MoreHorizontal,
  Bell, Globe, Calendar, Percent, ArrowUpDown, Camera
} from "lucide-react";
import { supabase } from "./lib/supabase";

const PAIRS_LIST = ["XAUUSD","EURUSD","GBPUSD","NAS100","BTCUSDT","ETHUSD","GBPJPY","XAGUSD","US30","USDCAD"];
const DIRS       = ["BULLISH","BEARISH","NEUTRAL","WAIT"];
const MODELS     = ["London Open Sweep","Silver Bullet","HTF OB + LTF FVG","Judas Swing PO3","IFVG Retest","Breaker Block","Liquidity Sweep + MSS","OTE Entry","Dealing Range IRL→ERL","Asian Range Hunt"];
const DC         = { BULLISH:"#00E87A", BEARISH:"#F87171", NEUTRAL:"#F5C842", WAIT:"#A78BFA" };

// ─── SHARED MICRO-COMPONENTS ──────────────────────────────────────────────────

function StatCard({ label, value, sub, color, accent }) {
  return (
    <div style={{ background:"var(--s1)", border:"1px solid var(--b1)", borderRadius:"12px", padding:"18px 20px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, right:0, height:"2px", background:`linear-gradient(to right,${color},${color}44)` }} />
      <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", color:"var(--dim)", letterSpacing:".25em", marginBottom:"10px" }}>{label}</div>
      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(24px,4vw,36px)", color, letterSpacing:".04em", marginBottom:"4px", lineHeight:1 }}>{value}</div>
      {sub && <div style={{ fontSize:"11px", color:"var(--dim)" }}>{sub}</div>}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", color:"var(--dim)", letterSpacing:".25em", marginBottom:"14px" }}>
      {children}
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{ background:"var(--s1)", border:"1px solid var(--b1)", borderRadius:"12px", padding:"20px", ...style }}>
      {children}
    </div>
  );
}

function Badge({ tier }) {
  if (tier === "VAULT") return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:"4px", background:"linear-gradient(135deg,rgba(245,200,66,0.18),rgba(251,146,60,0.1))", border:"1px solid rgba(245,200,66,0.45)", color:"#F5C842", borderRadius:"20px", padding:"2px 9px", fontSize:"9px", fontWeight:700, fontFamily:"'Share Tech Mono',monospace", letterSpacing:".05em" }}>
      <Star size={9} fill="currentColor" strokeWidth={0} /> VAULT
    </span>
  );
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:"4px", background:"rgba(56,189,248,0.1)", border:"1px solid rgba(56,189,248,0.3)", color:"#38BDF8", borderRadius:"20px", padding:"2px 9px", fontSize:"9px", fontWeight:700, fontFamily:"'Share Tech Mono',monospace", letterSpacing:".05em" }}>
      FREE
    </span>
  );
}

function StatusPill({ status }) {
  const c = status === "completed" ? "#00E87A" : status === "failed" ? "#F87171" : "#F5C842";
  return (
    <span style={{ display:"inline-flex", alignItems:"center", padding:"2px 9px", borderRadius:"20px", fontSize:"9px", fontWeight:600, fontFamily:"'Share Tech Mono',monospace", letterSpacing:".06em", background:`${c}12`, color:c, border:`1px solid ${c}30` }}>
      {status?.toUpperCase() || "PENDING"}
    </span>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────


// ─── BIAS POST FORM ───────────────────────────────────────────────────────────
// Defined OUTSIDE AdminDashboard so its reference is stable across re-renders.
// This prevents inputs from losing focus when parent state changes.
function BiasPostForm({ form, setForm, onPost, posting }) {
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleChartFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => set("chart_image", ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ background:"var(--s2)", borderRadius:"10px", padding:"18px", marginBottom:"20px", border:"1px solid rgba(56,189,248,0.2)", animation:"slideDown .22s ease" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:"8px", marginBottom:"10px" }}>
        {[
          { l:"DATE",     k:"date",    t:"date" },
          { l:"PAIR",     k:"pair",    t:"sel", o:PAIRS_LIST },
          { l:"HTF BIAS", k:"htf",     t:"sel", o:DIRS },
          { l:"SESSION",  k:"session", t:"sel", o:["London","NY AM","Both","London + NY"] },
          { l:"MODEL",    k:"model",   t:"sel", o:MODELS },
        ].map(f => (
          <div key={f.k}>
            <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"4px" }}>{f.l}</div>
            {f.t === "sel"
              ? <select value={form[f.k]} onChange={e => set(f.k, e.target.value)} className="inp" style={{ padding:"8px 10px", fontSize:"12px" }}>
                  {f.o.map(o => <option key={o}>{o}</option>)}
                </select>
              : <input type={f.t} value={form[f.k]} onChange={e => set(f.k, e.target.value)} className="inp" style={{ padding:"8px 10px", fontSize:"12px" }} />}
          </div>
        ))}
      </div>
      <div style={{ marginBottom:"8px" }}>
        <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"4px" }}>KEY LEVELS</div>
        <input value={form.key_levels} onChange={e => set("key_levels", e.target.value)} placeholder="BSL at 2685, SSL at 2650, FVG 2660–2665..." className="inp" />
      </div>
      <div style={{ marginBottom:"8px" }}>
        <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"4px" }}>ANALYSIS NOTES</div>
        <textarea value={form.bias_notes} onChange={e => set("bias_notes", e.target.value)} rows={3} className="inp" style={{ resize:"vertical" }} placeholder="HTF structure, draw on liquidity, ICT model..." />
      </div>
      <div style={{ marginBottom:"14px" }}>
        <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"6px" }}>
          CHART SCREENSHOT <span style={{ opacity:.4 }}>— OPTIONAL</span>
        </div>
        <label htmlFor="adm-bias-img" style={{ display:"flex", alignItems:"center", gap:"8px", padding:"9px 14px", border:`1px dashed ${form.chart_image ? "rgba(56,189,248,0.45)" : "var(--b2)"}`, borderRadius:"8px", cursor:"pointer", fontSize:"12px", color:"var(--mid)", background:"rgba(255,255,255,0.01)", transition:"border-color .18s" }}>
          <Camera size={15} strokeWidth={1.8} />
          <span>{form.chart_image ? "Chart attached — click to replace" : "Attach chart image (JPG / PNG)"}</span>
        </label>
        <input id="adm-bias-img" type="file" accept="image/*" onChange={handleChartFile} style={{ display:"none" }} />
        {form.chart_image && (
          <div style={{ marginTop:"8px", position:"relative" }}>
            <img src={form.chart_image} alt="Chart preview" style={{ width:"100%", maxHeight:"180px", objectFit:"cover", borderRadius:"7px", border:"1px solid var(--b1)", display:"block" }} />
            <button onClick={() => set("chart_image", "")} style={{ position:"absolute", top:"6px", right:"6px", background:"rgba(7,7,15,0.85)", border:"1px solid rgba(255,255,255,0.12)", color:"var(--muted)", borderRadius:"5px", padding:"3px 8px", cursor:"pointer", fontSize:"10px" }}>✕ Remove</button>
          </div>
        )}
      </div>
      <button className="btn-b" onClick={onPost} disabled={posting} style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", padding:"13px", fontSize:"12px", opacity:posting?0.6:1 }}>
        {posting ? "POSTING..." : "POST BIAS → LIVE FOR ALL VAULT MEMBERS"}
      </button>
    </div>
  );
}

// ─── SOTD POST FORM ───────────────────────────────────────────────────────────
// Also defined OUTSIDE AdminDashboard for stable identity.
function SotdPostForm({ form, setForm, onPost, posting }) {
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleChartFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => set("chart_image", ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ background:"var(--s2)", borderRadius:"10px", padding:"18px", border:"1px solid rgba(0,232,122,0.2)", animation:"slideDown .22s ease" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:"8px", marginBottom:"10px" }}>
        {[
          { l:"DATE",       k:"date",    t:"date" },
          { l:"PAIR",       k:"pair",    t:"sel", o:["XAUUSD","EURUSD","GBPUSD","NAS100","BTCUSDT","XAGUSD","US30"] },
          { l:"SETUP",      k:"setup",   t:"sel", o:["London Open Sweep","Silver Bullet","HTF OB + LTF FVG","Judas Swing","IFVG Retest","Breaker Block","OTE Entry"] },
          { l:"GRADE",      k:"grade",   t:"sel", o:["A+","A","B+","B"] },
          { l:"SESSION",    k:"session", t:"sel", o:["London · 9AM–12PM EAT","NY AM · 3:30–7PM EAT","SB Window 1 · 5–6PM EAT","SB Window 2 · 9–10PM EAT"] },
          { l:"RR TARGET",  k:"rr",      t:"sel", o:["2:1","3:1","4:1","5:1","6:1+"] },
          { l:"ENTRY ZONE", k:"entry",   t:"text" },
          { l:"STOP LOSS",  k:"sl",      t:"text" },
          { l:"TAKE PROFIT",k:"tp",      t:"text" },
        ].map(f => (
          <div key={f.k}>
            <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"4px" }}>{f.l}</div>
            {f.t === "sel"
              ? <select value={form[f.k]} onChange={e => set(f.k, e.target.value)} className="inp" style={{ padding:"8px 9px", fontSize:"11px" }}>
                  {f.o.map(o => <option key={o}>{o}</option>)}
                </select>
              : <input type="text" value={form[f.k]} onChange={e => set(f.k, e.target.value)} className="inp" style={{ padding:"8px 9px", fontSize:"11px" }} />}
          </div>
        ))}
      </div>
      {[
        { l:"WHAT TO WATCH FOR", k:"what_to_watch", ph:"Wait for Asian low sweep at London open..." },
        { l:"HTF REASONING",     k:"reasoning",     ph:"4H structure bullish, OB holding at 2641..." },
        { l:"INVALIDATION",      k:"invalidation",  ph:"If price closes below 4H OB at 2636..." },
      ].map(f => (
        <div key={f.k} style={{ marginBottom:"8px" }}>
          <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"4px" }}>{f.l}</div>
          <textarea value={form[f.k]} onChange={e => set(f.k, e.target.value)} placeholder={f.ph} rows={2} className="inp" style={{ resize:"vertical", fontSize:"12px" }} />
        </div>
      ))}
      <div style={{ marginBottom:"14px" }}>
        <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"6px" }}>
          CHART SCREENSHOT <span style={{ opacity:.4 }}>— OPTIONAL</span>
        </div>
        <label htmlFor="adm-sotd-img" style={{ display:"flex", alignItems:"center", gap:"8px", padding:"9px 14px", border:`1px dashed ${form.chart_image ? "rgba(0,232,122,0.45)" : "var(--b2)"}`, borderRadius:"8px", cursor:"pointer", fontSize:"12px", color:"var(--mid)", background:"rgba(255,255,255,0.01)", transition:"border-color .18s" }}>
          <Camera size={15} strokeWidth={1.8} />
          <span>{form.chart_image ? "Chart attached — click to replace" : "Attach chart image (JPG / PNG)"}</span>
        </label>
        <input id="adm-sotd-img" type="file" accept="image/*" onChange={handleChartFile} style={{ display:"none" }} />
        {form.chart_image && (
          <div style={{ marginTop:"8px", position:"relative" }}>
            <img src={form.chart_image} alt="Chart preview" style={{ width:"100%", maxHeight:"180px", objectFit:"cover", borderRadius:"7px", border:"1px solid var(--b1)", display:"block" }} />
            <button onClick={() => set("chart_image", "")} style={{ position:"absolute", top:"6px", right:"6px", background:"rgba(7,7,15,0.85)", border:"1px solid rgba(255,255,255,0.12)", color:"var(--muted)", borderRadius:"5px", padding:"3px 8px", cursor:"pointer", fontSize:"10px" }}>✕ Remove</button>
          </div>
        )}
      </div>
      <button className="btn-gr" onClick={onPost} disabled={posting} style={{ width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", padding:"13px", fontSize:"12px", opacity:posting?0.6:1 }}>
        <Pin size={14} /> {posting ? "PINNING..." : "PIN SETUP → LIVE FOR ALL VAULT MEMBERS"}
      </button>
    </div>
  );
}

export default function AdminDashboard({ user }) {

  const SECTIONS = [
    { id:"overview",   label:"OVERVIEW",   icon:<BarChart2 size={12} /> },
    { id:"members",    label:"MEMBERS",    icon:<Users size={12} /> },
    { id:"content",    label:"CONTENT",    icon:<Pin size={12} /> },
    { id:"payments",   label:"PAYMENTS",   icon:<DollarSign size={12} /> },
    { id:"analytics",  label:"ANALYTICS",  icon:<Activity size={12} /> },
    { id:"actions",    label:"ACTIONS",    icon:<Zap size={12} /> },
  ];

  const [section,      setSection]      = useState("overview");
  const [booting,      setBooting]      = useState(true);

  // ── overview ──
  const [stats,        setStats]        = useState({ total:0, vault:0, free:0, newWeek:0 });

  // ── members ──
  const [members,      setMembers]      = useState([]);
  const [memberSearch, setMemberSearch] = useState("");
  const [tierFilter,   setTierFilter]   = useState("all");
  const [updatingId,   setUpdatingId]   = useState(null);
  const [sortDir,      setSortDir]      = useState("desc");   // newest first

  // ── content ──
  const [biases,       setBiases]       = useState([]);
  const [currentSotd,  setCurrentSotd]  = useState(null);
  const [showBiasForm, setShowBiasForm] = useState(false);
  const [showSotdForm, setShowSotdForm] = useState(false);
  const INIT_BIAS = { date:new Date().toISOString().split("T")[0], pair:"XAUUSD", htf:"BULLISH", session:"London", model:"London Open Sweep", key_levels:"", bias_notes:"" };
  const INIT_SOTD = { date:new Date().toISOString().split("T")[0], pair:"XAUUSD", setup:"London Open Sweep", grade:"A+", session:"London · 9AM–12PM EAT", entry:"", sl:"", tp:"", rr:"3:1", what_to_watch:"", reasoning:"", invalidation:"" };
  const [biasForm,     setBiasForm]     = useState(INIT_BIAS);
  const [sotdForm,     setSotdForm]     = useState(INIT_SOTD);
  const [postingBias,  setPostingBias]  = useState(false);
  const [postingSotd,  setPostingSotd]  = useState(false);

  // ── payments ──
  const [payments,     setPayments]     = useState([]);
  const [payFilter,    setPayFilter]    = useState("all");
  const [confirmingId, setConfirmingId] = useState(null);

  // ── analytics ──
  const [analytics,    setAnalytics]    = useState(null);

  // ── actions ──
  const [annTitle,     setAnnTitle]     = useState("");
  const [annBody,      setAnnBody]      = useState("");
  const [sending,      setSending]      = useState(false);
  const [actionMsg,    setActionMsg]    = useState("");

  // ─── MOUNT ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    loadAll();
    const bCh = supabase.channel("adm_bias")
      .on("postgres_changes",{ event:"*", schema:"public", table:"daily_biases" }, loadBiases)
      .subscribe();
    const sCh = supabase.channel("adm_sotd")
      .on("postgres_changes",{ event:"*", schema:"public", table:"sotd" }, loadSotd)
      .subscribe();
    return () => { supabase.removeChannel(bCh); supabase.removeChannel(sCh); };
  }, []);

  // ─── LOADERS ───────────────────────────────────────────────────────────────
  const loadAll = async () => {
    await Promise.all([loadStats(), loadMembers(), loadBiases(), loadSotd(), loadPayments(), loadAnalytics()]);
    setBooting(false);
  };

  // ── admin_get_profiles() RPC bypasses all RLS — no infinite-recursion risk ──
  const loadStats = async () => {
    try {
      const { data, error } = await supabase.rpc("admin_get_profiles");
      if (error) throw error;
      if (!data) return;
      const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 7);
      setStats({
        total:   data.length,
        vault:   data.filter(p => p.tier === "VAULT").length,
        free:    data.filter(p => p.tier === "FREE").length,
        newWeek: data.filter(p => new Date(p.created_at) > cutoff).length,
      });
    } catch (e) { console.error("[Admin] loadStats:", e.message); }
  };

  const loadMembers = async () => {
    try {
      const { data, error } = await supabase.rpc("admin_get_profiles");
      if (error) throw error;
      if (data) setMembers(data);
    } catch (e) { console.error("[Admin] loadMembers:", e.message); }
  };

  const loadBiases = async () => {
    try {
      const { data, error } = await supabase.from("daily_biases").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      if (data) setBiases(data.map(r => ({ ...r.bias_data, id:r.id, posted_at:r.created_at })));
    } catch (e) { console.error("[Admin] loadBiases:", e.message); }
  };

  const loadSotd = async () => {
    try {
      const { data, error } = await supabase.from("sotd").select("*").order("created_at", { ascending: false }).limit(1);
      if (error) throw error;
      if (data && data.length > 0) setCurrentSotd({ ...data[0].sotd_data, _dbId:data[0].id, posted_at:data[0].created_at });
      else setCurrentSotd(null);
    } catch (e) { console.error("[Admin] loadSotd:", e.message); }
  };

  const loadPayments = async () => {
    try {
      const { data, error } = await supabase.from("payments").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      if (data) setPayments(data);
    } catch (e) { console.error("[Admin] loadPayments:", e.message); }
  };

  const loadAnalytics = async () => {
    try {
      // admin_get_trades() RPC returns all members' trade data (security definer)
      const { data, error } = await supabase.rpc("admin_get_trades");
      if (error) throw error;
      if (!data) return;
      let totalTrades = 0, pairCounts = {}, setupCounts = {}, wins = 0, losses = 0;
      const memberCounts = [];
      data.forEach(row => {
        try {
          const trades = JSON.parse(row.value);
          if (!Array.isArray(trades)) return;
          totalTrades += trades.length;
          memberCounts.push({ userId:row.user_id, count:trades.length });
          trades.forEach(t => {
            if (t.pair)   pairCounts[t.pair]   = (pairCounts[t.pair]   || 0) + 1;
            if (t.setup)  setupCounts[t.setup]  = (setupCounts[t.setup] || 0) + 1;
            if (t.result === "WIN")  wins++;
            else if (t.result === "LOSS") losses++;
          });
        } catch {}
      });
      setAnalytics({
        totalTrades, wins, losses,
        winRate:  wins + losses > 0 ? Math.round(wins / (wins + losses) * 100) : 0,
        topPairs: Object.entries(pairCounts).sort((a,b) => b[1]-a[1]).slice(0, 6),
        topSetups: Object.entries(setupCounts).sort((a,b) => b[1]-a[1]).slice(0, 6),
        topMembers: memberCounts.sort((a,b) => b.count - a.count).slice(0, 8),
      });
    } catch {}
  };

  // ─── ACTIONS ───────────────────────────────────────────────────────────────
  const upgradeMember = async (id, newTier) => {
    setUpdatingId(id);
    try {
      const { error } = await supabase.from("profiles").update({ tier:newTier }).eq("id", id);
      if (error) throw error;
      setMembers(ms => ms.map(m => m.id === id ? { ...m, tier:newTier } : m));
      await loadStats();
    } catch (e) { console.error("[Admin] upgradeMember:", e.message); }
    setUpdatingId(null);
  };

  const postBias = async () => {
    if (!biasForm.pair) return;
    setPostingBias(true);
    try {
      const bias_data = { ...biasForm, time:new Date().toLocaleTimeString("en-US",{ hour:"2-digit", minute:"2-digit" }) };
      await supabase.from("daily_biases").insert({ bias_data, posted_by:user.id });
      setShowBiasForm(false); setBiasForm(INIT_BIAS);
    } catch (e) { console.error(e); }
    setPostingBias(false);
  };

  const deleteBias = async id => {
    try { await supabase.from("daily_biases").delete().eq("id", id); } catch {}
  };

  const postSotd = async () => {
    setPostingSotd(true);
    try {
      const sotd_data = { ...sotdForm, postedAt:new Date().toLocaleTimeString("en-US",{ hour:"2-digit", minute:"2-digit" }) };
      await supabase.from("sotd").insert({ sotd_data, posted_by:user.id });
      setShowSotdForm(false); setSotdForm(INIT_SOTD);
    } catch (e) { console.error(e); }
    setPostingSotd(false);
  };

  const clearSotd = async () => {
    if (currentSotd?._dbId) try { await supabase.from("sotd").delete().eq("id", currentSotd._dbId); } catch {}
    setCurrentSotd(null);
  };

  const confirmPayment = async pay => {
    setConfirmingId(pay.id);
    try {
      await supabase.from("payments").update({ status:"completed" }).eq("id", pay.id);
      if (pay.user_id) await supabase.from("profiles").update({ tier:"VAULT" }).eq("id", pay.user_id);
      setPayments(ps => ps.map(p => p.id === pay.id ? { ...p, status:"completed" } : p));
      await Promise.all([loadMembers(), loadStats()]);
    } catch {}
    setConfirmingId(null);
  };

  const exportCSV = () => {
    const rows = [
      ["Email","Tier","Is Admin","Joined"],
      ...members.map(m => [m.email||"", m.tier||"FREE", m.is_admin?"Yes":"No", m.created_at?.split("T")[0]||""]),
    ];
    const csv  = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type:"text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `vault_members_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendAnnouncement = async () => {
    if (!annTitle || !annBody) return;
    setSending(true);
    try {
      await supabase.from("notifications").insert({ title:annTitle, body:annBody, posted_by:user.id });
      setAnnTitle(""); setAnnBody("");
      setActionMsg("✓ Announcement sent to all members");
      setTimeout(() => setActionMsg(""), 4000);
    } catch (e) {
      setActionMsg("Error: " + e.message);
    }
    setSending(false);
  };

  // ─── DERIVED ───────────────────────────────────────────────────────────────
  const filteredMembers = members
    .filter(m => {
      const s = memberSearch.toLowerCase();
      return (!s || (m.email||"").toLowerCase().includes(s)) && (tierFilter === "all" || m.tier === tierFilter);
    })
    .sort((a, b) => sortDir === "desc"
      ? new Date(b.created_at) - new Date(a.created_at)
      : new Date(a.created_at) - new Date(b.created_at));

  const filteredPayments = payFilter === "all" ? payments : payments.filter(p => p.status === payFilter);

  // ─── LOADING ───────────────────────────────────────────────────────────────
  if (booting) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"400px" }}>
      <div>
        <div className="mono" style={{ color:"var(--gold)", fontSize:"12px", letterSpacing:".4em", animation:"blink 1s infinite", marginBottom:"20px", textAlign:"center" }}>INITIALISING ADMIN PANEL...</div>
        <div style={{ display:"flex", gap:"5px", justifyContent:"center" }}>
          {[0,1,2,3,4].map(i => (
            <div key={i} style={{ width:"3px", height:"22px", background:"var(--gold)", opacity:.3, borderRadius:"2px", animation:`pulse 1s ${i*.14}s infinite` }} />
          ))}
        </div>
      </div>
    </div>
  );

  // ─── ROOT RENDER ───────────────────────────────────────────────────────────
  return (
    <div>

      {/* ── HEADER ── */}
      <div style={{ marginBottom:"24px", paddingBottom:"20px", borderBottom:"1px solid var(--b1)", display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:"12px" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"5px" }}>
            <div style={{ width:"36px", height:"36px", borderRadius:"10px", background:"rgba(245,200,66,0.1)", border:"1px solid rgba(245,200,66,0.3)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Shield size={18} style={{ color:"var(--gold)" }} />
            </div>
            <div className="disp" style={{ fontSize:"clamp(22px,4vw,34px)", letterSpacing:".08em", background:"linear-gradient(135deg,#F5C842,#FB923C)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
              ADMIN DASHBOARD
            </div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:"5px", background:"rgba(245,200,66,0.08)", border:"1px solid rgba(245,200,66,0.25)", color:"var(--gold)", borderRadius:"6px", padding:"3px 9px", fontSize:"9px", fontFamily:"'Share Tech Mono',monospace", letterSpacing:".1em" }}>
              BLAZETRADEZ
            </div>
          </div>
          <div className="mono" style={{ fontSize:"10px", color:"var(--dim)", letterSpacing:".2em" }}>
            PLATFORM CONTROL · REAL-TIME · {new Date().toLocaleDateString("en-GB",{ day:"2-digit", month:"short", year:"numeric" }).toUpperCase()}
          </div>
        </div>
        <button onClick={async () => { setBooting(true); await loadAll(); }} style={{ display:"flex", alignItems:"center", gap:"6px", padding:"8px 14px", borderRadius:"8px", border:"1px solid var(--b2)", background:"none", color:"var(--dim)", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:".1em", transition:"all .18s" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(245,200,66,0.3)"; e.currentTarget.style.color = "var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--b2)"; e.currentTarget.style.color = "var(--dim)"; }}
        >
          <RefreshCw size={12} /> REFRESH
        </button>
      </div>

      {/* ── SECTION TABS ── */}
      <div style={{ display:"flex", gap:"4px", marginBottom:"28px", overflowX:"auto", scrollbarWidth:"none", background:"rgba(255,255,255,0.02)", borderRadius:"10px", border:"1px solid var(--b1)", padding:"4px" }}>
        {SECTIONS.map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} style={{ flexShrink:0, display:"flex", alignItems:"center", gap:"6px", padding:"9px 18px", borderRadius:"7px", border:"none", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"10px", letterSpacing:".12em", fontWeight:700, transition:"all .18s", background:section === s.id ? "rgba(245,200,66,0.12)" : "transparent", color:section === s.id ? "var(--gold)" : "var(--dim)", outline:"none" }}>
            {s.icon}{s.label}
          </button>
        ))}
      </div>

      {/* ── SECTIONS ── */}
      {section === "overview"  && SectionOverview()}
      {section === "members"   && SectionMembers()}
      {section === "content"   && SectionContent()}
      {section === "payments"  && SectionPayments()}
      {section === "analytics" && SectionAnalytics()}
      {section === "actions"   && SectionActions()}

    </div>
  );

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: OVERVIEW
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionOverview() {
    const revenue = stats.vault * 5000;
    return (
      <div style={{ display:"grid", gap:"20px" }}>

        {/* Stat row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,180px),1fr))", gap:"14px" }}>
          <StatCard label="TOTAL MEMBERS"   value={stats.total}                  color="#38BDF8"     sub="All registered accounts" />
          <StatCard label="VAULT MEMBERS"   value={stats.vault}                  color="#F5C842"     sub={`${stats.total ? Math.round(stats.vault/stats.total*100) : 0}% conversion`} />
          <StatCard label="FREE MEMBERS"    value={stats.free}                   color="var(--dim)"  sub="Not yet subscribed" />
          <StatCard label="NEW THIS WEEK"   value={`+${stats.newWeek}`}          color="#00E87A"     sub="Last 7 days" />
          <StatCard label="MONTHLY REVENUE" value={`KSH ${revenue.toLocaleString()}`} color="#00E87A" sub="Vault members × 5,000" />
          <StatCard label="MRR PER MEMBER"  value="KSH 5,000"                   color="#F5C842"     sub="Fixed subscription" />
        </div>

        {/* Tier breakdown bar */}
        <Card>
          <SectionLabel>TIER BREAKDOWN</SectionLabel>
          <div style={{ display:"flex", alignItems:"center", gap:"20px", marginBottom:"12px", flexWrap:"wrap" }}>
            {[{label:"VAULT",count:stats.vault,c:"#F5C842"},{label:"FREE",count:stats.free,c:"rgba(255,255,255,0.2)"}].map(t => (
              <div key={t.label} style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <div style={{ width:"10px", height:"10px", borderRadius:"2px", background:t.c }} />
                <span className="mono" style={{ fontSize:"10px", color:t.c }}>{t.label}</span>
                <span className="mono" style={{ fontSize:"12px", color:"var(--text)", fontWeight:700 }}>{t.count}</span>
              </div>
            ))}
            {stats.total > 0 && (
              <span className="mono" style={{ fontSize:"10px", color:"var(--gold)", marginLeft:"auto" }}>
                {Math.round(stats.vault/stats.total*100)}% converted
              </span>
            )}
          </div>
          <div style={{ height:"10px", borderRadius:"5px", background:"var(--b2)", overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${stats.total ? stats.vault/stats.total*100 : 0}%`, background:"linear-gradient(to right,#F5C842,#FB923C)", borderRadius:"5px", transition:"width 1s cubic-bezier(0.4,0,0.2,1)" }} />
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:"6px" }}>
            <span className="mono" style={{ fontSize:"9px", color:"#F5C842" }}>{stats.vault} VAULT</span>
            <span className="mono" style={{ fontSize:"9px", color:"var(--dim)" }}>{stats.free} FREE</span>
          </div>
        </Card>

        {/* Recent signups */}
        <Card>
          <SectionLabel>RECENT SIGNUPS</SectionLabel>
          {members.slice(0, 8).map((m, i) => (
            <div key={m.id} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"10px 0", borderBottom:i < Math.min(7, members.length-1) ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
              <div style={{ width:"32px", height:"32px", borderRadius:"50%", background:`${m.tier==="VAULT"?"rgba(245,200,66,0.1)":"rgba(56,189,248,0.06)"}`, border:`1px solid ${m.tier==="VAULT"?"rgba(245,200,66,0.25)":"rgba(56,189,248,0.15)"}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span className="mono" style={{ fontSize:"11px", color:m.tier==="VAULT"?"#F5C842":"#38BDF8", fontWeight:700 }}>{(m.email||"?")[0].toUpperCase()}</span>
              </div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:"13px", color:"var(--text)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.email || "Unknown"}</div>
                <div className="mono" style={{ fontSize:"9px", color:"var(--dim)" }}>{m.created_at?.split("T")[0] || "—"}</div>
              </div>
              <Badge tier={m.tier} />
              {m.is_admin && <span className="mono" style={{ fontSize:"8px", color:"var(--gold)", background:"rgba(245,200,66,0.08)", border:"1px solid rgba(245,200,66,0.2)", borderRadius:"4px", padding:"2px 6px" }}>ADMIN</span>}
            </div>
          ))}
          {members.length === 0 && <div className="mono" style={{ color:"var(--dim)", fontSize:"11px", textAlign:"center", padding:"20px" }}>NO MEMBERS YET</div>}
        </Card>

      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: MEMBERS
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionMembers() {
    return (
      <div style={{ display:"grid", gap:"18px" }}>

        {/* Controls bar */}
        <div style={{ display:"flex", gap:"10px", flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ flex:1, minWidth:"200px", position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:"12px", top:"50%", transform:"translateY(-50%)", color:"var(--dim)", pointerEvents:"none" }} />
            <input
              value={memberSearch}
              onChange={e => setMemberSearch(e.target.value)}
              placeholder="Search by email..."
              className="inp"
              style={{ paddingLeft:"36px" }}
            />
          </div>

          {/* Tier filter pills */}
          <div style={{ display:"flex", gap:"4px", background:"rgba(255,255,255,0.02)", borderRadius:"8px", padding:"4px", border:"1px solid var(--b1)" }}>
            {[["all","ALL"],["VAULT","VAULT"],["FREE","FREE"]].map(([v,l]) => (
              <button key={v} onClick={() => setTierFilter(v)} style={{ padding:"5px 12px", borderRadius:"5px", border:"none", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:".1em", fontWeight:700, transition:"all .15s", background:tierFilter===v?"rgba(245,200,66,0.12)":"transparent", color:tierFilter===v?"var(--gold)":"var(--dim)", outline:"none" }}>{l}</button>
            ))}
          </div>

          {/* Sort toggle */}
          <button onClick={() => setSortDir(d => d==="desc"?"asc":"desc")} style={{ display:"flex", alignItems:"center", gap:"5px", padding:"8px 12px", borderRadius:"8px", border:"1px solid var(--b1)", background:"none", color:"var(--dim)", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:".1em", transition:"all .18s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor="rgba(245,200,66,0.3)"; e.currentTarget.style.color="var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor="var(--b1)"; e.currentTarget.style.color="var(--dim)"; }}>
            <ArrowUpDown size={11} />{sortDir==="desc"?"NEWEST":"OLDEST"}
          </button>

          <div className="mono" style={{ fontSize:"10px", color:"var(--dim)", whiteSpace:"nowrap" }}>
            {filteredMembers.length} / {members.length} MEMBERS
          </div>
        </div>

        {/* Table */}
        <div style={{ background:"var(--s1)", border:"1px solid var(--b1)", borderRadius:"12px", overflow:"hidden" }}>
          {/* Header */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 110px 120px 110px", gap:"0", borderBottom:"1px solid var(--b1)", padding:"10px 16px", background:"rgba(255,255,255,0.02)" }}>
            {["MEMBER","TIER","JOINED","ACTION"].map(h => (
              <div key={h} className="mono" style={{ fontSize:"9px", color:"var(--dim)", letterSpacing:".25em" }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {filteredMembers.length === 0 && (
            <div style={{ padding:"40px", textAlign:"center" }}>
              <Users size={24} style={{ color:"var(--dim)", marginBottom:"12px" }} />
              <div className="mono" style={{ color:"var(--dim)", fontSize:"11px" }}>NO MEMBERS MATCH FILTER</div>
            </div>
          )}
          {filteredMembers.map((m, i) => (
            <div key={m.id}
              style={{ display:"grid", gridTemplateColumns:"1fr 110px 120px 110px", padding:"11px 16px", borderBottom:i<filteredMembers.length-1?"1px solid rgba(255,255,255,0.04)":"none", alignItems:"center", transition:"background .15s" }}
              onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.025)"}
              onMouseLeave={e => e.currentTarget.style.background="transparent"}
            >
              {/* Email + avatar */}
              <div style={{ display:"flex", alignItems:"center", gap:"10px", minWidth:0 }}>
                <div style={{ width:"30px", height:"30px", borderRadius:"50%", background:`${m.tier==="VAULT"?"rgba(245,200,66,0.1)":"rgba(56,189,248,0.06)"}`, border:`1px solid ${m.tier==="VAULT"?"rgba(245,200,66,0.25)":"rgba(56,189,248,0.15)"}`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span className="mono" style={{ fontSize:"10px", color:m.tier==="VAULT"?"#F5C842":"#38BDF8", fontWeight:700 }}>{(m.email||"?")[0].toUpperCase()}</span>
                </div>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:"13px", color:"var(--text)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.email||"Unknown"}</div>
                  {m.is_admin && (
                    <span className="mono" style={{ fontSize:"8px", color:"var(--gold)", background:"rgba(245,200,66,0.08)", border:"1px solid rgba(245,200,66,0.2)", borderRadius:"3px", padding:"1px 5px" }}>ADMIN</span>
                  )}
                </div>
              </div>
              {/* Tier */}
              <div><Badge tier={m.tier} /></div>
              {/* Date */}
              <div className="mono" style={{ fontSize:"10px", color:"var(--mid)" }}>{m.created_at?.split("T")[0]||"—"}</div>
              {/* Action */}
              <div>
                {!m.is_admin && (
                  <button
                    disabled={updatingId === m.id}
                    onClick={() => upgradeMember(m.id, m.tier==="VAULT"?"FREE":"VAULT")}
                    style={{ padding:"5px 11px", borderRadius:"6px", border:`1px solid ${m.tier==="VAULT"?"rgba(248,113,113,0.35)":"rgba(0,232,122,0.35)"}`, background:`${m.tier==="VAULT"?"rgba(248,113,113,0.07)":"rgba(0,232,122,0.07)"}`, color:m.tier==="VAULT"?"#F87171":"#00E87A", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:".08em", fontWeight:700, transition:"all .15s", opacity:updatingId===m.id?0.5:1 }}
                    onMouseEnter={e => { if (updatingId !== m.id) { e.currentTarget.style.borderColor = m.tier==="VAULT"?"rgba(248,113,113,0.6)":"rgba(0,232,122,0.6)"; e.currentTarget.style.transform="translateY(-1px)"; } }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = m.tier==="VAULT"?"rgba(248,113,113,0.35)":"rgba(0,232,122,0.35)"; e.currentTarget.style.transform="none"; }}
                  >
                    {updatingId === m.id ? "…" : m.tier==="VAULT" ? "↓ FREE" : "↑ VAULT"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: CONTENT
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionContent() {
    const today      = new Date().toISOString().split("T")[0];
    const todayBias  = biases.filter(b => b.date === today);
    const pastBias   = biases.filter(b => b.date !== today);

    return (
      <div style={{ display:"grid", gap:"24px" }}>

        {/* ── DAILY BIAS ── */}
        <Card>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px", flexWrap:"wrap", gap:"12px" }}>
            <div>
              <SectionLabel>DAILY BIAS MANAGEMENT</SectionLabel>
              <div className="disp" style={{ fontSize:"22px", color:"#38BDF8", letterSpacing:".06em" }}>
                {biases.length} BIAS{biases.length !== 1 ? "ES" : ""} POSTED
              </div>
            </div>
            <button className="btn-b" onClick={() => setShowBiasForm(f => !f)} style={{ display:"flex", alignItems:"center", gap:"6px", fontSize:"11px", padding:"9px 18px" }}>
              {showBiasForm ? <><X size={12} />CANCEL</> : <><Plus size={12} />POST BIAS</>}
            </button>
          </div>

          {/* Bias post form — stable external component prevents focus loss */}
          {showBiasForm && <BiasPostForm form={biasForm} setForm={setBiasForm} onPost={postBias} posting={postingBias} />}

          {/* Today's biases */}
          {todayBias.length > 0 && (
            <div style={{ marginBottom:"18px" }}>
              <div className="mono" style={{ fontSize:"9px", color:"var(--dim)", letterSpacing:".25em", marginBottom:"10px", display:"flex", alignItems:"center", gap:"8px" }}>
                <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#00E87A", display:"inline-block", animation:"pulse 1.5s infinite" }} />
                TODAY — {todayBias.length} POSTED
              </div>
              <div style={{ display:"grid", gap:"6px" }}>
                {todayBias.map(b => (
                  <div key={b.id} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"11px 14px", background:"rgba(255,255,255,0.03)", borderRadius:"8px", border:`1px solid ${(DC[b.htf]||"var(--b2)")}22` }}>
                    <div className="disp" style={{ fontSize:"16px", color:DC[b.htf]||"#F5C842", minWidth:"70px", letterSpacing:".08em" }}>{b.pair}</div>
                    <div className="pill" style={{ background:`${DC[b.htf]||"#F5C842"}14`, color:DC[b.htf]||"#F5C842", border:`1px solid ${DC[b.htf]||"#F5C842"}33`, fontSize:"10px" }}>{b.htf}</div>
                    <div className="badge" style={{ color:"#A78BFA", borderColor:"rgba(167,139,250,0.3)", fontSize:"8px" }}>{b.session}</div>
                    <div className="mono" style={{ fontSize:"10px", color:"var(--dim)", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{b.model}</div>
                    <span className="mono" style={{ fontSize:"9px", color:"var(--dim)", flexShrink:0 }}>{b.time}</span>
                    <button onClick={() => deleteBias(b.id)} title="Delete" style={{ background:"none", border:"none", color:"var(--dim)", cursor:"pointer", padding:"4px", display:"flex", borderRadius:"4px", transition:"all .15s" }}
                      onMouseEnter={e => { e.currentTarget.style.color="#F87171"; e.currentTarget.style.background="rgba(248,113,113,0.08)"; }}
                      onMouseLeave={e => { e.currentTarget.style.color="var(--dim)"; e.currentTarget.style.background="none"; }}>
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Past biases scrollable list */}
          {pastBias.length > 0 && (
            <div>
              <div className="mono" style={{ fontSize:"9px", color:"var(--dim)", letterSpacing:".25em", marginBottom:"10px" }}>PAST ENTRIES ({pastBias.length})</div>
              <div style={{ display:"grid", gap:"4px", maxHeight:"280px", overflowY:"auto", paddingRight:"4px" }}>
                {pastBias.map(b => (
                  <div key={b.id} style={{ display:"flex", alignItems:"center", gap:"10px", padding:"8px 10px", borderRadius:"7px", background:"rgba(255,255,255,0.02)", transition:"background .15s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.04)"}
                    onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,0.02)"}
                  >
                    <span className="mono" style={{ fontSize:"9px", color:"var(--dim)", minWidth:"68px" }}>{b.date}</span>
                    <div className="disp" style={{ fontSize:"13px", color:DC[b.htf]||"#F5C842", minWidth:"58px", letterSpacing:".06em" }}>{b.pair}</div>
                    <span className="pill" style={{ background:`${DC[b.htf]||"#F5C842"}12`, color:DC[b.htf]||"#F5C842", fontSize:"9px" }}>{b.htf}</span>
                    <span className="mono" style={{ fontSize:"9px", color:"var(--dim)", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{b.session}</span>
                    <button onClick={() => deleteBias(b.id)} style={{ background:"none", border:"none", color:"var(--dim)", cursor:"pointer", padding:"3px", display:"flex", borderRadius:"4px", flexShrink:0, transition:"all .15s" }}
                      onMouseEnter={e => { e.currentTarget.style.color="#F87171"; }}
                      onMouseLeave={e => { e.currentTarget.style.color="var(--dim)"; }}>
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {biases.length === 0 && (
            <div style={{ textAlign:"center", padding:"32px" }}>
              <TrendingUp size={28} style={{ color:"var(--dim)", marginBottom:"12px" }} />
              <div className="mono" style={{ color:"var(--dim)", fontSize:"11px" }}>NO BIASES POSTED YET — USE THE BUTTON ABOVE</div>
            </div>
          )}
        </Card>

        {/* ── SETUP OF THE DAY ── */}
        <Card>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px", flexWrap:"wrap", gap:"12px" }}>
            <div>
              <SectionLabel>SETUP OF THE DAY</SectionLabel>
              <div className="disp" style={{ fontSize:"22px", letterSpacing:".06em", color:currentSotd?"#00E87A":"var(--dim)" }}>
                {currentSotd ? "LIVE NOW" : "NOT PINNED"}
              </div>
            </div>
            <div style={{ display:"flex", gap:"8px" }}>
              {currentSotd && !showSotdForm && (
                <button onClick={clearSotd} className="btn-ghost" style={{ fontSize:"10px", padding:"7px 13px", display:"flex", alignItems:"center", gap:"5px" }}>
                  <Minus size={11} /> CLEAR
                </button>
              )}
              <button onClick={() => setShowSotdForm(f => !f)} className={showSotdForm?"btn-ghost":"btn-gr"} style={{ fontSize:"10px", padding:"8px 16px", display:"flex", alignItems:"center", gap:"6px" }}>
                {showSotdForm ? <><X size={11} />CANCEL</> : <><Pin size={11} />PIN SETUP</>}
              </button>
            </div>
          </div>

          {/* Current SOTD preview */}
          {currentSotd && !showSotdForm && (
            <div style={{ padding:"16px", background:"rgba(0,232,122,0.04)", borderRadius:"10px", border:"1px solid rgba(0,232,122,0.2)", marginBottom:"16px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"12px", flexWrap:"wrap" }}>
                <div className="disp" style={{ fontSize:"22px", color:"#00E87A", letterSpacing:".08em" }}>{currentSotd.pair}</div>
                <div className="pill" style={{ background:"rgba(0,232,122,0.1)", color:"#00E87A", border:"1px solid rgba(0,232,122,0.3)" }}>{currentSotd.grade}</div>
                <div className="badge" style={{ color:"#38BDF8", borderColor:"rgba(56,189,248,0.3)" }}>{currentSotd.session}</div>
                <div className="mono" style={{ fontSize:"9px", color:"var(--dim)", marginLeft:"auto" }}>POSTED {currentSotd.postedAt}</div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"8px", marginBottom:"10px" }}>
                {[{l:"ENTRY",v:currentSotd.entry},{l:"STOP",v:currentSotd.sl},{l:"TARGET",v:currentSotd.tp}].map(s => (
                  <div key={s.l} style={{ padding:"10px", background:"rgba(255,255,255,0.03)", borderRadius:"7px" }}>
                    <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", marginBottom:"3px" }}>{s.l}</div>
                    <div style={{ fontSize:"12px", color:"var(--text)", fontWeight:600 }}>{s.v||"—"}</div>
                  </div>
                ))}
              </div>
              {currentSotd.reasoning && (
                <div style={{ fontSize:"12px", color:"var(--muted)", lineHeight:"1.6", padding:"10px 12px", background:"rgba(255,255,255,0.02)", borderRadius:"7px" }}>
                  {currentSotd.reasoning.slice(0, 150)}{currentSotd.reasoning.length > 150 ? "…" : ""}
                </div>
              )}
            </div>
          )}

          {/* SOTD form — stable external component prevents focus loss */}
          {showSotdForm && <SotdPostForm form={sotdForm} setForm={setSotdForm} onPost={postSotd} posting={postingSotd} />}
        </Card>

      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: PAYMENTS
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionPayments() {
    return (
      <div style={{ display:"grid", gap:"18px" }}>

        {/* Controls */}
        <div style={{ display:"flex", gap:"12px", alignItems:"center", flexWrap:"wrap" }}>
          <div className="disp" style={{ fontSize:"24px", color:"var(--gold)", letterSpacing:".06em", flex:1 }}>PAYMENTS LOG</div>
          <div style={{ display:"flex", gap:"4px", background:"rgba(255,255,255,0.02)", borderRadius:"8px", padding:"4px", border:"1px solid var(--b1)" }}>
            {[["all","ALL"],["pending","PENDING"],["completed","CONFIRMED"],["failed","FAILED"]].map(([v,l]) => (
              <button key={v} onClick={() => setPayFilter(v)} style={{ padding:"5px 12px", borderRadius:"5px", border:"none", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"9px", letterSpacing:".08em", fontWeight:700, transition:"all .15s", background:payFilter===v?"rgba(245,200,66,0.12)":"transparent", color:payFilter===v?"var(--gold)":"var(--dim)", outline:"none" }}>{l}</button>
            ))}
          </div>
          <div className="mono" style={{ fontSize:"10px", color:"var(--dim)" }}>{filteredPayments.length} RECORDS</div>
        </div>

        {filteredPayments.length === 0 ? (
          <Card style={{ textAlign:"center", padding:"48px" }}>
            <DollarSign size={28} style={{ color:"var(--dim)", marginBottom:"12px" }} />
            <div className="mono" style={{ color:"var(--dim)", fontSize:"11px" }}>
              {payFilter === "all" ? "NO PAYMENTS RECORDED YET" : `NO ${payFilter.toUpperCase()} PAYMENTS`}
            </div>
          </Card>
        ) : (
          <div style={{ background:"var(--s1)", border:"1px solid var(--b1)", borderRadius:"12px", overflow:"hidden" }}>
            {/* Header */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 100px 110px 120px 130px 110px", padding:"10px 16px", borderBottom:"1px solid var(--b1)", background:"rgba(255,255,255,0.02)" }}>
              {["MEMBER","AMOUNT","DATE","STATUS","M-PESA REF","ACTION"].map(h => (
                <div key={h} className="mono" style={{ fontSize:"9px", color:"var(--dim)", letterSpacing:".2em" }}>{h}</div>
              ))}
            </div>
            {filteredPayments.map((pay, i) => (
              <div key={pay.id}
                style={{ display:"grid", gridTemplateColumns:"1fr 100px 110px 120px 130px 110px", padding:"12px 16px", borderBottom:i<filteredPayments.length-1?"1px solid rgba(255,255,255,0.04)":"none", alignItems:"center", transition:"background .15s" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.025)"}
                onMouseLeave={e => e.currentTarget.style.background="transparent"}
              >
                <div className="mono" style={{ fontSize:"10px", color:"var(--muted)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {pay.phone || pay.user_id?.slice(0,14) || "—"}
                </div>
                <div className="mono" style={{ fontSize:"11px", color:"#F5C842", fontWeight:700 }}>
                  {pay.amount ? `KSH ${Number(pay.amount).toLocaleString()}` : "—"}
                </div>
                <div className="mono" style={{ fontSize:"10px", color:"var(--dim)" }}>{pay.created_at?.split("T")[0]||"—"}</div>
                <StatusPill status={pay.status} />
                <div className="mono" style={{ fontSize:"9px", color:"var(--dim)", overflow:"hidden", textOverflow:"ellipsis" }}>
                  {pay.checkout_request_id ? pay.checkout_request_id.slice(-10) : "—"}
                </div>
                <div>
                  {pay.status === "pending" && (
                    <button
                      onClick={() => confirmPayment(pay)}
                      disabled={confirmingId === pay.id}
                      style={{ padding:"5px 10px", borderRadius:"6px", border:"1px solid rgba(0,232,122,0.35)", background:"rgba(0,232,122,0.07)", color:"#00E87A", cursor:"pointer", fontFamily:"'Share Tech Mono',monospace", fontSize:"8px", letterSpacing:".08em", fontWeight:700, opacity:confirmingId===pay.id?0.5:1, transition:"all .15s" }}
                      onMouseEnter={e => { if (confirmingId !== pay.id) e.currentTarget.style.borderColor="rgba(0,232,122,0.6)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(0,232,122,0.35)"; }}
                    >
                      {confirmingId === pay.id ? "…" : "✓ CONFIRM"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: ANALYTICS
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionAnalytics() {
    if (!analytics) return (
      <div style={{ textAlign:"center", padding:"60px" }}>
        <Activity size={28} style={{ color:"var(--dim)", marginBottom:"12px" }} />
        <div className="mono" style={{ color:"var(--dim)", fontSize:"11px" }}>LOADING ANALYTICS...</div>
      </div>
    );
    const { totalTrades, wins, losses, winRate, topPairs=[], topSetups=[], topMembers=[] } = analytics;
    const maxPairCount  = topPairs[0]?.[1]  || 1;
    const maxSetupCount = topSetups[0]?.[1] || 1;

    return (
      <div style={{ display:"grid", gap:"20px" }}>

        {/* Top stat row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,170px),1fr))", gap:"14px" }}>
          <StatCard label="TOTAL TRADES LOGGED" value={totalTrades} color="#38BDF8" sub="Across all members" />
          <StatCard label="TOTAL WINS"          value={wins}        color="#00E87A" sub="Result = WIN" />
          <StatCard label="TOTAL LOSSES"        value={losses}      color="#F87171" sub="Result = LOSS" />
          <StatCard label="PLATFORM WIN RATE"   value={`${winRate}%`} color={winRate>=60?"#00E87A":winRate>=50?"#F5C842":"#F87171"} sub="Across all logged trades" />
          <StatCard label="ACTIVE TRADERS"      value={topMembers.filter(m=>m.count>0).length} color="#F5C842" sub="Members with trade data" />
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,340px),1fr))", gap:"20px" }}>
          {/* Top pairs chart */}
          <Card>
            <SectionLabel>TOP PAIRS TRADED</SectionLabel>
            {topPairs.length === 0
              ? <div className="mono" style={{ color:"var(--dim)", fontSize:"10px" }}>NO TRADE DATA YET</div>
              : topPairs.map(([pair, count]) => (
                  <div key={pair} style={{ marginBottom:"12px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"5px" }}>
                      <span className="disp" style={{ fontSize:"14px", color:"#F5C842", letterSpacing:".06em" }}>{pair}</span>
                      <span className="mono" style={{ fontSize:"10px", color:"var(--muted)" }}>{count} trades</span>
                    </div>
                    <div style={{ height:"5px", background:"var(--b2)", borderRadius:"3px" }}>
                      <div style={{ height:"100%", width:`${count/maxPairCount*100}%`, background:"linear-gradient(to right,#F5C842,#FB923C)", borderRadius:"3px", transition:"width .8s ease" }} />
                    </div>
                  </div>
                ))
            }
          </Card>

          {/* Top setups chart */}
          <Card>
            <SectionLabel>TOP SETUPS USED</SectionLabel>
            {topSetups.length === 0
              ? <div className="mono" style={{ color:"var(--dim)", fontSize:"10px" }}>NO TRADE DATA YET</div>
              : topSetups.map(([setup, count]) => (
                  <div key={setup} style={{ marginBottom:"12px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"5px" }}>
                      <span style={{ fontSize:"12px", color:"var(--muted)", fontWeight:500 }}>{setup}</span>
                      <span className="mono" style={{ fontSize:"10px", color:"#38BDF8" }}>{count}</span>
                    </div>
                    <div style={{ height:"5px", background:"var(--b2)", borderRadius:"3px" }}>
                      <div style={{ height:"100%", width:`${count/maxSetupCount*100}%`, background:"linear-gradient(to right,#38BDF8,rgba(56,189,248,0.3))", borderRadius:"3px", transition:"width .8s ease" }} />
                    </div>
                  </div>
                ))
            }
          </Card>
        </div>

        {/* Most active members leaderboard */}
        <Card>
          <SectionLabel>MOST ACTIVE TRADERS — LEADERBOARD</SectionLabel>
          {topMembers.length === 0 ? (
            <div className="mono" style={{ color:"var(--dim)", fontSize:"10px", textAlign:"center", padding:"20px" }}>NO TRADE DATA RECORDED YET</div>
          ) : (
            <div style={{ display:"grid", gap:"6px" }}>
              {topMembers.map((m, i) => {
                const member = members.find(mem => mem.id === m.userId);
                const medalC = i === 0 ? "#F5C842" : i === 1 ? "#B0B8C8" : i === 2 ? "#CD7F32" : "var(--dim)";
                return (
                  <div key={m.userId} style={{ display:"flex", alignItems:"center", gap:"12px", padding:"10px 14px", borderRadius:"8px", background:"rgba(255,255,255,0.02)", border:i<3?"1px solid rgba(255,255,255,0.04)":"1px solid transparent", transition:"background .15s" }}
                    onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,0.04)"}
                    onMouseLeave={e => e.currentTarget.style.background=i<3?"rgba(255,255,255,0.02)":"transparent"}>
                    <div className="mono" style={{ fontSize:"13px", color:medalC, minWidth:"24px", fontWeight:700, textAlign:"center" }}>#{i+1}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:"13px", color:"var(--text)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                        {member?.email || m.userId.slice(0,20)+"..."}
                      </div>
                      {member && <Badge tier={member.tier} />}
                    </div>
                    <div className="mono" style={{ fontSize:"12px", color:"#00E87A", fontWeight:700, flexShrink:0 }}>
                      {m.count} <span style={{ fontSize:"9px", color:"var(--dim)" }}>TRADES</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // SECTION: ACTIONS
  // ═══════════════════════════════════════════════════════════════════════════
  function SectionActions() {
    return (
      <div style={{ display:"grid", gap:"20px" }}>

        {/* Quick action cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,200px),1fr))", gap:"14px" }}>
          {[
            { label:"POST DAILY BIAS",    icon:<TrendingUp size={20} />, c:"#38BDF8", action:() => { setSection("content"); setTimeout(()=>setShowBiasForm(true),100); } },
            { label:"PIN SETUP OF DAY",   icon:<Pin size={20} />,        c:"#00E87A", action:() => { setSection("content"); setTimeout(()=>setShowSotdForm(true),100); } },
            { label:"EXPORT MEMBERS CSV", icon:<Download size={20} />,   c:"#F5C842", action:exportCSV },
            { label:"VIEW PAYMENTS",      icon:<DollarSign size={20} />, c:"#A78BFA", action:() => setSection("payments") },
            { label:"VIEW ANALYTICS",     icon:<Activity size={20} />,   c:"#FB923C", action:() => setSection("analytics") },
            { label:"MANAGE MEMBERS",     icon:<Users size={20} />,      c:"#38BDF8", action:() => setSection("members") },
          ].map((a, i) => (
            <button key={i} onClick={a.action}
              style={{ padding:"22px", borderRadius:"12px", border:`1px solid ${a.c}28`, background:`${a.c}07`, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"flex-start", gap:"12px", transition:"all .2s", textAlign:"left", outline:"none" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=`${a.c}55`; e.currentTarget.style.background=`${a.c}12`; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 8px 24px ${a.c}18`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=`${a.c}28`; e.currentTarget.style.background=`${a.c}07`; e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="none"; }}
            >
              <div style={{ color:a.c }}>{a.icon}</div>
              <div className="mono" style={{ fontSize:"10px", color:a.c, letterSpacing:".12em", fontWeight:700 }}>{a.label}</div>
            </button>
          ))}
        </div>

        {/* Announcement */}
        <Card>
          <SectionLabel>SEND ANNOUNCEMENT TO ALL MEMBERS</SectionLabel>
          <div style={{ marginBottom:"10px" }}>
            <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"5px" }}>TITLE</div>
            <input value={annTitle} onChange={e => setAnnTitle(e.target.value)} placeholder="New feature, market update, maintenance notice..." className="inp" />
          </div>
          <div style={{ marginBottom:"16px" }}>
            <div className="mono" style={{ fontSize:"8px", color:"var(--dim)", letterSpacing:".2em", marginBottom:"5px" }}>MESSAGE BODY</div>
            <textarea value={annBody} onChange={e => setAnnBody(e.target.value)} placeholder="Write your announcement here..." rows={4} className="inp" style={{ resize:"vertical" }} />
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"14px", flexWrap:"wrap" }}>
            <button onClick={sendAnnouncement} disabled={sending || !annTitle || !annBody} className="btn-g" style={{ display:"flex", alignItems:"center", gap:"8px", opacity:sending||!annTitle||!annBody?0.5:1 }}>
              <Send size={13} /> {sending ? "SENDING…" : "SEND ANNOUNCEMENT"}
            </button>
            {actionMsg && (
              <div className="mono" style={{ fontSize:"10px", color:"#00E87A", animation:"fadeUp .2s ease" }}>{actionMsg}</div>
            )}
          </div>
        </Card>

        {/* Refresh all data */}
        <Card style={{ display:"flex", alignItems:"center", gap:"16px", flexWrap:"wrap" }}>
          <div style={{ flex:1 }}>
            <SectionLabel>REFRESH ALL DATA</SectionLabel>
            <div style={{ fontSize:"12px", color:"var(--dim)" }}>Force reload of all statistics, member data, and analytics from Supabase</div>
          </div>
          <button onClick={async () => { setBooting(true); await loadAll(); }} className="btn-ghost" style={{ display:"flex", alignItems:"center", gap:"7px", flexShrink:0 }}>
            <RefreshCw size={13} /> REFRESH ALL
          </button>
        </Card>

      </div>
    );
  }

}
