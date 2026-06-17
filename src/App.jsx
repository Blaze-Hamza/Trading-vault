import { useState, useEffect, useRef } from "react";
import { supabase } from "./lib/supabase";
import { store, setDbUserId } from "./lib/db";
import AdminDashboard from "./AdminDashboard";
import { X, LayoutDashboard, TrendingUp, BookOpen, Target, BarChart2, BookMarked, Calculator, Lock, Unlock, LogOut, Star, ChevronDown, CheckCircle2, AlertTriangle, Clock, Zap, Shield, GraduationCap, PlayCircle, Award, ChevronRight, Users, Quote, RotateCcw, MessageCircle, Hash, Mic, Volume2, Radio, Send, AtSign, Bell, KeyRound, Fingerprint, ShieldCheck, ArrowRight, Eye, EyeOff, RefreshCw, TrendingDown, PieChart, DollarSign, Activity, LineChart, Percent, CalendarDays, Globe, Pin, Flame, ListChecks, Sigma, Minus, Plus, Copy, Download, BookText, Trophy, CalendarRange, Layers, ArrowUpDown, Scale, Hexagon, Sunrise, Camera, CheckSquare } from "lucide-react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Share+Tech+Mono&family=Inter:wght@400;500;600;700;800&display=swap');`;

const CSS = `
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --gold:#EA580C;--green:#00E87A;--blue:#38BDF8;--orange:#FB923C;
  --pink:#F472B6;--purple:#A78BFA;--red:#F87171;
  --bg:#07070F;--s1:#0D0D1C;--s2:#131328;--s3:#1A1A32;
  --b1:#1E1E38;--b2:#282845;--b3:#343458;
  --dim:#50508A;--mid:#8080B0;--muted:#B8B8D8;--text:#EEEEF8;
}
html,body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;overflow-x:hidden;font-size:15px;line-height:1.6;-webkit-font-smoothing:antialiased;}
input,button,select,textarea{font-family:'Inter',sans-serif;}
::selection{background:rgba(234,88,12,0.2);}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:var(--bg);}
::-webkit-scrollbar-thumb{background:var(--b3);border-radius:2px;}
body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
  background:radial-gradient(ellipse 110% 60% at 0% 0%,rgba(234,88,12,0.04) 0%,transparent 50%),
    radial-gradient(ellipse 80% 50% at 100% 100%,rgba(56,189,248,0.06) 0%,transparent 50%),
    radial-gradient(ellipse 60% 70% at 50% 50%,rgba(167,139,250,0.03) 0%,transparent 60%);}
body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:linear-gradient(rgba(234,88,12,0.008) 1px,transparent 1px),linear-gradient(90deg,rgba(234,88,12,0.008) 1px,transparent 1px);
  background-size:64px 64px;}

@keyframes scan{0%{top:-3px;opacity:0;}5%{opacity:1;}95%{opacity:1;}100%{top:100vh;opacity:0;}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
@keyframes floatIn{from{opacity:0;transform:translateY(12px) scale(0.98);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes glitch{0%,88%,100%{clip-path:none;transform:none;}
  89%{clip-path:polygon(0 10%,100% 10%,100% 22%,0 22%);transform:translateX(-4px);}
  91%{clip-path:polygon(0 55%,100% 55%,100% 68%,0 68%);transform:translateX(4px);}
  93%{clip-path:none;transform:none;}}
@keyframes pulse{0%,100%{opacity:0.45;}50%{opacity:1;}}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes ping{0%{transform:scale(1);opacity:0.6;}100%{transform:scale(2.6);opacity:0;}}
@keyframes ticker{0%{transform:translateX(0);}100%{transform:translateX(-50%)}}
@keyframes countUp{from{opacity:0;transform:scale(0.82);}to{opacity:1;transform:scale(1);}}
@keyframes shake{0%,100%{transform:translateX(0);}20%{transform:translateX(-10px);}40%{transform:translateX(10px);}60%{transform:translateX(-7px);}80%{transform:translateX(7px);}}
@keyframes sessGlow{0%,100%{box-shadow:0 0 0 0 transparent;}50%{box-shadow:0 0 0 3px rgba(0,232,122,0.15);}}
@keyframes slideDown{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:translateY(0);}}
@keyframes barIn{from{width:0;}to{width:var(--w);}}
@keyframes clockTick{0%{opacity:1;}49%{opacity:1;}50%{opacity:0;}99%{opacity:0;}100%{opacity:1;}}
@keyframes ringFill{from{stroke-dashoffset:var(--full);}to{stroke-dashoffset:var(--offset);}}
@keyframes sessionEnter{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
@keyframes digitFlip{0%{transform:translateY(-4px);opacity:0;}100%{transform:translateY(0);opacity:1;}}
@keyframes dotBreath{0%,100%{transform:scale(1);opacity:0.9;}50%{transform:scale(1.4);opacity:1;}}
@keyframes discordFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
@keyframes vaultReveal{0%{clip-path:inset(0 100% 0 0);}100%{clip-path:inset(0 0% 0 0);}}
@keyframes lockShake{0%,100%{transform:rotate(0);}20%{transform:rotate(-8deg);}40%{transform:rotate(8deg);}60%{transform:rotate(-5deg);}80%{transform:rotate(5deg);}}
@keyframes unlockPop{0%{transform:scale(1) rotate(0);}40%{transform:scale(1.18) rotate(-10deg);}70%{transform:scale(0.95) rotate(5deg);}100%{transform:scale(1) rotate(0);}opacity:1}
@keyframes particleFloat{0%{transform:translateY(0) translateX(0);opacity:0.8;}100%{transform:translateY(-60px) translateX(var(--dx));opacity:0;}}
@keyframes borderGlow{0%,100%{box-shadow:0 0 0 0 rgba(234,88,12,0);}50%{box-shadow:0 0 0 4px rgba(234,88,12,0.12),0 0 32px rgba(234,88,12,0.08);}}
@keyframes inputFocus{from{box-shadow:0 0 0 0 rgba(234,88,12,0);}to{box-shadow:0 0 0 3px rgba(234,88,12,0.12),inset 0 1px 0 rgba(234,88,12,0.08);}}
@keyframes stepIn{from{opacity:0;transform:translateX(16px);}to{opacity:1;transform:translateX(0);}}
@keyframes logoSpin{to{transform:rotate(360deg);}}
@keyframes denied{0%,100%{background:rgba(248,113,113,0.06);}50%{background:rgba(248,113,113,0.12);}}
.auth-inp{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:12px;color:#fff;font-family:"Inter",sans-serif;font-size:16px;padding:16px 18px;width:100%;outline:none;text-align:center;letter-spacing:0.25em;transition:border-color .2s,box-shadow .2s;backdrop-filter:blur(8px);}
.auth-inp:focus{border-color:rgba(234,88,12,0.5);box-shadow:0 0 0 3px rgba(234,88,12,0.1),inset 0 1px 0 rgba(234,88,12,0.06);}
.auth-inp::placeholder{letter-spacing:0.1em;color:rgba(255,255,255,0.2);}
.auth-inp:-webkit-autofill,.auth-inp:-webkit-autofill:hover,.auth-inp:-webkit-autofill:focus{-webkit-box-shadow:0 0 0px 1000px rgba(30,30,56,0.98) inset !important;-webkit-text-fill-color:#fff !important;caret-color:#fff;}
.auth-btn-primary{width:100%;padding:16px;border-radius:12px;font-weight:700;font-size:14px;letter-spacing:0.04em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:all .2s ease;outline:none;border:none;}
.auth-btn-primary:hover{transform:translateY(-2px);}
.auth-btn-ghost{width:100%;padding:12px;border-radius:10px;font-size:12px;font-weight:500;cursor:pointer;background:none;border:1px solid rgba(255,255,255,0.08);color:rgba(255,255,255,0.35);letter-spacing:0.04em;transition:all .2s;outline:none;}
.auth-btn-ghost:hover{border-color:rgba(255,255,255,0.18);color:rgba(255,255,255,0.6);}
@keyframes msgSlide{from{opacity:0;transform:translateX(-12px);}to{opacity:1;transform:translateX(0);}}
.disc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:clamp(28px,4vw,52px);align-items:start;}
.disc-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;}
@media(max-width:900px){.disc-grid{grid-template-columns:1fr;}.disc-cards{grid-template-columns:repeat(2,1fr);}}
@media(max-width:520px){.disc-cards{grid-template-columns:1fr 1fr;}}
.conf-layout{display:grid;grid-template-columns:1fr 320px;gap:24px;align-items:start;}
@media(max-width:900px){.conf-layout{grid-template-columns:1fr;}}
@keyframes onlinePulse{0%,100%{box-shadow:0 0 0 0 rgba(0,232,122,0);}50%{box-shadow:0 0 0 4px rgba(0,232,122,0.15);}}
@keyframes channelHover{from{background:transparent;}to{background:rgba(255,255,255,0.05);}}
.discord-msg{animation:msgSlide .3s ease both;}
.discord-channel:hover{background:rgba(255,255,255,0.04);cursor:pointer;}
@keyframes radarSpin{to{transform:rotate(360deg);}}
@keyframes radarPing{0%{transform:scale(1);opacity:0.7;}100%{transform:scale(2.8);opacity:0;}}

.card{background:var(--s1);border:1px solid var(--b1);border-radius:12px;position:relative;overflow:hidden;transition:transform 0.2s,border-color 0.2s,box-shadow 0.2s;}
.card:hover{transform:translateY(-2px);border-color:var(--b2);box-shadow:0 12px 40px rgba(0,0,0,0.5);}
.mono{font-family:'Share Tech Mono',monospace;}
.disp{font-family:'Bebas Neue',sans-serif;}
.badge{display:inline-flex;align-items:center;font-family:'Share Tech Mono',monospace;font-size:9px;letter-spacing:0.15em;padding:3px 8px;border-radius:4px;border:1px solid;}
.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;}
.inp{background:var(--s2);border:1px solid var(--b2);border-radius:8px;color:var(--text);font-family:'Inter',sans-serif;font-size:14px;padding:10px 14px;width:100%;outline:none;transition:border-color 0.2s,box-shadow 0.2s;}
.inp:focus{border-color:rgba(234,88,12,0.5);box-shadow:0 0 0 3px rgba(234,88,12,0.07);}
.btn-g{background:linear-gradient(135deg,rgba(234,88,12,.18),rgba(234,88,12,.06));border:1px solid rgba(234,88,12,.4);color:var(--gold);border-radius:8px;padding:11px 22px;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}
.btn-g:hover{background:linear-gradient(135deg,rgba(234,88,12,.28),rgba(234,88,12,.1));border-color:rgba(234,88,12,.65);transform:translateY(-1px);}
.btn-gr{background:linear-gradient(135deg,rgba(0,232,122,.14),rgba(0,232,122,.04));border:1px solid rgba(0,232,122,.35);color:var(--green);border-radius:8px;padding:11px 22px;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}
.btn-gr:hover{transform:translateY(-1px);border-color:rgba(0,232,122,.6);}
.btn-b{background:linear-gradient(135deg,rgba(56,189,248,.14),rgba(56,189,248,.04));border:1px solid rgba(56,189,248,.35);color:var(--blue);border-radius:8px;padding:11px 22px;font-weight:600;font-size:13px;cursor:pointer;transition:all .18s;}
.btn-b:hover{transform:translateY(-1px);border-color:rgba(56,189,248,.6);}
.btn-ghost{background:none;border:1px solid var(--b2);color:var(--mid);border-radius:8px;padding:10px 20px;font-size:12px;cursor:pointer;transition:all .18s;}
.btn-ghost:hover{border-color:var(--b3);color:var(--muted);}
select option{background:var(--s2);color:var(--text);}
@keyframes paywall-enter{from{opacity:0;transform:translateY(14px) scale(0.97);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes icon-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
.paywall-ghost{filter:blur(3px) saturate(0.35);opacity:0.22;pointer-events:none;user-select:none;}
.paywall-card{animation:paywall-enter .45s cubic-bezier(0.16,1,0.3,1) both;}
@keyframes cellPop{0%{transform:scale(0.6);opacity:0;}70%{transform:scale(1.08);}100%{transform:scale(1);opacity:1;}}
@keyframes winPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,232,122,0);}50%{box-shadow:0 0 0 4px rgba(0,232,122,0.15);}}
@keyframes lossPulse{0%,100%{box-shadow:0 0 0 0 rgba(248,113,113,0);}50%{box-shadow:0 0 0 4px rgba(248,113,113,0.15);}}
@keyframes sotdFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-3px);}}
.cheat-card{transition:transform .18s,box-shadow .18s,border-color .18s;}
.cheat-card:hover{transform:translateY(-2px);box-shadow:0 10px 32px rgba(0,0,0,0.5);}
.month-cell{transition:transform .15s,box-shadow .15s;}
.month-cell:hover{transform:scale(1.08);z-index:2;}
.calc-tab-btn{transition:all .18s;border-radius:8px;}
.calc-tab-btn:hover{background:rgba(255,255,255,0.05);}
@keyframes modalIn{from{opacity:0;transform:scale(0.92) translateY(20px);}to{opacity:1;transform:scale(1) translateY(0);}}
@keyframes overlayIn{from{opacity:0;}to{opacity:1;}}
@keyframes shimmerGold{0%{background-position:-200% center;}100%{background-position:200% center;}}
@keyframes lockBounce{0%,100%{transform:translateY(0);}40%{transform:translateY(-6px);}70%{transform:translateY(-2px);}}
.locked-blur{filter:blur(5px);pointer-events:none;user-select:none;opacity:0.35;}
.vault-badge{display:inline-flex;align-items:center;gap:5px;background:linear-gradient(135deg,rgba(234,88,12,0.18),rgba(251,146,60,0.1));border:1px solid rgba(234,88,12,0.45);color:var(--gold);border-radius:20px;padding:4px 12px;font-size:11px;font-weight:700;letter-spacing:0.05em;}
.free-badge{display:inline-flex;align-items:center;gap:5px;background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.3);color:#38BDF8;border-radius:20px;padding:4px 12px;font-size:11px;font-weight:700;letter-spacing:0.05em;}
.btn-upgrade{background:linear-gradient(135deg,#EA580C,#FB923C);border:none;color:#07070F;border-radius:10px;padding:14px 28px;font-weight:800;font-size:14px;cursor:pointer;transition:all .2s;letter-spacing:0.03em;box-shadow:0 4px 24px rgba(234,88,12,0.35);}
.btn-upgrade:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(234,88,12,0.5);}

/* ─── SIDEBAR LAYOUT ─────────────────────────────────────────────────── */
.sidebar-nav{position:fixed;left:0;top:0;bottom:0;width:220px;background:rgba(9,9,18,0.98);border-right:1px solid rgba(255,255,255,0.06);display:flex;flex-direction:column;z-index:200;backdrop-filter:blur(20px);overflow:hidden;transition:width 250ms ease;}
.sidebar-item{display:flex;align-items:center;height:44px;cursor:pointer;position:relative;border-radius:8px;margin:1px 8px;border-left:3px solid transparent;transition:background .15s ease,border-color .15s ease;padding:0 8px;gap:0;border:none;outline:none;text-align:left;width:calc(100% - 16px);}
.sidebar-item:hover{background:rgba(255,255,255,0.04);}
.sidebar-item.active{background:rgba(234,88,12,0.08) !important;border-left:3px solid var(--gold) !important;}
.sidebar-item.active .sb-icon{color:var(--gold);}
.sidebar-item.active .sb-label{color:var(--gold);font-weight:700;}
.sb-icon{color:var(--dim);width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:8px;flex-shrink:0;transition:color .15s;}
.sb-label{font-size:12px;font-weight:600;color:var(--mid);letter-spacing:.025em;transition:color .15s;white-space:nowrap;overflow:hidden;}
.sb-section{font-family:'Share Tech Mono',monospace;font-size:8px;letter-spacing:.3em;color:var(--b3);padding:14px 20px 5px;text-transform:uppercase;}
.sb-wordmark{}
.content-area{margin-left:220px;min-height:100vh;display:flex;flex-direction:column;transition:margin-left .2s ease;}
.sidebar-tooltip{display:none;position:absolute;left:72px;background:rgba(9,9,18,0.96);border:1px solid rgba(255,255,255,0.1);border-radius:6px;padding:6px 10px;font-size:11px;font-weight:600;color:var(--text);white-space:nowrap;pointer-events:none;z-index:300;}
.top-content-bar{display:flex;align-items:center;justify-content:space-between;padding:10px 24px;border-bottom:1px solid rgba(255,255,255,0.04);background:rgba(7,7,15,0.6);backdrop-filter:blur(8px);position:sticky;top:36px;z-index:100;}
.mobile-top-bar{display:none;align-items:center;padding:0 16px;height:52px;background:rgba(9,9,18,0.98);border-bottom:1px solid rgba(255,255,255,0.06);position:sticky;top:0;z-index:150;backdrop-filter:blur(16px);}
.mobile-bottom-nav{display:none;position:fixed;bottom:0;left:0;right:0;height:64px;background:rgba(9,9,18,0.98);border-top:1px solid rgba(255,255,255,0.06);z-index:200;backdrop-filter:blur(20px);}
.mob-nav-inner{display:flex;height:100%;align-items:stretch;}
.mob-tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;border:none;background:none;outline:none;color:var(--dim);transition:color .15s;padding:0;}
.mob-tab.active{color:var(--gold);}
.mob-tab-label{font-family:'Share Tech Mono',monospace;font-size:8px;letter-spacing:.06em;}
.mobile-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.75);z-index:250;backdrop-filter:blur(4px);}
.mobile-drawer{position:fixed;left:0;top:0;bottom:0;width:280px;background:rgba(9,9,18,0.99);z-index:260;border-right:1px solid rgba(255,255,255,0.08);display:flex;flex-direction:column;animation:drawerIn .25s cubic-bezier(.16,1,.3,1) both;}
@keyframes drawerIn{from{transform:translateX(-100%);}to{transform:translateX(0);}}
.page-transition{animation:pgFade .18s ease both;}
@keyframes pgFade{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:translateY(0);}}
.skeleton{display:inline-block;background:linear-gradient(90deg,var(--s1) 25%,var(--s2) 50%,var(--s1) 75%);background-size:400px 100%;animation:skl 1.5s ease-in-out infinite;border-radius:6px;}
@keyframes skl{0%{background-position:-400px 0;}100%{background-position:400px 0;}}
::-webkit-scrollbar-thumb{background:rgba(234,88,12,0.22);border-radius:2px;}

.sidebar-nav.sb-collapsed .sidebar-item:hover .sidebar-tooltip{display:block;}
@media(max-width:1024px){
  .sidebar-nav{width:64px !important;}
  .sb-label,.sb-section,.sb-wordmark{display:none !important;}
  .sidebar-item{justify-content:center;margin:1px 6px;padding:0;width:calc(100% - 12px);}
  .content-area{margin-left:64px !important;transition:none;}
  .sidebar-item:hover .sidebar-tooltip{display:block;}
}
@media(max-width:768px){
  .sidebar-nav{display:none !important;}
  .content-area{margin-left:0 !important;padding-bottom:68px;}
  .mobile-bottom-nav{display:block;}
  .mob-nav-inner{display:flex;height:100%;align-items:stretch;}
  .mobile-top-bar{display:flex;}
  .top-content-bar{display:none !important;}
}
`;

// store and supabase imported from ./lib/db and ./lib/supabase

// ─── TIER CONFIG ─────────────────────────────────────────────────────────
const TIERS = {
  FREE:  { id:"FREE",  label:"Free",         price:"KSH 0",     color:"#38BDF8" },
  VAULT: { id:"VAULT", label:"Vault Member", price:"KSH 5,000/mo", color:"#EA580C" },
};

// Which tabs/features are locked for free users
const LOCKED_TABS   = [1,2,3,4,5,6,7,8,9]; // all locked for free
const FREE_PREVIEW  = [1,2];          // BIAS + ICT BIBLE: show preview, not full content

// Locked concept indices (free users see 3, rest locked)
const FREE_CONCEPTS = 3;
const FREE_SETUPS   = 1;

// ─── UPGRADE MODAL ────────────────────────────────────────────────────────
function UpgradeModal({onClose,onUpgrade}){
  return(
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",backdropFilter:"blur(8px)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",animation:"overlayIn .25s ease"}}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:"520px",background:"var(--s1)",border:"1px solid rgba(234,88,12,0.3)",borderRadius:"16px",overflow:"hidden",animation:"modalIn .3s ease",boxShadow:"0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(234,88,12,0.1)"}}>
        {/* Gold top bar */}
        <div style={{height:"4px",background:"linear-gradient(to right,#EA580C,#FB923C,#F472B6)"}}/>
        <div style={{padding:"32px 28px"}}>
          {/* Header */}
          <div style={{textAlign:"center",marginBottom:"28px"}}>
            <div style={{marginBottom:"12px",animation:"lockBounce 2s ease infinite",display:"flex",justifyContent:"center"}}><Shield size={44} strokeWidth={1.2} style={{color:"var(--gold)"}}/></div>
            <div className="disp" style={{fontSize:"clamp(28px,6vw,42px)",letterSpacing:".06em",background:"linear-gradient(135deg,#EA580C,#FB923C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 20px rgba(234,88,12,0.3))"}}>VAULT MEMBER</div>
            <div style={{fontSize:"14px",color:"var(--muted)",marginTop:"8px",lineHeight:"1.6"}}>Unlock the complete ICT trading system.<br/>Everything you need to trade like a professional.</div>
          </div>

          {/* What you get */}
          <div style={{background:"var(--s2)",borderRadius:"12px",padding:"20px",marginBottom:"20px",border:"1px solid var(--b2)"}}>
            <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"14px"}}>WHAT YOU UNLOCK</div>
            <div style={{display:"grid",gap:"10px"}}>
              {[
                {icon:<TrendingUp size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"Daily Bias",desc:"HTF analysis posted before every session"},
                {icon:<BookOpen size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"Full ICT Bible",desc:"All 12 concepts with complete breakdowns"},
                {icon:<Target size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"All 6 Setups",desc:"Step-by-step execution checklists"},
                {icon:<BarChart2 size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"Pairs Guide",desc:"6 instruments with sizing and killzone maps"},
                {icon:<BookMarked size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"Trade Journal",desc:"Persistent storage, stats, win rate tracking"},
                {icon:<Calculator size={16} strokeWidth={1.8} style={{color:"var(--gold)"}}/>,label:"Calculators",desc:"Position size, RR, daily target planner"},
              ].map((f,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"12px"}}>
                  <div style={{width:"32px",height:"32px",borderRadius:"8px",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"16px"}}>{f.icon}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:"13px",color:"var(--text)"}}>{f.label}</div>
                    <div style={{fontSize:"12px",color:"var(--mid)"}}>{f.desc}</div>
                  </div>
                  <div style={{marginLeft:"auto",flexShrink:0}}><CheckCircle2 size={16} strokeWidth={2} style={{color:"#00E87A"}}/></div>
                </div>
              ))}
            </div>
          </div>

          {/* Price */}
          <div style={{textAlign:"center",marginBottom:"20px"}}>
            <div style={{display:"flex",alignItems:"baseline",justifyContent:"center",gap:"4px",marginBottom:"4px"}}>
              <div className="disp" style={{fontSize:"clamp(36px,8vw,52px)",color:"var(--gold)",letterSpacing:".04em",textShadow:"0 0 24px rgba(234,88,12,0.4)"}}>KSH 5,000</div>
              <div style={{fontSize:"14px",color:"var(--mid)",fontWeight:600}}>/month</div>
            </div>
            <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".2em"}}>CANCEL ANYTIME · INSTANT ACCESS</div>
          </div>

          {/* CTA */}
          <button className="btn-upgrade" onClick={onUpgrade} style={{width:"100%",fontSize:"15px",padding:"16px"}}>
            UNLOCK VAULT — KSH 5,000/MO
          </button>
          <div style={{textAlign:"center",marginTop:"12px",fontSize:"12px",color:"var(--dim)"}}>
            Pay via M-PESA · Instant activation · Cancel anytime
          </div>

          <button onClick={onClose} style={{width:"100%",marginTop:"10px",background:"none",border:"none",color:"var(--dim)",cursor:"pointer",fontSize:"12px",padding:"8px"}}>
            Maybe later — stay on Free
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── LOCK OVERLAY (inline over content) ──────────────────────────────────
function LockOverlay({onUpgrade,label="VAULT MEMBERS ONLY",compact=false}){
  if(compact) return(
    <div onClick={onUpgrade} style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(234,88,12,0.07)",border:"1px solid rgba(234,88,12,0.25)",borderRadius:"8px",padding:"8px 14px",cursor:"pointer",transition:"all .2s"}} onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(234,88,12,0.5)"} onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(234,88,12,0.25)"}>
      <Lock size={14} strokeWidth={2} style={{color:"var(--gold)",flexShrink:0}}/>
      <div>
        <div style={{fontSize:"12px",fontWeight:700,color:"var(--gold)"}}>Vault Members Only</div>
        <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".1em"}}>Tap to upgrade</div>
      </div>
      <span style={{color:"var(--gold)",marginLeft:"auto",fontSize:"12px"}}>→</span>
    </div>
  );
  return(
    <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"linear-gradient(to bottom,rgba(7,7,15,0) 0%,rgba(7,7,15,0.92) 35%,rgba(7,7,15,0.98) 100%)",zIndex:10,borderRadius:"inherit",padding:"24px",textAlign:"center",cursor:"pointer"}} onClick={onUpgrade}>
      <div style={{marginBottom:"10px",animation:"lockBounce 2s ease infinite",display:"flex",justifyContent:"center"}}><Lock size={32} strokeWidth={1.5} style={{color:"var(--gold)"}}/></div>
      <div className="vault-badge" style={{marginBottom:"8px",display:"inline-flex",alignItems:"center",gap:"5px"}}><Star size={11} fill="currentColor" strokeWidth={0}/>{label}</div>
      <div style={{fontSize:"13px",color:"var(--muted)",marginBottom:"14px",lineHeight:"1.6",maxWidth:"240px"}}>This content is exclusive to Vault Members</div>
      <button className="btn-upgrade" style={{padding:"11px 24px",fontSize:"13px"}}>Unlock — KSH 5,000/mo</button>
    </div>
  );
}

// ─── FREE TIER HOME PROMO ─────────────────────────────────────────────────
function FreeTierBanner({onUpgrade}){
  return(
    <div style={{position:"relative",overflow:"hidden",borderRadius:"16px",background:"linear-gradient(135deg,rgba(234,88,12,0.08) 0%,rgba(251,146,60,0.05) 50%,rgba(244,114,182,0.06) 100%)",border:"1px solid rgba(234,88,12,0.25)",padding:"28px 24px",marginBottom:"28px"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#EA580C,#FB923C,#F472B6)"}}/>
      <div style={{position:"absolute",right:"-20px",top:"-20px",width:"160px",height:"160px",borderRadius:"50%",background:"radial-gradient(circle,rgba(234,88,12,0.12),transparent 70%)",pointerEvents:"none"}}/>
      <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"12px",flexWrap:"wrap"}}>
        <span className="free-badge">FREE TIER</span>
        <span style={{fontSize:"12px",color:"var(--mid)"}}>You're on the free plan</span>
      </div>
      <div className="disp" style={{fontSize:"clamp(20px,4vw,28px)",letterSpacing:".06em",color:"var(--gold)",marginBottom:"8px"}}>UPGRADE TO VAULT MEMBER</div>
      <div style={{fontSize:"14px",color:"var(--muted)",lineHeight:"1.7",marginBottom:"18px",maxWidth:"480px"}}>
        Get full access to the ICT Bible, all 6 setups, daily bias analysis, pairs guide, trade journal, and all calculators. Everything you need to trade with edge.
      </div>
      <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"20px"}}>
        {["Daily Bias","Full ICT Bible","All Setups","Trade Journal","Calculators","Pairs Guide"].map((f,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--muted)",background:"rgba(255,255,255,0.04)",borderRadius:"6px",padding:"4px 10px",border:"1px solid var(--b2)"}}>
            <CheckCircle2 size={12} strokeWidth={2.5} style={{color:"var(--gold)",flexShrink:0}}/>{" "}{f}
          </div>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap"}}>
        <button className="btn-upgrade" onClick={onUpgrade} style={{display:"inline-flex",alignItems:"center",gap:"8px"}}><Unlock size={14} strokeWidth={2.5}/>Unlock Everything — KSH 5,000/mo</button>
        <div className="mono" style={{fontSize:"10px",color:"var(--dim)"}}>M-PESA · Cancel anytime</div>
      </div>
    </div>
  );
}

// ─── PREVIEW LOCK GATE (wraps tab content partially) ─────────────────────
function PreviewGate({children,onUpgrade,previewCount=2,total,label}){
  // Shows `previewCount` items, then a lock wall
  return(
    <div>
      {children}
      <div style={{position:"relative",marginTop:"14px"}}>
        {/* Teaser of more locked items */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,340px),1fr))",gap:"14px",opacity:.25,filter:"blur(3px)",pointerEvents:"none",userSelect:"none"}}>
          {[...Array(Math.min(3,total-previewCount))].map((_,i)=>(
            <div key={i} className="card" style={{padding:"20px",minHeight:"100px"}}>
              <div style={{height:"16px",background:"var(--b2)",borderRadius:"4px",width:"60%",marginBottom:"10px"}}/>
              <div style={{height:"12px",background:"var(--b1)",borderRadius:"4px",width:"90%",marginBottom:"8px"}}/>
              <div style={{height:"12px",background:"var(--b1)",borderRadius:"4px",width:"75%"}}/>
            </div>
          ))}
        </div>
        {/* Lock wall */}
        <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"linear-gradient(to bottom,transparent 0%,rgba(7,7,15,0.96) 30%)",borderRadius:"12px",padding:"32px",textAlign:"center"}}>
          <div style={{marginBottom:"12px",animation:"lockBounce 2s ease infinite",display:"flex",justifyContent:"center"}}><Lock size={36} strokeWidth={1.2} style={{color:"var(--gold)"}}/></div>
          <div className="vault-badge" style={{marginBottom:"10px",fontSize:"12px",display:"inline-flex",alignItems:"center",gap:"5px"}}><Star size={11} fill="currentColor" strokeWidth={0}/>VAULT MEMBERS ONLY</div>
          <div style={{fontSize:"14px",color:"var(--muted)",marginBottom:"6px",fontWeight:600}}>{label}</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--dim)",marginBottom:"18px",letterSpacing:".1em"}}>{total-previewCount} MORE LOCKED BELOW</div>
          <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"12px 28px",fontSize:"13px",display:"inline-flex",alignItems:"center",gap:"8px"}}><Unlock size={14} strokeWidth={2.5}/>Unlock All — KSH 5,000/mo</button>
        </div>
      </div>
    </div>
  );
}

function useClock(){const[t,setT]=useState(new Date());useEffect(()=>{const id=setInterval(()=>setT(new Date()),1000);return()=>clearInterval(id);},[]);return t;}
const clamp=(min,vw,max)=>`clamp(${min}px,${vw}vw,${max}px)`;

const SESS=[
  {n:"ASIA",  s:19,e:24, eat:"2AM–7AM",   c:"#A78BFA",kz:false},
  {n:"LONDON",s:2, e:5,  eat:"9AM–12PM",  c:"#38BDF8",kz:true},
  {n:"NY AM", s:8.5,e:12,eat:"3:30–7PM",  c:"#00E87A",kz:true},
  {n:"LUNCH", s:12,e:13.5,eat:"7–8:30PM", c:"#F87171",kz:false},
  {n:"NY PM", s:13.5,e:16,eat:"8:30–11PM",c:"#FB923C",kz:true},
];
const SBW=[
  {n:"SB 1",s:10,e:11,eat:"5PM–6PM EAT"},
  {n:"SB 2",s:14,e:15,eat:"9PM–10PM EAT"},
  {n:"SB 3",s:20,e:21,eat:"3AM–4AM EAT"},
];
const nyH=now=>{const ny=new Date(now.toLocaleString("en-US",{timeZone:"America/New_York"}));return ny.getHours()+ny.getMinutes()/60+ny.getSeconds()/3600;};
const nyHMS=now=>{const ny=new Date(now.toLocaleString("en-US",{timeZone:"America/New_York"}));return{h:ny.getHours(),m:ny.getMinutes(),s:ny.getSeconds()};};
const eatHMS=now=>{const e=new Date(now.toLocaleString("en-US",{timeZone:"Africa/Nairobi"}));return{h:e.getHours(),m:e.getMinutes(),s:e.getSeconds(),d:e};};
const p2=n=>String(Math.floor(n)).padStart(2,"0");
const fmtT=(h,m,s)=>`${p2(h)}:${p2(m)}${s!=null?":"+p2(s):""}`;
const actSess=h=>{if(h>=19||h<2)return 0;if(h>=2&&h<5)return 1;if(h>=8.5&&h<12)return 2;if(h>=12&&h<13.5)return 3;if(h>=13.5&&h<16)return 4;return -1;};
const actSB=h=>SBW.findIndex(w=>h>=w.s&&h<w.e);
const nextKZ=h=>{
  const all=[...SESS.filter(s=>s.kz).map(s=>({n:s.n,s:s.s,eat:s.eat,c:s.c,type:"kz"})),...SBW.map(w=>({...w,c:"#EA580C",type:"sb"}))];
  let nxt=all.find(x=>x.s>h)||all[0];
  const diff=nxt.s>h?nxt.s-h:24-h+nxt.s;
  return{secs:Math.round(diff*3600),name:nxt.n,eat:nxt.eat,c:nxt.c,type:nxt.type};
};

function KillzoneCountdown(){
  const now=useClock();
  const h=nyH(now);const ny=nyHMS(now);const eat=eatHMS(now);
  const aS=actSess(h);const aSB=actSB(h);
  const{secs,name,eat:eatT,c,type}=nextKZ(h);
  const hh=Math.floor(secs/3600),mm=Math.floor((secs%3600)/60),ss=secs%60;
  const isKZ=aS>=0&&SESS[aS]?.kz;
  const sessColor=isKZ?SESS[aS].c:"#50508A";
  const totalSecsInWindow=isKZ?(SESS[aS].e-SESS[aS].s)*3600:secs;
  const secsElapsed=isKZ?totalSecsInWindow-secs:0;
  const ringPct=isKZ?Math.min(secsElapsed/totalSecsInWindow,1):0;
  const dayPct=((ny.h*3600+ny.m*60+ny.s)/86400);
  const nyNow=ny.h+ny.m/60;

  return(
    <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>

      {/* ── ROW 1: dual clocks ── */}
      <div className="card" style={{padding:"10px 14px",borderColor:"rgba(255,255,255,0.06)"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:"8px",alignItems:"center"}}>
          {/* NY */}
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div>
              <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"3px"}}>NEW YORK</div>
              <div style={{display:"flex",alignItems:"baseline",gap:"2px"}}>
                <span className="disp" style={{fontSize:"28px",color:"#EA580C",letterSpacing:".04em",lineHeight:1}}>{p2(ny.h)}</span>
                <span className="mono" style={{fontSize:"16px",color:"rgba(234,88,12,0.5)",animation:"clockTick 1s step-end infinite",lineHeight:1}}>:</span>
                <span className="disp" style={{fontSize:"28px",color:"#EA580C",letterSpacing:".04em",lineHeight:1}}>{p2(ny.m)}</span>
                <span className="disp" style={{fontSize:"13px",color:"rgba(234,88,12,0.5)",marginLeft:"2px",lineHeight:1}}>{ny.h>=12?"PM":"AM"}</span>
              </div>
            </div>
            <svg width="36" height="36" style={{flexShrink:0}}>
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(234,88,12,0.08)" strokeWidth="2.5"/>
              <circle cx="18" cy="18" r="14" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round"
                strokeDasharray={2*Math.PI*14} strokeDashoffset={2*Math.PI*14*(1-dayPct)}
                style={{transform:"rotate(-90deg)",transformOrigin:"50% 50%",transition:"stroke-dashoffset 1s linear"}}/>
              <text x="18" y="22" textAnchor="middle" fontFamily="'Share Tech Mono',monospace" fontSize="7" fill="rgba(234,88,12,0.7)">{Math.round(dayPct*100)}%</text>
            </svg>
          </div>
          {/* divider */}
          <div style={{width:"1px",height:"36px",background:"rgba(255,255,255,0.06)",flexShrink:0}}/>
          {/* EAT */}
          <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
            <div>
              <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"3px"}}>NAIROBI · EAT</div>
              <div style={{display:"flex",alignItems:"baseline",gap:"2px"}}>
                <span className="disp" style={{fontSize:"28px",color:"#38BDF8",letterSpacing:".04em",lineHeight:1}}>{p2(eat.h)}</span>
                <span className="mono" style={{fontSize:"16px",color:"rgba(56,189,248,0.5)",animation:"clockTick 1s step-end infinite",lineHeight:1}}>:</span>
                <span className="disp" style={{fontSize:"28px",color:"#38BDF8",letterSpacing:".04em",lineHeight:1}}>{p2(eat.m)}</span>
                <span className="disp" style={{fontSize:"13px",color:"rgba(56,189,248,0.5)",marginLeft:"2px",lineHeight:1}}>{eat.h>=12?"PM":"AM"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── ROW 2: active session + countdown ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:"6px",alignItems:"stretch"}}>
        <div className="card" style={{padding:"10px 14px",borderColor:`${sessColor}33`,background:`${sessColor}07`,position:"relative",overflow:"hidden",transition:"border-color .4s,background .4s"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(to right,${sessColor},${sessColor}44)`,transition:"background .4s"}}/>
          {isKZ&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 0% 50%,${sessColor}10,transparent 55%)`,pointerEvents:"none"}}/>}
          <div style={{position:"relative"}}>
            <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"6px"}}>
              <div style={{position:"relative",width:"8px",height:"8px",flexShrink:0}}>
                {isKZ&&<div style={{position:"absolute",inset:0,borderRadius:"50%",background:sessColor,animation:"radarPing 1.8s ease-out infinite"}}/>}
                <div style={{position:"absolute",inset:0,borderRadius:"50%",background:isKZ?sessColor:"var(--b3)"}}/>
              </div>
              <div className="disp" style={{fontSize:"clamp(18px,3.5vw,24px)",color:sessColor,letterSpacing:".08em",lineHeight:1,textShadow:isKZ?`0 0 20px ${sessColor}55`:"none",transition:"all .4s"}}>{isKZ?SESS[aS].n:"OFF HOURS"}</div>
              {isKZ&&<span className="mono" style={{fontSize:"9px",color:sessColor,opacity:.8}}>{SESS[aS].eat} EAT</span>}
            </div>
            {isKZ?(
              <div>
                <div style={{height:"3px",background:"rgba(255,255,255,0.06)",borderRadius:"2px",overflow:"hidden"}}>
                  <div style={{height:"100%",background:`linear-gradient(to right,${sessColor},${sessColor}88)`,width:`${Math.round(ringPct*100)}%`,transition:"width 1s linear",borderRadius:"2px"}}/>
                </div>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginTop:"4px"}}>{Math.round(ringPct*100)}% ELAPSED</div>
              </div>
            ):(
              <div className="mono" style={{fontSize:"10px",color:"var(--dim)"}}>Next killzone incoming</div>
            )}
          </div>
        </div>
        {/* Compact countdown */}
        <div className="card" style={{padding:"10px 14px",borderColor:`${c}22`,background:`${c}06`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minWidth:"120px",gap:"3px"}}>
          <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".2em"}}>{isKZ?"ENDS IN":"NEXT UP"}</div>
          <div style={{display:"flex",alignItems:"baseline",gap:"1px"}}>
            <span className="disp" style={{fontSize:"22px",color:c,letterSpacing:".04em",lineHeight:1}}>{p2(hh)}</span>
            <span className="mono" style={{fontSize:"12px",color:`${c}66`,animation:"clockTick 1s step-end infinite"}}>:</span>
            <span className="disp" style={{fontSize:"22px",color:c,letterSpacing:".04em",lineHeight:1}}>{p2(mm)}</span>
            <span className="mono" style={{fontSize:"12px",color:`${c}66`,animation:"clockTick 1s step-end infinite"}}>:</span>
            <span className="disp" style={{fontSize:"16px",color:`${c}88`,letterSpacing:".04em",lineHeight:1}}>{p2(ss)}</span>
          </div>
          <div className="mono" style={{fontSize:"8px",color:c,letterSpacing:".08em",textAlign:"center"}}>{name}{type==="sb"?" · SB":""}</div>
          <div className="mono" style={{fontSize:"7px",color:"var(--dim)",textAlign:"center"}}>{eatT}</div>
        </div>
      </div>

      {/* ── ROW 3: session timeline strip ── */}
      <div className="card" style={{padding:"8px 12px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0",position:"relative"}}>
          {/* Track line */}
          <div style={{position:"absolute",left:"12px",right:"12px",top:"50%",height:"1px",background:"rgba(255,255,255,0.06)",transform:"translateY(-50%)",zIndex:0}}/>
          {SESS.map((s,i)=>{
            const isActive=aS===i;
            const isPast=aS>i||(aS===-1&&i<2);
            const col=isActive?s.c:isPast?"var(--b2)":"var(--dim)";
            return(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"3px",position:"relative",zIndex:1}}>
                <div style={{width:"8px",height:"8px",borderRadius:"50%",background:isActive?s.c:isPast?"var(--b2)":"var(--b2)",border:`1px solid ${isActive?s.c:isPast?"var(--b2)":"var(--b3)"}`,boxShadow:isActive?`0 0 8px ${s.c}88`:""}}/>
                <div className="disp" style={{fontSize:"9px",color:col,letterSpacing:".04em",whiteSpace:"nowrap"}}>{s.n}</div>
                {s.kz&&<div style={{width:"4px",height:"2px",borderRadius:"1px",background:isActive?s.c:isPast?"var(--b2)":"var(--b3)"}}/>}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── ROW 4: silver bullet pills ── */}
      <div className="card" style={{padding:"8px 12px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"}}>
          <span className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".25em",flexShrink:0}}>SB WINDOWS</span>
          {SBW.map((w,i)=>{
            const isActive=aSB===i;
            const isPast=w.e<=nyNow&&!(nyNow>=19);
            const minsUntil=w.s>nyNow?Math.round((w.s-nyNow)*60):null;
            return(
              <div key={i} style={{display:"inline-flex",alignItems:"center",gap:"5px",padding:"4px 10px",borderRadius:"20px",border:`1px solid ${isActive?"rgba(234,88,12,0.55)":isPast?"rgba(255,255,255,0.05)":"rgba(234,88,12,0.15)"}`,background:isActive?"rgba(234,88,12,0.1)":isPast?"rgba(255,255,255,0.015)":"transparent",transition:"all .3s"}}>
                {isActive&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#EA580C",animation:"dotBreath 1.2s ease infinite",flexShrink:0}}/>}
                <span className="mono" style={{fontSize:"9px",color:isActive?"#EA580C":isPast?"var(--b3)":"var(--dim)",letterSpacing:".06em"}}>{w.n}</span>
                <span className="mono" style={{fontSize:"7px",color:isActive?"rgba(234,88,12,0.65)":"var(--b3)",letterSpacing:".04em"}}>{w.eat.split("EAT")[0].trim()}</span>
                {isActive&&<span className="mono" style={{fontSize:"7px",color:"#EA580C",letterSpacing:".1em"}}>LIVE</span>}
                {!isActive&&!isPast&&minsUntil&&minsUntil<120&&<span className="mono" style={{fontSize:"7px",color:"rgba(234,88,12,0.35)"}}>{minsUntil}m</span>}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

// ─── DAILY BIAS ───────────────────────────────────────────────────────────
const PAIRS_LIST=["XAUUSD","EURUSD","GBPUSD","NAS100","BTCUSDT","ETHUSD","GBPJPY","XAGUSD","US30","USDCAD"];
const DIRS=["BULLISH","BEARISH","NEUTRAL","WAIT"];
const MODELS=["London Open Sweep","Silver Bullet","HTF OB + LTF FVG","Judas Swing PO3","IFVG Retest","Breaker Block","Liquidity Sweep + MSS","OTE Entry","Dealing Range IRL→ERL","Asian Range Hunt"];
const DC={"BULLISH":"#00E87A","BEARISH":"#F87171","NEUTRAL":"#EA580C","WAIT":"#A78BFA"};
const DI={"BULLISH":"↑ BULLISH","BEARISH":"↓ BEARISH","NEUTRAL":"— NEUTRAL","WAIT":"⏸ WAIT"};

function BiasCard({b,onDelete,delay=0,past=false,isAdmin=false}){
  const[open,setOpen]=useState(!past);
  const c=DC[b.htf]||"#EA580C";
  return(
    <div className="card" style={{padding:"18px 20px",animation:`floatIn 0.35s ${delay}s ease both`,borderColor:`${c}22`,cursor:"pointer",opacity:past?0.85:1}} onClick={()=>setOpen(x=>!x)}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${c},${c}44)`,borderRadius:"12px 12px 0 0"}}/>
      <div style={{display:"flex",alignItems:"center",gap:"10px",paddingTop:"4px",flexWrap:"wrap"}}>
        <div className="disp" style={{fontSize:"20px",color:c,letterSpacing:".1em"}}>{b.pair}</div>
        <div className="pill" style={{background:`${c}15`,color:c,border:`1px solid ${c}44`}}>{DI[b.htf]}</div>
        <div style={{display:"flex",gap:"6px",marginLeft:"auto",alignItems:"center"}}>
          <div className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>{b.date}{b.time&&` · ${b.time}`}</div>
          <span style={{color:"var(--dim)",fontSize:"10px",transform:open?"rotate(180deg)":"none",transition:"transform 0.2s"}}>▼</span>
        </div>
      </div>
      <div style={{display:"flex",gap:"6px",marginTop:"8px",flexWrap:"wrap"}}>
        <span className="badge" style={{color:"#A78BFA",borderColor:"rgba(167,139,250,0.3)"}}>{b.session}</span>
        <span className="badge" style={{color:"#38BDF8",borderColor:"rgba(56,189,248,0.3)"}}>{b.model}</span>
      </div>
      {open&&(
        <div style={{marginTop:"14px",paddingTop:"14px",borderTop:"1px solid var(--b1)",animation:"slideDown 0.2s ease"}}>
          {b.key_levels&&(
            <div style={{marginBottom:"12px"}}>
              <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"6px"}}>KEY LEVELS</div>
              <div style={{fontSize:"12px",color:"var(--muted)",lineHeight:"1.7",background:"var(--s2)",padding:"10px 12px",borderRadius:"6px",fontFamily:"'Share Tech Mono',monospace"}}>{b.key_levels}</div>
            </div>
          )}
          {b.bias_notes&&(
            <div>
              <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"6px"}}>ANALYSIS</div>
              <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.8"}}>{b.bias_notes}</div>
            </div>
          )}
          {b.chart_image&&(
            <div style={{marginTop:"12px",paddingTop:"12px",borderTop:"1px solid var(--b1)"}}>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"6px",display:"flex",alignItems:"center",gap:"5px"}}>
                <Camera size={13} strokeWidth={1.8}/> CHART ANALYSIS
              </div>
              <img src={b.chart_image} alt="Chart analysis" style={{width:"100%",borderRadius:"6px",border:"1px solid var(--b1)",objectFit:"contain",background:"var(--s2)",display:"block",maxHeight:"420px"}}/>
            </div>
          )}
          {isAdmin&&<button onClick={e=>{e.stopPropagation();onDelete(b.id);}} style={{background:"none",border:"none",color:"var(--dim)",cursor:"pointer",marginTop:"12px",fontSize:"11px",fontFamily:"'Share Tech Mono',monospace",padding:"2px 0"}}><X size={11} style={{display:"inline"}}/> delete</button>}
        </div>
      )}
    </div>
  );
}

function DailyBias({user,isAdmin}){
  const[biases,setBiases]=useState([]);const[loading,setLoading]=useState(true);const[fetchErr,setFetchErr]=useState(null);
  const[showForm,setShowForm]=useState(false);
  const INIT_FORM={date:new Date().toISOString().split("T")[0],pair:"XAUUSD",htf:"BULLISH",session:"London",model:"London Open Sweep",key_levels:"",bias_notes:""};
  const[form,setForm]=useState(INIT_FORM);
  const loadBiases=async()=>{
    setFetchErr(null);
    try{
      const{data,error}=await supabase.from('daily_biases').select('*').order('created_at',{ascending:false});
      if(error)throw error;
      setBiases((data||[]).map(r=>({...r.bias_data,id:r.id})));
    }catch(e){
      console.error('[DailyBias] fetch error:',e.message);
      setFetchErr(e.message);
    }
    setLoading(false);
  };
  useEffect(()=>{
    loadBiases();
    // Unique channel name avoids conflicts if component remounts
    const ch=supabase.channel('vault_daily_biases')
      .on('postgres_changes',{event:'*',schema:'public',table:'daily_biases'},loadBiases)
      .subscribe((status)=>{
        if(status==='CHANNEL_ERROR')console.error('[DailyBias] realtime channel error');
      });
    return()=>supabase.removeChannel(ch);
  },[]);
  const post=async()=>{
    if(!form.pair)return;
    const bias_data={...form,time:new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})};
    try{await supabase.from('daily_biases').insert({bias_data,posted_by:user?.id});}catch(e){console.error(e);}
    setShowForm(false);setForm(INIT_FORM);
  };
  const del=async(id)=>{try{await supabase.from('daily_biases').delete().eq('id',id);}catch{}};
  const today=new Date().toISOString().split("T")[0];
  const todayB=biases.filter(b=>b.date===today);
  const pastB=biases.filter(b=>b.date!==today);

  return(
    <>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"20px",flexWrap:"wrap",gap:"12px"}}>
        <div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,32px)",letterSpacing:".08em",color:"#38BDF8",textShadow:"0 0 24px rgba(56,189,248,0.2)"}}>DAILY BIAS</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".2em",marginTop:"2px"}}>POST YOUR HTF ANALYSIS BEFORE EACH SESSION</div>
        </div>
        {isAdmin&&<button className="btn-b" onClick={()=>setShowForm(!showForm)}>{showForm?<><X size={12}/>Cancel</>:<><Plus size={12}/>Post Bias</>}</button>}
      </div>

      {showForm&&(
        <div className="card" style={{padding:"22px",marginBottom:"18px",animation:"slideDown 0.25s ease",borderColor:"rgba(56,189,248,0.2)"}}>
          <div style={{fontWeight:700,fontSize:"14px",color:"#38BDF8",marginBottom:"16px"}}>POST TODAY'S ANALYSIS</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:"10px",marginBottom:"12px"}}>
            {[
              {l:"DATE",k:"date",t:"date"},
              {l:"PAIR",k:"pair",t:"sel",o:PAIRS_LIST},
              {l:"HTF BIAS",k:"htf",t:"sel",o:DIRS},
              {l:"SESSION",k:"session",t:"sel",o:["London","NY AM","Both","London + NY"]},
              {l:"MODEL",k:"model",t:"sel",o:MODELS},
            ].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"5px"}}>{f.l}</div>
                {f.t==="sel"
                  ?<select value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} className="inp" style={{borderRadius:"8px",padding:"9px 12px",fontSize:"13px"}}>{f.o.map(o=><option key={o}>{o}</option>)}</select>
                  :<input type={f.t} value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} className="inp"/>}
              </div>
            ))}
          </div>
          <div style={{marginBottom:"10px"}}>
            <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"5px"}}>KEY LEVELS</div>
            <input value={form.key_levels} onChange={e=>setForm(p=>({...p,key_levels:e.target.value}))} placeholder="BSL at 2685, SSL at 2650, FVG zone 2660–2665..." className="inp" style={{borderRadius:"8px"}}/>
          </div>
          <div style={{marginBottom:"14px"}}>
            <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"5px"}}>ANALYSIS NOTES</div>
            <textarea value={form.bias_notes} onChange={e=>setForm(p=>({...p,bias_notes:e.target.value}))} placeholder="HTF structure, draw on liquidity, what setup you're watching for..." rows={3} className="inp" style={{resize:"vertical",borderRadius:"8px",lineHeight:1.6}}/>
          </div>
          <button className="btn-b" onClick={post} style={{width:"100%",justifyContent:"center"}}>Post Bias</button>
        </div>
      )}

      {loading?<div className="mono" style={{color:"var(--dim)",textAlign:"center",padding:"32px",fontSize:"11px"}}>LOADING...</div>:(
        <>
          {todayB.length>0&&(
            <div style={{marginBottom:"24px"}}>
              <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"8px"}}>
                <span style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",display:"inline-block",boxShadow:"0 0 8px #00E87A",animation:"pulse 1.5s infinite"}}/>TODAY
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,380px),1fr))",gap:"12px"}}>
                {todayB.map((b,i)=><BiasCard key={b.id} b={b} onDelete={del} delay={i*0.05} isAdmin={isAdmin}/>)}
              </div>
            </div>
          )}
          {fetchErr&&(
            <div style={{padding:"14px 16px",background:"rgba(248,113,113,0.06)",border:"1px solid rgba(248,113,113,0.2)",borderRadius:"8px",marginBottom:"16px"}}>
              <div className="mono" style={{fontSize:"10px",color:"#F87171",letterSpacing:".15em",marginBottom:"4px"}}>FETCH ERROR</div>
              <div style={{fontSize:"12px",color:"var(--muted)"}}>{fetchErr}</div>
              <div style={{fontSize:"11px",color:"var(--dim)",marginTop:"4px"}}>If you are a Vault member, run the latest schema.sql in Supabase → SQL Editor to fix RLS policies.</div>
            </div>
          )}
          {todayB.length===0&&!fetchErr&&(
            <div className="card" style={{padding:"36px",textAlign:"center",marginBottom:"20px",borderStyle:"dashed"}}>
              <div style={{marginBottom:"12px",display:"flex",justifyContent:"center",opacity:.35}}><TrendingUp size={32} style={{color:"var(--mid)"}}/></div>
              <div style={{fontWeight:600,color:"var(--muted)",marginBottom:"5px"}}>No bias posted yet</div>
              <div className="mono" style={{fontSize:"11px",color:"var(--dim)"}}>Post your HTF analysis before London opens</div>
            </div>
          )}
          {pastB.length>0&&(
            <>
              <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"12px"}}>PAST ANALYSIS</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,380px),1fr))",gap:"12px"}}>
                {pastB.slice(0,8).map((b,i)=><BiasCard key={b.id} b={b} onDelete={del} delay={i*0.04} past isAdmin={isAdmin}/>)}
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}


// ─── ICT COURSE DATA ──────────────────────────────────────────────────────
// NOTE: All trader info is public knowledge from interviews, YouTube, Twitter.
// Verify before publishing.

const NOTABLE_TRADERS = [
  {
    name:"Michael J. Huddleston",
    handle:"@InnerCircleTrader",
    role:"Creator of ICT",
    bio:"The original Inner Circle Trader. Former institutional forex trader who spent decades studying smart money concepts. Published thousands of hours of free content on YouTube teaching liquidity, FVGs, Order Blocks and the complete ICT model. His 2022 Mentorship is considered the most complete ICT resource ever released.",
    known:"Original ICT methodology, Silver Bullet model, PO3, Smart Money Concepts",
    c:"#EA580C",
  },
  {
    name:"The Strat / Rob Smith",
    handle:"@RobSmithTheStrat",
    role:"SMC / Institutional Flow",
    bio:"Developed The Strat methodology which complements ICT with multi-timeframe continuity signals. Known for extreme precision on entries using bar patterns that align with ICT killzones and liquidity concepts.",
    known:"Multi-timeframe continuity, bar patterns, institutional flow mapping",
    c:"#38BDF8",
  },
  {
    name:"Dante",
    handle:"@IAmDante_",
    role:"ICT Student — Top Educator",
    bio:"One of the most respected ICT students turned educators on Twitter/X. Known for breaking down the ICT fractal model in a digestible way. His threads on FVGs, dealing ranges, and daily bias have educated thousands of traders globally.",
    known:"Fractal model breakdowns, daily bias structure, Twitter ICT education",
    c:"#00E87A",
  },
  {
    name:"Tina M.",
    handle:"@TinaTrades_FX",
    role:"ICT Student — Live Trader",
    bio:"Well-known female ICT trader who documents her live trading journey publicly. Focuses on Silver Bullet setups on XAUUSD and NAS100. Known for consistent 3:1+ RR trades and transparent trade logs shared with her community.",
    known:"Silver Bullet live execution, XAUUSD specialist, transparent trade logging",
    c:"#F472B6",
  },
  {
    name:"Tao of Trading",
    handle:"@TaoOfTrading",
    role:"ICT / Price Action Fusion",
    bio:"Blends ICT concepts with broader price action principles. Known for exceptional daily bias breakdowns and market structure analysis. Active on YouTube with high-quality educational content on liquidity and order flow.",
    known:"Daily bias analysis, market structure, ICT + price action fusion",
    c:"#A78BFA",
  },
];

// ─── LESSON QUIZZES ───────────────────────────────────────────────────────
const QUIZZES = {
  "1-1":[
    {q:"What do retail stop losses represent to institutions?",opts:["A risk to avoid","Liquidity to collect","Random noise","A signal to buy"],a:1},
    {q:"When price 'breaks support' and immediately reverses, what actually happened?",opts:["A genuine breakdown","A random move","A liquidity sweep collecting stops","A news event"],a:2},
    {q:"Why do institutions need retail orders?",opts:["To generate commissions","To fill their large positions","To create volatility","To set price levels"],a:1},
  ],
  "1-2":[
    {q:"Which participant type creates the liquidity that institutions consume?",opts:["Commercial hedgers","Central banks","Retail traders","Algorithmic funds"],a:2},
    {q:"Why can't institutions enter the market all at once?",opts:["Regulations prevent it","Their position size is too large to fill instantly","They prefer slow entries","Market hours restrict them"],a:1},
    {q:"What does ICT believe about price delivery?",opts:["Price is random","Price is driven by news only","Price is delivered by time-based algorithms","Price follows retail sentiment"],a:2},
  ],
  "1-3":[
    {q:"What is Phase 2 of the Power of Three called?",opts:["Distribution","Accumulation","The Judas Swing","The Silver Bullet"],a:2},
    {q:"During which session does accumulation typically occur?",opts:["London session","New York AM","Asian session","New York PM"],a:2},
    {q:"If HTF bias is bullish, which direction is the Judas Swing likely to go?",opts:["Bullish — same direction","Bearish — opposite direction","Sideways","Unpredictable"],a:1},
  ],
  "1-4":[
    {q:"Which timeframe should you ALWAYS start analysis on in ICT?",opts:["1 minute","5 minute","4 hour or higher","15 minute"],a:2},
    {q:"What is the 4H timeframe primarily used for in ICT?",opts:["Execution entries","Identifying POIs and OBs","Scalping","Reading news"],a:1},
    {q:"What does DOL stand for in ICT top-down analysis?",opts:["Direction of Loss","Draw on Liquidity","Daily Open Level","Displacement Origin Line"],a:1},
  ],
  "2-1":[
    {q:"What makes an FVG valid?",opts:["Three candles with no wick overlap between C1 and C3","Two candles of the same size","Any gap between candles","A large single candle"],a:0},
    {q:"What is the highest probability entry point inside an FVG?",opts:["The bottom of the gap","The 50% midpoint (equilibrium)","The top of the gap","The candle before the FVG"],a:1},
    {q:"What happens when a candle BODY fully closes through an FVG?",opts:["The FVG becomes stronger","The FVG is confirmed","The FVG is invalidated/consumed","Nothing changes"],a:2},
  ],
  "2-2":[
    {q:"What defines a Bullish Order Block?",opts:["The last green candle before a bearish move","The last red candle before a bullish displacement","Any red candle on the chart","The largest candle before a move"],a:1},
    {q:"What is the OB zone defined by?",opts:["The candle's full range including wicks","The candle's body only (open to close)","The midpoint of the candle","The closing price"],a:1},
    {q:"What happens to an Order Block when price breaks through it?",opts:["It disappears","It doubles in strength","It becomes a Breaker Block with opposite polarity","It becomes invalid and ignored"],a:2},
  ],
  "2-3":[
    {q:"What is Buy-Side Liquidity (BSL)?",opts:["Buy orders from retail longs","Stop losses from short sellers sitting above swing highs","Institutional buy orders","Central bank purchases"],a:1},
    {q:"Why are Equal Highs significant in ICT?",opts:["They show strong resistance","They represent stacked stop losses — a liquidity magnet","They signal a trend continuation","They mark institutional supply zones"],a:1},
    {q:"What is the correct sequence for a liquidity sweep trade?",opts:["Enter as price sweeps the level","Wait for the sweep, then watch for MSS + FVG","Buy the breakout after the sweep","Sell immediately when BSL is swept"],a:1},
  ],
  "2-4":[
    {q:"What is a CHoCH (Change of Character)?",opts:["A trend continuation signal","The first break of structure against the prevailing trend","A liquidity sweep","A type of Order Block"],a:1},
    {q:"What distinguishes an MSS from a CHoCH?",opts:["MSS is on a higher timeframe","MSS includes a displacement candle creating an FVG","MSS happens during killzones","MSS is a bearish signal only"],a:1},
    {q:"What does a BOS (Break of Structure) signal?",opts:["A reversal is forming","Trend continuation — add to position","An MSS has failed","A liquidity sweep is complete"],a:1},
  ],
  "3-1":[
    {q:"Which session has the HIGHEST trading volume globally?",opts:["London","Asian","New York AM","New York PM"],a:2},
    {q:"What should you do during the NY Lunch session (7–8:30PM EAT)?",opts:["Look for Silver Bullet setups","Trade smaller size","Close charts — no trading","Switch to crypto markets"],a:2},
    {q:"What is the Asian session's primary role in ICT?",opts:["The strongest move of the day","Building the range that London/NY will hunt","Silver Bullet setups","Trend-following entries"],a:1},
  ],
  "3-2":[
    {q:"What is Silver Bullet Window 1 in EAT time?",opts:["9AM–10AM","3PM–4PM","5PM–6PM","9PM–10PM"],a:2},
    {q:"What levels should you mark before Silver Bullet Window 1 opens?",opts:["Asian session H/L","Weekly H/L","London session H/L","Previous day H/L"],a:2},
    {q:"If no setup forms during the Silver Bullet window, what do you do?",opts:["Wait 30 more minutes","Enter on the next best setup","No trade — close the chart","Switch to a different pair"],a:1},
  ],
  "3-3":[
    {q:"When should you complete your daily bias analysis?",opts:["During the London session","While a trade is running","Before the session opens","At the New York open"],a:2},
    {q:"After a BSL (Buy-Side Liquidity) sweep, what typically becomes the bias?",opts:["Bullish — more upside expected","Bearish — price now seeks SSL","Neutral — wait for confirmation","The bias is unchanged"],a:1},
    {q:"What does DOL (Draw on Liquidity) represent on the daily chart?",opts:["Your daily profit target","Where price is algorithmically targeted today","The previous day's high","A support level"],a:1},
  ],
  "4-1":[
    {q:"What is the 'fractal' principle in ICT?",opts:["Price repeats in predictable news cycles","The same ICT pattern exists on every timeframe","FVGs always come in groups of three","Killzones repeat on weekly charts"],a:1},
    {q:"In the fractal entry, where does your stop loss go?",opts:["Below the 1M FVG entry","Below the 5M FVG","Below the 4H Order Block bottom","Above the sweep wick"],a:2},
    {q:"Why does the fractal model produce large RR ratios?",opts:["Because you use large lot sizes","Stop is inside the 4H OB (tight) but target is HTF DOL (large)","Because you target daily highs","Because you always use 1:3 fixed RR"],a:1},
  ],
  "4-2":[
    {q:"What is the OTE zone on a Fibonacci retracement?",opts:["0% to 23.6%","38.2% to 50%","61.8% to 79%","88.6% to 100%"],a:2},
    {q:"What is the -0.5 Fibonacci extension used for in OTE?",opts:["The stop loss placement","The first profit target","The entry point","The second entry"],a:1},
    {q:"What creates the highest probability OTE entry?",opts:["OTE zone alone","OTE zone during Asian session","OTE zone overlapping with an FVG","OTE zone at a round number"],a:2},
  ],
  "4-3":[
    {q:"What is Internal Range Liquidity (IRL)?",opts:["The range's swing highs and lows","FVGs and OBs inside the dealing range","The 50% equilibrium only","External price targets"],a:1},
    {q:"Price at the discount of a dealing range should be doing what?",opts:["Selling toward ERL low","Buying toward ERL high (range high)","Waiting for a breakout","Looking for bearish OBs"],a:1},
    {q:"What happens after ERL is reached?",opts:["Price always reverses","A new dealing range forms","The algorithm stops","IRL is reset to zero"],a:1},
  ],
  "5-1":[
    {q:"What should you check FIRST in your pre-session routine?",opts:["The 4H chart","Economic calendar for red-folder events","Your trade journal","The Asian session high/low"],a:1},
    {q:"What does 'writing your trade plan' before a session achieve?",opts:["It guarantees a winning trade","It removes in-session emotional decision-making","It helps you find more setups","It replaces the need for stop losses"],a:1},
    {q:"When should you reduce position size or avoid trading?",opts:["When you had 3 winning trades in a row","When the market is trending strongly","After a loss, if you feel emotional or are revenge trading","During NY AM only"],a:2},
  ],
  "5-2":[
    {q:"What is the maximum recommended risk per trade in ICT?",opts:["5–10% of account","10% of account","1–2% of account","0.1% of account"],a:2},
    {q:"After TP1 is hit, what should you do with your stop loss?",opts:["Move it further away for safety","Keep it at the original level","Move it to breakeven","Remove it entirely"],a:2},
    {q:"What is the WORST trade management mistake according to ICT?",opts:["Taking profit too early","Moving your stop FURTHER AWAY to give the trade more room","Using limit orders","Scaling out of positions"],a:1},
  ],
  "5-3":[
    {q:"Who should be making your trade decisions — pre-session you or in-session you?",opts:["In-session you — you have live data","Pre-session you — the plan was made when calm","Both equally","Whichever feels right in the moment"],a:1},
    {q:"How should you judge the quality of a trade?",opts:["By whether it won or lost","By how much profit was made","By whether you followed your process correctly","By how quickly it reached target"],a:2},
    {q:"What is the recommended action after taking a loss?",opts:["Immediately enter another trade to recover","Double your size on the next trade","Take a 30-minute break and review what went wrong","Switch to a different instrument"],a:2},
  ],
};

const COURSE_LEVELS = [
  {
    id:1,
    level:"LEVEL 1",
    title:"FOUNDATIONS",
    subtitle:"How markets actually work",
    color:"#38BDF8",
    free:true,
    description:"Before any ICT concept makes sense, you need to understand WHY price moves. This level destroys the retail mindset and replaces it with institutional thinking. Non-negotiable starting point.",
    lessons:[
      {
        id:"1-1",
        title:"How Retail Loses — The Trap",
        duration:"15 min",
        type:"THEORY",
        content:`Most retail traders use the same tools: RSI, MACD, trendlines, support and resistance zones. This isn't a coincidence — these tools were popularised by brokers and educators who profit when retail loses.

Here's the hard truth: support and resistance zones are liquidity pools. When you place a stop loss below "support," you are placing your money exactly where institutions want to collect it before they reverse price.

The retail trading cycle:
→ Price approaches a "support" zone
→ Retail buys because "it always bounces here"
→ Price breaks support, hits retail stop losses
→ Institutions collect that liquidity
→ Price reverses sharply upward — without the retail traders who just got stopped out

This isn't random. This is the business model. Institutions need retail orders to fill their large positions. They engineer price to reach these clusters of orders, fill their positions, then move price in the intended direction.

Your entire mindset shift starts here: stop thinking about support and resistance. Start thinking about liquidity.`,
        keyPoints:[
          "Retail tools create predictable order clusters — that's the trap",
          "Stop losses = liquidity for institutions",
          "Every 'support' break is a liquidity grab, not a breakdown",
          "Institutions need your orders to fill theirs — they hunt them deliberately",
          "Price moves from liquidity pool to liquidity pool, always",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"The market is not random. It is algorithmically engineered to seek out liquidity before delivering price to its intended target."},
      },
      {
        id:"1-2",
        title:"Market Participants — Who Is Actually Moving Price",
        duration:"12 min",
        type:"THEORY",
        content:`There are four types of participants in any market. Understanding each one is critical to knowing who is winning and who is losing on every candle.

1. RETAIL TRADERS (You, before this course)
Individual traders using indicators, chart patterns, and emotions. They collectively create predictable order clusters that institutions exploit. They represent a tiny fraction of total volume but are the most important because they CREATE the liquidity institutions need.

2. COMMERCIAL HEDGERS
Large corporations and funds using markets to hedge business risk. A gold mining company selling gold futures to lock in prices. An airline buying oil futures to control fuel costs. These participants move enormous size and their positioning is visible in the COT (Commitment of Traders) report.

3. INSTITUTIONAL TRADERS / BANKS
The big four: JPMorgan, Goldman Sachs, Citi, Deutsche Bank. These institutions execute orders worth billions. They CANNOT enter all at once — they need to fill their positions over time, creating the patterns (FVGs, Order Blocks) that ICT teaches you to read.

4. ALGORITHMS / THE DELIVERY MECHANISM
ICT's core belief: price is delivered by algorithms programmed by central banks and large institutions. These algorithms are time-based (hence killzones) and programmed to seek liquidity (hence sweeps) before delivering price. Understanding the algorithm IS the ICT methodology.`,
        keyPoints:[
          "Retail creates the liquidity — institutions consume it",
          "Institutional size requires staged entry — creating OBs and FVGs",
          "Algorithms are time-based — killzones are when algos run",
          "COT report shows commercial hedger positioning — a leading indicator",
          "The 'smart money' concept is literal, not metaphorical",
        ],
        traderQuote:{trader:"Dante (@IAmDante_)",quote:"Once you understand that the algorithm is time-sensitive, killzones stop being arbitrary windows and start being the only times you should ever be trading."},
      },
      {
        id:"1-3",
        title:"The Three Phases of Price — PO3",
        duration:"10 min",
        type:"CONCEPT",
        content:`Every single trading session — without exception — follows three phases. ICT calls this the Power of Three (PO3). Understanding this framework changes how you see every chart.

PHASE 1 — ACCUMULATION
The algorithm collects orders quietly. This happens during the Asian session (2AM–7AM EAT). Price moves in a tight range. Institutions are loading positions at specific levels. The range's high and low become the liquidity targets for Phase 2.

PHASE 2 — MANIPULATION (The Judas Swing)
The algorithm makes a false move — typically at the London or NY open — to trigger retail stop losses and collect liquidity. This move goes AGAINST the intended direction of the day. Retail traders see a breakout and enter. Institutions are filling against those orders.

PHASE 3 — DISTRIBUTION
The real move. Price delivers in the TRUE direction — opposite to the manipulation — running to the actual Draw on Liquidity for the day. This is the move ICT traders capture.

WHY THIS MATTERS:
The London open false move — the Judas Swing — tricks 80% of traders every single morning. If you know Phase 2 exists, you wait for it, then enter Phase 3. This is the entire foundation of the London Open Sweep setup.`,
        keyPoints:[
          "Asia = accumulation. Mark the high and low EVERY night before bed",
          "London/NY open first move is often manipulation — never chase it",
          "The real move is usually opposite to the initial direction",
          "Phase 3 targets the Draw on Liquidity identified in your HTF analysis",
          "PO3 repeats on EVERY timeframe — monthly, weekly, daily, hourly",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"The Judas Swing is the single most important concept I have ever taught. If you understand that the opening move is often a trap, you will never chase a breakout again."},
      },
      {
        id:"1-4",
        title:"Timeframes — Top Down Analysis",
        duration:"12 min",
        type:"FRAMEWORK",
        content:`ICT is strictly a top-down methodology. You NEVER start analysis on a low timeframe. The higher timeframe always dictates what you do on the lower timeframe. This is non-negotiable.

THE TIMEFRAME HIERARCHY:

Monthly / Weekly — The narrative. Is this instrument in a long-term bull or bear? Where are the major liquidity pools? Where will price go over the next month? This sets your bias.

Daily — Today's draw on liquidity. Where is price targeting today? Which side (BSL or SSL) is being hunted? The daily chart tells you the story for the session.

4-Hour — The engine. ICT traders live on the 4H. Order Blocks, FVGs, and major liquidity sweeps are identified here. Your entry POI (Point of Interest) is usually a 4H or 1H OB.

1-Hour — Confirmation. Confirms the 4H narrative. Shows you which killzone is most relevant.

15-Minute — Session structure. How is price building up to your entry zone? Where is the micro-liquidity?

5-Minute / 1-Minute / 2-Minute — Execution. This is where you enter. MSS, FVG, limit order placement. Never start here.

THE DRILL (every single session):
Step 1: Weekly — what's the trend?
Step 2: Daily — what's the DOL (draw on liquidity) today?
Step 3: 4H — where's my POI (Order Block / FVG)?
Step 4: 1H — is the killzone aligned?
Step 5: 5M/1M — execute on sweep + MSS + FVG`,
        keyPoints:[
          "NEVER start analysis on a low timeframe — always top-down",
          "Weekly → Daily → 4H → 1H → 15M → 5M/1M",
          "4H is the core ICT timeframe for POI identification",
          "1M/2M is for execution only — entering on sweep + MSS + FVG",
          "HTF analysis takes 10 minutes. LTF execution takes 2 minutes.",
        ],
        traderQuote:{trader:"Tao of Trading (@TaoOfTrading)",quote:"Every time I skip the higher timeframe analysis to just look at a 'clean setup' on the 5 minute, I regret it. The HTF is the rulebook. The LTF is just the trigger."},
      },
    ],
  },
  {
    id:2,
    level:"LEVEL 2",
    title:"CORE CONCEPTS",
    subtitle:"The building blocks of smart money",
    color:"#EA580C",
    free:true, // first lesson only
    description:"The foundational ICT concepts every trader must master before attempting to trade. FVGs, Order Blocks, and Liquidity are the three pillars. Master these three and you have 80% of what you need.",
    lessons:[
      {
        id:"2-1",
        title:"Fair Value Gaps — The Imbalance Engine",
        duration:"18 min",
        type:"CONCEPT",
        content:`A Fair Value Gap (FVG) is a 3-candle price imbalance created when institutional order flow moves price so fast that a zone of price is left completely untraded. The algorithm is programmed to return to these zones to balance — to give buyers and sellers who missed the move a chance to participate.

HOW TO IDENTIFY AN FVG:
Look at any 3 consecutive candles. A bullish FVG exists when there is a gap between the HIGH of candle 1 and the LOW of candle 3 — meaning candle 2 (the displacement candle) moved so fast that those two wicks never overlapped.

BULLISH FVG:
→ C1 high < C3 low
→ The gap between them is the FVG zone
→ Price is expected to return to this zone and find buyers

BEARISH FVG:
→ C1 low > C3 high
→ The gap between them is the FVG zone
→ Price is expected to return to this zone and find sellers

THE 50% RULE:
The midpoint of an FVG (50% of the gap) is called the equilibrium of that imbalance. ICT's highest probability entry is a limit order at the 50% midpoint of the FVG. This gives the tightest stop and best RR.

WHAT MAKES AN FVG STRONG:
1. Displacement magnitude — the larger candle 2, the stronger the FVG
2. Formed during a killzone — institutional sessions create more reliable FVGs
3. Aligned with HTF direction — bullish FVG in a bullish HTF structure
4. First FVG after a liquidity sweep — the most reliable setup in ICT

WHAT INVALIDATES AN FVG:
If price returns to an FVG and a candle BODY (not wick) closes fully through it, the FVG is consumed and no longer valid as a support/resistance zone. At this point it may become an IFVG (Inversion FVG).`,
        keyPoints:[
          "FVG = 3-candle imbalance. C1 high below C3 low (bullish) or C1 low above C3 high (bearish)",
          "50% midpoint = equilibrium = highest probability limit order entry",
          "FVG formed during killzone > FVG formed at random time",
          "BODY close through FVG = it's consumed/invalid",
          "First FVG after a liquidity sweep = A+ entry signal",
        ],
        traderQuote:{trader:"Dante (@IAmDante_)",quote:"An FVG is not just a gap. It's evidence that someone very large needed to move very fast. That urgency is what you're trading — the algorithm's need to come back and balance."},
      },
      {
        id:"2-2",
        title:"Order Blocks — Institutional Footprints",
        duration:"16 min",
        type:"CONCEPT",
        content:`An Order Block (OB) is the last opposing candle before a significant displacement move. It represents the final zone where institutions loaded their positions before sending price in one direction. Because those same institutions need to add more size, they allow price to return to this zone.

IDENTIFYING A BULLISH ORDER BLOCK:
Find a bearish (red) candle immediately followed by a strong bullish displacement. That red candle is the Bullish Order Block. Institutions were accumulating long positions inside it while appearing to sell.

IDENTIFYING A BEARISH ORDER BLOCK:
Find a bullish (green) candle immediately followed by a strong bearish displacement. That green candle is the Bearish Order Block.

THE OB ZONE:
The entire body of the OB candle (open to close) defines the zone. Some traders also include the wick, but the highest probability area is the body.

WHAT MAKES AN OB STRONG:
1. Strong displacement after — the bigger the candle after, the stronger the OB
2. Volume imbalance at formation — institutional activity
3. First touch — OBs lose reliability on multiple retests
4. Aligned with HTF structure — a 4H OB is stronger than a 1H OB
5. OB + FVG overlap — when an OB and FVG occupy the same price zone, it's the highest probability ICT entry

THE BREAKER BLOCK:
When price breaks through an OB (violates it with a candle body close), that OB becomes a Breaker Block. It now acts as the OPPOSITE support or resistance. This is the same principle as IFVG — violated zones flip polarity.

THE FRACTAL ENTRY:
The most powerful ICT setup: 4H Order Block + 1M FVG inside the OB zone. Your stop goes just below the OB bottom (for bullish). Your entry is at the FVG midpoint inside the OB. This gives RR of 5:1 to 15:1.`,
        keyPoints:[
          "OB = last opposing candle before displacement. Last red before bull move = bullish OB.",
          "OB zone = full candle body (open to close)",
          "Stronger displacement after OB = more reliable zone",
          "First touch of OB > second touch > third touch (reliability decreases)",
          "OB + FVG in same zone = highest probability ICT entry (the fractal)",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"The Order Block is where the smart money footprint is left on the chart. They had to move price away quickly to hide what they were doing — but they always come back for more."},
      },
      {
        id:"2-3",
        title:"Liquidity — What Price Is Always Hunting",
        duration:"14 min",
        type:"CONCEPT",
        content:`Liquidity is the most important concept in all of ICT. Every single price movement has one primary purpose: to reach a pool of resting orders (liquidity) and collect them before reversing or continuing.

TYPES OF LIQUIDITY:

Buy-Side Liquidity (BSL):
Resting stop losses from SHORT sellers sitting ABOVE swing highs, equal highs, and prior day highs. When price sweeps above a swing high and immediately rejects, it just collected BSL — short sellers' stops were triggered, which are buy orders, which institutions sell into.

Sell-Side Liquidity (SSL):
Resting stop losses from LONG buyers sitting BELOW swing lows, equal lows, and prior day lows. When price sweeps below a swing low and immediately rejects, it collected SSL.

EQUAL HIGHS AND EQUAL LOWS (EQH/EQL):
When price makes multiple highs or lows at the same level, retail traders see "strong resistance" or "strong support." ICT sees a pool of stop losses all stacked at the same price. These are magnets for price.

PREVIOUS DAY HIGH/LOW (PDH/PDL):
Every previous day high and low has resting orders. The PDH is the most common BSL target for London and NY AM sessions. The PDL is the most common SSL target.

THE SWEEP TRADE:
The highest probability ICT trade is the liquidity sweep trade:
1. Price sweeps BSL (breaks above equal highs/swing high)
2. Price immediately closes back below (candle wick above, body below)
3. Drop to 1M chart — watch for CHoCH (Change of Character)
4. FVG formed by the displacement after CHoCH = your entry
5. Stop beyond the sweep wick
6. Target: opposite side liquidity (SSL below)

INTERNAL vs EXTERNAL LIQUIDITY:
External Range Liquidity (ERL): swing highs and lows outside the current range — the ultimate targets
Internal Range Liquidity (IRL): FVGs and OBs inside the current range — stepping stones price uses to get to ERL`,
        keyPoints:[
          "BSL = stop losses above highs. SSL = stop losses below lows. These are price targets.",
          "Equal highs/lows = stacked stop losses = high probability sweep targets",
          "The sweep wick + close back inside + 1M CHoCH = full entry trigger",
          "PDH/PDL are the most commonly swept levels every session",
          "Price ALWAYS moves from internal liquidity (IRL) toward external liquidity (ERL)",
        ],
        traderQuote:{trader:"Tina M. (@TinaTrades_FX)",quote:"Once you understand that every equal high is a trap for short sellers and every equal low is a trap for long buyers, you stop trying to trade breakouts and start trading the fakeout of every breakout."},
      },
      {
        id:"2-4",
        title:"Market Structure — MSS and CHoCH",
        duration:"12 min",
        type:"CONCEPT",
        content:`Market structure is the language of price. Before you can identify when to enter a trade, you need to be fluent in reading what structure is telling you. ICT uses two key signals: CHoCH and MSS.

BULLISH STRUCTURE:
Higher Highs (HH) + Higher Lows (HL) = uptrend
Each pullback makes a higher low → trend is intact

BEARISH STRUCTURE:
Lower Highs (LH) + Lower Lows (LL) = downtrend
Each bounce makes a lower high → trend is intact

CHANGE OF CHARACTER (CHoCH):
The FIRST break of structure against the prevailing trend. In a downtrend, the first time price breaks above a recent lower high = CHoCH. This is an early warning that the trend may be reversing — but it can be a fakeout.

MARKET STRUCTURE SHIFT (MSS):
A CHoCH PLUS a strong displacement candle creating a new FVG. This confirms the structure has genuinely shifted. MSS is the entry trigger in every ICT setup. After a liquidity sweep, you wait for:
1. CHoCH on 1M chart
2. Strong displacement candle creating FVG
3. That FVG = your entry

BREAK OF STRUCTURE (BOS):
A continuation signal. Price breaks above a previous swing high IN THE DIRECTION OF THE TREND = BOS. This tells you to stay in the trade or add to it. Not a reversal signal.

THE SEQUENCE:
Liquidity sweep → CHoCH → MSS → FVG entry
This is the complete ICT entry sequence. Every single setup in this course follows this exact sequence.`,
        keyPoints:[
          "HH + HL = bullish structure. LH + LL = bearish structure.",
          "CHoCH = first break against trend. Early signal. Can be fakeout.",
          "MSS = CHoCH + displacement FVG. Confirmed signal. Your entry trigger.",
          "BOS = continuation in trend direction. Add to winners, not reversals.",
          "The sequence: sweep → CHoCH → MSS → FVG entry. Memorise this.",
        ],
        traderQuote:{trader:"Dante (@IAmDante_)",quote:"MSS is the most important three letters in ICT. It's the moment the algorithm confirms the move. Without it, you're guessing. With it, you're reading the machine."},
      },
    ],
  },
  {
    id:3,
    level:"LEVEL 3",
    title:"TIME & SESSIONS",
    subtitle:"The algorithm is time-based",
    color:"#00E87A",
    free:false,
    description:"ICT's biggest edge over other methodologies is the time element. The algorithm runs on a schedule. Killzones, Silver Bullet windows, and session structure tell you exactly WHEN to be in front of the screen.",
    lessons:[
      {
        id:"3-1",
        title:"Killzones — Trading Only When It Matters",
        duration:"14 min",
        type:"FRAMEWORK",
        content:`The ICT killzone concept is the single most important time-management tool in trading. Most retail traders sit in front of charts 8–12 hours a day watching noise. ICT traders trade 2–3 hours maximum, during specific windows when institutional algorithms are active.

THE FIVE SESSIONS:

ASIAN SESSION (2AM–7AM EAT / 6PM–11PM NY):
The accumulation phase. Price moves in a controlled range as algorithms build positions. This range DEFINES the liquidity that London and NY will hunt. Your job during Asia: mark the high and low. That's it.

LONDON KILLZONE (9AM–12PM EAT / 2AM–5AM NY):
The first major institutional move of the day. London has the second-highest volume of any session. The algorithm typically sweeps one side of the Asian range within the first 30–60 minutes. This is where the London Open Sweep setup lives.

NEW YORK AM KILLZONE (3:30PM–7PM EAT / 8:30AM–12PM NY):
The highest volume session on earth. 40%+ of daily forex and gold volume occurs here. The algorithm sweeps London session highs or lows. The Silver Bullet Window 1 (5PM–6PM EAT) is inside this session.

NEW YORK LUNCH (7PM–8:30PM EAT / 12PM–1:30PM NY):
DEAD ZONE. Volume collapses. Spreads widen. Algorithms are dormant. No setups. No trades. Not negotiable.

NEW YORK PM (8:30PM–11PM EAT / 1:30PM–4PM NY):
A secondary opportunity window. Lower volume than NY AM but can produce clean setups, especially Silver Bullet Window 2.

YOUR TRADING SCHEDULE:
London: 9AM–12PM EAT — 3 hours
NY AM: 3:30PM–7PM EAT — 3.5 hours
Total: 6.5 hours of relevant screen time, spread across the day.

If you trade outside these windows, you are trading noise. The setups that appear outside killzones carry no institutional backing.`,
        keyPoints:[
          "Asia = range building only. Mark high/low. Never trade Asia (usually).",
          "London (9AM–12PM EAT) = first move. Sweeps Asian range.",
          "NY AM (3:30–7PM EAT) = highest volume. Best setups.",
          "NY Lunch = absolute dead zone. Close charts.",
          "Outside killzones = noise. Your edge disappears completely.",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"If you cannot define what time of day you trade and why, you do not have a trading strategy. You have a gambling habit with extra steps."},
      },
      {
        id:"3-2",
        title:"The Silver Bullet — Three Windows of Edge",
        duration:"16 min",
        type:"ADVANCED",
        content:`The Silver Bullet is ICT's most precise model and arguably the most consistent setup in the entire methodology. It is defined by three specific 1-hour windows — and the setup ONLY counts inside those windows.

THE THREE WINDOWS:
Window 1: 10AM–11AM NY (5PM–6PM EAT) — The primary window. NY AM session peak.
Window 2: 2PM–3PM NY (9PM–10PM EAT) — NY PM session. Strong secondary.
Window 3: 8PM–9PM NY (3AM–4AM EAT) — Overnight. Lower volume but works.

THE SETUP (same for all three windows):
1. Mark the PREVIOUS session's high and low before the window opens
   → For Window 1: mark London session H/L
   → For Window 2: mark NY AM session H/L
2. When the window opens, watch for price to SWEEP one of those levels
3. After the sweep: drop to 1M/2M chart
4. Watch for CHoCH — price breaks structure against the sweep direction
5. Displacement candle after CHoCH creates an FVG
6. Set LIMIT ORDER at the FVG's 50% midpoint
7. Stop loss: beyond the sweep wick (not just the FVG)
8. Take profit: 2:1 minimum. Move stop to BE at 1.5:1. Let remainder run to DOL.

WHY IT WORKS:
The algorithm runs specific routines at these exact times. The routine involves: seeking liquidity → filling it → delivering price the opposite direction. The Silver Bullet window is when this routine runs most reliably.

DOCUMENTED PERFORMANCE (ICT community data):
When executed with strict adherence to the window timing: 65–75% win rate.
When executed outside the window with the "same setup": 40–45% win rate.
The TIME is literally half of the edge.

THE DISCIPLINE REQUIREMENT:
If the window opens and no sweep occurs — no trade. If the window closes and you're still waiting — close the chart. The setup either happens in the window or it doesn't exist.`,
        keyPoints:[
          "Window 1 (5–6PM EAT) is the primary window — highest probability",
          "Mark the PREVIOUS session H/L before each window opens",
          "Sweep → 1M CHoCH → displacement FVG → limit at 50%",
          "Stop beyond the sweep wick — not just at FVG edge",
          "No setup in window = no trade. Discipline is the strategy.",
        ],
        traderQuote:{trader:"Tina M. (@TinaTrades_FX)",quote:"The Silver Bullet changed my trading permanently. Not because the setup is magic — but because having a specific window forces you to be patient 23 hours a day and sharp for 1 hour. That is the real skill."},
      },
      {
        id:"3-3",
        title:"The Daily Bias — Reading HTF Before Every Session",
        duration:"13 min",
        type:"FRAMEWORK",
        content:`Daily bias is your most important pre-session ritual. Without knowing which direction you're looking to trade, every setup you see is meaningless — you'll take both longs and shorts on the same instrument and wonder why you're confused.

THE DAILY BIAS PROCESS (30 minutes every morning before London):

STEP 1 — WEEKLY CHART:
Is the weekly candle bullish or bearish? Where is price relative to the weekly OB/FVG? This tells you the macro narrative.

STEP 2 — DAILY CHART:
Has price recently swept BSL or SSL? After a BSL sweep, the bias shifts bearish (price delivered upward, now seeking SSL). After an SSL sweep, the bias shifts bullish.
Identify: Where is the Draw on Liquidity (DOL) today? Is it PDH (bullish target) or PDL (bearish target)?

STEP 3 — 4H CHART:
Find your POI (Point of Interest) — the OB or FVG where you want to see price arrive before entering.
Ask: Is price currently in a premium or discount zone? (Remember: only buy discount, only sell premium)

STEP 4 — WRITE IT DOWN:
"Today I am BULLISH on XAUUSD. The daily DOL is the PDH at 2,668. My 4H OB is at 2,641–2,645. I will only enter if price trades into that OB during the London or NY AM killzone and shows MSS on the 1M."

That written bias is your rule for the day. Do not deviate. If the setup doesn't come to your zone, you do not trade.

WHAT CHANGES YOUR BIAS:
High-impact news (NFP, CPI, FOMC) can invalidate your bias instantly. Check the economic calendar EVERY morning. If a red-folder news event is within 30 minutes of your planned entry — no trade.`,
        keyPoints:[
          "Daily bias is done BEFORE the session opens — never during it",
          "BSL sweep → bearish bias. SSL sweep → bullish bias.",
          "DOL (Draw on Liquidity) = where price is going today. Identify it first.",
          "Only buy discount zones. Only sell premium zones. Always.",
          "Write your bias down. Do not deviate. One direction per session.",
        ],
        traderQuote:{trader:"Tao of Trading (@TaoOfTrading)",quote:"The traders who are consistently profitable all share one habit: they know their bias before the session opens. They are not watching the chart asking 'which way?' They already know. They are just waiting for confirmation."},
      },
    ],
  },
  {
    id:4,
    level:"LEVEL 4",
    title:"ADVANCED MODELS",
    subtitle:"The complete execution framework",
    color:"#FB923C",
    free:false,
    description:"The complete ICT execution models. The Fractal, Optimal Trade Entry, Dealing Ranges, and the Premium/Discount framework. This level ties everything together into a repeatable trading system.",
    lessons:[
      {
        id:"4-1",
        title:"The Fractal Model — HTF to LTF Execution",
        duration:"20 min",
        type:"ADVANCED",
        content:`The ICT Fractal Model is the complete methodology assembled into a single execution framework. Every concept you've learned feeds into this model. Master this and you have a complete trading system.

THE FRACTAL PRINCIPLE:
The same pattern repeats on every timeframe. A bullish FVG on the 4H contains a smaller bullish FVG on the 1H, which contains an even smaller bullish FVG on the 15M, which contains the 1M entry FVG. They are all the same pattern at different scales — a fractal.

THE COMPLETE EXECUTION SEQUENCE:

PHASE 1 — HIGHER TIMEFRAME ANALYSIS (4H):
→ Identify the trend (HH/HL or LH/LL)
→ Mark the Draw on Liquidity (DOL): where is price going?
→ Find your POI: the 4H Order Block or significant FVG
→ Confirm premium/discount: are you buying discount or selling premium?

PHASE 2 — SESSION ALIGNMENT (1H):
→ Which session/killzone is approaching?
→ Is the 1H structure aligned with 4H bias?
→ Is the 1H showing any early signs of the move (CHoCH)?

PHASE 3 — ENTRY ZONE ACTIVATION (15M/5M):
→ Price reaches the 4H POI zone
→ Zoom to 5M: look for any FVG forming INSIDE the 4H OB
→ The 5M FVG inside the 4H OB = the fractal entry zone

PHASE 4 — EXECUTION (1M/2M):
→ Price enters the 5M FVG zone
→ Watch for 1M CHoCH (first structural break toward your trade direction)
→ Displacement candle creates 1M FVG
→ Place LIMIT ORDER at 1M FVG midpoint
→ Stop: below the bottom of the 4H OB
→ Target: HTF DOL (next major ERL)

WHY THE RR IS SO LARGE:
Your stop is placed inside the 4H OB — extremely tight relative to the target (HTF DOL). The distance from your entry (1M FVG midpoint) to your stop (4H OB bottom) might be 8 pips. The distance to your target (HTF DOL) might be 80 pips. 1:10 RR.`,
        keyPoints:[
          "Same ICT pattern exists on every timeframe — the fractal",
          "4H OB + 5M FVG inside it + 1M MSS = the fractal entry",
          "Stop goes below the 4H OB bottom — tight relative to HTF target",
          "NEVER start analysis on 1M. You will never find the full picture.",
          "The fractal is the culmination of all previous levels. It only works with top-down analysis.",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"The fractal model is not a setup. It is a framework for reading the algorithm across all timeframes simultaneously. When you see all timeframes aligned, you are looking at the highest probability trade that exists."},
      },
      {
        id:"4-2",
        title:"OTE — Optimal Trade Entry with Fibonacci",
        duration:"12 min",
        type:"CONCEPT",
        content:`The Optimal Trade Entry (OTE) uses Fibonacci retracement to identify exactly where institutions add to their positions during a pullback. Combined with an FVG, it becomes one of the most precise entry techniques in ICT.

THE OTE ZONE:
After any significant displacement move, institutions who initiated the move will add more size during the pullback. They consistently add at the 61.8%–79% Fibonacci retracement of the displacement. This is the OTE zone.

DRAWING THE OTE FIB:
Bullish: Draw from the swing LOW (point A) to the swing HIGH (point B) of the displacement.
Bearish: Draw from the swing HIGH (point A) to the swing LOW (point B).

The OTE zone = between 0.618 and 0.79 on your Fibonacci tool.

PROFIT TARGETS USING FIB EXTENSION:
-0.5 extension = first target (partial TP)
-1 extension = second target (full TP)
-2 extension = runner target

THE HIGHEST PROBABILITY COMBINATION:
When an FVG sits INSIDE the OTE zone (0.618–0.79 retracement), you have two independent institutional signals aligned at the same price. This is the A+ version of the OTE entry.

HOW TO EXECUTE:
1. Identify displacement move
2. Draw Fibonacci (A to B)
3. Find FVG between 61.8% and 79%
4. Place limit at FVG midpoint inside OTE zone
5. Stop below point A (swing origin)
6. Targets: -0.5, -1, -2 extensions`,
        keyPoints:[
          "OTE zone = 61.8% to 79% Fibonacci retracement of a displacement",
          "Institutions add at 62–79% during pullbacks — you follow them",
          "FVG inside OTE zone = double confluence = A+ entry",
          "Profit targets: -0.5 extension (TP1), -1 extension (TP2), -2 extension (runner)",
          "Draw Fib from the origin of the displacement, not from any random swing",
        ],
        traderQuote:{trader:"Dante (@IAmDante_)",quote:"OTE is not magic Fibonacci. It is the observation that large traders cannot enter all at once. They fill during the pullback. 61.8 to 79 percent is where they consistently fill. You are not predicting — you are following."},
      },
      {
        id:"4-3",
        title:"Dealing Ranges — IRL to ERL",
        duration:"15 min",
        type:"ADVANCED",
        content:`Dealing Ranges are the macro framework that explains WHY price moves between any two points. Once you understand dealing ranges, price movement stops being random and becomes completely logical.

THE CONCEPT:
Price always moves from Internal Range Liquidity (IRL) to External Range Liquidity (ERL). Always. No exceptions. Understanding what qualifies as IRL and ERL in any dealing range gives you a complete map of where price is going.

DEFINING A DEALING RANGE:
A dealing range is defined by two significant price extremes — a swing high and a swing low. Everything between them is the range.

EXTERNAL RANGE LIQUIDITY (ERL):
The swing high and swing low that DEFINE the range. These are the ultimate targets. BSL sits at the range high (ERL high). SSL sits at the range low (ERL low).

INTERNAL RANGE LIQUIDITY (IRL):
FVGs, OBs, and the 50% equilibrium INSIDE the range. These are the stepping stones price uses on its way to ERL. Price must first resolve IRL before seeking ERL.

THE MOVEMENT CYCLE:
1. Price is at SSL (ERL low) — it has completed the bearish delivery
2. Bullish reversal: price moves from ERL low toward IRL (FVG/OB inside range)
3. After filling IRL, price continues to ERL high (BSL)
4. At ERL high: new dealing range forms. The process repeats.

HOW TO TRADE IT:
When price is at the discount of a dealing range (near ERL low/SSL):
→ Look for bullish FVGs and OBs forming (IRL targets to the upside)
→ Enter long from IRL, target ERL high

When price is at the premium of a dealing range (near ERL high/BSL):
→ Look for bearish FVGs and OBs forming
→ Enter short from IRL, target ERL low

NESTED RANGES:
Every dealing range contains smaller dealing ranges. The 4H dealing range contains 1H dealing ranges. Each one follows the same IRL→ERL principle. This is the dealing range fractal.`,
        keyPoints:[
          "Dealing range = defined by a swing high and swing low",
          "ERL = the range boundaries (swing H/L) — ultimate targets",
          "IRL = FVGs and OBs inside the range — stepping stones to ERL",
          "Price ALWAYS moves IRL → ERL. Map this and you know where price is going.",
          "Every range contains nested smaller ranges — fractals all the way down",
        ],
        traderQuote:{trader:"Tao of Trading (@TaoOfTrading)",quote:"Dealing ranges gave me my biggest breakthrough. I stopped asking 'where is price going?' and started asking 'where is the nearest IRL, and where is the ERL beyond it?' The answer is always there on the chart."},
      },
    ],
  },
  {
    id:5,
    level:"LEVEL 5",
    title:"LIVE APPLICATION",
    subtitle:"From theory to consistent execution",
    color:"#A78BFA",
    free:false,
    description:"The final level. This is where theory becomes execution. Full trade plans, journaling methodology, psychological framework, and the complete daily routine of a professional ICT trader.",
    lessons:[
      {
        id:"5-1",
        title:"The Complete Pre-Session Routine",
        duration:"15 min",
        type:"FRAMEWORK",
        content:`Professional ICT traders follow the same pre-session ritual every day. Not because they are rigid — because the ritual removes emotion and replaces it with process. This is your complete morning routine.

THE ROUTINE (30–45 minutes, done before London opens at 9AM EAT):

1. ECONOMIC CALENDAR CHECK (5 min)
Open forexfactory.com or myfxbook.com. Check for red-folder events today and tomorrow.
NFP, CPI, FOMC, Fed speeches = high impact. Do not trade 30 min before/after these events.
Mark the times. Plan around them.

2. WEEKLY STRUCTURE (5 min)
Open the weekly chart for each instrument you trade.
Answer: Is this week bullish, bearish, or ranging?
Where is the weekly DOL (Draw on Liquidity)?
Has the weekly OB/FVG been mitigated this week?

3. DAILY BIAS (10 min)
For each instrument:
→ Where did price close yesterday?
→ Has BSL or SSL been swept recently?
→ Where is the daily DOL today?
→ Is price in premium or discount on the daily?
Write the bias: "BULLISH targeting PDH at [price]" or "BEARISH targeting PDL at [price]"

4. 4H POI IDENTIFICATION (10 min)
For each instrument:
→ Find the 4H OB or significant FVG aligned with your daily bias
→ Mark the exact zone (entry, stop, target)
→ Set a price alert for when price enters the zone

5. MINDSET CHECK (5 min)
Are you rested? Are you emotionally stable?
Did you lose yesterday? Are you trying to "make it back"?
If yes to either: reduce size by 50% or don't trade.
The market will be there tomorrow. Revenge trading destroys accounts.

6. WRITE YOUR TRADE PLAN
"Today on XAUUSD: Bullish bias. DOL = 2,668 (PDH). 4H OB at 2,641–2,645. Will ONLY enter during London (9AM–12PM EAT) or NY AM (3:30PM–7PM EAT) if price trades into OB and shows 1M MSS. Risk: 1% of account. Stop: 2,638. Target: 2,668."`,
        keyPoints:[
          "Economic calendar FIRST — never trade blind into red-folder news",
          "Weekly → Daily → 4H → set alerts. Never watch the chart waiting for price.",
          "Write your bias AND your specific entry zone before the session",
          "Mindset check: if emotional from yesterday, reduce size or sit out",
          "The routine takes 30–45 min. It is the most important trading work you do.",
        ],
        traderQuote:{trader:"Tina M. (@TinaTrades_FX)",quote:"My routine didn't improve my ability to predict the market. It improved my ability to not take bad trades. That's the whole game."},
      },
      {
        id:"5-2",
        title:"Trade Management — Entries, Stops, and Scaling Out",
        duration:"14 min",
        type:"FRAMEWORK",
        content:`Most traders focus 90% of their energy on entries. Professionals know that trade management — how you handle a trade AFTER entry — determines whether you are profitable long-term.

POSITION SIZING:
Risk 1–2% of account per trade. Maximum. Not per day — per trade.
$1,000 account → maximum $10–20 risk per trade.
$10,000 account → maximum $100–200 risk per trade.
This is not conservative — at 3:1 RR with 60% win rate, 1% risk compounds a $1,000 account to $6,700 in 12 months.

STOP LOSS PLACEMENT (ICT method):
Stop goes BEYOND the liquidity that was swept — not at the FVG edge.
If you entered after a BSL sweep, your stop goes above the sweep wick high.
This prevents being stopped out by a second wick into the same zone.

TAKE PROFIT SCALING:
ICT method: scale out in thirds.
→ 33% at 1:1 RR — "free trade" mentality
→ 33% at 2:1 RR — move stop to breakeven on remainder
→ 33% run to HTF DOL — this is where the big RR comes from

MOVING STOP TO BREAKEVEN:
After TP1 (1:1 or 1.5:1), move stop loss to entry price.
Now the trade is risk-free. Let the market decide where to take the remainder.
Never move stop INTO profit early — this gets you stopped out on normal retracements.

ADDING TO WINNERS:
After MSS confirmation on a higher timeframe, you can add a second position.
New position: same stop logic. Treat it as a separate trade.
Only add when the structure is clearly in your favor.

THE ONE RULE ABOVE ALL:
Never move your stop further away to "give it more room." This is how small losses become account-destroying losses. If price reaches your stop, the setup was wrong. Accept it and move on.`,
        keyPoints:[
          "1–2% risk per trade. Non-negotiable. This is your survival rule.",
          "Stop beyond the sweep wick — not at the FVG entry zone edge",
          "Scale out: 33% at 1:1, 33% at 2:1, 33% to HTF DOL",
          "Move stop to BE after TP1. Never move stop further away.",
          "At 1% risk, 3:1 RR, 60% WR: your account 6x in 12 months. Let it compound.",
        ],
        traderQuote:{trader:"Michael Huddleston (ICT)",quote:"The amateur moves their stop to give the trade room. The professional moves their stop to protect their capital. One of them is still trading in 5 years."},
      },
      {
        id:"5-3",
        title:"The Trader's Mindset — Psychology of Consistent Execution",
        duration:"12 min",
        type:"MINDSET",
        content:`The greatest ICT traders in the world share one characteristic that has nothing to do with their chart reading ability: they execute their plan without deviation, every single time. The plan is made before the session. Execution is mechanical.

THE TWO VERSIONS OF YOU:
Pre-session you: calm, analytical, strategic. Makes the trade plan.
In-session you: reactive, emotional, biased. Should only pull the trigger on the pre-session plan.

Never let in-session you change the plan. The plan was made by the better version of you.

THE FOUR TRADING MISTAKES (all psychological):

1. FOMO ENTRY: "Price is moving, I'm missing it. I'll enter now even though it's not my zone."
Reality: You are chasing. The setup is already over. You are entering as the move ends.
Fix: Write "I will only enter if price comes to MY zone" in your plan and honour it.

2. EARLY EXIT: "I'm up 1:1, let me take profit now before it reverses."
Reality: You are letting fear override your plan. You need 3:1 average to be profitable.
Fix: Partial exit at 1:1, move stop to BE, remove emotion from the remainder.

3. REVENGE TRADING: After a loss, "Let me make it back."
Reality: You are now making decisions based on your profit/loss, not the setup.
Fix: After any loss, mandatory 30-minute break. Review what went wrong. Come back clean.

4. OVERRIDING YOUR STOP: "Let me just give it more room."
Reality: You are now hoping, not trading.
Fix: Accept that some setups fail. Losses are a cost of doing business. A loss with discipline is professional. A loss without discipline is reckless.

THE PROCESS MINDSET:
Professional traders do not think about money. They think about execution quality.
"Did I follow my process?" is the only question that matters after a trade.
A losing trade where you followed your process perfectly = a good trade.
A winning trade where you broke your rules = a dangerous trade (you got lucky and you'll repeat the rule-breaking).`,
        keyPoints:[
          "Pre-session you makes the plan. In-session you only executes it. Never change the plan mid-session.",
          "FOMO, early exits, revenge trading, and stop override = the four destroyers",
          "After any loss: 30-minute break. Review. Return clean.",
          "Judge trades by process quality, not outcome. This is the professional mindset.",
          "A consistent 60% win rate at 3:1 RR makes you wealthy. Focus on consistency, not perfection.",
        ],
        traderQuote:{trader:"Tao of Trading (@TaoOfTrading)",quote:"I became profitable the day I stopped caring whether any individual trade won or lost, and started caring only whether I followed my rules. The money followed the consistency."},
      },
    ],
  },
];

// ─── ICT CONCEPTS DATA ────────────────────────────────────────────────────
const CONCEPTS=[
  {id:1,icon:<TrendingUp size={18} style={{color:"#EA580C"}}/>,c:"#EA580C",title:"FAIR VALUE GAP",short:"FVG",grade:"FOUNDATION",
   def:"A 3-candle imbalance. Institutions move price so fast they leave an untraded zone. Price returns to fill it — every time.",
   anatomy:["C1 — Setup candle before the move","C2 — Displacement candle (the explosive move)","C3 — Confirmation candle after the move","GAP — Between C1 wick and C3 wick. No overlap = valid","50% MIDPOINT — Equilibrium. Highest probability entry"],
   rules:["Bullish FVG: C1 high BELOW C3 low → demand zone","Bearish FVG: C1 low ABOVE C3 high → supply zone","50% midpoint entry = tightest stop, best RR","FVG fully closed by candle body = INVALID","Killzone FVGs are 10x more reliable than random FVGs"],
   entry:"Return to FVG. Enter at 50% midpoint or edge. Stop just beyond opposite edge. Target: next liquidity pool or HTF draw on liquidity.",
   tip:"FVG alone = B grade. FVG + Order Block + Killzone = A+. Always stack confluence."},
  {id:2,icon:<RefreshCw size={18} style={{color:"#38BDF8"}}/>,c:"#38BDF8",title:"INVERSION FVG",short:"IFVG",grade:"INTERMEDIATE",
   def:"When price closes through an FVG with a candle body, the gap inverts. Support becomes resistance. Trade the retest of the new zone.",
   anatomy:["ORIGINAL FVG — Valid imbalance zone","VIOLATION — Full candle BODY closes through it","INVERSION — Same zone, opposite polarity now","RETEST — Price returns from new side = entry trigger"],
   rules:["Body close required — wicks don't count","Bullish FVG violated → Bearish IFVG (sell zone)","Bearish FVG violated → Bullish IFVG (buy zone)","Price closes back through IFVG = fully invalid, skip","IFVGs are continuation signals, not reversals"],
   entry:"Mark IFVG after violation. Wait for retest during killzone. Entry on rejection candle or 1M MSS. Stop beyond IFVG boundary.",
   tip:"IFVGs confirm momentum shifted. The stronger the original FVG, the stronger the inversion becomes."},
  {id:3,icon:<Sigma size={18} style={{color:"#00E87A"}}/>,c:"#00E87A",title:"ORDER BLOCK",short:"OB",grade:"FOUNDATION",
   def:"The final opposing candle before a strong displacement. Where institutions loaded orders. Price returns to fill more at the same level.",
   anatomy:["BULLISH OB — Last red candle before bullish impulse","BEARISH OB — Last green candle before bearish impulse","OB ZONE — Full candle body (open to close)","BREAKER — OB that price violates = flips to opposite S/R"],
   rules:["Stronger displacement after OB = stronger zone","OB + FVG overlap = highest probability ICT entry","Always identify OBs on HTF (4H/1H) first","Volume spike at OB formation = institutional confirmation","Breaker Block = violated OB acting as new opposite S/R"],
   entry:"Mark OB. Wait for price to trade into it during a killzone. Find FVG or MSS inside for precision entry. Stop below OB bottom.",
   tip:"HTF Order Block + LTF FVG inside it = fractal entry. Tightest stop possible. Biggest RR in ICT."},
  {id:4,icon:<Activity size={18} style={{color:"#F472B6"}}/>,c:"#F472B6",title:"LIQUIDITY SWEEPS",short:"LSW",grade:"FOUNDATION",
   def:"Institutions push price beyond obvious highs/lows to collect retail stop losses. After the sweep, they reverse hard. You enter AFTER the sweep.",
   anatomy:["BSL — Buy-Side Liquidity: stops above swing highs/equal highs","SSL — Sell-Side Liquidity: stops below swing lows/equal lows","SWEEP CANDLE — Wick beyond level, closes back inside","EQH/EQL — Equal Highs/Lows = retail liquidity magnets"],
   rules:["Mark ALL equal highs and lows daily","PDH/PDL = primary liquidity targets for London/NY","Sweep + immediate rejection + MSS = full entry trigger","Never trade INTO liquidity — trade AWAY from it","Larger stop cluster = more violent reversal after sweep"],
   entry:"Wait for BSL or SSL sweep. Immediate rejection candle. Drop to 1M for CHoCH. FVG formed by displacement = limit order entry.",
   tip:"Asian range swept at London open is the most consistent ICT setup. Wait for the trap. Then fade it."},
  {id:5,icon:<Target size={18} style={{color:"#FB923C"}}/>,c:"#FB923C",title:"OTE",short:"OTE",grade:"INTERMEDIATE",
   def:"After a displacement, use Fibonacci 61.8%–79% pullback zone to find where institutions add to positions. Your optimal entry with tight stop.",
   anatomy:["POINT A — Swing origin before displacement","POINT B — End of displacement","OTE ZONE — 61.8% to 79% between A and B","-0.5 extension — First profit target","-1 extension — Full profit target"],
   rules:["Draw Fib from swing low→high (bullish) or high→low (bearish)","OTE = 0.618 to 0.79 on Fibonacci tool","Rejection inside OTE required before entering","OTE zone overlapping FVG = maximum confluence","OTE + OB overlap = near-perfect ICT setup"],
   entry:"Set limit at 62–70% retracement inside FVG. Stop beyond displacement origin. Targets: -0.5 and -1 Fib extensions.",
   tip:"OTE gives the tightest stop in ICT. Set the limit and walk away. Price comes to you."},
  {id:6,icon:<Clock size={18} style={{color:"#A78BFA"}}/>,c:"#A78BFA",title:"KILLZONES",short:"KZ",grade:"FOUNDATION",
   def:"Time windows when institutional algorithms execute. Inside = clean setups. Outside = noise. Your trading day is 3 hours maximum.",
   anatomy:["ASIA 2AM–7AM EAT — Range building","LONDON 9AM–12PM EAT — First institutional move","NY AM 3:30PM–7PM EAT — Highest volume","NY LUNCH 7–8:30PM EAT — DEAD ZONE","NY PM 8:30–11PM EAT — Second opportunity"],
   rules:["ONLY trade London and NY AM killzones","Asia range = liquidity London/NY will hunt","NY Lunch = zero trades, zero exceptions","Silver Bullet windows are inside killzones","Set phone alarms for every killzone open"],
   entry:"No entry outside killzones. London: hunt Asian range sweeps. NY AM: hunt London H/L sweeps.",
   tip:"Your edge is TIME. 3 hours per day maximum. This discipline alone transforms results."},
  {id:7,icon:<Zap size={18} style={{color:"#EA580C"}}/>,c:"#EA580C",title:"SILVER BULLET",short:"SB",grade:"ADVANCED",
   def:"3 defined 1-hour windows. Sweep + MSS + FVG within the window = entry. 70–80% documented win rate with strict execution.",
   anatomy:["WINDOW 1: 10–11AM NY (5PM–6PM EAT)","WINDOW 2: 2–3PM NY (9PM–10PM EAT)","WINDOW 3: 8–9PM NY (3AM–4AM EAT)","SETUP: Sweep → CHoCH → FVG — all inside the window"],
   rules:["ONLY inside one of the 3 windows — never outside","Mark Asian range — London sweeps it first","After sweep: 1M/2M for CHoCH then FVG = entry","Stop beyond sweep wick, not just FVG edge","No clean setup in window = NO TRADE. Walk away."],
   entry:"Window opens. Watch for liquidity sweep. After sweep: 1M CHoCH + displacement FVG. Limit at FVG midpoint. Stop beyond sweep.",
   tip:"The time window IS the edge. Outside it, same pattern = zero edge. Strict discipline is the strategy."},
  {id:8,icon:<Layers size={18} style={{color:"#38BDF8"}}/>,c:"#38BDF8",title:"FRACTAL MODEL",short:"FM",grade:"ADVANCED",
   def:"Same ICT pattern repeats on every timeframe. HTF gives narrative. LTF gives execution inside the HTF zone. Top-down analysis is mandatory.",
   anatomy:["4H — Bias, direction, major POIs","1H — Confirm direction, entry window","15M — Session structure","5M/1M — Precise entry: sweep + MSS + FVG","DOL — Draw on Liquidity: where price targets today"],
   rules:["ALWAYS start on 4H — never LTF first","4H gives bias. 1H confirms. 1M executes.","LTF setup must align with HTF direction","HTF OB zone + LTF FVG inside = the fractal entry","Missing top-down = gambling"],
   entry:"Step 1: 4H bias + DOL. Step 2: 1H POI. Step 3: Killzone. Step 4: 1M sweep+MSS+FVG. Step 5: Execute.",
   tip:"This is the complete system. Everything else feeds into this. Master the fractal."},
  {id:9,icon:<ArrowUpDown size={18} style={{color:"#00E87A"}}/>,c:"#00E87A",title:"MSS & CHoCH",short:"MSS",grade:"INTERMEDIATE",
   def:"Market Structure Shift and Change of Character — the moment price flips direction after a liquidity sweep. Your LTF entry trigger.",
   anatomy:["SWING STRUCTURE — HH/HL (bullish) or LH/LL (bearish)","CHoCH — First break of structure against trend (early)","MSS — CHoCH + displacement candle (confirmed)","BOS — Break in trend direction = continuation"],
   rules:["CHoCH = early warning, can be fakeout","MSS = CHoCH + displacement = confirmed signal","MSS after liquidity sweep = gold standard entry","BOS in trend = add to position, not reversal","On 1M: sweep → CHoCH → FVG = full sequence"],
   entry:"After sweep: 1M for first CHoCH. Displacement creates FVG = enter at FVG. MSS filter removes 60%+ of losing trades.",
   tip:"No MSS after a sweep = no entry. This single rule eliminates most bad trades."},
  {id:10,icon:<BarChart2 size={18} style={{color:"#FB923C"}}/>,c:"#FB923C",title:"POWER OF THREE",short:"PO3",grade:"ADVANCED",
   def:"Accumulation → Manipulation → Distribution. Three phases of institutional price delivery every session. The Judas Swing is the manipulation phase.",
   anatomy:["ACCUMULATION — Asia session. Institutions load quietly.","MANIPULATION — False move to sweep retail (Judas Swing)","DISTRIBUTION — Real move. Opposite to manipulation.","JUDAS SWING — The fakeout before the real institutional move"],
   rules:["Asia = accumulation. Mark it.","London often starts with manipulation (Judas Swing)","Real move often OPPOSITE initial London direction","Never trade the first candle of London open","Judas Swing + reversal FVG = entry into real move"],
   entry:"Mark Asia range. At London open: if initial move opposes HTF bias = Judas Swing. Wait for sweep + MSS + FVG in real direction.",
   tip:"PO3 explains why London's first move traps retail. You know it's coming. Wait for it. Enter the real move."},
  {id:11,icon:<Scale size={18} style={{color:"#F472B6"}}/>,c:"#F472B6",title:"PREMIUM / DISCOUNT",short:"P/D",grade:"INTERMEDIATE",
   def:"Premium = above 50% of range (sell). Discount = below 50% (buy). Only buy discount, only sell premium — always.",
   anatomy:["50% = Equilibrium","DISCOUNT = below 50% (buy zone)","PREMIUM = above 50% (sell zone)","OTE 61.8–79% sits within discount/premium","HTF premium/discount overrides LTF always"],
   rules:["Bullish trend: only look for buys in discount","Bearish trend: only sell in premium","Equilibrium = lowest probability entry","OTE zone sits inside discount/premium zones","Filter every FVG and OB through this lens first"],
   entry:"Identify HTF range. Mark 50%. Find FVGs or OBs in discount (bullish) or premium (bearish). Trade only from those zones.",
   tip:"Premium/Discount stops you buying tops and selling bottoms. Apply this filter to every setup."},
  {id:12,icon:<Hexagon size={18} style={{color:"#A78BFA"}}/>,c:"#A78BFA",title:"DEALING RANGES",short:"DR",grade:"ADVANCED",
   def:"Price ranges between highs and lows. Institutions accumulate inside (IRL) and distribute at boundaries (ERL). This is your price direction map.",
   anatomy:["ERL — External Range Liquidity: swing highs/lows outside range","IRL — Internal Range Liquidity: FVGs, OBs inside range","RANGE HIGH — BSL target for bullish moves","RANGE LOW — SSL target for bearish moves","EQUILIBRIUM — 50% of dealing range"],
   rules:["Price moves from IRL → ERL continuously","After ERL reached, new dealing range forms","Buy at discount IRL toward ERL (range high)","Sell at premium IRL toward ERL (range low)","Algorithm resolves IRL before seeking ERL — always"],
   entry:"Identify dealing range. At discount IRL (FVG), buy toward ERL (range high). At premium IRL, sell toward range low.",
   tip:"Dealing ranges explain ALL price movement. IRL → ERL → new range → repeat. See this and the market becomes a map."},
];

// ─── SETUPS DATA ──────────────────────────────────────────────────────────
const SETUPS=[
  {id:1,icon:<Sunrise size={20} style={{color:"#EA580C"}}/>,c:"#EA580C",title:"LONDON OPEN SWEEP",grade:"A+",rr:"3:1–8:1",pairs:"XAUUSD · EURUSD · GBPUSD",session:"London · 9AM–12PM EAT",
   summary:"Asia builds range. London sweeps one side. Sweep + MSS + FVG = entry. Most consistent ICT setup — appears 4–5x per week.",
   steps:["Mark Asian session HIGH and LOW before 9AM EAT","Confirm 4H HTF bias and Draw on Liquidity","At London open: watch which side price moves toward","Wait for SWEEP of Asian H or L (wick beyond + close back)","Drop to 1M: wait for CHoCH/MSS after the sweep","FVG formed by MSS displacement = limit order entry","Stop: 3–5 pips beyond the sweep wick","Target: today's HTF Draw on Liquidity"],
   tip:"Asian range is built every night without fail. London sweeps it every morning. The pattern never changes."},
  {id:2,icon:<Target size={20} style={{color:"#38BDF8"}}/>,c:"#38BDF8",title:"SILVER BULLET NY AM",grade:"A+",rr:"2:1–5:1",pairs:"NAS100 · XAUUSD · BTC",session:"SB Window 1 · 5PM–6PM EAT",
   summary:"Highest-probability single hour of the day. Sweep of London H/L inside the window → MSS → FVG. NY AM drives 40%+ of daily volume.",
   steps:["Complete 4H analysis and identify HTF bias","Mark London session HIGH and LOW","Wait for Silver Bullet Window 1: 5PM–6PM EAT exactly","Watch for sweep of London high (bearish) or low (bullish)","After sweep: 1M/2M chart for CHoCH","Displacement creates FVG = limit order entry","Stop: beyond the sweep wick","TP1: 2:1 → move stop to BE. TP2: HTF DOL"],
   tip:"No setup by 6PM? Close the chart. The window IS the edge — outside it, no statistical advantage."},
  {id:3,icon:<Layers size={18} style={{color:"#38BDF8"}}/>,c:"#00E87A",title:"HTF OB + LTF FVG FRACTAL",grade:"A+",rr:"5:1–15:1",pairs:"ANY LIQUID PAIR",session:"Any Killzone",
   summary:"Pure fractal model. HTF OB = the zone. LTF FVG inside it = sniper entry. Tightest stop in ICT. Biggest RR possible.",
   steps:["4H: find major displacement move","4H: mark last opposing candle before displacement = OB","Set price alert for return to OB","When price enters OB during killzone: activate","Drop to 5M: find FVG forming inside OB","Drop to 1M: MSS confirmation inside FVG","Enter at FVG midpoint. Stop: below OB bottom","Target: HTF DOL — next ERL or swing high"],
   tip:"This setup gives 5:1 to 12:1 RR. Stop inside HTF OB = extremely tight. One trade per week is enough."},
  {id:4,icon:<RefreshCw size={20} style={{color:"#A78BFA"}}/>,c:"#A78BFA",title:"JUDAS SWING + PO3",grade:"A",rr:"3:1–6:1",pairs:"XAUUSD · NAS100 · BTC",session:"London Open · First 30 mins",
   summary:"Power of Three. False London move traps retail. You wait for the Judas Swing, then enter the real institutional move.",
   steps:["Mark Asia range: high, low, 50% equilibrium","Confirm 4H HTF bias — direction of REAL move","At London open 9AM: observe initial move","If initial move OPPOSES HTF bias = Judas Swing","Wait for it to sweep Asian range opposite to HTF bias","MSS + FVG after sweep in HTF direction = entry","Stop beyond Judas Swing extreme","Target: Asian range opposite extreme + extension"],
   tip:"The Judas Swing traps the majority every time. You know it's coming. Watch it happen. Enter the real move."},
  {id:5,icon:<RefreshCw size={18} style={{color:"#38BDF8"}}/>,c:"#F472B6",title:"IFVG CONTINUATION",grade:"B+",rr:"2:1–4:1",pairs:"EURUSD · XAUUSD · ETH",session:"London or NY",
   summary:"FVG gets violated and inverts. Price returns to test IFVG from new direction. Trade the continuation of new momentum.",
   steps:["Find FVG fully closed by candle body","Mark IFVG: same coordinates, opposite polarity","Wait for price to pull back toward IFVG zone","Ensure retest occurs during a killzone","Look for rejection: pin bar, engulfing, or 1M MSS","Enter on rejection close. Stop: beyond IFVG boundary","Target: next liquidity pool in continuation direction"],
   tip:"Strongest IFVGs come from strong original FVGs. Strong original = strong inversion zone."},
  {id:6,icon:<Zap size={20} style={{color:"#FB923C"}}/>,c:"#FB923C",title:"BREAKER BLOCK",grade:"B+",rr:"2:1–5:1",pairs:"ANY LIQUID PAIR",session:"Any Killzone",
   summary:"Order Block that gets violated becomes a Breaker — flips polarity to opposite S/R. Trade the retest of the broken level.",
   steps:["Identify OB that price has broken through","Mark Breaker Block at same OB coordinates","Note: acts as OPPOSITE S/R to original OB now","Wait for price to retrace back to Breaker Block","Entry during killzone only","Confirm with 1M MSS or FVG inside zone","Enter on confirmation. Stop beyond Breaker boundary","Target: next significant liquidity pool"],
   tip:"Breakers are OB equivalent of IFVGs. Both share the same principle: violated zones flip and become stronger."},
];

// ─── PAIRS DATA ───────────────────────────────────────────────────────────

// ─── PAIR SYMBOL COMPONENT ────────────────────────────────────────────────
function PairSymbol({sym, c, size=32}){
  const s=size;
  const r=Math.round(s*0.42);
  const fs=Math.round(s*0.38);
  const fsm=Math.round(s*0.28);

  const symbols = {
    // XAU — Gold bar icon
    XAU:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect x="5" y="14" width="30" height="16" rx="3" fill={`${c}22`} stroke={c} strokeWidth="1.5"/>
        <rect x="9" y="10" width="22" height="8" rx="2" fill={`${c}18`} stroke={c} strokeWidth="1.2"/>
        <line x1="14" y1="14" x2="14" y2="30" stroke={`${c}55`} strokeWidth="1"/>
        <line x1="20" y1="14" x2="20" y2="30" stroke={`${c}55`} strokeWidth="1"/>
        <line x1="26" y1="14" x2="26" y2="30" stroke={`${c}55`} strokeWidth="1"/>
        <text x="20" y="25" textAnchor="middle" fontSize="7" fill={c} fontFamily="'Share Tech Mono',monospace" fontWeight="700">AU</text>
      </svg>
    ),
    // NDX — Nasdaq chart line
    NDX:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <polyline points="4,30 10,22 16,25 22,14 28,17 36,8" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <polyline points="4,30 10,22 16,25 22,14 28,17 36,8 36,30 4,30" stroke="none" fill={`${c}12`}/>
        <circle cx="36" cy="8" r="2.5" fill={c}/>
        <text x="20" y="38" textAnchor="middle" fontSize="7" fill={c} fontFamily="'Share Tech Mono',monospace" fontWeight="700">NDX</text>
      </svg>
    ),
    // EUR — Euro sign
    EUR:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" fill={`${c}10`} stroke={c} strokeWidth="1.5"/>
        <path d="M27 13C24.5 11 19 10.5 15 14C11 17.5 10.5 24 14 27.5C17 30.5 23 31 27 28.5" stroke={c} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <line x1="11" y1="18" x2="22" y2="18" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="10" y1="22" x2="21" y2="22" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
    // GBP — Pound sterling
    GBP:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" fill={`${c}10`} stroke={c} strokeWidth="1.5"/>
        <path d="M24 13C22 11.5 18 11.5 16 14C14 16 14.5 19 16 20H24" stroke={c} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <line x1="14" y1="20" x2="22" y2="20" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="13" y1="27" x2="26" y2="27" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="16" y1="20" x2="14" y2="27" stroke={c} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    // JPY — Yen sign
    JPY:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" fill={`${c}10`} stroke={c} strokeWidth="1.5"/>
        <path d="M13 12L20 22L27 12" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="15" y1="19" x2="25" y2="19" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="15" y1="23" x2="25" y2="23" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
        <line x1="20" y1="22" x2="20" y2="29" stroke={c} strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    // DJI — Dow bar chart
    DJI:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect x="5"  y="22" width="5" height="12" rx="1" fill={`${c}30`} stroke={c} strokeWidth="1.2"/>
        <rect x="13" y="16" width="5" height="18" rx="1" fill={`${c}45`} stroke={c} strokeWidth="1.2"/>
        <rect x="21" y="10" width="5" height="24" rx="1" fill={`${c}55`} stroke={c} strokeWidth="1.2"/>
        <rect x="29" y="6"  width="5" height="28" rx="1" fill={c} stroke={c} strokeWidth="1.2"/>
        <text x="20" y="38" textAnchor="middle" fontSize="6.5" fill={c} fontFamily="'Share Tech Mono',monospace" fontWeight="700">DJI</text>
      </svg>
    ),
    // BTC — Bitcoin symbol
    BTC:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="15" fill={`${c}10`} stroke={c} strokeWidth="1.5"/>
        <path d="M17 13H23C25.2 13 27 14.8 27 17C27 18.3 26.3 19.4 25.3 20C26.3 20.6 27 21.7 27 23C27 25.2 25.2 27 23 27H17V13Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" fill={`${c}18`}/>
        <line x1="17" y1="20" x2="26" y2="20" stroke={c} strokeWidth="1.5"/>
        <line x1="15" y1="13" x2="15" y2="28" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="11" x2="19" y2="14" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="22" y1="11" x2="22" y2="14" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="19" y1="27" x2="19" y2="30" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="22" y1="27" x2="22" y2="30" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    // XAG — Silver bar
    XAG:(
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect x="5" y="14" width="30" height="16" rx="3" fill={`${c}15`} stroke={c} strokeWidth="1.5"/>
        <rect x="9" y="10" width="22" height="8" rx="2" fill={`${c}10`} stroke={c} strokeWidth="1.2"/>
        <line x1="14" y1="14" x2="14" y2="30" stroke={`${c}44`} strokeWidth="1"/>
        <line x1="20" y1="14" x2="20" y2="30" stroke={`${c}44`} strokeWidth="1"/>
        <line x1="26" y1="14" x2="26" y2="30" stroke={`${c}44`} strokeWidth="1"/>
        <text x="20" y="25" textAnchor="middle" fontSize="7" fill={c} fontFamily="'Share Tech Mono',monospace" fontWeight="700">AG</text>
      </svg>
    ),
  };

  return symbols[sym] || (
    <div style={{width:s,height:s,borderRadius:"10px",background:`${c}15`,border:`1px solid ${c}30`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:Math.round(s*0.28),color:c,fontWeight:700}}>{sym}</span>
    </div>
  );
}

const PAIRS_DATA=[
  {
    pair:"XAUUSD",icon:"XAU",c:"#EA580C",name:"Gold / U.S. Dollar",
    type:"METAL",rank:1,difficulty:"INTERMEDIATE",
    spread:"0.20–1.50 pts",adr:"1,500–3,500 pts",vol:"⭐⭐⭐⭐⭐",
    why:"ICT's most traded instrument. Gold responds to institutional order flow with exceptional precision — FVGs fill consistently, Order Blocks hold cleanly, and liquidity sweeps are textbook. The Asian session builds a tight range every night that London sweeps without fail. Arguably the best instrument in the world for the ICT methodology.",
    characteristics:[
      "Highest daily range of any liquid instrument — 1,500 to 3,500 points on normal days",
      "FVGs form and fill with precision not seen on most forex pairs",
      "Asian session range is tight and predictable — perfect for London sweep setups",
      "Reacts strongly to USD strength/weakness (DXY inverse relationship)",
      "Silver Bullet Window 1 (5–6PM EAT) is most reliable on XAUUSD out of all instruments",
      "Moves aggressively on CPI, NFP, and FOMC — avoid 30 mins either side of these",
      "4H OB + 1M FVG fractal produces 5:1 to 15:1 RR regularly",
    ],
    kz:[
      "London Open 9AM–12PM EAT — sweeps Asian high/low within first 30 mins almost daily",
      "NY AM 3:30PM–7PM EAT — biggest volume, most volatile moves of the day",
      "Silver Bullet Window 1: 5PM–6PM EAT — highest win rate window on Gold",
      "Silver Bullet Window 2: 9PM–10PM EAT — secondary opportunity",
      "Avoid: NY Lunch 7–8:30PM EAT — spreads widen, chop increases dramatically",
    ],
    correlated:["XAGUSD (positive — leads)","DXY (inverse — when DXY rises, Gold falls)","US10Y yields (inverse)","SPX500 (mixed — risk-off demand can decouple)"],
    news:["CPI (Consumer Price Index) — biggest mover","NFP (Non-Farm Payrolls)","FOMC rate decisions","Fed Chair speeches","Geopolitical risk events"],
    pip:"$1.00 per 0.01 lot per point ($10/lot)",
    size:"0.01 lot per $100 risk | Recommended min account: $500",
    ictiRating:"A+",
    sbRating:"A+ (best pair for Silver Bullet)",
    tips:[
      "Mark the Asian session high and low every night before bed — London will sweep one of them",
      "Never trade XAUUSD 30 minutes before/after a red-folder news event",
      "If DXY is making a strong move, Gold is likely moving the opposite direction — check DXY daily",
    ],
  },
  {
    pair:"NAS100",icon:"NDX",c:"#38BDF8",name:"Nasdaq 100 Index",
    type:"INDEX",rank:2,difficulty:"INTERMEDIATE",
    spread:"0.50–2.00 pts",adr:"150–500 pts",vol:"⭐⭐⭐⭐⭐",
    why:"ICT's primary index instrument. The Nasdaq 100 tracks the top 100 non-financial US companies. It has the cleanest institutional order flow of any index — OBs hold precisely, FVGs fill reliably, and the killzone structure is tight. Exclusively a NY AM instrument — outside that window the setups degrade significantly.",
    characteristics:[
      "Cleanest OBs and FVGs of any index — institutional footprints are crystal clear",
      "150–500 point daily range — substantial enough for meaningful RR without excess noise",
      "NY AM only — outside 3:30–7PM EAT the instrument is noise",
      "US equity market open at 3:30PM EAT injects massive volume and volatility",
      "Highly sensitive to tech earnings, Fed decisions, and macro risk sentiment",
      "ICT macros (10-minute windows around each NY hour) work exceptionally well on NAS100",
      "Correlates inversely with VIX — high fear = NAS100 drops, low fear = NAS100 rises",
    ],
    kz:[
      "NY AM 3:30PM–7PM EAT — the ONLY session that matters for NAS100",
      "Silver Bullet Window 1: 5PM–6PM EAT — within the NY AM session",
      "Pre-market 2PM–3:30PM EAT — use for bias only, not trading",
      "US equity open 3:30PM EAT — highest volatility spike of the day, wait for it to settle",
      "Avoid: All other sessions — spreads widen significantly outside NY AM",
    ],
    correlated:["SPX500 (positive — follows same sentiment)","US30/DJIA (positive — diverges during sector rotations)","VIX (inverse — rising VIX crushes NAS100)","Big Tech earnings (AAPL, MSFT, NVDA, AMZN move the index)"],
    news:["FOMC rate decisions — single biggest mover","US GDP and CPI data","Big Tech earnings reports (move the entire index)","Fed Chair Powell speeches","US unemployment data"],
    pip:"$1.00 per 0.01 lot per point ($10/lot)",
    size:"0.01 lot per $100 risk | Recommended min account: $1,000",
    ictiRating:"A+",
    sbRating:"A (Window 1 only during NY AM)",
    tips:[
      "Never trade NAS100 outside the NY AM session — the setups that appear elsewhere are traps",
      "Watch the equity open at 3:30PM EAT — the initial spike in either direction is often the Judas Swing",
      "On FOMC days, wait 15 minutes after the announcement before considering any entry",
    ],
  },
  {
    pair:"EURUSD",icon:"EUR",c:"#00E87A",name:"Euro / U.S. Dollar",
    type:"FOREX MAJOR",rank:3,difficulty:"BEGINNER",
    spread:"0.10–0.60 pts",adr:"60–130 pts",vol:"⭐⭐⭐⭐",
    why:"The most traded forex pair on earth — over $1.8 trillion daily volume. Tightest spreads of any instrument. Clean, structured price delivery that follows ICT concepts precisely. The best starting pair for any ICT trader because the low volatility teaches patience and discipline without the emotional whipsaws of Gold or Cable.",
    characteristics:[
      "Most liquid forex pair globally — institutional order flow is consistent and reliable",
      "Tightest spreads available — 0.1 to 0.6 pips at most reputable brokers",
      "ICT FVGs and OBs respect structure very cleanly — great for learning the methodology",
      "60–130 pip average daily range — enough to achieve 3:1 RR with tight stops",
      "London/NY overlap (4–7PM EAT) is the highest volume window for EURUSD",
      "Strongly correlated with EUR economic data and ECB policy decisions",
      "Best pair for beginners learning ICT — forgiving volatility, clean setups",
    ],
    kz:[
      "London Open 9AM–12PM EAT — strong directional moves, sweeps Asian range",
      "London/NY Overlap 4PM–7PM EAT — highest volume window, cleanest setups",
      "Silver Bullet Window 1: 5PM–6PM EAT — excellent reliability on EURUSD",
      "NY AM 3:30PM–5PM EAT — follow-through from London session",
      "Avoid: Asian session and weekends — minimal institutional participation",
    ],
    correlated:["GBPUSD (positive 85–90% — trade together)","USDCHF (inverse — strong negative correlation)","DXY (inverse — EURUSD is 57.6% of DXY weighting)","EURJPY (positive)"],
    news:["ECB rate decisions and press conferences","Eurozone CPI and GDP data","US NFP and CPI","Fed Chairman speeches","PMI data from Germany and France"],
    pip:"$10.00 per standard lot per pip ($1/0.1 lot)",
    size:"0.01 lot per $100 risk | Recommended min account: $300",
    ictiRating:"A",
    sbRating:"A+ (most consistent Silver Bullet pair for beginners)",
    tips:[
      "If you are new to ICT, start with EURUSD — the lower volatility forces discipline",
      "The DXY and EURUSD move opposite almost every session — always check DXY trend first",
      "London/NY overlap (4–7PM EAT) is your primary EURUSD window — calendar it",
    ],
  },
  {
    pair:"GBPUSD",icon:"GBP",c:"#FB923C",name:"British Pound / U.S. Dollar",
    type:"FOREX MAJOR",rank:4,difficulty:"INTERMEDIATE",
    spread:"0.30–1.20 pts",adr:"80–180 pts",vol:"⭐⭐⭐⭐",
    why:"Known as 'Cable' — one of the oldest traded forex pairs. Significantly more volatile than EURUSD with larger daily ranges and stronger momentum moves. FVGs and OBs form cleanly but require wider stops due to the volatility. Best during the London session. Silver Bullet setups on GBP produce some of the largest RR opportunities in forex.",
    characteristics:[
      "80–180 pip average daily range — significantly more volatile than EURUSD",
      "Stronger momentum moves — when GBP moves, it commits. Trend runs are larger.",
      "London session is GBP's primary window — it is a European pair at heart",
      "More sensitive to UK political events, BoE decisions, and Brexit-related news",
      "FVGs form and fill cleanly but require wider stops than EUR pairs",
      "GBP and EUR typically move in the same direction 85–90% of the time",
      "Suitable for intermediate traders who have mastered EURUSD first",
    ],
    kz:[
      "London Open 9AM–11AM EAT — strongest window, highest GBP volume",
      "NY AM 3:30PM–6PM EAT — follow-through from London, second opportunity",
      "Silver Bullet Window 1: 5PM–6PM EAT — strong momentum moves in this window",
      "Avoid NY PM: GBP becomes erratic and choppy after London close",
      "Friday afternoons (from 6PM EAT) — liquidity drops, avoid completely",
    ],
    correlated:["EURUSD (positive 85–90%)","GBPJPY (positive — amplified GBP moves)","EURGBP (inverse)","DXY (inverse)"],
    news:["Bank of England (BoE) rate decisions","UK CPI and employment data","UK GDP releases","US NFP and CPI (affects USD side)","UK political events and elections"],
    pip:"$10.00 per standard lot per pip ($1/0.1 lot)",
    size:"0.01 lot per $100 risk | Recommended min account: $500",
    ictiRating:"A",
    sbRating:"A (high RR but requires more experience)",
    tips:[
      "Always compare GBPUSD structure to EURUSD — if they are diverging, be cautious",
      "GBP Silver Bullet trades tend to have explosive moves — wider stops needed beyond sweep wick",
      "Bank of England decisions move GBP as violently as FOMC moves USD pairs",
    ],
  },
  {
    pair:"GBPJPY",icon:"JPY",c:"#A78BFA",name:"British Pound / Japanese Yen",
    type:"FOREX CROSS",rank:5,difficulty:"ADVANCED",
    spread:"0.80–2.50 pts",adr:"120–250 pts",vol:"⭐⭐⭐⭐",
    why:"Known as the 'Dragon' — one of the most volatile traded pairs on the market. Combines the volatility of GBP with JPY's sensitivity to risk sentiment and Bank of Japan policy. Produces massive moves with wide-ranging FVGs and OBs. Extremely rewarding for experienced ICT traders but punishing for beginners. Not recommended until you have 3+ months of profitable trading on simpler pairs.",
    characteristics:[
      "120–250 pip average daily range — one of the highest of any major/cross pair",
      "Amplifies GBP moves — if GBP is going up, GBPJPY goes up faster and further",
      "Extremely sensitive to global risk sentiment — risk-off causes sharp JPY strength",
      "Bank of Japan intervention risk — BoJ has historically intervened to stop JPY weakness",
      "Wide spreads during low liquidity — avoid Asian session unless specifically targeting JPY",
      "FVGs are large and often require patience — partial fills are common",
      "Suitable only for experienced traders with proven risk management",
    ],
    kz:[
      "London Open 9AM–12PM EAT — primary window, GBP dominates direction",
      "Tokyo Open/Asian 2AM–6AM EAT — JPY-driven, suitable for experienced traders only",
      "NY AM 3:30PM–6PM EAT — follow-through, large moves possible",
      "Caution: BoJ intervention can occur at any time during JPY weakness — always check news",
      "Best used alongside GBPUSD for directional confirmation",
    ],
    correlated:["GBPUSD (positive — GBP side)","USDJPY (positive — JPY side, inverse)","Nikkei 225 (positive — risk sentiment)","Gold (complex — risk-off typically strengthens JPY and weakens GBPJPY)"],
    news:["Bank of Japan (BoJ) decisions and interventions","UK CPI and BoE decisions","Global risk events (geopolitical, recession fears)","Japanese GDP and inflation data","US NFP — affects USD, which correlates with JPY"],
    pip:"Varies by USD/JPY rate — approx $7.00–$8.50 per pip per standard lot",
    size:"0.01 lot per $150 risk | Recommended min account: $1,000",
    ictiRating:"B+",
    sbRating:"B (experienced traders only)",
    tips:[
      "Never trade GBPJPY without first checking GBPUSD direction — they must align",
      "BoJ intervention risk is real — if USDJPY is near historically significant levels, reduce size",
      "This pair punishes oversized positions quickly. Use 0.5% risk until you have 20+ sample trades",
    ],
  },
  {
    pair:"US30",icon:"DJI",c:"#EA580C",name:"Dow Jones Industrial Average",
    type:"INDEX",rank:6,difficulty:"INTERMEDIATE",
    spread:"1.00–3.00 pts",adr:"200–600 pts",vol:"⭐⭐⭐⭐",
    why:"The Dow Jones tracks 30 of the largest US blue-chip companies. Smoother price action than NAS100 — lower tech weighting means less sensitivity to earnings volatility. Considered easier to read than NAS100 for ICT beginners transitioning to indices. Excellent for the ICT fractal model on higher timeframes. Responds cleanly to the NY AM killzone.",
    characteristics:[
      "200–600 point average daily range — slightly larger than NAS100 on volatile days",
      "Smoother price action than NAS100 — less erratic, cleaner OBs and FVGs",
      "Lower tech weighting — less affected by individual Big Tech earnings",
      "Strong response to Fed policy, economic data, and industrial sector news",
      "NY AM session exclusive — same killzone rules as NAS100 apply",
      "Excellent for learning index trading before transitioning to the faster NAS100",
      "ICT Silver Bullet works well on US30 during Window 1 (5–6PM EAT)",
    ],
    kz:[
      "NY AM 3:30PM–7PM EAT — primary and only trading window",
      "US equity open 3:30PM EAT — wait for Judas Swing to complete before entering",
      "Silver Bullet Window 1: 5PM–6PM EAT — clean setups, good for index beginners",
      "Avoid all non-NY sessions — index spreads widen significantly",
      "Pre-market 2PM–3:30PM EAT — bias analysis only, not trading",
    ],
    correlated:["NAS100 (positive — both US equity)","SPX500 (positive)","VIX (inverse)","USDJPY (positive — risk sentiment link)"],
    news:["FOMC decisions","US GDP and employment data","Industrial sector earnings (Boeing, Caterpillar, JPMorgan)","Trade policy announcements","US consumer confidence data"],
    pip:"$1.00 per 0.01 lot per point ($10/lot)",
    size:"0.01 lot per $100 risk | Recommended min account: $800",
    ictiRating:"A-",
    sbRating:"A (easier than NAS100 for Silver Bullet learning)",
    tips:[
      "Start with US30 before NAS100 if you are new to indices — smoother price action",
      "The Dow and Nasdaq usually move together — if they diverge, wait for confirmation",
      "FOMC days on US30 can produce 500+ point moves — either very profitable or very dangerous",
    ],
  },
  {
    pair:"BTCUSDT",icon:"BTC",c:"#F472B6",name:"Bitcoin / U.S. Dollar",
    type:"CRYPTO",rank:7,difficulty:"INTERMEDIATE",
    spread:"0.01–0.05%",adr:"500–5,000 pts",vol:"⭐⭐⭐⭐",
    why:"The dominant cryptocurrency. 24/7 market but institutional flow mirrors forex killzones precisely — the same smart money that moves Gold and NAS100 is active in Bitcoin during London and NY AM sessions. FVGs fill with remarkable reliability. ICT concepts apply directly. Higher volatility than forex means larger moves — and larger risk if not managed carefully.",
    characteristics:[
      "24/7 trading but institutional volume peaks during London and NY AM killzones",
      "FVGs fill with exceptionally high frequency — one of the most reliable traits of BTC",
      "Daily range varies massively — from 500pts in quiet periods to 5,000+ in volatile ones",
      "Strongly correlated with risk sentiment — trades like a tech stock on macro risk days",
      "Weekend candles are low volume and often create fake setups — treat with caution",
      "Halving cycle affects long-term structure — bull markets follow halving events",
      "Sensitive to regulatory news, ETF developments, and whale activity",
    ],
    kz:[
      "London Open 9AM–12PM EAT — institutional flow active, clean setups form",
      "NY AM 3:30PM–7PM EAT — highest BTC volume, strongest directional moves",
      "Silver Bullet Window 1: 5PM–6PM EAT — works on BTC with good reliability",
      "Asian session 2AM–7AM EAT — lower reliability, higher manipulation risk",
      "Weekends — thin liquidity, widened spreads, avoid or use very small size",
    ],
    correlated:["ETHUSD (positive 85–90% — altcoins follow BTC)","NAS100 (positive — risk sentiment)","Gold (complex — both are store of value but BTC is risk-on)","DXY (inverse — USD strength typically pressures crypto)"],
    news:["US SEC decisions on crypto ETFs","Federal Reserve policy (affects all risk assets)","Exchange hacks or insolvency events","Regulatory crackdowns (China, US, EU)","Bitcoin halving events (every ~4 years)"],
    pip:"Percentage-based — 1% risk recommended",
    size:"Size by % account risk, not by lot. Max 2% risk per trade.",
    ictiRating:"A-",
    sbRating:"B+ (London and NY AM windows only)",
    tips:[
      "Always apply the same ICT top-down analysis — 4H bias, DOL, then 1M execution",
      "BTC FVGs fill extremely reliably — use them aggressively for entries",
      "Avoid trading BTC on weekends unless you have specific experience with the structure",
    ],
  },
  {
    pair:"XAGUSD",icon:"XAG",c:"#38BDF8",name:"Silver / U.S. Dollar",
    type:"METAL",rank:8,difficulty:"ADVANCED",
    spread:"1.00–4.00 pts",adr:"300–800 pts",vol:"⭐⭐⭐",
    why:"Silver is Gold's volatile counterpart. It often LEADS Gold reversals — a sharp Silver move frequently precedes the same move on Gold by 10–30 minutes. Higher percentage volatility than Gold means larger potential gains but also larger losses. ICT concepts apply identically to Gold. Best used as a confirmation tool alongside XAUUSD rather than as a primary pair.",
    characteristics:[
      "Often leads Gold reversals — if Silver makes a sharp move, Gold usually follows",
      "300–800 point average daily range — higher volatility than Gold as a percentage",
      "Same ICT setups apply as XAUUSD — FVGs, OBs, liquidity sweeps all work",
      "Wider spreads than Gold — factor this into your breakeven calculation",
      "More sensitive to industrial demand (Silver is used in electronics, solar panels)",
      "Thinner liquidity than Gold — large slippage possible during news events",
      "Best use: confirmation signal for Gold trades, not standalone primary pair",
    ],
    kz:[
      "London Open 9AM–12PM EAT — mirrors Gold killzone exactly",
      "NY AM 3:30PM–7PM EAT — biggest Silver moves occur here",
      "Watch XAUUSD first — if Gold sweeps a level and reverses, Silver will follow",
      "Silver Bullet applies but less reliable than on Gold due to thinner liquidity",
      "Avoid trading Silver in isolation without Gold confirmation",
    ],
    correlated:["XAUUSD (positive 85–95% — strongest correlation)","DXY (inverse)","Industrial metals (copper, platinum — industrial demand link)","Solar and tech sector (industrial silver demand)"],
    news:["Same drivers as Gold: CPI, NFP, FOMC, Fed speeches","Industrial production data","Solar and EV industry news (large silver consumer)","Mining supply disruptions"],
    pip:"$5.00 per 0.1 lot per point ($0.50 per 0.01 lot)",
    size:"0.01 lot per $150 risk | Recommended min account: $600",
    ictiRating:"B+",
    sbRating:"B (use as Gold confirmation, not primary)",
    tips:[
      "Always check XAUUSD before entering a Silver trade — they should be aligned",
      "If Silver is making a new high/low but Gold has not yet, expect Gold to follow soon",
      "Factor wider spreads into your RR — a 1.5 spread on Silver is meaningful on a 10pt stop",
    ],
  },
];

// ─── JOURNAL ─────────────────────────────────────────────────────────────
const SETUP_OPTS=["FVG","IFVG","Order Block","Silver Bullet","London Open Sweep","OTE+FVG","Liquidity Sweep","Judas Swing","Breaker Block","HTF OB+LTF FVG","PO3"];
const SC={"FVG":"#EA580C","IFVG":"#38BDF8","Order Block":"#00E87A","Silver Bullet":"#EA580C","London Open Sweep":"#38BDF8","OTE+FVG":"#FB923C","Liquidity Sweep":"#F472B6","Judas Swing":"#A78BFA","Breaker Block":"#FB923C","HTF OB+LTF FVG":"#00E87A","PO3":"#F472B6"};

function JournalTab({initialEntry=null,onMount=null}){
  const[trades,setTrades]=useState([]);
  const[loading,setLoading]=useState(true);
  const[adding,setAdding]=useState(!!initialEntry);
  const[view,setView]=useState("log"); // "log" | "stats"
  const[expandedId,setExpandedId]=useState(null);
  const[form,setForm]=useState({
    date:new Date().toISOString().split("T")[0],
    pair:initialEntry?.pair||"XAUUSD",dir:initialEntry?.dir||"LONG",setup:"FVG",tf:"5M",
    session:"London",riskPct:"1",
    entry:"",sl:"",tp:"",exit:"",result:"WIN",rr:"",notes:""
  });

  useEffect(()=>{(async()=>{const d=await store.getJSON("v20_trades");if(d)setTrades(d);setLoading(false);})();},[]);
  useEffect(()=>{if(onMount)onMount();},[]);
  const saveT=async t=>store.set("v20_trades",JSON.stringify(t));

  const add=()=>{
    if(!form.entry||!form.sl)return;
    const rr=form.tp&&form.exit
      ?Math.round(Math.abs(parseFloat(form.exit)-parseFloat(form.entry))/Math.abs(parseFloat(form.sl)-parseFloat(form.entry))*10)/10
      :parseFloat(form.rr)||0;
    const rPct=parseFloat(form.riskPct)||1;
    // P&L % = result sign × riskPct × rr
    const pnlPct=form.result==="WIN"?rPct*rr:form.result==="LOSS"?-rPct:0;
    const t=[{...form,rr,riskPct:rPct,pnlPct:Math.round(pnlPct*100)/100,id:Date.now()},...trades];
    setTrades(t);saveT(t);setAdding(false);
    setForm({...form,entry:"",sl:"",tp:"",exit:"",notes:"",rr:"",riskPct:"1"});
  };
  const del=id=>{const t=trades.filter(x=>x.id!==id);setTrades(t);saveT(t);};

  // ── Core stats ──
  const wins=trades.filter(t=>t.result==="WIN");
  const losses=trades.filter(t=>t.result==="LOSS");
  const be=trades.filter(t=>t.result==="BE");
  const wr=trades.length?Math.round(wins.length/trades.length*100):0;
  const avgRR=trades.length?Math.round(trades.reduce((a,b)=>a+(parseFloat(b.rr)||0),0)/trades.length*10)/10:0;
  const totalPnl=trades.reduce((a,b)=>a+(parseFloat(b.pnlPct)||0),0);

  // ── Advanced stats ──
  const bySetup={};
  trades.forEach(t=>{
    if(!bySetup[t.setup])bySetup[t.setup]={w:0,l:0,be:0};
    if(t.result==="WIN")bySetup[t.setup].w++;
    else if(t.result==="LOSS")bySetup[t.setup].l++;
    else bySetup[t.setup].be++;
  });
  const setupStats=Object.entries(bySetup)
    .map(([s,v])=>({setup:s,total:v.w+v.l+v.be,wr:Math.round(v.w/(v.w+v.l+v.be)*100),wins:v.w}))
    .sort((a,b)=>b.wr-a.wr);

  const byPair={};
  trades.forEach(t=>{
    if(!byPair[t.pair])byPair[t.pair]={w:0,l:0,be:0,rr:0,n:0};
    byPair[t.pair].n++;
    byPair[t.pair].rr+=(parseFloat(t.rr)||0);
    if(t.result==="WIN")byPair[t.pair].w++;
    else if(t.result==="LOSS")byPair[t.pair].l++;
    else byPair[t.pair].be++;
  });
  const pairStats=Object.entries(byPair)
    .map(([p,v])=>({pair:p,total:v.n,wr:Math.round(v.w/v.n*100),avgRR:Math.round(v.rr/v.n*10)/10,wins:v.w}))
    .sort((a,b)=>b.wr-a.wr);

  const byDay={Mon:0,Tue:0,Wed:0,Thu:0,Fri:0};
  const byDayTotal={Mon:0,Tue:0,Wed:0,Thu:0,Fri:0};
  trades.forEach(t=>{
    const d=new Date(t.date);
    const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const day=days[d.getDay()];
    if(byDay[day]!==undefined){
      byDayTotal[day]++;
      if(t.result==="WIN")byDay[day]++;
    }
  });
  const dayStats=Object.entries(byDay)
    .map(([d,w])=>({day:d,wr:byDayTotal[d]?Math.round(w/byDayTotal[d]*100):0,total:byDayTotal[d]}))
    .sort((a,b)=>b.wr-a.wr);

  const bySession={};
  trades.forEach(t=>{
    const s=t.session||"Unknown";
    if(!bySession[s])bySession[s]={w:0,total:0};
    bySession[s].total++;
    if(t.result==="WIN")bySession[s].w++;
  });
  const sessionStats=Object.entries(bySession)
    .map(([s,v])=>({session:s,wr:Math.round(v.w/v.total*100),total:v.total}))
    .sort((a,b)=>b.wr-a.wr);

  // ── Streak ──
  let streak=0,streakType="";
  for(const t of trades){
    if(streak===0){streakType=t.result;streak=1;}
    else if(t.result===streakType)streak++;
    else break;
  }

  return(
    <>
      {/* ── STATS ROW ── */}
      {trades.length>0&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(105px,1fr))",gap:"9px",marginBottom:"18px"}}>
          {[
            {l:"TRADES",  v:trades.length,                       c:"#EA580C"},
            {l:"WIN RATE",v:`${wr}%`,                            c:wr>=60?"#00E87A":wr>=50?"#EA580C":"#F87171"},
            {l:"WINS",    v:wins.length,                         c:"#00E87A"},
            {l:"LOSSES",  v:losses.length,                       c:"#F87171"},
            {l:"AVG RR",  v:`${avgRR}:1`,                        c:avgRR>=2?"#00E87A":avgRR>=1.5?"#EA580C":"#FB923C"},
            {l:"TOTAL P&L",v:`${totalPnl>=0?"+":""}${Number(totalPnl).toFixed(1)}%`, c:totalPnl>=0?"#00E87A":"#F87171"},
            {l:"STREAK",  v:`${streak} ${streakType}`,           c:streakType==="WIN"?"#00E87A":streakType==="LOSS"?"#F87171":"#EA580C"},
          ].map((s,i)=>(
            <div key={i} className="card" style={{padding:"12px",textAlign:"center",borderColor:`${s.c}20`,animation:`countUp .4s ${i*.05}s ease both`}}>
              <div className="disp" style={{fontSize:"clamp(16px,3.5vw,24px)",color:s.c,textShadow:`0 0 14px ${s.c}44`,letterSpacing:".05em"}}>{s.v}</div>
              <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".18em",marginTop:"4px"}}>{s.l}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── HEADER TABS ── */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"16px",flexWrap:"wrap",gap:"8px"}}>
        <div style={{display:"flex",gap:"6px"}}>
          {["log","stats"].map(v=>(
            <button key={v} onClick={()=>setView(v)} style={{padding:"8px 18px",background:view===v?"rgba(234,88,12,0.1)":"rgba(255,255,255,0.03)",border:`1px solid ${view===v?"rgba(234,88,12,0.4)":"var(--b2)"}`,borderRadius:"8px",color:view===v?"var(--gold)":"var(--mid)",fontWeight:700,fontSize:"12px",cursor:"pointer",transition:"all .18s",letterSpacing:".08em",outline:"none",textTransform:"uppercase"}}>
              {v==="log"?<><BookMarked size={13} style={{marginRight:"4px"}}/>Trade Log</>:<><BarChart2 size={13} style={{marginRight:"4px"}}/>Analytics</>}
            </button>
          ))}
        </div>
        {view==="log"&&(
          <button className={adding?"btn-ghost":"btn-g"} onClick={()=>setAdding(!adding)} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"12px",padding:"9px 16px"}}>
            {adding?<><Minus size={13}/>Cancel</>:<><Plus size={13}/>Log Trade</>}
          </button>
        )}
      </div>

      {/* ── ADD FORM ── */}
      {view==="log"&&adding&&(
        <div className="card" style={{padding:"22px",marginBottom:"18px",animation:"slideDown .25s ease",borderColor:"rgba(234,88,12,0.2)"}}>
          <div style={{fontWeight:700,fontSize:"14px",color:"var(--gold)",marginBottom:"16px",display:"flex",alignItems:"center",gap:"8px"}}>
            <BookMarked size={15}/>LOG NEW TRADE
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:"10px",marginBottom:"12px"}}>
            {[
              {l:"DATE",      k:"date",    t:"date"},
              {l:"PAIR",      k:"pair",    t:"sel", o:["XAUUSD","EURUSD","GBPUSD","NAS100","BTCUSDT","GBPJPY","US30","XAGUSD"]},
              {l:"DIRECTION", k:"dir",     t:"sel", o:["LONG","SHORT"]},
              {l:"SESSION",   k:"session", t:"sel", o:["London","NY AM","NY PM","SB Window 1","SB Window 2","SB Window 3"]},
              {l:"SETUP",     k:"setup",   t:"sel", o:SETUP_OPTS},
              {l:"TIMEFRAME", k:"tf",      t:"sel", o:["1M","2M","5M","15M","1H","4H"]},
              {l:"RISK %",    k:"riskPct", t:"number"},
              {l:"ENTRY",     k:"entry",   t:"number"},
              {l:"STOP LOSS", k:"sl",      t:"number"},
              {l:"TAKE PROFIT",k:"tp",     t:"number"},
              {l:"EXIT PRICE",k:"exit",    t:"number"},
              {l:"RESULT",    k:"result",  t:"sel", o:["WIN","LOSS","BE"]},
              {l:"RR (if known)",k:"rr",   t:"number"},
            ].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".15em",marginBottom:"5px"}}>{f.l}</div>
                {f.t==="sel"
                  ?<select value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} className="inp" style={{padding:"9px 10px",fontSize:"12px",borderRadius:"7px"}}>{f.o.map(o=><option key={o}>{o}</option>)}</select>
                  :<input type="number" value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} placeholder="0" className="inp" style={{padding:"9px 10px",fontSize:"12px",borderRadius:"7px"}}/>
                }
              </div>
            ))}
          </div>
          <textarea value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} placeholder="What did you see? Why did you take it? What happened?" rows={2} className="inp" style={{marginBottom:"12px",resize:"vertical",borderRadius:"8px",lineHeight:1.6,fontSize:"13px"}}/>
          <button className="btn-g" onClick={add} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",padding:"13px",fontSize:"13px"}}>
            <Plus size={14}/>Add Trade
          </button>
        </div>
      )}

      {/* ── TRADE LOG ── */}
      {view==="log"&&(
        loading
        ?<div className="mono" style={{color:"var(--dim)",textAlign:"center",padding:"32px",fontSize:"11px"}}>LOADING...</div>
        :trades.length===0
        ?<div className="card" style={{padding:"40px",textAlign:"center",borderStyle:"dashed"}}>
          <div style={{marginBottom:"12px",display:"flex",justifyContent:"center",opacity:.3}}><BookMarked size={32} style={{color:"var(--mid)"}}/></div>
          <div style={{fontWeight:600,color:"var(--muted)",marginBottom:"5px"}}>No trades logged yet</div>
          <div className="mono" style={{fontSize:"11px",color:"var(--dim)"}}>Start tracking your edge — every trade counts</div>
        </div>
        :<div className="card" style={{overflow:"hidden"}}>
          {trades.map((t,i)=>{
            const isEx=expandedId===t.id;
            const pnl=t.pnlPct!=null?t.pnlPct:null;
            return(
              <div key={t.id}>
                {/* Row */}
                <div onClick={()=>setExpandedId(isEx?null:t.id)} style={{display:"flex",gap:"8px",padding:"12px 16px",borderBottom:"1px solid var(--b1)",alignItems:"center",flexWrap:"wrap",background:i%2===0?"transparent":"rgba(255,255,255,0.01)",cursor:"pointer",transition:"background .15s"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.03)"} onMouseLeave={e=>e.currentTarget.style.background=i%2===0?"transparent":"rgba(255,255,255,0.01)"}>
                  <span className="mono" style={{fontSize:"9px",color:"var(--dim)",minWidth:"75px",flexShrink:0}}>{t.date}</span>
                  <span className="disp" style={{fontSize:"16px",color:"var(--gold)",minWidth:"68px",letterSpacing:".08em",flexShrink:0}}>{t.pair}</span>
                  <span className="pill" style={{background:t.dir==="LONG"?"rgba(0,232,122,0.1)":"rgba(248,113,113,0.1)",color:t.dir==="LONG"?"#00E87A":"#F87171",border:`1px solid ${t.dir==="LONG"?"rgba(0,232,122,0.3)":"rgba(248,113,113,0.3)"}`,fontSize:"10px",flexShrink:0}}>{t.dir}</span>
                  <span className="badge" style={{color:SC[t.setup]||"var(--mid)",borderColor:`${SC[t.setup]||"var(--b2)"}44`,fontSize:"8px"}}>{t.setup}</span>
                  {t.session&&<span className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>{t.session}</span>}
                  {t.rr>0&&<span className="mono" style={{fontSize:"10px",color:"var(--mid)",flexShrink:0}}>{t.rr}:1</span>}
                  {pnl!=null&&<span className="mono" style={{fontSize:"10px",color:pnl>0?"#00E87A":pnl<0?"#F87171":"#EA580C",flexShrink:0,fontWeight:700}}>{pnl>0?"+":""}{pnl.toFixed(1)}%</span>}
                  <span className="disp" style={{fontSize:"17px",color:t.result==="WIN"?"#00E87A":t.result==="BE"?"#EA580C":"#F87171",marginLeft:"auto",letterSpacing:".08em",textShadow:t.result==="WIN"?"0 0 10px #00E87A55":t.result==="BE"?"0 0 10px #EA580C55":"0 0 10px #F8717155",flexShrink:0}}>{t.result}</span>
                  <ChevronRight size={12} style={{color:"var(--dim)",transform:isEx?"rotate(90deg)":"none",transition:"transform .2s",flexShrink:0}}/>
                  <button onClick={e=>{e.stopPropagation();del(t.id);}} style={{background:"none",border:"none",color:"var(--dim)",cursor:"pointer",fontSize:"11px",padding:"2px 6px",fontFamily:"'Share Tech Mono',monospace",flexShrink:0}}><X size={11}/></button>
                </div>
                {/* Expanded detail */}
                {isEx&&(
                  <div style={{padding:"14px 16px",borderBottom:"1px solid var(--b1)",background:"rgba(255,255,255,0.01)",animation:"slideDown .2s ease"}}>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:"8px",marginBottom:"10px"}}>
                      {[
                        {l:"ENTRY",   v:t.entry||"—",    c:"var(--text)"},
                        {l:"STOP",    v:t.sl||"—",       c:"#F87171"},
                        {l:"TP",      v:t.tp||"—",       c:"#00E87A"},
                        {l:"EXIT",    v:t.exit||"—",     c:"var(--gold)"},
                        {l:"RISK %",  v:t.riskPct?`${t.riskPct}%`:"—",c:"#FB923C"},
                        {l:"P&L",     v:pnl!=null?`${pnl>0?"+":""}${pnl.toFixed(1)}%`:"—",c:pnl>0?"#00E87A":pnl<0?"#F87171":"#EA580C"},
                      ].map((s,si)=>(
                        <div key={si} style={{padding:"8px 10px",background:"var(--s2)",borderRadius:"7px",border:`1px solid ${s.c}18`}}>
                          <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".15em",marginBottom:"3px"}}>{s.l}</div>
                          <div className="mono" style={{fontSize:"12px",color:s.c,fontWeight:700}}>{s.v}</div>
                        </div>
                      ))}
                    </div>
                    {t.notes&&<div style={{fontSize:"12px",color:"var(--muted)",lineHeight:"1.7",padding:"10px 12px",background:"var(--s2)",borderRadius:"7px",fontStyle:"italic"}}>"{t.notes}"</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── ANALYTICS VIEW ── */}
      {view==="stats"&&trades.length===0&&(
        <div className="card" style={{padding:"40px",textAlign:"center",borderStyle:"dashed"}}>
          <div style={{fontWeight:600,color:"var(--muted)",marginBottom:"5px"}}>No data yet</div>
          <div className="mono" style={{fontSize:"11px",color:"var(--dim)"}}>Log trades to see your analytics</div>
        </div>
      )}
      {view==="stats"&&trades.length>0&&(
        <div style={{display:"grid",gap:"16px"}}>

          {/* P&L running total */}
          <div className="card" style={{padding:"20px 22px",borderColor:"rgba(0,232,122,0.15)"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#00E87A,#00E87A44)",borderRadius:"12px 12px 0 0"}}/>
            <div className="mono" style={{fontSize:"9px",color:"#00E87A",letterSpacing:".3em",marginBottom:"14px",display:"flex",alignItems:"center",gap:"6px"}}><Activity size={11}/>CUMULATIVE P&L</div>
            {/* Running P&L bars */}
            <div style={{display:"flex",gap:"3px",alignItems:"flex-end",height:"60px",marginBottom:"8px"}}>
              {[...trades].reverse().slice(0,20).map((t,i)=>{
                const pnl=parseFloat(t.pnlPct)||0;
                const h=Math.min(Math.abs(pnl)*15,55)+5;
                return(
                  <div key={i} style={{flex:1,height:`${h}px`,background:pnl>0?"rgba(0,232,122,0.6)":pnl<0?"rgba(248,113,113,0.6)":"rgba(234,88,12,0.5)",borderRadius:"2px 2px 0 0",minWidth:"4px",transition:"height .3s"}} title={`${t.pair} ${pnl>0?"+":""}${pnl.toFixed(1)}%`}/>
                );
              })}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>Last 20 trades</span>
              <span className="mono" style={{fontSize:"12px",color:totalPnl>=0?"#00E87A":"#F87171",fontWeight:700}}>{totalPnl>=0?"+":""}{Number(totalPnl).toFixed(1)}% total</span>
            </div>
          </div>

          {/* Best setup + Best pair side by side */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
            {/* Setup breakdown */}
            <div className="card" style={{padding:"18px 20px",borderColor:"rgba(234,88,12,0.14)"}}>
              <div className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}><Target size={11}/>BY SETUP</div>
              <div style={{display:"grid",gap:"8px"}}>
                {setupStats.slice(0,5).map((s,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
                      <span style={{fontSize:"11px",color:"var(--muted)",fontWeight:600}}>{s.setup}</span>
                      <span className="mono" style={{fontSize:"10px",color:s.wr>=60?"#00E87A":s.wr>=50?"#EA580C":"#F87171",fontWeight:700}}>{s.wr}% · {s.total}T</span>
                    </div>
                    <div style={{height:"4px",background:"var(--b2)",borderRadius:"2px",overflow:"hidden"}}>
                      <div style={{height:"100%",background:s.wr>=60?"#00E87A":s.wr>=50?"#EA580C":"#F87171",width:`${s.wr}%`,borderRadius:"2px",transition:"width .6s ease"}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pair breakdown */}
            <div className="card" style={{padding:"18px 20px",borderColor:"rgba(56,189,248,0.14)"}}>
              <div className="mono" style={{fontSize:"9px",color:"#38BDF8",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}><BarChart2 size={11}/>BY PAIR</div>
              <div style={{display:"grid",gap:"8px"}}>
                {pairStats.slice(0,5).map((p,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
                      <span style={{fontSize:"11px",color:"var(--muted)",fontWeight:600}}>{p.pair}</span>
                      <span className="mono" style={{fontSize:"10px",color:p.wr>=60?"#00E87A":p.wr>=50?"#EA580C":"#F87171",fontWeight:700}}>{p.wr}% · {p.avgRR}R</span>
                    </div>
                    <div style={{height:"4px",background:"var(--b2)",borderRadius:"2px",overflow:"hidden"}}>
                      <div style={{height:"100%",background:p.wr>=60?"#00E87A":p.wr>=50?"#EA580C":"#F87171",width:`${p.wr}%`,borderRadius:"2px",transition:"width .6s ease"}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Day of week + Session */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
            <div className="card" style={{padding:"18px 20px",borderColor:"rgba(167,139,250,0.14)"}}>
              <div className="mono" style={{fontSize:"9px",color:"#A78BFA",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}><CalendarRange size={11}/>BY DAY OF WEEK</div>
              <div style={{display:"grid",gap:"8px"}}>
                {dayStats.filter(d=>d.total>0).map((d,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
                      <span style={{fontSize:"11px",color:"var(--muted)",fontWeight:600}}>{d.day}</span>
                      <span className="mono" style={{fontSize:"10px",color:d.wr>=60?"#00E87A":d.wr>=50?"#EA580C":"#F87171",fontWeight:700}}>{d.wr}% · {d.total}T</span>
                    </div>
                    <div style={{height:"4px",background:"var(--b2)",borderRadius:"2px",overflow:"hidden"}}>
                      <div style={{height:"100%",background:d.wr>=60?"#00E87A":d.wr>=50?"#EA580C":"#F87171",width:`${d.wr}%`,borderRadius:"2px",transition:"width .6s ease"}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{padding:"18px 20px",borderColor:"rgba(251,146,60,0.14)"}}>
              <div className="mono" style={{fontSize:"9px",color:"#FB923C",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}><Clock size={11}/>BY SESSION</div>
              <div style={{display:"grid",gap:"8px"}}>
                {sessionStats.map((s,i)=>(
                  <div key={i}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"3px"}}>
                      <span style={{fontSize:"11px",color:"var(--muted)",fontWeight:600}}>{s.session}</span>
                      <span className="mono" style={{fontSize:"10px",color:s.wr>=60?"#00E87A":s.wr>=50?"#EA580C":"#F87171",fontWeight:700}}>{s.wr}% · {s.total}T</span>
                    </div>
                    <div style={{height:"4px",background:"var(--b2)",borderRadius:"2px",overflow:"hidden"}}>
                      <div style={{height:"100%",background:s.wr>=60?"#00E87A":s.wr>=50?"#EA580C":"#F87171",width:`${s.wr}%`,borderRadius:"2px",transition:"width .6s ease"}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Insights */}
          {trades.length>=5&&(
            <div className="card" style={{padding:"18px 22px",borderColor:"rgba(234,88,12,0.15)",background:"linear-gradient(135deg,rgba(234,88,12,0.04),transparent)"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#EA580C,transparent)",borderRadius:"12px 12px 0 0"}}/>
              <div className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".3em",marginBottom:"12px",display:"flex",alignItems:"center",gap:"6px"}}><Zap size={11}/>EDGE INSIGHTS</div>
              <div style={{display:"grid",gap:"8px"}}>
                {[
                  setupStats[0]&&{text:`Your best setup is ${setupStats[0].setup} with ${setupStats[0].wr}% win rate across ${setupStats[0].total} trades.`,c:"#00E87A"},
                  pairStats[0]&&{text:`Your best pair is ${pairStats[0].pair} with ${pairStats[0].wr}% win rate and ${pairStats[0].avgRR}:1 average RR.`,c:"#38BDF8"},
                  dayStats.filter(d=>d.total>0)[0]&&{text:`You perform best on ${dayStats.filter(d=>d.total>0)[0].day} with ${dayStats.filter(d=>d.total>0)[0].wr}% win rate.`,c:"#A78BFA"},
                  wr<50&&{text:"Win rate below 50% — review your entry criteria. Are you waiting for full MSS confirmation before entering?",c:"#F87171"},
                  avgRR<2&&{text:"Average RR below 2:1 — consider only taking trades with 3:1 minimum target distance.",c:"#FB923C"},
                  wr>=65&&avgRR>=2.5&&{text:"Strong edge confirmed. Win rate and RR are both at professional levels. Stay consistent.",c:"#00E87A"},
                ].filter(Boolean).map((ins,i)=>(
                  <div key={i} style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7",padding:"10px 14px",background:`${ins.c}06`,borderRadius:"8px",border:`1px solid ${ins.c}18`,borderLeft:`3px solid ${ins.c}55`}}>
                    {ins.text}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

// ─── CALCULATORS ─────────────────────────────────────────────────────────
function CalcTab(){
  const[mode,setMode]=useState(0);
  const[acct,setAcct]=useState(1000);const[rPct,setRPct]=useState(1);const[slPips,setSlPips]=useState(20);const[cp,setCp]=useState("XAUUSD");
  const[ent,setEnt]=useState("");const[slV,setSlV]=useState("");const[tpV,setTpV]=useState("");
  // Breakeven calc
  const[beEntry,setBeEntry]=useState("");const[beLot,setBeLot]=useState("0.01");const[beSpread,setBeSpread]=useState("1.5");const[beCp,setBeCp]=useState("XAUUSD");
  const PV={"XAUUSD":1,"EURUSD":10,"GBPUSD":10,"NAS100":1,"BTCUSDT":0,"XAGUSD":0.05};
  const ra=Math.round(acct*(rPct/100));const pv=PV[cp]||10;const ls=pv>0?Math.round((ra/(slPips*pv))*100)/100:0;
  const rr=ent&&slV&&tpV?Math.round(Math.abs(parseFloat(tpV)-parseFloat(ent))/Math.abs(parseFloat(slV)-parseFloat(ent))*10)/10:0;
  // Breakeven results
  const bePv=PV[beCp]||10;const beLotN=parseFloat(beLot)||0;const beSpreadN=parseFloat(beSpread)||0;
  const spreadCostUSD=beLotN*bePv*beSpreadN;
  const bePoints=beLotN>0&&bePv>0?Math.round((spreadCostUSD/(beLotN*bePv))*100)/100:0;
  const bePrice=beEntry?parseFloat(beEntry)+bePoints:null;
  return(
    <>
      <div style={{display:"flex",gap:"8px",marginBottom:"24px",flexWrap:"wrap"}}>
        {["POSITION SIZE","RISK / REWARD","DAILY TARGETS","BREAKEVEN"].map((l,i)=>(
          <button key={i} onClick={()=>setMode(i)} style={{flex:"1 1 auto",padding:"11px 16px",background:mode===i?"rgba(234,88,12,0.1)":"rgba(255,255,255,0.03)",border:`1px solid ${mode===i?"rgba(234,88,12,0.4)":"var(--b2)"}`,color:mode===i?"var(--gold)":"var(--mid)",borderRadius:"8px",fontWeight:600,fontSize:"12px",cursor:"pointer",transition:"all .18s",letterSpacing:".03em"}}>{l}</button>
        ))}
      </div>
      {mode===0&&(
        <div className="card" style={{padding:"24px",borderColor:"rgba(234,88,12,0.18)",borderRadius:"12px"}}>
          <div className="disp" style={{fontSize:"22px",color:"var(--gold)",letterSpacing:".08em",marginBottom:"20px"}}>POSITION SIZE CALCULATOR</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(168px,1fr))",gap:"16px",marginBottom:"20px"}}>
            {[{l:"ACCOUNT ($)",v:acct,s:setAcct,min:100,max:100000,step:100,d:`$${acct.toLocaleString()}`},{l:"RISK %",v:rPct,s:setRPct,min:0.5,max:5,step:0.5,d:`${rPct}%`},{l:"STOP (pips/pts)",v:slPips,s:setSlPips,min:1,max:200,step:1,d:`${slPips} pts`}].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px"}}>{f.l}</div>
                <div className="disp" style={{fontSize:"clamp(20px,4vw,28px)",color:"var(--gold)",marginBottom:"8px",textShadow:"0 0 16px rgba(234,88,12,0.3)"}}>{f.d}</div>
                <input type="range" min={f.min} max={f.max} step={f.step} value={f.v} onChange={e=>f.s(Number(e.target.value))} style={{width:"100%",accentColor:"#EA580C",cursor:"pointer"}}/>
              </div>
            ))}
            <div>
              <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px"}}>INSTRUMENT</div>
              <select value={cp} onChange={e=>setCp(e.target.value)} className="inp" style={{borderRadius:"8px",padding:"10px 12px",fontSize:"13px"}}>{Object.keys(PV).map(p=><option key={p}>{p}</option>)}</select>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:"10px",paddingTop:"18px",borderTop:"1px solid var(--b1)"}}>
            {[{l:"RISK AMT",v:`$${ra}`,c:"#F87171"},{l:"LOT SIZE",v:`${ls}`,c:"#00E87A"},{l:"PIP VALUE",v:`$${pv}/lot`,c:"#38BDF8"},{l:"AT 2:1 WIN",v:`$${ra*2}`,c:"#00E87A"},{l:"AT 3:1 WIN",v:`$${ra*3}`,c:"#EA580C"},{l:"AT 5:1 WIN",v:`$${ra*5}`,c:"#A78BFA"}].map((s,i)=>(
              <div key={i} className="card" style={{padding:"14px 12px",textAlign:"center",borderColor:`${s.c}22`}}>
                <div className="disp" style={{fontSize:"clamp(16px,3vw,22px)",color:s.c,textShadow:`0 0 12px ${s.c}44`}}>{s.v}</div>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".18em",marginTop:"4px"}}>{s.l}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:"14px",padding:"14px 16px",background:"rgba(234,88,12,0.04)",borderRadius:"8px",border:"1px solid rgba(234,88,12,0.12)",fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>
            <span style={{color:"var(--gold)",fontWeight:700}}>ICT RULE — </span>Never risk more than 1–2% per trade. $1,000 account · 1% risk · 3:1 RR = $30 profit. 5 wins/week = $150 = 15% monthly. That's elite.
          </div>
        </div>
      )}
      {mode===1&&(
        <div className="card" style={{padding:"24px",borderColor:"rgba(56,189,248,0.18)",borderRadius:"12px"}}>
          <div className="disp" style={{fontSize:"22px",color:"#38BDF8",letterSpacing:".08em",marginBottom:"20px"}}>RISK / REWARD CALCULATOR</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:"12px",marginBottom:"20px"}}>
            {[{l:"ENTRY",v:ent,s:setEnt,ph:"e.g. 2655.00"},{l:"STOP LOSS",v:slV,s:setSlV,ph:"e.g. 2645.00"},{l:"TAKE PROFIT",v:tpV,s:setTpV,ph:"e.g. 2685.00"}].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px"}}>{f.l}</div>
                <input type="number" value={f.v} onChange={e=>f.s(e.target.value)} placeholder={f.ph} className="inp" style={{borderRadius:"8px",fontSize:"15px",fontWeight:600}}/>
              </div>
            ))}
          </div>
          {ent&&slV&&tpV?(
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(138px,1fr))",gap:"10px",animation:"countUp 0.3s ease"}}>
              {[{l:"RISK",v:`${Math.abs(parseFloat(ent)-parseFloat(slV)).toFixed(2)} pts`,c:"#F87171"},{l:"REWARD",v:`${Math.abs(parseFloat(tpV)-parseFloat(ent)).toFixed(2)} pts`,c:"#00E87A"},{l:"RR RATIO",v:`1:${rr}`,c:rr>=2?"#00E87A":rr>=1.5?"#EA580C":"#F87171"},{l:"GRADE",v:rr>=3?"A+ SETUP":rr>=2?"A SETUP":rr>=1.5?"B SETUP":"SKIP IT",c:rr>=3?"#00E87A":rr>=2?"#EA580C":rr>=1.5?"#FB923C":"#F87171"}].map((s,i)=>(
                <div key={i} className="card" style={{padding:"16px 12px",textAlign:"center",borderColor:`${s.c}25`}}>
                  <div className="disp" style={{fontSize:"clamp(18px,4vw,24px)",color:s.c,textShadow:`0 0 16px ${s.c}55`}}>{s.v}</div>
                  <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".18em",marginTop:"4px"}}>{s.l}</div>
                </div>
              ))}
            </div>
          ):<div style={{textAlign:"center",padding:"24px",color:"var(--dim)",fontSize:"13px"}}>Enter entry, stop loss and take profit above</div>}
          <div style={{marginTop:"14px",padding:"14px 16px",background:"rgba(56,189,248,0.04)",borderRadius:"8px",border:"1px solid rgba(56,189,248,0.12)",fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>
            <span style={{color:"#38BDF8",fontWeight:700}}>ICT MINIMUM — </span>Never enter below 2:1 RR. Silver Bullet targets 3:1. HTF OB + LTF FVG setups regularly give 5:1 to 12:1.
          </div>
        </div>
      )}
      {mode===2&&(
        <div className="card" style={{padding:"24px",borderColor:"rgba(0,232,122,0.18)",borderRadius:"12px"}}>
          <div className="disp" style={{fontSize:"22px",color:"#00E87A",letterSpacing:".08em",marginBottom:"20px"}}>DAILY TARGET PLANNER</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(168px,1fr))",gap:"16px",marginBottom:"20px"}}>
            {[{l:"ACCOUNT ($)",v:acct,s:setAcct,min:100,max:100000,step:100,d:`$${acct.toLocaleString()}`},{l:"RISK %",v:rPct,s:setRPct,min:0.5,max:3,step:0.5,d:`${rPct}%`}].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px"}}>{f.l}</div>
                <div className="disp" style={{fontSize:"clamp(20px,4vw,28px)",color:"#00E87A",marginBottom:"8px"}}>{f.d}</div>
                <input type="range" min={f.min} max={f.max} step={f.step} value={f.v} onChange={e=>f.s(Number(e.target.value))} style={{width:"100%",accentColor:"#00E87A",cursor:"pointer"}}/>
              </div>
            ))}
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:"13px",minWidth:"440px"}}>
              <thead><tr style={{borderBottom:"1px solid var(--b2)"}}>
                {["TRADES/DAY","RISK/DAY","2:1","3:1","5:1","MONTHLY x22"].map(h=><th key={h} className="mono" style={{padding:"10px 12px",textAlign:"left",color:"var(--dim)",fontSize:"9px",letterSpacing:".15em",fontWeight:400}}>{h}</th>)}
              </tr></thead>
              <tbody>{[{t:1},{t:2,star:true},{t:3}].map((row,i)=>{
                const r=Math.round(acct*(rPct/100))*row.t;
                return <tr key={i} style={{borderBottom:"1px solid var(--b1)",background:row.star?"rgba(0,232,122,0.03)":"transparent"}}>
                  <td style={{padding:"12px",fontWeight:700,color:row.star?"#00E87A":"var(--muted)"}}>{row.t} {row.star&&<Star size={12} fill="#00E87A" strokeWidth={0} style={{color:"#00E87A",verticalAlign:"middle"}}/>}</td>
                  <td className="mono" style={{padding:"12px",color:"#F87171"}}>${r}</td>
                  <td className="mono" style={{padding:"12px",color:"#00E87A"}}>${r*2}</td>
                  <td className="mono" style={{padding:"12px",color:"#EA580C"}}>${r*3}</td>
                  <td className="mono" style={{padding:"12px",color:"#A78BFA"}}>${r*5}</td>
                  <td className="mono" style={{padding:"12px",color:"#38BDF8"}}>${r*3*22}</td>
                </tr>;
              })}</tbody>
            </table>
          </div>
          <div style={{marginTop:"14px",padding:"14px 16px",background:"rgba(0,232,122,0.04)",borderRadius:"8px",border:"1px solid rgba(0,232,122,0.12)",fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>
            <span style={{color:"#00E87A",fontWeight:700}}>THE ICT WAY — </span>2 quality trades per day at 3:1 RR with 65% win rate = consistent 20–30% monthly growth. Discipline compounds.
          </div>
        </div>
      )}
    </>
  );
}

// ─── HERO CANDLESTICKS ────────────────────────────────────────────────────
const HC_CANDLES=[
  {left:2,  wickH:80,  bodyH:30,bodyTop:25,color:"rgba(0,232,122,0.18)", dur:4.2,delay:0,   amp:6},
  {left:7,  wickH:110, bodyH:45,bodyTop:30,color:"rgba(248,113,113,0.18)",dur:5.8,delay:0.7,amp:8},
  {left:12, wickH:70,  bodyH:25,bodyTop:20,color:"rgba(0,232,122,0.18)", dur:3.5,delay:1.4,amp:5},
  {left:17, wickH:130, bodyH:55,bodyTop:40,color:"rgba(248,113,113,0.18)",dur:6.3,delay:2.1,amp:7},
  {left:22, wickH:90,  bodyH:38,bodyTop:28,color:"rgba(0,232,122,0.18)", dur:4.8,delay:0.3,amp:9},
  {left:27, wickH:65,  bodyH:22,bodyTop:18,color:"rgba(248,113,113,0.18)",dur:5.2,delay:1.8,amp:5},
  {left:32, wickH:120, bodyH:50,bodyTop:35,color:"rgba(0,232,122,0.18)", dur:6.7,delay:0.9,amp:8},
  {left:37, wickH:75,  bodyH:28,bodyTop:22,color:"rgba(248,113,113,0.18)",dur:3.8,delay:2.5,amp:6},
  {left:42, wickH:100, bodyH:42,bodyTop:30,color:"rgba(0,232,122,0.18)", dur:5.5,delay:1.1,amp:7},
  {left:47, wickH:85,  bodyH:35,bodyTop:25,color:"rgba(0,232,122,0.18)", dur:4.5,delay:0.5,amp:5},
  {left:52, wickH:140, bodyH:60,bodyTop:45,color:"rgba(248,113,113,0.18)",dur:7.0,delay:1.6,amp:9},
  {left:57, wickH:68,  bodyH:24,bodyTop:20,color:"rgba(0,232,122,0.18)", dur:3.3,delay:2.8,amp:6},
  {left:62, wickH:115, bodyH:48,bodyTop:38,color:"rgba(248,113,113,0.18)",dur:6.1,delay:0.8,amp:8},
  {left:67, wickH:78,  bodyH:32,bodyTop:24,color:"rgba(0,232,122,0.18)", dur:4.9,delay:1.9,amp:5},
  {left:72, wickH:95,  bodyH:40,bodyTop:28,color:"rgba(248,113,113,0.18)",dur:5.4,delay:0.4,amp:7},
  {left:77, wickH:125, bodyH:52,bodyTop:40,color:"rgba(0,232,122,0.18)", dur:6.8,delay:2.2,amp:9},
  {left:87, wickH:72,  bodyH:26,bodyTop:22,color:"rgba(248,113,113,0.18)",dur:3.6,delay:1.3,amp:6},
  {left:92, wickH:105, bodyH:44,bodyTop:32,color:"rgba(0,232,122,0.18)", dur:5.7,delay:0.6,amp:8},
];
function HeroCandlesticks(){
  const css=HC_CANDLES.map((c,i)=>`@keyframes hc${i}{from{transform:translateY(0);}to{transform:translateY(-${c.amp}px);}}`).join('');
  return(
    <div style={{position:"absolute",inset:0,overflow:"hidden",zIndex:0,pointerEvents:"none"}}>
      <style>{css}</style>
      {HC_CANDLES.map((c,i)=>(
        <div key={i} style={{position:"absolute",bottom:0,left:`${c.left}%`,width:"6px",height:`${c.wickH}px`,zIndex:0,animation:`hc${i} ${c.dur}s ${c.delay}s ease-in-out infinite alternate`}}>
          <div style={{position:"absolute",left:"2.5px",top:0,bottom:0,width:"1px",background:c.color}}/>
          <div style={{position:"absolute",left:0,top:`${c.bodyTop}px`,width:"6px",height:`${c.bodyH}px`,background:c.color}}/>
        </div>
      ))}
    </div>
  );
}

// ─── AUTH SCREEN ──────────────────────────────────────────────────────────
function AuthScreen({openAuthModal}){
  // ── Landing state ──
  const[faqOpen,setFaqOpen]=useState(null);
  const[marqueeIdx,setMarqueeIdx]=useState(0);
  const[scrolled,setScrolled]=useState(false);
  const revealRefs=useRef([]);
  const[mousePos,setMousePos]=useState({x:0,y:0});
  const heroRef=useRef(null);
  const eatTime=useClock();
  const[countdown,setCountdown]=useState("");
  useEffect(()=>{
    const tick=()=>{
      const now=new Date();
      const eatH=(now.getUTCHours()+3)%24;
      const eatM=now.getUTCMinutes();
      const mins=((9-eatH)*60-eatM+1440)%1440||1440;
      setCountdown(`${Math.floor(mins/60)}h ${mins%60}m`);
    };
    tick();const id=setInterval(tick,60000);return()=>clearInterval(id);
  },[]);

  // ── Effects ──
  useEffect(()=>{
    const h=()=>setScrolled(window.scrollY>30);
    window.addEventListener('scroll',h,{passive:true});
    return()=>window.removeEventListener('scroll',h);
  },[]);
  useEffect(()=>{
    const MSGS=["🟢 K. Mutua · Nairobi · Hit 3:1 on XAUUSD Silver Bullet","🟢 D. Ochieng · Mombasa · Completed ICT Level 3","🟢 A. Wanjiku · Nairobi · 68% win rate this month","🟢 B. Otieno · Kisumu · Turned KSH 50K to KSH 140K"];
    const id=setInterval(()=>setMarqueeIdx(i=>(i+1)%MSGS.length),4000);
    return()=>clearInterval(id);
  },[]);
  useEffect(()=>{
    const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('lp-vis');});},{threshold:0.1});
    revealRefs.current.forEach(el=>{if(el)obs.observe(el);});
    return()=>obs.disconnect();
  },[]);
  const R=el=>{if(el&&!revealRefs.current.includes(el))revealRefs.current.push(el);return el;};
  const[vaultTab,setVaultTab]=useState(0);
  const[activityIdx,setActivityIdx]=useState(0);
  const[typingDots,setTypingDots]=useState("...");
  const mathSecRef=useRef(null);
  const[countedVals,setCountedVals]=useState({a:100000,r:1000,p:3000,m:15600,f:5000,n:10600});
  const[mathVisible,setMathVisible]=useState(false);
  const[calcAccount,setCalcAccount]=useState(100000);
  useEffect(()=>{
    const el=mathSecRef.current;if(!el)return;
    const obs=new IntersectionObserver(entries=>{
      if(!entries[0].isIntersecting)return;
      obs.disconnect();setMathVisible(true);
      const targets={a:100000,r:1000,p:3000,m:15600,f:5000,n:10600};
      const durs={a:1500,r:1600,p:1700,m:1800,f:1650,n:2000};
      let st=null;
      const raf=ts=>{
        if(!st)st=ts;const elapsed=ts-st;const v={};let done=true;
        Object.keys(targets).forEach(k=>{const pr=Math.min(elapsed/durs[k],1);v[k]=Math.round((1-Math.pow(1-pr,3))*targets[k]);if(pr<1)done=false;});
        setCountedVals(v);if(!done)requestAnimationFrame(raf);
      };requestAnimationFrame(raf);
    },{threshold:0});
    obs.observe(el);return()=>obs.disconnect();},[]);
  useEffect(()=>{const id=setInterval(()=>setActivityIdx(i=>(i+1)%5),3000);return()=>clearInterval(id);},[]);
  useEffect(()=>{const seq=[".","..",".","..","..."];let i=0;const id=setInterval(()=>{setTypingDots(seq[i%seq.length]);i++;},550);return()=>clearInterval(id);},[]);

  const MARQUEE_MSGS=["🟢 K. Mutua · Nairobi · Hit 3:1 on XAUUSD Silver Bullet","🟢 D. Ochieng · Mombasa · Completed ICT Level 3","🟢 A. Wanjiku · Nairobi · 68% win rate this month","🟢 B. Otieno · Kisumu · Turned KSH 50K to KSH 140K"];

  const FAQS=[
    {q:"Is this suitable for complete beginners?",a:"Yes. Level 1 assumes no prior trading knowledge and explains how markets work at the institutional level from scratch. By Level 3 you will be identifying and executing real ICT setups. Many members had zero trading experience when they joined."},
    {q:"How is this different from ICT's free YouTube content?",a:"ICT's free content spans thousands of hours with no structure. You can spend months watching without knowing how the pieces connect. BLAZEZONE distils it into 17 ordered lessons, plus a professional daily bias you can follow in real time every session — not just theory."},
    {q:"Do I need a funded account to benefit?",a:"No. The course, daily bias, journal, and calculators work on demo. Many members spend 1–3 months on demo first to build consistency. The tools develop your edge — they don't rush you into risking real money."},
    {q:"How does M-PESA payment work?",a:"After clicking Join, you will see our M-PESA paybill or till number with the exact amount. Send the payment with your email as the account reference. We verify and activate within 1 hour — usually much faster."},
    {q:"Is there a free trial?",a:"Levels 1 and 2 of the ICT course are partially accessible before upgrading, and the live killzone clock is always free. This gives you a real sense of platform quality before committing."},
    {q:"How quickly will I see results?",a:"Honest answer: members who complete the course and follow the daily bias consistently typically see improvement in 4–8 weeks. Trading is a skill. The platform accelerates your development — it cannot replace your deliberate practice."},
    {q:"Can I access this on my phone?",a:"Yes. Fully responsive on iPhone and Android. The mobile layout has a bottom navigation bar. Journal, calculators, and daily bias all work on mobile. Many members trade directly from their phone during killzone sessions."},
    {q:"What if I want to cancel?",a:"Cancel any time before your next billing date and you will not be charged again. No contracts, no lock-in. Your account stays active until the end of the paid month. Cancellations handled directly via Discord."},
  ];

  // ── LANDING PAGE ──
  return(
    <div style={{background:"#07070F",minHeight:"100vh",overflowX:"hidden",scrollBehavior:"smooth"}}>
      <style>{`
        .lp-reveal{opacity:0;transform:translateY(24px);transition:opacity .65s ease,transform .65s ease;}
        .lp-reveal.lp-vis{opacity:1;transform:translateY(0);}
        .lp-d1{transition-delay:.1s !important;} .lp-d2{transition-delay:.2s !important;} .lp-d3{transition-delay:.3s !important;} .lp-d4{transition-delay:.4s !important;}
        .lp-btn{background:linear-gradient(135deg,#EA580C,#FB923C);border:none;color:#07070F;border-radius:10px;padding:14px 28px;font-weight:800;font-size:14px;cursor:pointer;letter-spacing:.03em;box-shadow:0 4px 24px rgba(234,88,12,0.35);transition:all .2s;outline:none;font-family:'Inter',sans-serif;display:inline-flex;align-items:center;gap:8px;}
        .lp-btn:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(234,88,12,0.5);}
        .lp-ghost{background:none;border:1px solid rgba(255,255,255,0.18);color:rgba(255,255,255,0.7);border-radius:10px;padding:13px 24px;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;outline:none;font-family:'Inter',sans-serif;display:inline-flex;align-items:center;gap:8px;}
        .lp-ghost:hover{border-color:rgba(255,255,255,0.4);color:#fff;}
        @keyframes lp-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        @keyframes lp-float2{0%,100%{transform:translateY(0) rotate(-2deg);}50%{transform:translateY(-10px) rotate(-2deg);}}
        @keyframes lp-float3{0%,100%{transform:translateY(0) rotate(2deg);}50%{transform:translateY(-6px) rotate(2deg);}}
        @keyframes lp-ticker{0%{transform:translateX(0);}100%{transform:translateX(-50%);}}
        @keyframes lp-glow{0%,100%{box-shadow:0 0 40px rgba(234,88,12,0.08);}50%{box-shadow:0 0 80px rgba(234,88,12,0.18),0 0 0 1px rgba(234,88,12,0.2);}}
        @keyframes lp-msg{from{opacity:0;transform:translateX(-8px);}to{opacity:1;transform:translateX(0);}}
        .lp-faq-a{overflow:hidden;transition:max-height .35s ease,opacity .3s ease,padding .3s ease;}
        .lp-faq-q{width:100%;display:flex;align-items:center;justify-content:space-between;padding:18px 0;background:none;border:none;cursor:pointer;text-align:left;color:var(--text);font-size:15px;font-weight:600;gap:16px;outline:none;font-family:'Inter',sans-serif;transition:color .15s;}
        .lp-faq-q:hover{color:var(--gold);}
        .lp-pcard{background:rgba(13,13,28,0.7);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:26px 22px;position:relative;overflow:hidden;transition:transform .2s;}
        .lp-pcard:hover{transform:translateY(-3px);}
        .lp-feat{background:linear-gradient(135deg,rgba(234,88,12,0.05),rgba(234,88,12,0.02));border:1px solid rgba(234,88,12,0.25);animation:lp-glow 4s infinite;}
        .discord-row{display:flex;gap:10px;padding:8px 14px;transition:background .15s;}
        .discord-row:hover{background:rgba(255,255,255,0.03);}
        .lp-hero-cols{display:flex;align-items:center;gap:clamp(24px,4vw,60px);width:100%;max-width:1200px;margin:0 auto;position:relative;z-index:1;}
        .lp-hero-left{flex:0 0 55%;max-width:55%;}
        @keyframes lp-grid-drift{0%{background-position:0 0;}100%{background-position:0 -48px;}}
        @keyframes lp-radar{0%{transform:scale(0.02);opacity:0.7;}100%{transform:scale(1);opacity:0;}}
        @keyframes lp-gold-shift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
        @keyframes lp-glitch{0%,84%,100%{transform:none;filter:none;}85%{transform:translateX(-3px);filter:hue-rotate(90deg) saturate(3);}86.5%{transform:translateX(3px);filter:hue-rotate(-90deg) saturate(3);}87.5%{transform:translateX(-1px);filter:none;}88%{transform:none;filter:none;}}
        @keyframes lp-float-y{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        @keyframes lp-float-y2{0%,100%{transform:translateY(0);}50%{transform:translateY(-11px);}}
        @keyframes lp-float-y3{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
        @media(max-width:900px){
          .lp-hero-right{display:none !important;}
          .lp-hero-left{flex:1 1 100% !important;max-width:100% !important;text-align:center;}
          .lp-hero-cta{justify-content:center !important;}
          .lp-hero-trust{justify-content:center !important;}
        }
        @media(max-width:600px){.lp-btn,.lp-ghost{width:100%;justify-content:center;}}
        @keyframes lp-shimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}
        @keyframes lp-badge-pulse{0%,100%{box-shadow:0 0 0 0 rgba(234,88,12,0);}60%{box-shadow:0 0 0 10px rgba(234,88,12,0);}}
        @keyframes lp-cta-bg{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
        @keyframes lp-shimmer-text{0%{background-position:-200% center;}100%{background-position:200% center;}}
        .lp-step-card{transition:transform .2s ease,box-shadow .2s ease;}
        .lp-step-card:hover{transform:translateY(-6px) !important;box-shadow:0 20px 50px rgba(0,0,0,0.65) !important;}
        .lp-steps-line{position:absolute;top:64px;left:calc(16.67% + 44px);right:calc(16.67% + 44px);height:0;border-top:1px dashed rgba(234,88,12,0.2);z-index:0;}
        .lp-footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px;}
        @media(max-width:700px){.lp-steps-line{display:none !important;}.lp-footer-grid{grid-template-columns:1fr !important;gap:24px !important;}}
        @keyframes mathGlow{0%,100%{box-shadow:0 0 0 0 rgba(234,88,12,0);}50%{box-shadow:0 0 32px rgba(234,88,12,0.18),0 0 0 1px rgba(234,88,12,0.15);}}
        .math-two-col{display:grid;grid-template-columns:55% 45%;gap:40px;align-items:start;}
        input.math-slider{-webkit-appearance:none;appearance:none;width:100%;height:5px;border-radius:3px;outline:none;cursor:pointer;border:none;}
        input.math-slider::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#EA580C;cursor:pointer;box-shadow:0 0 10px rgba(234,88,12,0.5);border:2px solid #07070F;margin-top:-8px;}
        input.math-slider::-webkit-slider-runnable-track{height:5px;border-radius:3px;}
        input.math-slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#EA580C;cursor:pointer;border:2px solid #07070F;}
        @media(max-width:860px){.math-two-col{grid-template-columns:1fr !important;gap:24px !important;}}
        @keyframes pricing-bar-shimmer{0%{background-position:200% 0;}100%{background-position:-200% 0;}}
        @keyframes pricing-btn-shimmer{0%{background-position:0% 50%;}100%{background-position:200% 50%;}}
        @keyframes pricing-price-shift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
        .pricing-vault-btn{background:linear-gradient(135deg,#EA580C 0%,#FB923C 50%,#EA580C 100%);background-size:200% auto;animation:pricing-btn-shimmer 3s linear infinite;border:none;width:100%;height:48px;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 8px 40px rgba(234,88,12,0.4),0 0 0 1px rgba(234,88,12,0.2);transition:all .2s ease;outline:none;color:#07070F;font-weight:800;}
        .pricing-vault-btn:hover{transform:scale(1.02);box-shadow:0 8px 40px rgba(234,88,12,0.5),0 0 0 1px rgba(234,88,12,0.3);}
        .pricing-vault-btn:active{transform:scale(0.98);}
      `}</style>

      {/* ── 1. NAV ── */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:500,padding:"0 clamp(16px,5vw,64px)",height:"58px",display:"flex",alignItems:"center",justifyContent:"space-between",background:scrolled?"rgba(7,7,15,0.96)":"transparent",backdropFilter:scrolled?"blur(20px)":"none",borderBottom:scrolled?"1px solid rgba(255,255,255,0.06)":"none",transition:"all .3s ease"}}>
        <div style={{display:"flex",alignItems:"center",gap:"9px"}}>
          <svg viewBox="0 0 36 36" width="26" height="26" style={{flexShrink:0}}>
            <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(234,88,12,0.2)" strokeWidth="1.2"/>
            <circle cx="18" cy="18" r="8" fill="none" stroke="rgba(234,88,12,0.15)" strokeWidth="1"/>
            <line x1="18" y1="5" x2="18" y2="18" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" style={{transformOrigin:"18px 18px",animation:"radarSpin 4s linear infinite"}}/>
            <circle cx="18" cy="18" r="2" fill="#EA580C"/>
          </svg>
          <span className="disp" style={{fontSize:"17px",letterSpacing:".08em"}}><span style={{color:"var(--gold)"}}>TRADING</span> <span style={{color:"var(--text)"}}>VAULT</span></span>
        </div>
        <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
          <button onClick={()=>openAuthModal("signin")} className="lp-ghost" style={{padding:"8px 18px",fontSize:"12px"}}>Sign In</button>
          <button onClick={()=>openAuthModal("signup")} className="lp-btn" style={{padding:"8px 18px",fontSize:"12px",boxShadow:"0 2px 14px rgba(234,88,12,0.3)"}}>Join Vault</button>
        </div>
      </nav>

      {/* ── 2. HERO ── */}
      <section ref={heroRef} onMouseMove={e=>{const r=heroRef.current?.getBoundingClientRect();if(r)setMousePos({x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2});}} style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"clamp(80px,12vw,120px) clamp(16px,5vw,64px) 60px",position:"relative",overflow:"hidden"}}>

        {/* Layer 4: Radial glows */}
        <div style={{position:"absolute",top:"-20%",left:"-10%",width:"700px",height:"700px",borderRadius:"50%",background:"radial-gradient(circle,rgba(234,88,12,0.04) 0%,transparent 70%)",pointerEvents:"none",zIndex:0}}/>
        <div style={{position:"absolute",bottom:"-20%",right:"-10%",width:"700px",height:"700px",borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.06) 0%,transparent 70%)",pointerEvents:"none",zIndex:0}}/>
        <div style={{position:"absolute",top:"-10%",right:"5%",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle,rgba(244,114,182,0.04) 0%,transparent 70%)",pointerEvents:"none",zIndex:0}}/>

        {/* Layer 1: Animated candlesticks */}
        <HeroCandlesticks/>

        {/* Layer 2: Dot grid drifting upward */}
        <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(rgba(234,88,12,0.045) 1px,transparent 1px)",backgroundSize:"48px 48px",animation:"lp-grid-drift 20s linear infinite",pointerEvents:"none",zIndex:0}}/>

        {/* Layer 3: Radar pulses — centered at 30% from left */}
        {[0,1,2].map(i=>(
          <div key={i} style={{position:"absolute",left:"30%",top:"50%",width:"600px",height:"600px",marginLeft:"-300px",marginTop:"-300px",borderRadius:"50%",border:"1px solid rgba(234,88,12,0.06)",animation:`lp-radar 4s ${i*1.3}s ease-out infinite`,pointerEvents:"none",zIndex:0}}/>
        ))}

        {/* Two-column layout */}
        <div className="lp-hero-cols">

          {/* Left column 55% */}
          <div className="lp-hero-left">
            {/* Live ticker */}
            <div style={{height:"34px",marginBottom:"26px",overflow:"hidden"}}>
              <div key={marqueeIdx} style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(0,232,122,0.07)",border:"1px solid rgba(0,232,122,0.22)",borderRadius:"20px",padding:"6px 16px",animation:"fadeUp .35s ease"}}>
                <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",animation:"pulse 1.5s infinite",flexShrink:0}}/>
                <span className="mono" style={{fontSize:"11px",color:"rgba(255,255,255,0.72)",letterSpacing:".04em"}}>{MARQUEE_MSGS[marqueeIdx]}</span>
              </div>
            </div>

            {/* Headline */}
            <div className="disp" style={{fontSize:"clamp(40px,5vw,76px)",letterSpacing:".03em",lineHeight:.9,color:"#FFFFFF",marginBottom:"6px",filter:"drop-shadow(0 0 30px rgba(234,88,12,0.08))",whiteSpace:"nowrap"}}>THE MARKET IS NOT</div>
            <div className="disp" style={{fontSize:"clamp(72px,12vw,160px)",letterSpacing:".03em",lineHeight:.88,background:"linear-gradient(270deg,#EA580C,#FB923C,#EA580C,#EA580C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundSize:"300% auto",animation:"lp-gold-shift 3s ease infinite,lp-glitch 8s 2s infinite",display:"block",marginBottom:"26px"}}>RANDOM.</div>

            <div style={{fontSize:"clamp(14px,1.8vw,17px)",color:"rgba(255,255,255,0.62)",lineHeight:"1.75",maxWidth:"480px",marginBottom:"36px",fontWeight:400}}>
              It follows institutional algorithms. Once you see the pattern, you cannot unsee it.{" "}
              <strong style={{color:"rgba(255,255,255,0.88)",fontWeight:700}}>BLAZEZONE teaches you to see it.</strong>
            </div>

            <div className="lp-hero-cta" style={{display:"flex",gap:"10px",flexWrap:"wrap",marginBottom:"18px"}}>
              <button className="lp-btn" onClick={()=>openAuthModal("signup")} style={{fontSize:"15px",padding:"15px 34px"}}><Unlock size={15} strokeWidth={2.5}/>Enter the Vault — KSH 5,000/mo</button>
              <button className="lp-ghost" onClick={()=>openAuthModal("signin")} style={{fontSize:"14px"}}>Sign in <ChevronRight size={14}/></button>
            </div>
            <div className="lp-hero-trust" style={{display:"flex",gap:"14px",flexWrap:"wrap"}}>
              {["Secured by Supabase","Cancel anytime","ICT Methodology","Built for Kenya"].map((t,i)=>(
                <span key={i} style={{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"10px",color:"rgba(255,255,255,0.3)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".06em"}}>
                  <CheckCircle2 size={9} style={{color:"rgba(0,232,122,0.5)"}}/>{t}
                </span>
              ))}
            </div>
          </div>

          {/* Right column 45% — desktop only */}
          <div className="lp-hero-right" style={{flex:"0 0 45%",display:"flex",flexDirection:"column",gap:"16px"}}>

            {/* Card 1: Session — wrapper handles rotation+parallax, inner handles float */}
            <div style={{transform:`rotate(-3deg) translate(${(mousePos.x*-0.02).toFixed(1)}px,${(mousePos.y*-0.02).toFixed(1)}px)`,transition:"transform 0.15s ease"}}>
              <div style={{padding:"18px 20px",background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"16px",backdropFilter:"blur(20px)",boxShadow:"0 8px 32px rgba(0,0,0,0.5)",animation:"lp-float-y 5s ease-in-out infinite",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#38BDF8,#38BDF844)",borderRadius:"16px 16px 0 0"}}/>
                <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"8px"}}>
                  <div style={{width:"7px",height:"7px",borderRadius:"50%",background:"#00E87A",flexShrink:0,animation:"pulse 1.5s infinite"}}/>
                  <span className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".3em"}}>LIVE SESSION</span>
                </div>
                <div className="disp" style={{fontSize:"22px",color:"#38BDF8",marginBottom:"3px"}}>LONDON KZ</div>
                <div className="mono" style={{fontSize:"9px",color:"rgba(56,189,248,0.6)",marginBottom:"10px"}}>
                  {eatTime.toLocaleTimeString("en-GB",{timeZone:"Africa/Nairobi",hour:"2-digit",minute:"2-digit",second:"2-digit"})} EAT
                </div>
                <div style={{height:"3px",background:"rgba(255,255,255,0.05)",borderRadius:"2px",overflow:"hidden"}}>
                  <div style={{height:"100%",background:"#38BDF8",width:"62%",borderRadius:"2px"}}/>
                </div>
              </div>
            </div>

            {/* Card 2: Bias — offset right */}
            <div style={{transform:`rotate(2deg) translate(${(mousePos.x*-0.02).toFixed(1)}px,${(mousePos.y*-0.02).toFixed(1)}px)`,transition:"transform 0.15s ease",marginLeft:"24px"}}>
              <div style={{padding:"18px 20px",background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"16px",backdropFilter:"blur(20px)",boxShadow:"0 8px 32px rgba(0,0,0,0.5)",animation:"lp-float-y2 6s 0.5s ease-in-out infinite",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#00E87A,#00E87A44)",borderRadius:"16px 16px 0 0"}}/>
                <div style={{position:"absolute",top:"12px",right:"12px",display:"inline-flex",alignItems:"center",gap:"4px",background:"rgba(234,88,12,0.1)",borderRadius:"6px",padding:"3px 8px",border:"1px solid rgba(234,88,12,0.25)"}}>
                  <Lock size={9} style={{color:"var(--gold)"}}/><span className="mono" style={{fontSize:"8px",color:"var(--gold)"}}>VAULT</span>
                </div>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"5px"}}>TODAY'S BIAS</div>
                <div className="disp" style={{fontSize:"28px",color:"var(--gold)",marginBottom:"7px"}}>XAUUSD</div>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"10px"}}>
                  <span style={{display:"inline-flex",padding:"3px 10px",background:"rgba(0,232,122,0.12)",borderRadius:"20px",border:"1px solid rgba(0,232,122,0.3)"}}>
                    <span className="mono" style={{fontSize:"9px",color:"#00E87A",fontWeight:700}}>↑ BULLISH</span>
                  </span>
                  <span className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.35)"}}>London Open Sweep</span>
                </div>
                <div style={{display:"flex",alignItems:"flex-end",gap:"3px",height:"28px"}}>
                  {[10,16,12,20,26].map((h,j)=>(
                    <div key={j} style={{flex:1,height:`${h}px`,background:`rgba(0,232,122,${0.25+j*0.1})`,borderRadius:"2px 2px 0 0"}}/>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 3: Stats */}
            <div style={{transform:`rotate(-1deg) translate(${(mousePos.x*-0.02).toFixed(1)}px,${(mousePos.y*-0.02).toFixed(1)}px)`,transition:"transform 0.15s ease"}}>
              <div style={{padding:"18px 20px",background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"16px",backdropFilter:"blur(20px)",boxShadow:"0 8px 32px rgba(0,0,0,0.5)",animation:"lp-float-y3 4.5s 1s ease-in-out infinite",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#A78BFA,#A78BFA44)",borderRadius:"16px 16px 0 0"}}/>
                <div style={{position:"absolute",top:"12px",right:"12px",display:"inline-flex",alignItems:"center",gap:"4px",background:"rgba(234,88,12,0.1)",borderRadius:"6px",padding:"3px 8px",border:"1px solid rgba(234,88,12,0.25)"}}>
                  <Lock size={9} style={{color:"var(--gold)"}}/><span className="mono" style={{fontSize:"8px",color:"var(--gold)"}}>VAULT</span>
                </div>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"12px"}}>JOURNAL STATS</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"10px"}}>
                  <div><div className="disp" style={{fontSize:"22px",color:"#00E87A",lineHeight:1}}>68%</div><div className="mono" style={{fontSize:"7px",color:"var(--dim)",marginTop:"3px"}}>WIN RATE</div></div>
                  <div><div className="disp" style={{fontSize:"22px",color:"var(--gold)",lineHeight:1}}>2.8:1</div><div className="mono" style={{fontSize:"7px",color:"var(--dim)",marginTop:"3px"}}>AVG RR</div></div>
                  <div><div className="disp" style={{fontSize:"22px",color:"#38BDF8",lineHeight:1}}>47</div><div className="mono" style={{fontSize:"7px",color:"var(--dim)",marginTop:"3px"}}>TRADES</div></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. CREDIBILITY BAR ── */}
      <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",borderBottom:"1px solid rgba(255,255,255,0.06)",background:"rgba(13,13,28,0.6)",overflow:"hidden",padding:"13px 0",backdropFilter:"blur(8px)"}}>
        <div style={{display:"flex",whiteSpace:"nowrap",animation:"lp-ticker 28s linear infinite"}}>
          {[0,1].map(r=>(
            <div key={r} style={{display:"flex",flexShrink:0}}>
              {["ICT Methodology","17 Structured Lessons","Live Institutional Analysis","Active Community","Built for East Africa","Live Market Data","M-PESA Payments","Silver Bullet Framework","Kill Zone Precision","Daily Professional Bias"].map((t,i)=>(
                <div key={i} style={{display:"inline-flex",alignItems:"center",gap:"20px",padding:"0 28px",borderRight:"1px solid rgba(255,255,255,0.06)"}}>
                  <div style={{width:"3px",height:"3px",borderRadius:"50%",background:"rgba(234,88,12,0.45)",flexShrink:0}}/>
                  <span className="mono" style={{fontSize:"10px",color:"rgba(255,255,255,0.4)",letterSpacing:".15em"}}>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── 4. THE PROBLEM ── */}
      <section ref={R} className="lp-reveal" style={{padding:"96px clamp(24px,5vw,64px)",background:"#07070F"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"52px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"14px"}}>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
              <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>THE PROBLEM</span>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
            </div>
            <div className="disp" style={{fontSize:"clamp(32px,5vw,64px)",letterSpacing:".05em",color:"#fff",lineHeight:.95}}>The market isn't beating you.<br/>Your education is.</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,440px),1fr))",gap:"16px",marginBottom:"20px"}}>
            <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderTop:"3px solid rgba(248,113,113,0.6)",borderRadius:"16px",overflow:"hidden",backdropFilter:"blur(8px)"}}>
              <div style={{padding:"24px"}}>
                <div className="mono" style={{fontSize:"10px",color:"#F87171",letterSpacing:".3em",marginBottom:"18px"}}>WHAT RETAIL TRADERS DO</div>
                {["Random entries at any hour of the day","No institutional bias before the session opens","Chase breakouts that institutions are selling into","Move stop losses to 'give the trade more room'","Follow signal groups without understanding the why","Scattered YouTube education with no structure"].map((t,i)=>(
                  <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",padding:"10px 0",borderBottom:i<5?"1px solid rgba(255,255,255,0.05)":"none"}}>
                    <div style={{width:"20px",height:"20px",borderRadius:"50%",background:"rgba(248,113,113,0.1)",border:"1px solid rgba(248,113,113,0.3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}><X size={10} style={{color:"#F87171"}}/></div>
                    <span style={{fontSize:"13px",color:"rgba(255,255,255,0.7)",lineHeight:"1.6"}}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderTop:"3px solid rgba(234,88,12,0.6)",borderRadius:"16px",overflow:"hidden",backdropFilter:"blur(8px)"}}>
              <div style={{padding:"24px"}}>
                <div className="mono" style={{fontSize:"10px",color:"#EA580C",letterSpacing:".3em",marginBottom:"18px"}}>WHAT INSTITUTIONS DO</div>
                {["Trade killzones only — 3 focused hours per day","HTF bias set before every session opens","Wait for liquidity sweeps, then enter the real move","Respect stop placement beyond the sweep wick","Follow a structured, tested, repeatable methodology","Build edge backed by session data and journaling"].map((t,i)=>(
                  <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",padding:"10px 0",borderBottom:i<5?"1px solid rgba(255,255,255,0.05)":"none"}}>
                    <div style={{width:"20px",height:"20px",borderRadius:"50%",background:"rgba(234,88,12,0.1)",border:"1px solid rgba(234,88,12,0.3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}><CheckCircle2 size={10} style={{color:"#EA580C"}}/></div>
                    <span style={{fontSize:"13px",color:"rgba(255,255,255,0.82)",lineHeight:"1.6"}}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{textAlign:"center",padding:"18px 28px",background:"rgba(234,88,12,0.04)",borderRadius:"12px",border:"1px solid rgba(234,88,12,0.15)"}}>
            <span className="disp" style={{fontSize:"clamp(20px,3vw,28px)",letterSpacing:".04em",color:"#EA580C"}}>BLAZEZONE closes this gap.</span>
          </div>
        </div>
      </section>

      {/* ── 5. PLATFORM PREVIEW ── */}
      <section ref={R} className="lp-reveal" style={{padding:"72px clamp(24px,5vw,64px)",background:"rgba(13,13,28,0.6)",borderTop:"1px solid rgba(255,255,255,0.04)",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>

          {/* PART 1: Header */}
          <div style={{textAlign:"center",marginBottom:"36px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"12px"}}>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
              <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>INSIDE THE VAULT</span>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
            </div>
            <div className="disp" style={{fontSize:"clamp(28px,5vw,60px)",letterSpacing:".05em",color:"#fff",lineHeight:.95,marginBottom:"10px"}}>EVERY TOOL A SERIOUS ICT TRADER NEEDS</div>
            <div style={{fontSize:"14px",color:"rgba(255,255,255,0.4)",fontStyle:"italic"}}>See exactly what vault members have access to right now</div>
          </div>

          {/* PART 2: Live Activity Strip */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:"rgba(0,232,122,0.04)",border:"1px solid rgba(0,232,122,0.12)",borderRadius:"10px",padding:"11px 18px",marginBottom:"12px",gap:"12px",overflow:"hidden"}}>
            <div style={{display:"flex",alignItems:"center",gap:"10px",flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:"6px",flexShrink:0}}>
                <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",animation:"pulse 1.5s infinite"}}/>
                <span className="mono" style={{fontSize:"9px",color:"rgba(0,232,122,0.7)",letterSpacing:".18em"}}>LIVE ACTIVITY</span>
              </div>
              <div style={{width:"1px",height:"12px",background:"rgba(0,232,122,0.2)",flexShrink:0}}/>
              <div key={activityIdx} style={{fontSize:"11px",color:"rgba(0,232,122,0.9)",fontFamily:"'Share Tech Mono',monospace",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",animation:"fadeUp .4s ease"}}>
                {["🟢 K. Mutua just logged a 3:1 WIN on XAUUSD · 2 min ago","🟢 Blazetradez posted today's London bias · 47 min ago","🟢 D. Ochieng completed ICT Level 2 · 1 hour ago","🟢 A. Wanjiku Silver Bullet WIN on NAS100 · 3 min ago","🟢 B. Otieno joined BLAZEZONE · 14 min ago"][activityIdx]}
              </div>
            </div>
            <span className="mono" style={{fontSize:"10px",color:"#00E87A",letterSpacing:".08em",flexShrink:0}}>47 members online</span>
          </div>

          {/* PART 3: Tab Switcher */}
          <div style={{display:"flex",gap:"8px",marginBottom:"10px",flexWrap:"wrap"}}>
            {["HOME","DAILY BIAS","JOURNAL","COURSE"].map((tab,i)=>(
              <button key={tab} onClick={()=>setVaultTab(i)} style={{padding:"8px 20px",background:vaultTab===i?"rgba(234,88,12,0.1)":"rgba(255,255,255,0.03)",border:`1px solid ${vaultTab===i?"rgba(234,88,12,0.35)":"rgba(255,255,255,0.08)"}`,borderRadius:"8px",color:vaultTab===i?"#EA580C":"rgba(255,255,255,0.4)",fontSize:"11px",letterSpacing:".15em",cursor:"pointer",transition:"all .15s ease",outline:"none",fontFamily:"'Share Tech Mono',monospace"}}>
                {tab}
              </button>
            ))}
          </div>

          {/* PART 4+5+6: Mock Frame */}
          <div style={{position:"relative",borderRadius:"16px",overflow:"hidden",border:"1px solid rgba(255,255,255,0.1)",boxShadow:"0 32px 80px rgba(0,0,0,0.8),0 0 0 1px rgba(255,255,255,0.05)",background:"rgba(7,7,15,0.98)"}}>
            {/* Shimmer sweep */}
            <div style={{position:"absolute",inset:0,background:"linear-gradient(105deg,transparent 30%,rgba(234,88,12,0.025) 50%,transparent 70%)",backgroundSize:"200% 100%",animation:"lp-shimmer 6s ease-in-out 2s infinite",zIndex:4,pointerEvents:"none"}}/>

            {/* Browser chrome */}
            <div style={{height:"40px",background:"rgba(13,13,28,0.95)",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",padding:"0 16px",gap:"14px",position:"relative",zIndex:3}}>
              <div style={{display:"flex",gap:"6px",flexShrink:0}}>
                <div style={{width:"12px",height:"12px",borderRadius:"50%",background:"#FF5F57"}}/>
                <div style={{width:"12px",height:"12px",borderRadius:"50%",background:"#FFBD2E"}}/>
                <div style={{width:"12px",height:"12px",borderRadius:"50%",background:"#28C840"}}/>
              </div>
              <div style={{width:"200px",height:"24px",background:"rgba(255,255,255,0.06)",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto"}}>
                <span className="mono" style={{fontSize:"11px",color:"rgba(255,255,255,0.4)",letterSpacing:".04em"}}>app.blazezone.co</span>
              </div>
            </div>

            {/* Inner layout */}
            <div style={{display:"flex",height:"330px",overflow:"hidden",position:"relative"}}>
              {/* Sidebar */}
              <div style={{width:"48px",flexShrink:0,borderRight:"1px solid rgba(255,255,255,0.05)",background:"rgba(9,9,18,0.9)",display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:"14px 0",zIndex:1}}>
                {[LayoutDashboard,TrendingUp,BookOpen,Target,Calculator].map((Icon,i)=>(
                  <div key={i} style={{width:"32px",height:"32px",borderRadius:"7px",display:"flex",alignItems:"center",justifyContent:"center",background:i===0?"rgba(234,88,12,0.1)":"none"}}>
                    <Icon size={13} style={{color:i===0?"var(--gold)":"rgba(255,255,255,0.15)"}}/>
                  </div>
                ))}
              </div>

              {/* Content */}
              <div style={{flex:1,overflow:"hidden",position:"relative"}}>
                <div style={{padding:"14px 16px",height:"100%",overflow:"hidden",transition:"opacity .2s ease"}}>

                  {/* HOME TAB */}
                  {vaultTab===0&&(
                    <div>
                      <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",marginBottom:"10px",letterSpacing:".2em"}}>BLAZEZONE › HOME</div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"6px",marginBottom:"9px"}}>
                        {[{l:"SESSION",v:"LONDON KZ",c:"#38BDF8",live:true},{l:"WIN RATE",v:"68%",c:"#00E87A"},{l:"TRADES",v:"47",c:"#EA580C"},{l:"STREAK",v:"4 WIN",c:"#00E87A"}].map((s,i)=>(
                          <div key={i} style={{background:"rgba(13,13,28,0.8)",border:`1px solid ${s.c}18`,borderRadius:"7px",padding:"8px",position:"relative",overflow:"hidden"}}>
                            <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(to right,${s.c},${s.c}44)`}}/>
                            <div style={{display:"flex",alignItems:"center",gap:"3px",marginBottom:"2px"}}>
                              <div className="disp" style={{fontSize:"13px",color:s.c}}>{s.v}</div>
                              {s.live&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",animation:"pulse 1.5s infinite",flexShrink:0,marginLeft:"2px"}}/>}
                            </div>
                            <div className="mono" style={{fontSize:"6px",color:"rgba(255,255,255,0.28)"}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px"}}>
                        <div style={{background:"rgba(13,13,28,0.8)",border:"1px solid rgba(0,232,122,0.14)",borderRadius:"7px",padding:"10px"}}>
                          <div className="mono" style={{fontSize:"6px",color:"rgba(255,255,255,0.28)",marginBottom:"4px"}}>TODAY'S BIAS</div>
                          <div className="disp" style={{fontSize:"13px",color:"#00E87A",marginBottom:"2px"}}>XAUUSD ↑ BULLISH</div>
                          <div className="mono" style={{fontSize:"7px",color:"rgba(0,232,122,0.5)",marginBottom:"4px"}}>London Open Sweep · Target PDH 2668</div>
                          <div className="mono" style={{fontSize:"7px",color:"rgba(234,88,12,0.45)"}}>Blazetradez is typing{typingDots}</div>
                        </div>
                        <div style={{background:"rgba(13,13,28,0.8)",border:"1px solid rgba(234,88,12,0.14)",borderRadius:"7px",padding:"10px"}}>
                          <div className="mono" style={{fontSize:"6px",color:"rgba(255,255,255,0.28)",marginBottom:"4px"}}>KILLZONE CLOCK</div>
                          <div className="disp" style={{fontSize:"17px",color:"#EA580C",marginBottom:"3px"}}>{eatTime.toLocaleTimeString("en-GB",{timeZone:"Africa/Nairobi",hour:"2-digit",minute:"2-digit",second:"2-digit"})}</div>
                          <div style={{display:"flex",alignItems:"center",gap:"4px"}}>
                            <div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#38BDF8",animation:"pulse 1.5s infinite"}}/>
                            <div className="mono" style={{fontSize:"7px",color:"rgba(56,189,248,0.7)"}}>LONDON KZ ACTIVE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DAILY BIAS TAB */}
                  {vaultTab===1&&(
                    <div>
                      <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",marginBottom:"10px",letterSpacing:".2em"}}>BLAZEZONE › DAILY BIAS</div>
                      {[{sym:"XAUUSD",dir:"BULLISH",dc:"#00E87A",sess:"London",note:"4H OB holding at 2641. Targeting PDH 2668. Watch for SSL sweep on London open before entry.",time:"8:47 AM"},{sym:"NAS100",dir:"BEARISH",dc:"#F87171",sess:"NY AM",note:"Failed to break prior high. IFVG at 19,840. Targeting SSL 19,620.",time:"8:49 AM"}].map((b,i)=>(
                        <div key={i} style={{background:"rgba(13,13,28,0.8)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"8px",padding:"10px",marginBottom:"7px",filter:"blur(1.5px)",userSelect:"none"}}>
                          <div style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"5px",flexWrap:"wrap"}}>
                            <span className="disp" style={{fontSize:"14px",color:"#fff"}}>{b.sym}</span>
                            <span style={{display:"inline-flex",padding:"2px 8px",background:`${b.dc}15`,border:`1px solid ${b.dc}40`,borderRadius:"20px"}}><span className="mono" style={{fontSize:"8px",color:b.dc}}>{b.dir}</span></span>
                            <span className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.3)"}}>{b.sess} · {b.time}</span>
                          </div>
                          <div style={{fontSize:"11px",color:"rgba(255,255,255,0.55)",lineHeight:"1.5"}}>{b.note}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* JOURNAL TAB */}
                  {vaultTab===2&&(
                    <div>
                      <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",marginBottom:"10px",letterSpacing:".2em"}}>BLAZEZONE › JOURNAL</div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"5px",marginBottom:"9px",filter:"blur(1px)"}}>
                        {[{v:"24",l:"TRADES",c:"#38BDF8"},{v:"68%",l:"WIN RATE",c:"#00E87A"},{v:"2.8:1",l:"AVG RR",c:"#EA580C"},{v:"4",l:"STREAK",c:"#00E87A"}].map((s,i)=>(
                          <div key={i} style={{background:"rgba(13,13,28,0.8)",borderRadius:"6px",padding:"7px",textAlign:"center",border:`1px solid ${s.c}18`}}>
                            <div className="disp" style={{fontSize:"13px",color:s.c}}>{s.v}</div>
                            <div className="mono" style={{fontSize:"6px",color:"rgba(255,255,255,0.28)"}}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{filter:"blur(1px)"}}>
                        {[{sym:"XAUUSD",dir:"LONG",strat:"Silver Bullet",res:"WIN",pct:"+3.2%",c:"#00E87A"},{sym:"NAS100",dir:"SHORT",strat:"London Sweep",res:"WIN",pct:"+2.8%",c:"#00E87A"},{sym:"EURUSD",dir:"LONG",strat:"OTE+FVG",res:"LOSS",pct:"-1.0%",c:"#F87171"}].map((t,i)=>(
                          <div key={i} style={{display:"flex",alignItems:"center",gap:"8px",padding:"6px 8px",background:"rgba(13,13,28,0.8)",borderRadius:"6px",marginBottom:"4px",border:"1px solid rgba(255,255,255,0.05)"}}>
                            <div className="disp" style={{fontSize:"11px",color:"#fff",width:"52px",flexShrink:0}}>{t.sym}</div>
                            <div className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.35)",flex:1}}>{t.dir} · {t.strat}</div>
                            <div className="mono" style={{fontSize:"9px",color:t.c,fontWeight:700}}>{t.res}</div>
                            <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.45)",width:"36px",textAlign:"right"}}>{t.pct}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COURSE TAB */}
                  {vaultTab===3&&(
                    <div>
                      <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",marginBottom:"10px",letterSpacing:".2em"}}>BLAZEZONE › ICT COURSE</div>
                      <div style={{filter:"blur(1px)"}}>
                        {[{n:"LEVEL 1",t:"FOUNDATIONS",les:4,pct:100,st:"COMPLETED",c:"#00E87A"},{n:"LEVEL 2",t:"MARKET STRUCTURE",les:3,pct:67,st:"IN PROGRESS",c:"#EA580C"},{n:"LEVEL 3",t:"ICT SETUPS",les:4,pct:0,st:"LOCKED",c:"rgba(255,255,255,0.2)"},{n:"LEVEL 4",t:"ADVANCED",les:3,pct:0,st:"LOCKED",c:"rgba(255,255,255,0.2)"},{n:"LEVEL 5",t:"LIVE EXECUTION",les:3,pct:0,st:"LOCKED",c:"rgba(255,255,255,0.2)"}].map((lv,i)=>(
                          <div key={i} style={{display:"flex",alignItems:"center",gap:"10px",padding:"7px 8px",background:"rgba(13,13,28,0.8)",borderRadius:"6px",marginBottom:"4px",border:`1px solid ${lv.c}18`}}>
                            <div style={{flex:1,minWidth:0}}>
                              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"4px"}}>
                                <span className="mono" style={{fontSize:"8px",color:lv.c,letterSpacing:".08em"}}>{lv.n} · {lv.t} <span style={{color:"rgba(255,255,255,0.25)"}}>{lv.les} lessons</span></span>
                                <span className="mono" style={{fontSize:"7px",color:lv.c,letterSpacing:".06em"}}>{lv.st}</span>
                              </div>
                              <div style={{height:"3px",background:"rgba(255,255,255,0.06)",borderRadius:"2px",overflow:"hidden"}}>
                                <div style={{height:"100%",background:lv.c,width:`${lv.pct}%`,borderRadius:"2px"}}/>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Vault Overlay */}
                <div style={{position:"absolute",inset:0,background:vaultTab===0?"linear-gradient(to bottom,transparent 45%,rgba(7,7,15,0.45) 100%)":"linear-gradient(to bottom,transparent 10%,rgba(7,7,15,0.93) 52%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",paddingBottom:vaultTab===0?"14px":"28px",zIndex:2,pointerEvents:vaultTab===0?"none":"auto"}}>
                  {vaultTab!==0&&(<>
                    <div style={{display:"inline-flex",alignItems:"center",gap:"6px",background:"rgba(234,88,12,0.1)",border:"1px solid rgba(234,88,12,0.35)",borderRadius:"20px",padding:"6px 16px",marginBottom:"10px"}}>
                      <Star size={10} fill="currentColor" strokeWidth={0} style={{color:"var(--gold)"}}/>
                      <span className="mono" style={{fontSize:"10px",color:"var(--gold)",letterSpacing:".2em"}}>VAULT ACCESS REQUIRED</span>
                    </div>
                    <button className="lp-btn" onClick={()=>openAuthModal("signup")} style={{fontSize:"12px",padding:"10px 22px"}}><Unlock size={12}/>Join to unlock</button>
                  </>)}
                </div>
              </div>
            </div>
          </div>

          {/* PART 8: Feature Highlights */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,200px),1fr))",gap:"12px",marginTop:"14px"}}>
            {[{Icon:TrendingUp,l:"Daily Bias",d:"HTF analysis posted before every session",c:"#EA580C"},{Icon:BookOpen,l:"ICT Course",d:"17 lessons from foundations to live execution",c:"#38BDF8"},{Icon:Zap,l:"Live Tools",d:"Killzone clock + Silver Bullet countdown",c:"#00E87A"},{Icon:MessageCircle,l:"Community",d:"Private Discord with live trade calls",c:"#A78BFA"}].map((f,i)=>(
              <div key={i} style={{padding:"20px 22px",background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderTop:`2px solid ${f.c}`,borderRadius:"14px",position:"relative",overflow:"hidden",transition:"transform .2s ease",cursor:"default"}}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                <div style={{width:"36px",height:"36px",borderRadius:"10px",background:`${f.c}12`,border:`1px solid ${f.c}28`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"10px",color:f.c}}><f.Icon size={16}/></div>
                <div style={{fontWeight:700,fontSize:"13px",color:"#fff",marginBottom:"4px"}}>{f.l}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.45)",lineHeight:"1.5"}}>{f.d}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 6. HOW IT WORKS ── */}
      <section style={{padding:"96px clamp(24px,5vw,64px)",background:"#07070F"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"52px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"14px"}}>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
              <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>THE PROCESS</span>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
            </div>
            <div className="disp" style={{fontSize:"clamp(32px,5vw,64px)",letterSpacing:".05em",color:"#fff",lineHeight:.95}}>From confused to confident in 3 steps</div>
          </div>
          <div style={{position:"relative"}}>
            <div className="lp-steps-line"/>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))",gap:"16px"}}>
              {[
                {n:"01",Icon:BookOpen,c:"#EA580C",title:"Learn the methodology",desc:"Start with Level 1 of the ICT Bible — built for complete beginners. Progress through 5 levels, each building on the last, with a quiz after every lesson to lock in the concepts."},
                {n:"02",Icon:TrendingUp,c:"#38BDF8",title:"Follow the daily bias",desc:"Every morning before London opens, a full HTF analysis is posted. You know the pair, the direction, the target. You enter sessions with conviction, not hope."},
                {n:"03",Icon:Target,c:"#00E87A",title:"Execute with precision",desc:"Using the live killzone clock, Silver Bullet windows, and position size calculator — you enter only A+ setups, log every trade, and watch your edge compound."},
              ].map((s,i)=>(
                <div key={i} ref={R} className={`lp-reveal lp-d${i+1} lp-step-card`} style={{padding:"28px 24px",background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderTop:`3px solid ${s.c}`,borderRadius:"16px",backdropFilter:"blur(8px)",position:"relative",overflow:"hidden"}}>
                  <div className="disp" style={{position:"absolute",bottom:"-20px",right:"10px",fontSize:"160px",color:"rgba(255,255,255,0.03)",lineHeight:1,userSelect:"none",pointerEvents:"none"}}>{s.n}</div>
                  <div style={{width:"48px",height:"48px",borderRadius:"12px",background:`${s.c}12`,border:`1px solid ${s.c}28`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"18px",color:s.c,position:"relative",zIndex:1}}><s.Icon size={22}/></div>
                  <div style={{fontWeight:700,fontSize:"16px",color:"#fff",marginBottom:"10px",position:"relative",zIndex:1}}>{s.title}</div>
                  <div style={{fontSize:"13px",color:"rgba(255,255,255,0.55)",lineHeight:"1.75",position:"relative",zIndex:1}}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. THE MATH ── */}
      <section ref={e=>{mathSecRef.current=e;R(e);}} className="lp-reveal" style={{padding:"72px clamp(24px,5vw,64px)",background:"rgba(13,13,28,0.6)",borderTop:"1px solid rgba(255,255,255,0.04)",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>

          {/* Header */}
          <div style={{textAlign:"center",marginBottom:"32px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"12px"}}>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
              <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>THE MATH</span>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
            </div>
            <div className="disp" style={{fontSize:"clamp(32px,5vw,64px)",letterSpacing:".05em",color:"#fff",lineHeight:.95}}>KSH 5,000 IS LESS THAN ONE TRADE</div>
          </div>

          {/* Assumptions strip */}
          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:"8px",padding:"10px 20px",marginBottom:"32px",textAlign:"center"}}>
            <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.3)",letterSpacing:".1em"}}>ASSUMPTIONS · KSH 100,000 ACCOUNT · 1% RISK · 3:1 RR · 65% WIN RATE · 2 TRADES/WEEK</span>
          </div>

          {/* Two-column */}
          <div className="math-two-col">

            {/* LEFT: Waterfall */}
            <div style={{display:"flex",flexDirection:"column",gap:"8px",maxHeight:"500px"}}>
              {/* Step 1 */}
              <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderLeft:"3px solid rgba(255,255,255,0.3)",borderRadius:"12px",padding:"12px 20px",maxHeight:"80px",overflow:"hidden"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.4)",letterSpacing:".2em",marginBottom:"4px"}}>START WITH</div>
                <div className="disp" style={{fontSize:"clamp(22px,4vw,36px)",color:"#fff",lineHeight:1,marginBottom:"3px"}}>KSH {countedVals.a.toLocaleString()}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)"}}>Your account</div>
              </div>
              <div style={{display:"flex",justifyContent:"center"}}>
                <svg width="15" height="20" viewBox="0 0 24 32"><line x1="12" y1="2" x2="12" y2="22" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeDasharray="24" style={{strokeDashoffset:mathVisible?"0":"24",transition:"stroke-dashoffset 0.6s ease 0.1s"}}/><polyline points="7,18 12,26 17,18" fill="none" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/></svg>
              </div>

              {/* Step 2 */}
              <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderLeft:"3px solid #F87171",borderRadius:"12px",padding:"12px 20px",maxHeight:"80px",overflow:"hidden"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(248,113,113,0.7)",letterSpacing:".2em",marginBottom:"4px"}}>RISK 1%</div>
                <div className="disp" style={{fontSize:"clamp(22px,4vw,36px)",color:"#F87171",lineHeight:1,marginBottom:"3px"}}>KSH {countedVals.r.toLocaleString()}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)"}}>Max loss per trade</div>
              </div>
              <div style={{display:"flex",justifyContent:"center"}}>
                <svg width="15" height="20" viewBox="0 0 24 32"><line x1="12" y1="2" x2="12" y2="22" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeDasharray="24" style={{strokeDashoffset:mathVisible?"0":"24",transition:"stroke-dashoffset 0.6s ease 0.3s"}}/><polyline points="7,18 12,26 17,18" fill="none" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/></svg>
              </div>

              {/* Step 3 */}
              <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderLeft:"3px solid #EA580C",borderRadius:"12px",padding:"12px 20px",maxHeight:"80px",overflow:"hidden"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(234,88,12,0.7)",letterSpacing:".2em",marginBottom:"4px"}}>SILVER BULLET 3:1</div>
                <div className="disp" style={{fontSize:"clamp(22px,4vw,36px)",color:"#EA580C",lineHeight:1,marginBottom:"3px"}}>KSH {countedVals.p.toLocaleString()}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)"}}>Profit per win</div>
              </div>
              <div style={{display:"flex",justifyContent:"center"}}>
                <svg width="15" height="20" viewBox="0 0 24 32"><line x1="12" y1="2" x2="12" y2="22" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeDasharray="24" style={{strokeDashoffset:mathVisible?"0":"24",transition:"stroke-dashoffset 0.6s ease 0.5s"}}/><polyline points="7,18 12,26 17,18" fill="none" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/></svg>
              </div>

              {/* Step 4 */}
              <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderLeft:"3px solid #38BDF8",borderRadius:"12px",padding:"12px 20px",maxHeight:"80px",overflow:"hidden"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(56,189,248,0.7)",letterSpacing:".2em",marginBottom:"4px"}}>2 TRADES/WEEK × 65%</div>
                <div className="disp" style={{fontSize:"clamp(22px,4vw,36px)",color:"#38BDF8",lineHeight:1,marginBottom:"3px"}}>KSH {countedVals.m.toLocaleString()}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.4)"}}>Monthly average</div>
              </div>

              {/* Break-even line */}
              <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                <div style={{flex:1,height:"1px",background:"linear-gradient(to right,transparent,rgba(234,88,12,0.45))"}}/>
                <span className="mono" style={{fontSize:"8px",color:"#EA580C",letterSpacing:".1em",flexShrink:0,textAlign:"center"}}>◆ MEMBERSHIP PAID AFTER 2 TRADES ◆</span>
                <div style={{flex:1,height:"1px",background:"linear-gradient(to left,transparent,rgba(234,88,12,0.45))"}}/>
              </div>

              {/* Step 5 */}
              <div style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderLeft:"3px solid #F87171",borderRadius:"12px",padding:"12px 20px",maxHeight:"80px",overflow:"hidden"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(248,113,113,0.7)",letterSpacing:".2em",marginBottom:"4px"}}>MINUS MEMBERSHIP</div>
                <div className="disp" style={{fontSize:"clamp(22px,4vw,36px)",color:"#F87171",lineHeight:1}}>KSH {countedVals.f.toLocaleString()}</div>
              </div>
              <div style={{display:"flex",justifyContent:"center"}}>
                <svg width="15" height="20" viewBox="0 0 24 32"><line x1="12" y1="2" x2="12" y2="22" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeDasharray="24" style={{strokeDashoffset:mathVisible?"0":"24",transition:"stroke-dashoffset 0.6s ease 0.7s"}}/><polyline points="7,18 12,26 17,18" fill="none" stroke="rgba(234,88,12,0.55)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"/></svg>
              </div>

              {/* Result */}
              <div style={{background:"rgba(234,88,12,0.06)",border:"1px solid rgba(234,88,12,0.2)",borderLeft:"4px solid #EA580C",borderRadius:"12px",padding:"12px 16px",animation:"mathGlow 3s ease infinite"}}>
                <div className="mono" style={{fontSize:"9px",color:"rgba(234,88,12,0.6)",letterSpacing:".2em",marginBottom:"4px"}}>NET MONTHLY PROFIT</div>
                <div className="disp" style={{fontSize:"clamp(28px,4vw,40px)",color:"#EA580C",lineHeight:1,marginBottom:"4px",textShadow:"0 0 24px rgba(234,88,12,0.3)"}}>KSH {countedVals.n.toLocaleString()}</div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.5)"}}>2 trades/week at 65% win rate</div>
              </div>
            </div>

            {/* RIGHT: Sticky calculator */}
            <div style={{position:"sticky",top:"120px"}}>
              <div style={{background:"rgba(13,13,28,0.95)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"16px",padding:"19px"}}>
                <div className="mono" style={{fontSize:"8px",color:"#EA580C",letterSpacing:".2em",marginBottom:"16px"}}>YOUR NUMBERS</div>
                <div style={{marginBottom:"16px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:"8px"}}>
                    <div className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.4)",letterSpacing:".1em"}}>ACCOUNT SIZE</div>
                    <div className="disp" style={{fontSize:"24px",color:"#EA580C",lineHeight:1}}>KSH {calcAccount.toLocaleString()}</div>
                  </div>
                  <input type="range" min={10000} max={1000000} step={10000} value={calcAccount} onChange={e=>setCalcAccount(Number(e.target.value))} className="math-slider"
                    style={{background:`linear-gradient(to right,#EA580C ${((calcAccount-10000)/990000*100).toFixed(1)}%,rgba(255,255,255,0.08) ${((calcAccount-10000)/990000*100).toFixed(1)}%)`}}/>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:"4px"}}>
                    <span className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.25)"}}>10K</span>
                    <span className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.25)"}}>1M</span>
                  </div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"6px",marginBottom:"14px"}}>
                  {[
                    {l:"Risk per trade (1%)",v:`KSH ${(calcAccount*0.01).toLocaleString()}`},
                    {l:"Silver Bullet profit (3:1)",v:`KSH ${(calcAccount*0.03).toLocaleString()}`},
                    {l:"Monthly target (2×/wk 65%)",v:`KSH ${Math.round(calcAccount*0.156).toLocaleString()}`},
                    {l:"Membership % of profit",v:`${(5000/calcAccount/0.00156).toFixed(1)}%`,gold:true},
                  ].map((row,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 10px",background:"rgba(255,255,255,0.02)",borderRadius:"8px",border:"1px solid rgba(255,255,255,0.05)"}}>
                      <span style={{fontSize:"9px",color:"rgba(255,255,255,0.45)"}}>{row.l}</span>
                      <span className={row.gold?"disp":""} style={{fontSize:row.gold?"11px":"10px",color:row.gold?"#EA580C":"#fff",fontWeight:row.gold?undefined:600}}>{row.v}</span>
                    </div>
                  ))}
                </div>
                <div style={{padding:"10px 11px",background:"rgba(234,88,12,0.04)",borderRadius:"10px",border:"1px solid rgba(234,88,12,0.12)",marginBottom:"11px",fontSize:"10px",color:"rgba(255,255,255,0.6)",lineHeight:"1.65"}}>
                  At <span style={{color:"#EA580C",fontWeight:700}}>KSH {calcAccount.toLocaleString()}</span>, membership costs <span style={{color:"#EA580C",fontWeight:700}}>{(5000/calcAccount/0.00156).toFixed(1)}%</span> of monthly profit. Break even after <span style={{color:"#EA580C",fontWeight:700}}>{Math.ceil(5000/(calcAccount*0.03))} winning {Math.ceil(5000/(calcAccount*0.03))===1?"trade":"trades"}</span>.
                </div>
                <button className="lp-btn" onClick={()=>openAuthModal("signup")} style={{width:"100%",justifyContent:"center",fontSize:"10px"}}><Unlock size={11}/>Start with my KSH {calcAccount.toLocaleString()} account</button>
              </div>
            </div>
          </div>

          {/* Member quotes */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:"16px",marginTop:"32px"}}>
            {[
              {q:"Risked KSH 800. Made KSH 2,400. Paid 48% of membership in one trade.",name:"K. Mutua",loc:"Nairobi",badge:"3:1 WIN XAUUSD"},
              {q:"First week 2 wins. KSH 6,100 profit. Membership already paid.",name:"D. Ochieng",loc:"Mombasa",badge:"WEEK 1 ROI"},
              {q:"Skeptical about the price. After day 3 I understood. Bias alone is worth 5K.",name:"A. Wanjiku",loc:"Nairobi",badge:"DAILY BIAS"},
            ].map((c,i)=>(
              <div key={i} style={{background:"rgba(13,13,28,0.85)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:"14px",padding:"16px",display:"flex",flexDirection:"column",gap:"10px"}}>
                <div style={{fontSize:"12px",color:"rgba(255,255,255,0.68)",lineHeight:"1.65",fontStyle:"italic",flex:1}}>"{c.q}"</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"8px"}}>
                  <div>
                    <div style={{fontSize:"12px",color:"#fff",fontWeight:700,marginBottom:"2px"}}>{c.name}</div>
                    <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.32)",letterSpacing:".1em"}}>{c.loc}</div>
                  </div>
                  <div style={{display:"inline-flex",padding:"4px 10px",background:"rgba(234,88,12,0.1)",border:"1px solid rgba(234,88,12,0.25)",borderRadius:"20px"}}>
                    <span className="mono" style={{fontSize:"8px",color:"#EA580C",letterSpacing:".1em"}}>{c.badge}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 8. DISCORD ── */}
      <section ref={R} className="lp-reveal" style={{padding:"clamp(52px,6vw,72px) clamp(16px,5vw,64px)",background:"rgba(13,13,22,0.7)",borderTop:"1px solid rgba(255,255,255,0.05)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>

          {/* ── TWO-COLUMN MAIN BLOCK ── */}
          <div className="disc-grid" style={{marginBottom:"20px"}}>

            {/* LEFT — label + headline + stats strip + compact timeline */}
            <div>
              <div style={{display:"inline-flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
                <div style={{width:"22px",height:"1px",background:"rgba(167,139,250,0.5)"}}/>
                <span className="mono" style={{fontSize:"9px",color:"#A78BFA",letterSpacing:".38em"}}>VAULT COMMUNITY</span>
              </div>
              <div className="disp" style={{fontSize:"clamp(26px,3.8vw,46px)",letterSpacing:".03em",color:"#fff",lineHeight:.9,marginBottom:"10px"}}>
                YOU ARE NOT<br/>TRADING ALONE.
              </div>
              <div style={{fontSize:"13px",color:"rgba(255,255,255,0.42)",lineHeight:"1.65",marginBottom:"18px",maxWidth:"360px"}}>
                112 ICT traders in East Africa trading together every day. Live bias, live calls, real accountability.
              </div>

              {/* Compact stats strip */}
              <div style={{display:"flex",borderRadius:"8px",overflow:"hidden",border:"1px solid rgba(255,255,255,0.06)",marginBottom:"24px"}}>
                {[
                  {n:"112",  label:"MEMBERS", c:"var(--gold)"},
                  {n:"47",   label:"ONLINE",  c:"#00E87A"},
                  {n:"2024", label:"SINCE",   c:"#38BDF8"},
                  {n:"Daily",label:"BIAS",    c:"#A78BFA"},
                ].map((s,i)=>(
                  <div key={i} style={{flex:1,padding:"10px 8px",textAlign:"center",background:"rgba(9,9,18,0.55)",borderRight:i<3?"1px solid rgba(255,255,255,0.05)":"none"}}>
                    <div className="disp" style={{fontSize:"20px",color:s.c,letterSpacing:".03em",lineHeight:1,marginBottom:"2px"}}>{s.n}</div>
                    <div className="mono" style={{fontSize:"7px",color:"rgba(255,255,255,0.22)",letterSpacing:".16em"}}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Compact timeline */}
              <div className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.2)",letterSpacing:".28em",marginBottom:"12px"}}>EVERY TRADING DAY</div>
              <div style={{position:"relative",paddingLeft:"16px"}}>
                <div style={{position:"absolute",left:"4px",top:"7px",bottom:"7px",width:"1px",background:"linear-gradient(to bottom,rgba(234,88,12,0.5),rgba(234,88,12,0.04))"}}/>
                {[
                  {time:"8:30AM", Icon:TrendingUp, c:"#EA580C", ch:"#daily-bias",    desc:"HTF analysis posted. Direction, levels, model."},
                  {time:"9:00AM", Icon:Mic,        c:"#00E87A", ch:"🔊 london-open", desc:"Voice live. Real-time calls as London sweeps."},
                  {time:"~10:30", Icon:Target,     c:"#38BDF8", ch:"#trade-results", desc:"Entries posted — wins and losses. No hiding."},
                  {time:"5:00PM", Icon:Zap,        c:"#A78BFA", ch:"#silver-bullet", desc:"SB Window 1. Most reliable hour of the day."},
                  {time:"8:00PM", Icon:BookOpen,   c:"#EA580C", ch:"#ict-questions", desc:"Blazetradez answers every question personally."},
                ].map((ev,i)=>(
                  <div key={i} style={{display:"flex",gap:"11px",marginBottom:"13px",animation:`floatIn .32s ${i*.055}s ease both`}}>
                    <div style={{width:"9px",flexShrink:0,display:"flex",justifyContent:"center",paddingTop:"4px"}}>
                      <div style={{width:"9px",height:"9px",borderRadius:"50%",background:ev.c,boxShadow:`0 0 6px ${ev.c}55`,border:"1.5px solid #09091a",flexShrink:0}}/>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"1px",flexWrap:"wrap"}}>
                        <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",letterSpacing:".05em"}}>{ev.time}</span>
                        <span className="mono" style={{fontSize:"9px",color:ev.c,opacity:.7,letterSpacing:".03em",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ev.ch}</span>
                      </div>
                      <div style={{fontSize:"11px",color:"rgba(255,255,255,0.42)",lineHeight:"1.45"}}>{ev.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Discord preview */}
            <div style={{borderRadius:"12px",overflow:"hidden",border:"1px solid rgba(255,255,255,0.08)",boxShadow:"0 16px 56px rgba(0,0,0,0.65)",display:"flex",flexDirection:"column",background:"rgba(30,31,34,0.97)"}}>

              {/* Server top bar */}
              <div style={{background:"rgba(43,45,49,0.99)",borderBottom:"1px solid rgba(0,0,0,0.28)",padding:"9px 12px",display:"flex",alignItems:"center",gap:"8px",flexShrink:0}}>
                <div style={{width:"26px",height:"26px",borderRadius:"7px",background:"linear-gradient(135deg,#5865F2,#7289DA)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,animation:"discordFloat 3s ease infinite"}}>
                  <MessageCircle size={13} style={{color:"#fff"}}/>
                </div>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:"5px"}}>
                    <span style={{fontWeight:700,fontSize:"12px",color:"#fff"}}>Blaze Zone</span>
                    <div style={{display:"inline-flex",alignItems:"center",gap:"2px",background:"rgba(88,101,242,0.13)",border:"1px solid rgba(88,101,242,0.25)",borderRadius:"3px",padding:"1px 4px"}}>
                      <Shield size={6} style={{color:"#7289DA"}}/>
                      <span style={{fontSize:"6px",color:"#7289DA",fontFamily:"'Share Tech Mono',monospace"}}>VERIFIED</span>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:"4px",marginTop:"1px"}}>
                    <div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",animation:"dotBreath 2s infinite"}}/>
                    <span style={{fontSize:"8px",color:"rgba(255,255,255,0.32)",fontFamily:"'Share Tech Mono',monospace"}}>47 members online</span>
                  </div>
                </div>
              </div>

              {/* Sidebar + chat */}
              <div style={{display:"flex",flex:1,minHeight:0,height:"360px"}}>

                {/* Sidebar */}
                <div style={{width:"148px",flexShrink:0,background:"rgba(43,45,49,0.99)",borderRight:"1px solid rgba(0,0,0,0.2)",overflowY:"auto",scrollbarWidth:"none",padding:"6px"}}>
                  <div style={{fontSize:"7px",color:"rgba(255,255,255,0.2)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".17em",padding:"7px 7px 4px"}}>GENERAL</div>
                  {[{name:"welcome",free:false},{name:"announcements",free:true}].map((ch,i)=>(
                    <div key={i} style={{padding:"4px 7px",borderRadius:"4px",display:"flex",alignItems:"center",gap:"4px",marginBottom:"1px",cursor:"pointer"}}
                      onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                      <Hash size={10} style={{color:"rgba(255,255,255,0.2)",flexShrink:0}}/>
                      <span style={{fontSize:"10px",color:"rgba(255,255,255,0.4)",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ch.name}</span>
                      {ch.free&&<span style={{fontSize:"6px",color:"#38BDF8",fontFamily:"'Share Tech Mono',monospace",background:"rgba(56,189,248,0.08)",border:"1px solid rgba(56,189,248,0.18)",borderRadius:"2px",padding:"1px 3px",flexShrink:0}}>FREE</span>}
                    </div>
                  ))}
                  <div style={{fontSize:"7px",color:"rgba(255,255,255,0.2)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".17em",padding:"7px 7px 4px"}}>MEMBERS ONLY</div>
                  {[
                    {name:"daily-bias-chat",active:true},
                    {name:"trade-results",  active:false},
                    {name:"silver-bullet",  active:false},
                    {name:"ict-questions",  active:false},
                  ].map((ch,i)=>(
                    <div key={i} style={{padding:"4px 7px",borderRadius:"4px",display:"flex",alignItems:"center",gap:"4px",marginBottom:"1px",background:ch.active?"rgba(255,255,255,0.09)":"transparent",cursor:"pointer"}}
                      onMouseEnter={e=>!ch.active&&(e.currentTarget.style.background="rgba(255,255,255,0.05)")}
                      onMouseLeave={e=>!ch.active&&(e.currentTarget.style.background="transparent")}>
                      <Hash size={10} style={{color:ch.active?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.2)",flexShrink:0}}/>
                      <span style={{fontSize:"10px",color:ch.active?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.38)",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:ch.active?600:400}}>{ch.name}</span>
                      {ch.active&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#EA580C",flexShrink:0}}/>}
                      {!ch.active&&<Lock size={7} style={{color:"rgba(255,255,255,0.14)",flexShrink:0}}/>}
                    </div>
                  ))}
                  <div style={{fontSize:"7px",color:"rgba(255,255,255,0.2)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".17em",padding:"7px 7px 4px"}}>VOICE</div>
                  <div style={{padding:"4px 7px",marginBottom:"3px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"4px",marginBottom:"5px"}}>
                      <Volume2 size={10} style={{color:"#00E87A",flexShrink:0}}/>
                      <span style={{fontSize:"10px",color:"rgba(255,255,255,0.55)",flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>london-open-live</span>
                    </div>
                    <div style={{display:"flex",paddingLeft:"14px"}}>
                      {[["K","#5865F2"],["D","#3BA55C"],["A","#ED4245"],["B","#FAA61A"],["P","#A78BFA"]].map(([init,color],j)=>(
                        <div key={j} style={{width:"15px",height:"15px",borderRadius:"50%",background:color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"7px",fontWeight:700,color:"#fff",border:"1.5px solid rgba(43,45,49,0.95)",marginLeft:j>0?"-3px":"0"}}>{init}</div>
                      ))}
                    </div>
                  </div>
                  <div style={{padding:"3px 7px",display:"flex",alignItems:"center",gap:"4px",opacity:0.32}}>
                    <Volume2 size={10} style={{color:"rgba(255,255,255,0.28)"}}/>
                    <span style={{fontSize:"10px",color:"rgba(255,255,255,0.28)"}}>ny-am-session</span>
                  </div>
                </div>

                {/* Chat */}
                <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,background:"rgba(49,51,56,0.99)"}}>
                  <div style={{padding:"9px 13px",borderBottom:"1px solid rgba(0,0,0,0.18)",display:"flex",alignItems:"center",gap:"5px",flexShrink:0}}>
                    <Hash size={12} style={{color:"rgba(255,255,255,0.35)"}}/>
                    <span style={{fontWeight:700,fontSize:"12px",color:"rgba(255,255,255,0.85)"}}>daily-bias-chat</span>
                    <div style={{width:"1px",height:"14px",background:"rgba(255,255,255,0.08)",margin:"0 4px"}}/>
                    <span style={{fontSize:"10px",color:"rgba(255,255,255,0.28)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>Discuss the HTF analysis</span>
                  </div>
                  <div style={{flex:1,overflowY:"auto",padding:"10px 0",display:"flex",flexDirection:"column",gap:"1px",scrollbarWidth:"none"}}>
                    {[
                      {u:"Blazetradez",badge:"FOUNDER",bc:"#EA580C",ac:"rgba(234,88,12,0.15)",av:"B",time:"8:47 AM",
                       msg:"🟡 XAUUSD BIAS — BULLISH. 4H OB at 2641. Targeting 2668. London open: watch for SSL sweep first then long setup."},
                      {u:"K. Mutua",badge:"VAULT",bc:"#00E87A",ac:"rgba(0,232,122,0.12)",av:"K",time:"9:14 AM",
                       msg:"Called it again 🔥 London swept the Asian low exactly like the bias said. Clean 3:1."},
                      {u:"D. Ochieng",badge:"VAULT",bc:"#38BDF8",ac:"rgba(56,189,248,0.12)",av:"D",time:"9:15 AM",
                       msg:"Same entry. FVG at 2643.5 was textbook. This setup is too consistent."},
                    ].map((m,i)=>(
                      <div key={i} style={{display:"flex",gap:"9px",padding:"6px 13px",transition:"background .1s",cursor:"default"}}
                        onMouseEnter={e=>e.currentTarget.style.background="rgba(0,0,0,0.07)"}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <div style={{width:"28px",height:"28px",borderRadius:"50%",background:m.ac,border:`1px solid ${m.bc}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontWeight:800,fontSize:"11px",color:m.bc}}>{m.av}</div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{display:"flex",alignItems:"center",gap:"5px",marginBottom:"2px",flexWrap:"wrap"}}>
                            <span style={{fontWeight:700,fontSize:"11px",color:m.bc}}>{m.u}</span>
                            <span style={{fontSize:"7px",padding:"1px 4px",borderRadius:"3px",background:`${m.bc}15`,color:m.bc,fontFamily:"'Share Tech Mono',monospace"}}>{m.badge}</span>
                            <span style={{fontSize:"9px",color:"rgba(255,255,255,0.18)"}}>{m.time}</span>
                          </div>
                          <div style={{fontSize:"11px",color:"rgba(255,255,255,0.7)",lineHeight:"1.5"}}>{m.msg}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{padding:"8px 13px",borderTop:"1px solid rgba(0,0,0,0.18)",flexShrink:0}}>
                    <div style={{background:"rgba(255,255,255,0.03)",borderRadius:"7px",padding:"8px 11px",fontSize:"11px",color:"rgba(255,255,255,0.18)",display:"flex",alignItems:"center",gap:"6px",border:"1px solid rgba(255,255,255,0.04)"}}>
                      <Lock size={10} style={{color:"rgba(234,88,12,0.38)",flexShrink:0}}/>
                      Join Vault to post in this channel
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── FEATURE PILLS ── */}
          <div className="disc-cards" style={{marginBottom:"16px"}}>
            {[
              {Icon:Mic,   c:"#00E87A", cb:"rgba(0,232,122,0.12)",  title:"London Open Live",  desc:"Blazetradez live in voice 9AM–12PM EAT."},
              {Icon:Hash,  c:"#EA580C", cb:"rgba(234,88,12,0.12)",  title:"Daily Bias Chat",   desc:"HTF analysis discussed every session."},
              {Icon:Zap,   c:"#A78BFA", cb:"rgba(167,139,250,0.12)",title:"Silver Bullet",     desc:"SB Window 1, 2, 3 entries posted daily."},
              {Icon:Users, c:"#38BDF8", cb:"rgba(56,189,248,0.12)", title:"Direct Access",     desc:"Ask Blazetradez. Every question answered."},
            ].map((f,i)=>(
              <div key={i} style={{padding:"13px 14px",background:"rgba(9,9,18,0.5)",border:`1px solid ${f.cb}`,borderRadius:"10px",animation:`floatIn .28s ${i*.055}s ease both`}}>
                <div style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"5px"}}>
                  <f.Icon size={12} style={{color:f.c,flexShrink:0}}/>
                  <span style={{fontWeight:700,fontSize:"11px",color:"var(--text)"}}>{f.title}</span>
                </div>
                <div style={{fontSize:"11px",color:"rgba(255,255,255,0.35)",lineHeight:"1.5"}}>{f.desc}</div>
              </div>
            ))}
          </div>

          {/* ── CTA STRIP ── */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"16px",flexWrap:"wrap",padding:"18px 22px",borderRadius:"10px",background:"rgba(9,9,18,0.55)",border:"1px solid rgba(255,255,255,0.06)"}}>
            <div>
              <div style={{fontWeight:700,fontSize:"14px",color:"#fff",marginBottom:"2px"}}>JOIN 112 TRADERS WHO TRADE WITH STRUCTURE</div>
              <div className="mono" style={{fontSize:"8px",color:"rgba(255,255,255,0.22)",letterSpacing:".1em"}}>INCLUDED WITH BLAZEZONE MEMBERSHIP · DISCORD ACCOUNT REQUIRED</div>
            </div>
            <a href="https://discord.gg/MFvUzxZws6" target="_blank" rel="noopener noreferrer"
              style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"linear-gradient(135deg,#EA580C,#FB923C)",borderRadius:"9px",padding:"11px 24px",color:"#07070F",fontWeight:800,fontSize:"13px",letterSpacing:".04em",textDecoration:"none",boxShadow:"0 4px 20px rgba(234,88,12,0.38)",transition:"all .18s",flexShrink:0,whiteSpace:"nowrap"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 7px 28px rgba(234,88,12,0.52)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 20px rgba(234,88,12,0.38)";}}>
              <Unlock size={13} strokeWidth={2.5}/>
              Enter Blaze Zone
            </a>
          </div>

        </div>
      </section>

      {/* ── 9. PRICING ── */}
      <section ref={R} className="lp-reveal" style={{padding:"64px clamp(24px,5vw,64px)",background:"#07070F",position:"relative",overflow:"hidden"}}>
        {/* Background radial glow */}
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"1000px",height:"1000px",borderRadius:"50%",background:"radial-gradient(circle,rgba(234,88,12,0.06) 0%,transparent 70%)",pointerEvents:"none",zIndex:0}}/>

        <div style={{position:"relative",zIndex:1,maxWidth:"640px",margin:"0 auto"}}>

          {/* Label */}
          <div style={{textAlign:"center",marginBottom:"16px"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:"12px"}}>
              <div style={{height:"1px",width:"32px",background:"rgba(234,88,12,0.35)"}}/>
              <span className="mono" style={{fontSize:"10px",color:"#EA580C",letterSpacing:".4em"}}>PRICING</span>
              <div style={{height:"1px",width:"32px",background:"rgba(234,88,12,0.35)"}}/>
            </div>
          </div>

          {/* Headline */}
          <div className="disp" style={{fontSize:"clamp(36px,5vw,64px)",letterSpacing:".05em",color:"#fff",lineHeight:.92,textAlign:"center",marginBottom:"10px"}}>ONE DECISION.</div>
          <div style={{textAlign:"center",marginBottom:"32px",fontSize:"13px",color:"rgba(255,255,255,0.4)",fontFamily:"'Inter',sans-serif"}}>Everything included. Cancel anytime.</div>

          {/* THE CARD */}
          <div style={{
            background:"linear-gradient(160deg,rgba(20,18,12,0.98) 0%,rgba(13,13,28,0.98) 100%)",
            border:"1px solid rgba(234,88,12,0.2)",
            borderRadius:"24px",
            overflow:"hidden",
            boxShadow:"0 0 120px rgba(234,88,12,0.1),0 0 0 1px rgba(234,88,12,0.12),0 60px 120px rgba(0,0,0,0.7)",
            position:"relative",
          }}>
            {/* Subtle background grid decoration */}
            <div style={{
              position:"absolute",inset:0,
              backgroundImage:"linear-gradient(rgba(234,88,12,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(234,88,12,0.03) 1px,transparent 1px)",
              backgroundSize:"40px 40px",
              WebkitMaskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,transparent 40%,black 100%)",
              maskImage:"radial-gradient(ellipse 80% 80% at 50% 50%,transparent 40%,black 100%)",
              pointerEvents:"none",
              zIndex:0,
            }}/>

            {/* Top accent bar */}
            <div style={{
              height:"3px",
              width:"100%",
              background:"linear-gradient(to right,transparent,#EA580C,#FB923C,#EA580C,transparent)",
              backgroundSize:"300% 100%",
              animation:"pricing-bar-shimmer 3s ease infinite",
              position:"relative",
              zIndex:1,
            }}/>

            {/* Card inner */}
            <div style={{padding:"32px",position:"relative",zIndex:1}}>

              {/* Header row */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
                <span className="mono" style={{fontSize:"9px",color:"#EA580C",letterSpacing:".4em"}}>BLAZEZONE</span>
                <span style={{fontSize:"12px",color:"#EA580C",opacity:0.8}}>◆</span>
              </div>

              {/* Price block */}
              <div style={{textAlign:"center",marginBottom:"14px"}}>
                <div style={{display:"flex",alignItems:"baseline",justifyContent:"center",gap:"4px",marginBottom:"12px"}}>
                  <span className="disp" style={{fontSize:"18px",color:"rgba(234,88,12,0.6)",lineHeight:1}}>KSH</span>
                  <span className="disp" style={{
                    fontSize:"72px",lineHeight:.88,
                    background:"linear-gradient(135deg,#EA580C,#FB923C,#EA580C)",
                    backgroundSize:"200% auto",
                    WebkitBackgroundClip:"text",
                    WebkitTextFillColor:"transparent",
                    backgroundClip:"text",
                    animation:"pricing-price-shift 3s ease infinite",
                  }}>5,000</span>
                  <span style={{fontSize:"14px",color:"rgba(255,255,255,0.3)",fontFamily:"'Inter',sans-serif",alignSelf:"flex-end",paddingBottom:"8px"}}>/mo</span>
                </div>
                {/* Pills */}
                <div style={{display:"flex",justifyContent:"center",gap:"8px",flexWrap:"wrap"}}>
                  {[
                    {label:"INSTANT ACCESS",bg:"rgba(0,232,122,0.08)",border:"rgba(0,232,122,0.2)",color:"#00E87A"},
                    {label:"M-PESA",bg:"rgba(234,88,12,0.08)",border:"rgba(234,88,12,0.2)",color:"#EA580C"},
                    {label:"CANCEL ANYTIME",bg:"rgba(255,255,255,0.04)",border:"rgba(255,255,255,0.1)",color:"rgba(255,255,255,0.45)"},
                  ].map((p,i)=>(
                    <span key={i} className="mono" style={{
                      fontSize:"8px",letterSpacing:".15em",
                      background:p.bg,border:`1px solid ${p.border}`,
                      color:p.color,borderRadius:"20px",
                      padding:"4px 12px",
                    }}>{p.label}</span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div style={{height:"1px",background:"rgba(234,88,12,0.1)",margin:"16px 0"}}/>

              {/* Features grid */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",columnGap:"12px",rowGap:"7px",marginBottom:"16px"}}>
                {[
                  "ICT Bible — 17 lessons","Daily bias analysis",
                  "Live killzone clock","Trade journal + analytics",
                  "Silver Bullet countdown","Position size calculator",
                  "Setup of the Day","Monthly P&L tracker",
                  "Setups playbook","ICT cheat sheet",
                  "8 instruments deep analysis","Private Discord community",
                ].map((f,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:"7px"}}>
                    <div style={{width:"4px",height:"4px",borderRadius:"50%",background:"#EA580C",flexShrink:0}}/>
                    <span style={{fontSize:"12px",color:"rgba(255,255,255,0.7)",fontFamily:"'Inter',sans-serif"}}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div style={{height:"1px",background:"rgba(234,88,12,0.1)",margin:"0 0 14px"}}/>

              {/* Value row */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"18px"}}>
                <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)"}}>Estimated individual value</span>
                <div style={{textAlign:"right"}}>
                  <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.25)",textDecoration:"line-through"}}>KSH 47,000+</div>
                  <div className="mono" style={{fontSize:"11px",color:"#EA580C",marginTop:"2px"}}>KSH 5,000/mo</div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="pricing-vault-btn" onClick={()=>openAuthModal("signup")}>
                <Unlock size={14} color="#07070F" strokeWidth={2.5}/>
                <span className="disp" style={{fontSize:"18px",letterSpacing:".15em",color:"#07070F"}}>UNLOCK THE VAULT</span>
              </button>

              {/* Trust items */}
              <div style={{display:"flex",justifyContent:"center",gap:"16px",flexWrap:"wrap",marginTop:"14px"}}>
                {[
                  {Icon:Shield,label:"Secured"},
                  {Icon:CheckCircle2,label:"Instant"},
                  {Icon:RefreshCw,label:"Cancel anytime"},
                  {Icon:Star,label:"7-day guarantee"},
                ].map(({Icon,label},i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:"5px"}}>
                    <Icon size={12} style={{color:"rgba(255,255,255,0.3)"}}/>
                    <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.3)",letterSpacing:".06em"}}>{label}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── 10. FAQ ── */}
      <section ref={R} className="lp-reveal" style={{padding:"96px clamp(24px,5vw,64px)",background:"rgba(13,13,28,0.6)",borderTop:"1px solid rgba(255,255,255,0.04)",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
        <div style={{maxWidth:"760px",margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:"48px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"14px"}}>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
              <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>FAQ</span>
              <div style={{height:"1px",width:"40px",background:"rgba(234,88,12,0.3)"}}/>
            </div>
            <div className="disp" style={{fontSize:"clamp(32px,5vw,64px)",letterSpacing:".05em",color:"#fff",lineHeight:.95}}>Honest answers</div>
          </div>
          <div style={{background:"rgba(13,13,28,0.85)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.08)",backdropFilter:"blur(8px)",overflow:"hidden"}}>
            {FAQS.map((f,i)=>(
              <div key={i} style={{borderBottom:i<FAQS.length-1?"1px solid rgba(255,255,255,0.06)":"none",borderLeft:faqOpen===i?"3px solid #EA580C":"3px solid transparent",transition:"border-color .2s"}}>
                <button className="lp-faq-q" onClick={()=>setFaqOpen(faqOpen===i?null:i)} style={{padding:"18px 20px",paddingLeft:faqOpen===i?"17px":"20px"}}>
                  <span style={{fontSize:"14px",color:faqOpen===i?"#fff":"rgba(255,255,255,0.72)"}}>{f.q}</span>
                  <ChevronDown size={15} style={{flexShrink:0,color:faqOpen===i?"#EA580C":"rgba(255,255,255,0.3)",transition:"transform .3s,color .2s",transform:faqOpen===i?"rotate(180deg)":"none"}}/>
                </button>
                <div className="lp-faq-a" style={{maxHeight:faqOpen===i?"400px":"0",opacity:faqOpen===i?1:0}}>
                  <div style={{padding:"0 20px 20px",fontSize:"13px",color:"rgba(255,255,255,0.58)",lineHeight:"1.85"}}>{f.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. FINAL CTA ── */}
      <section style={{padding:"clamp(80px,12vw,120px) clamp(24px,5vw,64px)",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(234,88,12,0.08),rgba(251,146,60,0.05),rgba(244,114,182,0.04),rgba(56,189,248,0.04))",backgroundSize:"400% 400%",animation:"lp-cta-bg 12s ease infinite",pointerEvents:"none"}}/>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 60% at 50% 50%,rgba(234,88,12,0.06),transparent 65%)",pointerEvents:"none"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:"720px",margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center",marginBottom:"16px"}}>
            <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",animation:"pulse 1.5s infinite"}}/>
            <span className="mono" style={{fontSize:"11px",color:"#EA580C",letterSpacing:".4em"}}>JOIN BEFORE LONDON OPENS</span>
          </div>
          {countdown&&<div style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"20px",padding:"6px 16px",marginBottom:"24px"}}>
            <Clock size={12} style={{color:"var(--gold)"}}/>
            <span className="mono" style={{fontSize:"11px",color:"var(--gold)",letterSpacing:".08em"}}>London opens in {countdown}</span>
          </div>}
          <div className="disp" style={{fontSize:"clamp(36px,7vw,80px)",letterSpacing:".04em",lineHeight:.92,marginBottom:"20px",background:"linear-gradient(90deg,#fff 0%,rgba(255,255,255,0.82) 50%,#fff 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundSize:"200% auto",animation:"lp-shimmer-text 4s linear infinite"}}>The market opens at<br/>9AM EAT tomorrow.</div>
          <div style={{fontSize:"clamp(15px,2vw,17px)",color:"rgba(255,255,255,0.58)",lineHeight:"1.8",maxWidth:"540px",margin:"0 auto 36px"}}>
            Will you know which direction to trade, where the liquidity is, and exactly when to enter?{" "}
            <strong style={{color:"rgba(255,255,255,0.84)"}}>Or will you be guessing again?</strong>
          </div>
          <div style={{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap",marginBottom:"28px"}}>
            <button className="lp-btn" onClick={()=>openAuthModal("signup")} style={{fontSize:"15px",padding:"15px 32px"}}><Unlock size={15}/>Join BLAZEZONE — KSH 5,000/mo</button>
            <button className="lp-ghost" onClick={()=>openAuthModal("signin")} style={{fontSize:"14px"}}>Sign in to existing account <ChevronRight size={13}/></button>
          </div>
          <div style={{display:"flex",gap:"28px",justifyContent:"center",flexWrap:"wrap"}}>
            {[{v:"47",l:"ACTIVE MEMBERS",c:"var(--gold)"},{v:"5★",l:"AVERAGE RATING",c:"#00E87A"},{v:"17",l:"COURSE LESSONS",c:"#38BDF8"}].map((s,i)=>(
              <div key={i} style={{textAlign:"center"}}>
                <div className="disp" style={{fontSize:"34px",color:s.c,lineHeight:1}}>{s.v}</div>
                <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.3)",letterSpacing:".2em",marginTop:"4px"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 12. FOOTER ── */}
      <footer style={{borderTop:"1px solid rgba(255,255,255,0.06)",background:"rgba(7,7,15,0.98)",padding:"48px clamp(24px,5vw,64px) 28px"}}>
        <div style={{maxWidth:"1200px",margin:"0 auto"}}>
          <div className="lp-footer-grid" style={{marginBottom:"32px"}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"12px"}}>
                <svg viewBox="0 0 36 36" width="24" height="24"><circle cx="18" cy="18" r="14" fill="none" stroke="rgba(234,88,12,0.2)" strokeWidth="1.2"/><line x1="18" y1="5" x2="18" y2="18" stroke="#EA580C" strokeWidth="1.8" strokeLinecap="round" style={{transformOrigin:"18px 18px",animation:"radarSpin 4s linear infinite"}}/><circle cx="18" cy="18" r="2" fill="#EA580C"/></svg>
                <span className="disp" style={{fontSize:"16px",letterSpacing:".08em"}}><span style={{color:"var(--gold)"}}>TRADING</span> <span style={{color:"#fff"}}>VAULT</span></span>
              </div>
              <div style={{fontSize:"13px",color:"rgba(255,255,255,0.38)",lineHeight:"1.7",maxWidth:"260px"}}>Premium ICT trading platform built for serious traders in East Africa. Daily bias, structured education, and live tools in one place.</div>
            </div>
            <div>
              <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.28)",letterSpacing:".3em",marginBottom:"16px"}}>PLATFORM</div>
              {["Daily Bias","ICT Course","Live Tools","Trade Journal","Calculators"].map((l,i)=>(
                <div key={i} onClick={()=>openAuthModal("signup")} style={{fontSize:"13px",color:"rgba(255,255,255,0.48)",marginBottom:"9px",cursor:"pointer",transition:"color .15s"}} onMouseEnter={e=>e.currentTarget.style.color="#fff"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.48)"}>{l}</div>
              ))}
            </div>
            <div>
              <div className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.28)",letterSpacing:".3em",marginBottom:"16px"}}>ACCOUNT</div>
              {["Sign In","Join Vault","Pricing","FAQ"].map((l,i)=>(
                <div key={i} onClick={()=>openAuthModal(i===0?"signin":"signup")} style={{fontSize:"13px",color:"rgba(255,255,255,0.48)",marginBottom:"9px",cursor:"pointer",transition:"color .15s"}} onMouseEnter={e=>e.currentTarget.style.color="#fff"} onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,0.48)"}>{l}</div>
              ))}
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",paddingTop:"20px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"8px"}}>
            <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.22)",letterSpacing:".12em"}}>BLAZEZONE · 2026 · NOT FINANCIAL ADVICE</span>
            <span className="mono" style={{fontSize:"9px",color:"rgba(255,255,255,0.22)",letterSpacing:".08em"}}>Built for serious ICT traders in East Africa</span>
          </div>
        </div>
      </footer>
    </div>
  );
}



// ─── LESSON VIEW COMPONENT ────────────────────────────────────────────────
function LessonView({level,lesson,lessonIdx,prevLesson,nextLesson,nextLevel,isDone,tc,quiz,onBack,onMarkComplete,onNav,completedLessons}){
  const [quizState,setQuizState] = useState("idle");
  const [qIdx,setQIdx] = useState(0);
  const [selected,setSelected] = useState(null);
  const [answers,setAnswers] = useState([]);
  const totalLessons = COURSE_LEVELS.reduce((a,l)=>a+l.lessons.length,0);
  const flatIdx = COURSE_LEVELS.slice(0,COURSE_LEVELS.indexOf(level)).reduce((a,l)=>a+l.lessons.length,0)+lessonIdx;
  const progressPct = Math.round((flatIdx+1)/totalLessons*100);
  const currentQ = quiz[qIdx];
  const score = answers.filter(Boolean).length;

  const handleAnswer = (oi) => {
    if(selected!==null) return;
    setSelected(oi);
    const correct = oi === currentQ.a;
    const na = [...answers, correct];
    setAnswers(na);
    if(qIdx === quiz.length-1){
      setTimeout(()=>{
        const passed = na.filter(Boolean).length >= Math.ceil(quiz.length*0.67);
        setQuizState(passed?"passed":"failed");
      },800);
    } else {
      setTimeout(()=>{setQIdx(q=>q+1);setSelected(null);},900);
    }
  };

  const resetQuiz = ()=>{setQIdx(0);setSelected(null);setAnswers([]);setQuizState("active");};

  const renderContent = (text) => {
    const paras = text.split("\n\n");
    return paras.map((para,i)=>{
      const lines = para.split("\n");
      const first = lines[0].trim();
      const isHdr = first === first.toUpperCase() && first.length < 60 && first.length > 2 && !first.startsWith("\u2192") && !/^\d\./.test(first);
      if(isHdr) return(
        <div key={i} style={{marginBottom:"18px"}}>
          <div className="mono" style={{fontSize:"10px",color:level.color,letterSpacing:".25em",marginBottom:"8px",paddingBottom:"6px",borderBottom:`1px solid ${level.color}22`}}>{first}</div>
          <div style={{fontSize:"14px",color:"var(--muted)",lineHeight:"1.9",whiteSpace:"pre-wrap"}}>{lines.slice(1).join("\n")}</div>
        </div>
      );
      const isArrow = lines.every(l=>l.trim().startsWith("\u2192")||l.trim()==="");
      if(isArrow) return(
        <div key={i} style={{marginBottom:"16px",display:"grid",gap:"6px"}}>
          {lines.filter(l=>l.trim()).map((l,j)=>(
            <div key={j} style={{display:"flex",gap:"10px",alignItems:"flex-start",padding:"8px 12px",background:`${level.color}07`,borderRadius:"6px",border:`1px solid ${level.color}18`}}>
              <span style={{color:level.color,fontWeight:700,flexShrink:0}}>\u2192</span>
              <span style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.6"}}>{l.replace(/^\u2192\s*/,"")}</span>
            </div>
          ))}
        </div>
      );
      const isNum = /^\d\./.test(lines[0]?.trim());
      if(isNum) return(
        <div key={i} style={{marginBottom:"16px",display:"grid",gap:"8px"}}>
          {lines.filter(l=>l.trim()).map((l,j)=>{
            const m = l.trim().match(/^(\d+)\.\s*(.*)/);
            if(!m) return null;
            return(
              <div key={j} style={{display:"flex",gap:"10px",alignItems:"flex-start"}}>
                <div style={{width:"22px",height:"22px",borderRadius:"50%",background:`${level.color}12`,border:`1px solid ${level.color}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"2px"}}>
                  <span style={{color:level.color,fontSize:"10px",fontWeight:700}}>{m[1]}</span>
                </div>
                <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7",paddingTop:"2px"}}>{m[2]}</div>
              </div>
            );
          })}
        </div>
      );
      return <p key={i} style={{fontSize:"14px",color:"var(--muted)",lineHeight:"1.9",marginBottom:"16px"}}>{para}</p>;
    });
  };

  return(
    <div style={{animation:"fadeUp .3s ease"}}>
      {/* Breadcrumb + arrows */}
      <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"18px",flexWrap:"wrap"}}>
        <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:"5px",background:"none",border:"none",color:"var(--mid)",cursor:"pointer",fontFamily:"'Share Tech Mono',monospace",fontSize:"10px",letterSpacing:".12em",padding:0,outline:"none"}} onMouseEnter={e=>e.currentTarget.style.color="var(--text)"} onMouseLeave={e=>e.currentTarget.style.color="var(--mid)"}>
          <ChevronRight size={11} style={{transform:"rotate(180deg)"}}/> COURSE MAP
        </button>
        <span style={{color:"var(--b3)"}}>›</span>
        <span className="mono" style={{fontSize:"10px",color:level.color}}>{level.level}</span>
        <span style={{color:"var(--b3)"}}>›</span>
        <span className="mono" style={{fontSize:"10px",color:"var(--dim)"}}>LESSON {lessonIdx+1}/{level.lessons.length}</span>
        <div style={{flex:1}}/>
        <div style={{display:"flex",gap:"5px"}}>
          {prevLesson&&<button onClick={()=>onNav(level.id,prevLesson.id)} style={{width:"30px",height:"30px",borderRadius:"7px",border:"1px solid var(--b2)",background:"var(--s1)",color:"var(--mid)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none",transition:"all .15s"}} onMouseEnter={e=>e.currentTarget.style.borderColor="var(--b3)"} onMouseLeave={e=>e.currentTarget.style.borderColor="var(--b2)"}><ChevronRight size={13} style={{transform:"rotate(180deg)"}}/></button>}
          {nextLesson&&<button onClick={()=>onNav(level.id,nextLesson.id)} style={{width:"30px",height:"30px",borderRadius:"7px",border:"1px solid var(--b2)",background:"var(--s1)",color:"var(--mid)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none",transition:"all .15s"}} onMouseEnter={e=>e.currentTarget.style.borderColor="var(--b3)"} onMouseLeave={e=>e.currentTarget.style.borderColor="var(--b2)"}><ChevronRight size={13}/></button>}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{height:"3px",background:"var(--b1)",borderRadius:"2px",marginBottom:"20px",overflow:"hidden"}}>
        <div style={{height:"100%",background:`linear-gradient(to right,${level.color},${level.color}88)`,width:`${progressPct}%`,transition:"width .6s ease"}}/>
      </div>

      {/* Header card */}
      <div className="card" style={{padding:"22px 24px",marginBottom:"18px",borderColor:`${level.color}33`}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"4px",background:`linear-gradient(to right,${level.color},${level.color}55)`,borderRadius:"12px 12px 0 0"}}/>
        <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"10px",alignItems:"center"}}>
          <span className="badge" style={{color:level.color,borderColor:`${level.color}44`}}>{level.level}</span>
          <span className="badge" style={{color:tc,borderColor:`${tc}44`}}>{lesson.type}</span>
          <span className="mono" style={{fontSize:"10px",color:"var(--dim)",display:"flex",alignItems:"center",gap:"4px"}}><Clock size={10}/>{lesson.duration}</span>
          {isDone&&<span style={{display:"flex",alignItems:"center",gap:"4px",color:"#00E87A",fontSize:"11px",fontWeight:700}}><CheckCircle2 size={12}/>DONE</span>}
        </div>
        <div className="disp" style={{fontSize:"clamp(18px,4vw,28px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1,marginBottom:"5px"}}>{lesson.title}</div>
        <div style={{fontSize:"12px",color:"var(--mid)",fontStyle:"italic"}}>{level.title}</div>
      </div>

      {/* Content */}
      <div className="card" style={{padding:"24px 26px",marginBottom:"16px"}}>
        {renderContent(lesson.content)}
      </div>

      {/* Key points */}
      <div className="card" style={{padding:"20px 22px",marginBottom:"16px",borderColor:"rgba(0,232,122,0.14)"}}>
        <div className="mono" style={{fontSize:"9px",color:"#00E87A",letterSpacing:".3em",marginBottom:"14px",display:"flex",alignItems:"center",gap:"6px"}}>
          <Zap size={11}/> KEY TAKEAWAYS
        </div>
        <div style={{display:"grid",gap:"8px"}}>
          {lesson.keyPoints.map((p,i)=>(
            <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",padding:"10px 12px",background:"rgba(0,232,122,0.04)",borderRadius:"8px",border:"1px solid rgba(0,232,122,0.1)"}}>
              <div style={{width:"20px",height:"20px",borderRadius:"50%",background:"rgba(0,232,122,0.12)",border:"1px solid rgba(0,232,122,0.28)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                <span className="mono" style={{fontSize:"9px",color:"#00E87A",fontWeight:700}}>{i+1}</span>
              </div>
              <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.6",paddingTop:"1px"}}>{p}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trader quote */}
      {lesson.traderQuote&&(
        <div className="card" style={{padding:"20px 22px",marginBottom:"18px",borderColor:`${level.color}22`,background:`${level.color}04`}}>
          <Quote size={18} style={{color:level.color,marginBottom:"10px",opacity:.65}}/>
          <div style={{fontSize:"14px",color:"var(--text)",lineHeight:"1.85",fontStyle:"italic",marginBottom:"14px"}}>"{lesson.traderQuote.quote}"</div>
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"28px",height:"28px",borderRadius:"50%",background:`${level.color}12`,border:`1px solid ${level.color}38`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <Users size={13} style={{color:level.color}}/>
            </div>
            <div className="mono" style={{fontSize:"10px",color:level.color,letterSpacing:".05em"}}>{lesson.traderQuote.trader}</div>
          </div>
        </div>
      )}

      {/* Quiz */}
      {quiz.length>0&&(
        <div className="card" style={{padding:"22px 24px",marginBottom:"20px",borderColor:"rgba(167,139,250,0.2)"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#A78BFA,#A78BFA44)",borderRadius:"12px 12px 0 0"}}/>

          {quizState==="idle"&&(
            <div style={{textAlign:"center"}}>
              <div style={{marginBottom:"10px",display:"flex",justifyContent:"center"}}><Sigma size={28} style={{color:"#A78BFA"}}/></div>
              <div className="disp" style={{fontSize:"20px",letterSpacing:".08em",color:"#A78BFA",marginBottom:"6px"}}>KNOWLEDGE CHECK</div>
              <div style={{fontSize:"13px",color:"var(--muted)",marginBottom:"18px"}}>{quiz.length} questions · Pass 2/3 to unlock completion</div>
              <button onClick={()=>setQuizState("active")} style={{background:"linear-gradient(135deg,rgba(167,139,250,.18),rgba(167,139,250,.06))",border:"1px solid rgba(167,139,250,.4)",color:"#A78BFA",borderRadius:"8px",padding:"12px 28px",fontWeight:700,fontSize:"13px",cursor:"pointer",outline:"none"}} onMouseEnter={e=>e.currentTarget.style.transform="translateY(-1px)"} onMouseLeave={e=>e.currentTarget.style.transform="none"}>
                Start Quiz
              </button>
            </div>
          )}

          {quizState==="active"&&currentQ&&(
            <div style={{animation:"quizSlide .25s ease"}}>
              <div style={{display:"flex",gap:"5px",marginBottom:"16px",justifyContent:"center"}}>
                {quiz.map((_,i)=>(
                  <div key={i} style={{width:"8px",height:"8px",borderRadius:"50%",background:i<answers.length?(answers[i]?"#00E87A":"#F87171"):i===qIdx?"#A78BFA":"var(--b3)",transition:"background .2s"}}/>
                ))}
              </div>
              <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px"}}>Q{qIdx+1} OF {quiz.length}</div>
              <div style={{fontSize:"15px",fontWeight:600,color:"var(--text)",lineHeight:"1.5",marginBottom:"16px"}}>{currentQ.q}</div>
              <div style={{display:"grid",gap:"8px"}}>
                {currentQ.opts.map((opt,oi)=>{
                  const isSelected=selected===oi, isCorrect=oi===currentQ.a, shown=selected!==null;
                  const bg=shown&&isCorrect?"rgba(0,232,122,0.1)":shown&&isSelected&&!isCorrect?"rgba(248,113,113,0.1)":"var(--s2)";
                  const br=shown&&isCorrect?"rgba(0,232,122,0.4)":shown&&isSelected&&!isCorrect?"rgba(248,113,113,0.4)":"var(--b2)";
                  const col=shown&&isCorrect?"#00E87A":shown&&isSelected&&!isCorrect?"#F87171":"var(--muted)";
                  return(
                    <div key={oi} className="quiz-opt" onClick={()=>handleAnswer(oi)} style={{padding:"12px 14px",background:bg,border:`1px solid ${br}`,color:col,fontSize:"13px",fontWeight:(isSelected||(shown&&isCorrect))?600:400,display:"flex",alignItems:"center",gap:"10px",pointerEvents:selected!==null?"none":"auto"}}>
                      <span className="mono" style={{fontSize:"9px",color:isSelected||(shown&&isCorrect)?col:"var(--dim)",minWidth:"16px"}}>{String.fromCharCode(65+oi)}.</span>
                      {opt}
                      {shown&&isCorrect&&<CheckCircle2 size={13} style={{marginLeft:"auto",flexShrink:0}}/>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {quizState==="passed"&&(
            <div style={{textAlign:"center",animation:"celebrate .4s ease"}}>
              <div style={{marginBottom:"10px",display:"flex",justifyContent:"center"}}><CheckCircle2 size={34} style={{color:"#00E87A"}}/></div>
              <div className="disp" style={{fontSize:"22px",letterSpacing:".08em",color:"#00E87A",marginBottom:"6px"}}>QUIZ PASSED — {score}/{quiz.length}</div>
              <div style={{fontSize:"13px",color:"var(--muted)",marginBottom:"16px"}}>Lesson unlocked for completion</div>
              {!isDone&&<button onClick={onMarkComplete} className="btn-upgrade" style={{padding:"13px 28px",fontSize:"14px",display:"inline-flex",alignItems:"center",gap:"8px"}}><CheckCircle2 size={15}/>Mark Complete</button>}
              {isDone&&<div style={{color:"#00E87A",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"}}><CheckCircle2 size={15}/>Already completed</div>}
            </div>
          )}

          {quizState==="failed"&&(
            <div style={{textAlign:"center"}}>
              <div style={{marginBottom:"10px",display:"flex",justifyContent:"center"}}><BookOpen size={28} style={{color:"#F87171"}}/></div>
              <div className="disp" style={{fontSize:"20px",letterSpacing:".08em",color:"#F87171",marginBottom:"6px"}}>REVIEW & RETRY</div>
              <div style={{fontSize:"13px",color:"var(--muted)",marginBottom:"16px"}}>{score}/{quiz.length} correct — re-read and try again</div>
              <button onClick={resetQuiz} style={{background:"rgba(248,113,113,0.1)",border:"1px solid rgba(248,113,113,0.3)",color:"#F87171",borderRadius:"8px",padding:"11px 22px",fontWeight:600,fontSize:"13px",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"6px",outline:"none"}} onMouseEnter={e=>e.currentTarget.style.transform="translateY(-1px)"} onMouseLeave={e=>e.currentTarget.style.transform="none"}>
                <RotateCcw size={13}/>Retry Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* Completion / Nav */}
      {isDone?(
        <div style={{display:"grid",gap:"10px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",padding:"13px",background:"rgba(0,232,122,0.07)",borderRadius:"10px",border:"1px solid rgba(0,232,122,0.2)"}}>
            <CheckCircle2 size={15} style={{color:"#00E87A"}}/><span style={{color:"#00E87A",fontWeight:700,fontSize:"14px"}}>Lesson Complete</span>
          </div>
          {nextLesson&&<button onClick={()=>onNav(level.id,nextLesson.id)} className="btn-g" style={{width:"100%",padding:"13px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",fontSize:"13px"}}>Next: {nextLesson.title}<ChevronRight size={14}/></button>}
          {!nextLesson&&nextLevel&&<button onClick={()=>onNav(nextLevel.id,nextLevel.lessons[0].id)} className="btn-upgrade" style={{width:"100%",padding:"13px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",fontSize:"13px"}}><Award size={14}/>Start {nextLevel.level}: {nextLevel.title}</button>}
          {!nextLesson&&!nextLevel&&(
            <div style={{textAlign:"center",padding:"20px",animation:"celebrate .5s ease"}}>
              <div style={{marginBottom:"8px",display:"flex",justifyContent:"center"}}><Trophy size={36} style={{color:"var(--gold)"}}/></div>
              <div className="disp" style={{fontSize:"22px",color:"var(--gold)",letterSpacing:".08em"}}>COURSE COMPLETE</div>
              <div style={{fontSize:"13px",color:"var(--muted)",marginTop:"6px"}}>You have finished the entire ICT course.</div>
            </div>
          )}
        </div>
      ):(
        quiz.length===0&&<button onClick={onMarkComplete} className="btn-upgrade" style={{width:"100%",padding:"15px",fontSize:"14px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px"}}><CheckCircle2 size={16} strokeWidth={2.5}/>Mark as Complete</button>
      )}
    </div>
  );
}

// ─── ICT COURSE COMPONENT ────────────────────────────────────────────────
function ICTCourse({isVault, onUpgrade}){
  const [completedLessons, setCompletedLessons] = useState({});
  const [activeLesson, setActiveLesson] = useState(null); // {levelId, lessonId}
  const [activeLevel, setActiveLevel] = useState(1);
  const [view, setView] = useState("map"); // "map" | "lesson" | "traders"
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    (async()=>{
      const d = await store.getJSON("v20_course_progress");
      if(d) setCompletedLessons(d);
      setLoading(false);
    })();
  },[]);

  const saveProgress = async(updated) => {
    await store.set("v20_course_progress", JSON.stringify(updated));
  };

  const markComplete = async(lessonId) => {
    const updated = {...completedLessons, [lessonId]: true};
    setCompletedLessons(updated);
    await saveProgress(updated);
  };

  // Count completed lessons in a level
  const levelProgress = (level) => {
    const total = level.lessons.length;
    const done = level.lessons.filter(l => completedLessons[l.id]).length;
    return {done, total, pct: Math.round((done/total)*100)};
  };

  // Check if a level is unlocked
  const isLevelUnlocked = (levelId) => {
    return true; // Admin mode — all levels unlocked
  };

  // Check if a level is accessible (vault check + progression)
  const canAccessLevel = (level) => {
    return true; // Admin mode — all levels accessible
  };

  const totalLessons = COURSE_LEVELS.reduce((a,l)=>a+l.lessons.length,0);
  const totalDone = Object.keys(completedLessons).length;
  const overallPct = Math.round((totalDone/totalLessons)*100);

  // ── LESSON VIEW ──
  if(view === "lesson" && activeLesson){
    const level = COURSE_LEVELS.find(l => l.id === activeLesson.levelId);
    const lesson = level?.lessons.find(l => l.id === activeLesson.lessonId);
    if(!lesson) return null;
    const lessonIdx = level.lessons.indexOf(lesson);
    const prevLesson = level.lessons[lessonIdx-1];
    const nextLesson = level.lessons[lessonIdx+1];
    const nextLevel = COURSE_LEVELS.find(l=>l.id===level.id+1);
    const isDone = completedLessons[lesson.id];
    const TYPE_COLORS = {"THEORY":"#38BDF8","CONCEPT":"#EA580C","FRAMEWORK":"#00E87A","ADVANCED":"#F472B6","MINDSET":"#A78BFA"};
    const tc = TYPE_COLORS[lesson.type] || "#EA580C";
    const quiz = QUIZZES[lesson.id]||[];
    return <LessonView
      level={level} lesson={lesson} lessonIdx={lessonIdx}
      prevLesson={prevLesson} nextLesson={nextLesson} nextLevel={nextLevel}
      isDone={isDone} tc={tc} quiz={quiz}
      onBack={()=>setView("map")}
      onMarkComplete={()=>markComplete(lesson.id)}
      onNav={(lid,lsid)=>setActiveLesson({levelId:lid,lessonId:lsid})}
      completedLessons={completedLessons}
    />;
  }

    // ── NOTABLE TRADERS VIEW ──
  if(view === "traders"){
    return(
      <div style={{animation:"fadeUp .3s ease"}}>
        <button onClick={()=>setView("map")} style={{display:"flex",alignItems:"center",gap:"6px",background:"none",border:"none",color:"var(--mid)",cursor:"pointer",fontFamily:"'Share Tech Mono',monospace",fontSize:"11px",letterSpacing:".15em",marginBottom:"24px",padding:0}} onMouseEnter={e=>e.currentTarget.style.color="var(--text)"} onMouseLeave={e=>e.currentTarget.style.color="var(--mid)"}>
          <ChevronRight size={13} style={{transform:"rotate(180deg)"}}/> BACK TO COURSE MAP
        </button>
        <div style={{marginBottom:"24px"}}>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,32px)",letterSpacing:".08em",color:"var(--gold)"}}>NOTABLE ICT TRADERS</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginTop:"4px",letterSpacing:".2em"}}>EDUCATORS & PRACTITIONERS WHO TRADE THE ICT METHODOLOGY</div>
          <div style={{marginTop:"8px",padding:"10px 14px",background:"rgba(248,113,113,0.06)",border:"1px solid rgba(248,113,113,0.2)",borderRadius:"8px",fontSize:"12px",color:"var(--muted)",display:"flex",gap:"8px",alignItems:"flex-start"}}>
            <AlertTriangle size={14} style={{color:"#F87171",flexShrink:0,marginTop:"1px"}}/>
            <span>All information sourced from public interviews, YouTube channels, and Twitter/X. Verify independently before referencing.</span>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,440px),1fr))",gap:"16px"}}>
          {NOTABLE_TRADERS.map((t,i)=>(
            <div key={i} className="card" style={{padding:"22px 24px",animation:`floatIn .35s ${i*.06}s ease both`,borderColor:`${t.c}22`}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${t.c},${t.c}44)`,borderRadius:"12px 12px 0 0"}}/>
              <div style={{display:"flex",alignItems:"flex-start",gap:"14px",marginBottom:"14px"}}>
                <div style={{width:"44px",height:"44px",borderRadius:"12px",background:`${t.c}12`,border:`1px solid ${t.c}33`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Users size={20} style={{color:t.c}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:"15px",color:"var(--text)",marginBottom:"2px"}}>{t.name}</div>
                  <div className="mono" style={{fontSize:"10px",color:t.c,letterSpacing:".05em"}}>{t.handle}</div>
                  <div style={{fontSize:"11px",color:"var(--mid)",marginTop:"2px"}}>{t.role}</div>
                </div>
              </div>
              <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.8",marginBottom:"12px"}}>{t.bio}</div>
              <div style={{padding:"10px 12px",background:`${t.c}07`,borderRadius:"8px",border:`1px solid ${t.c}18`}}>
                <div className="mono" style={{fontSize:"8px",color:t.c,letterSpacing:".2em",marginBottom:"4px"}}>KNOWN FOR</div>
                <div style={{fontSize:"12px",color:"var(--muted)"}}>{t.known}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── COURSE MAP VIEW (default) ──
  return(
    <div style={{animation:"fadeUp .3s ease"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:"14px",marginBottom:"24px"}}>
        <div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,34px)",letterSpacing:".08em",color:"var(--gold)"}}>ICT COURSE</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginTop:"4px",letterSpacing:".2em"}}>FOUNDATIONS TO ADVANCED — 5 LEVELS · 17 LESSONS · ~3.5 HRS</div>
        </div>
        <button onClick={()=>setView("traders")} style={{display:"flex",alignItems:"center",gap:"6px",background:"rgba(255,255,255,0.04)",border:"1px solid var(--b2)",borderRadius:"8px",padding:"9px 14px",color:"var(--muted)",cursor:"pointer",fontSize:"12px",fontWeight:600,transition:"all .18s",outline:"none"}} onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--b3)";e.currentTarget.style.color="var(--text)";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.color="var(--muted)";}}>
          <Users size={13}/> Notable Traders
        </button>
        <button onClick={async()=>{if(window.confirm("Reset all course progress?")){setCompletedLessons({});await store.set("v20_course_progress","{}");setActiveLevel(1);}}} title="Reset progress" style={{width:"36px",height:"36px",borderRadius:"8px",border:"1px solid var(--b2)",background:"none",color:"var(--dim)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none",transition:"all .18s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(248,113,113,0.3)";e.currentTarget.style.color="#F87171";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.color="var(--dim)";}}>
          <RotateCcw size={13}/>
        </button>
      </div>

      {/* Overall progress */}
      {!loading&&totalDone>0&&(
        <div className="card" style={{padding:"18px 22px",marginBottom:"20px",borderColor:"rgba(234,88,12,0.15)"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"10px",flexWrap:"wrap",gap:"8px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
              <Award size={16} style={{color:"var(--gold)"}}/>
              <span style={{fontWeight:700,fontSize:"13px",color:"var(--text)"}}>Your Progress</span>
            </div>
            <div className="mono" style={{fontSize:"11px",color:"var(--gold)"}}>{totalDone} / {totalLessons} lessons · {overallPct}%</div>
          </div>
          <div style={{height:"6px",background:"var(--b2)",borderRadius:"3px",overflow:"hidden"}}>
            <div style={{height:"100%",background:"linear-gradient(to right,#EA580C,#FB923C)",borderRadius:"3px","--pw":`${overallPct}%`,animation:"progressFill .8s ease both",width:`${overallPct}%`}}/>
          </div>
        </div>
      )}

      {/* Levels */}
      <div style={{display:"grid",gap:"14px"}}>
        {COURSE_LEVELS.map((level,li)=>{
          const unlocked = isLevelUnlocked(level.id);
          const accessible = canAccessLevel(level);
          const {done,total,pct} = levelProgress(level);
          const isExpanded = activeLevel === level.id;

          return(
            <div key={level.id} className="card" style={{borderColor:accessible&&isExpanded?`${level.color}44`:"var(--b1)",animation:`floatIn .35s ${li*.07}s ease both`,opacity:unlocked?1:0.6}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${level.color},${level.color}44)`,borderRadius:"12px 12px 0 0",opacity:accessible?1:0.3}}/>

              {/* Level header */}
              <div onClick={()=>accessible&&setActiveLevel(isExpanded?null:level.id)} style={{padding:"18px 20px",cursor:accessible?"pointer":"not-allowed",display:"flex",alignItems:"center",gap:"14px",flexWrap:"wrap"}}>
                {/* Level badge */}
                <div style={{width:"44px",height:"44px",borderRadius:"10px",background:accessible?`${level.color}12`:"var(--b1)",border:`1px solid ${accessible?level.color+"33":"var(--b2)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {accessible
                    ? done===total&&done>0
                      ? <Award size={20} style={{color:level.color}}/>
                      : <GraduationCap size={20} style={{color:level.color}}/>
                    : <Lock size={18} style={{color:"var(--dim)"}}/>
                  }
                </div>

                <div style={{flex:1,minWidth:"160px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap",marginBottom:"2px"}}>
                    <span className="badge" style={{color:accessible?level.color:"var(--dim)",borderColor:accessible?`${level.color}33`:"var(--b2)",fontSize:"8px"}}>{level.level}</span>
                    {level.free&&<span className="badge" style={{color:"#38BDF8",borderColor:"rgba(56,189,248,0.3)",fontSize:"8px"}}>FREE</span>}
                    {!level.free&&!isVault&&<span className="badge" style={{color:"var(--dim)",borderColor:"var(--b2)",fontSize:"8px"}}>VAULT</span>}
                    {done===total&&done>0&&<span style={{display:"flex",alignItems:"center",gap:"3px",fontSize:"10px",color:"#00E87A",fontWeight:700}}><CheckCircle2 size={11}/>COMPLETE</span>}
                  </div>
                  <div className="disp" style={{fontSize:"clamp(16px,3vw,20px)",letterSpacing:".06em",color:accessible?"var(--text)":"var(--dim)"}}>{level.title}</div>
                  <div style={{fontSize:"12px",color:"var(--mid)"}}>{level.subtitle}</div>
                </div>

                <div style={{textAlign:"right",flexShrink:0}}>
                  <div className="mono" style={{fontSize:"10px",color:accessible?level.color:"var(--dim)",marginBottom:"4px"}}>{done}/{total} LESSONS</div>
                  <div style={{width:"80px",height:"4px",background:"var(--b2)",borderRadius:"2px",overflow:"hidden"}}>
                    <div style={{height:"100%",background:level.color,borderRadius:"2px",width:`${pct}%`,transition:"width .6s ease"}}/>
                  </div>
                </div>

                <ChevronRight size={16} style={{color:"var(--dim)",transform:isExpanded?"rotate(90deg)":"none",transition:"transform .2s",flexShrink:0}}/>
              </div>

              {/* Lock reason */}
              {!accessible&&(
                <div style={{padding:"0 20px 16px",display:"flex",alignItems:"center",gap:"8px"}}>
                  {!unlocked
                    ?<div style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"12px",color:"var(--dim)",background:"var(--s2)",borderRadius:"6px",padding:"8px 12px",flex:1}}>
                      <Lock size={12}/> Complete Level {level.id-1} first to unlock this level
                    </div>
                    :<div style={{flex:1,display:"flex",alignItems:"center",gap:"10px",background:"rgba(234,88,12,0.05)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"8px",padding:"10px 14px"}}>
                      <Lock size={14} style={{color:"var(--gold)",flexShrink:0}}/>
                      <div style={{flex:1,fontSize:"12px",color:"var(--muted)"}}>This level is locked to <strong style={{color:"var(--gold)"}}>Vault Members</strong></div>
                      <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"7px 16px",fontSize:"11px",whiteSpace:"nowrap"}}>Upgrade</button>
                    </div>
                  }
                </div>
              )}

              {/* Level description + lessons (when expanded) */}
              {isExpanded&&accessible&&(
                <div style={{borderTop:"1px solid var(--b1)",animation:"slideDown .2s ease"}}>
                  <div style={{padding:"16px 20px",background:"var(--s2)"}}>
                    <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>{level.description}</div>
                  </div>

                  {/* Lessons list */}
                  <div style={{padding:"8px 12px 12px"}}>
                    {level.lessons.map((lesson,li2)=>{
                      const isDone = completedLessons[lesson.id];
                      // Must complete previous lesson first
                      const prevDone = true; // Admin mode — no lesson gating
                      const lessonLocked = false;
                      const TYPE_COLORS = {"THEORY":"#38BDF8","CONCEPT":"#EA580C","FRAMEWORK":"#00E87A","ADVANCED":"#F472B6","MINDSET":"#A78BFA"};
                      const tc = TYPE_COLORS[lesson.type]||"#EA580C";

                      return(
                        <div key={lesson.id} className="lesson-btn" onClick={()=>!lessonLocked&&(setActiveLesson({levelId:level.id,lessonId:lesson.id}),setView("lesson"))} style={{display:"flex",alignItems:"center",gap:"12px",padding:"12px 10px",cursor:lessonLocked?"not-allowed":"pointer",opacity:lessonLocked?0.45:1,marginBottom:"2px"}}>
                          {/* Status icon */}
                          <div style={{width:"32px",height:"32px",borderRadius:"8px",background:isDone?"rgba(0,232,122,0.1)":lessonLocked?"var(--b1)":`${level.color}08`,border:`1px solid ${isDone?"rgba(0,232,122,0.3)":lessonLocked?"var(--b2)":`${level.color}25`}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                            {isDone
                              ?<CheckCircle2 size={14} style={{color:"#00E87A"}}/>
                              :lessonLocked
                              ?<Lock size={12} style={{color:"var(--dim)"}}/>
                              :<PlayCircle size={14} style={{color:level.color}}/>
                            }
                          </div>

                          <div style={{flex:1,minWidth:0}}>
                            <div style={{fontWeight:600,fontSize:"13px",color:isDone?"#00E87A":lessonLocked?"var(--dim)":"var(--text)",marginBottom:"2px",lineHeight:1.3}}>{lesson.title}</div>
                            <div style={{display:"flex",gap:"6px",alignItems:"center",flexWrap:"wrap"}}>
                              <span className="badge" style={{color:tc,borderColor:`${tc}33`,fontSize:"7px"}}>{lesson.type}</span>
                              <span className="mono" style={{fontSize:"9px",color:"var(--dim)",display:"flex",alignItems:"center",gap:"3px"}}><Clock size={9}/>{lesson.duration}</span>
                              {lessonLocked&&<span className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>Complete previous lesson first</span>}
                            </div>
                          </div>

                          {!lessonLocked&&<ChevronRight size={14} style={{color:"var(--dim)",flexShrink:0}}/>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ─── HOME PAGE ────────────────────────────────────────────────────────────
function HomePage({isVault,onUpgrade}){
  const [hoveredFeature,setHoveredFeature] = useState(null);

  const FEATURES = [
    {icon:<TrendingUp size={20}/>, title:"Daily Bias",             desc:"HTF analysis posted before every London and NY session. Know the direction before the market opens.",             c:"#38BDF8", lock:true},
    {icon:<BookOpen size={20}/>,   title:"ICT Course",             desc:"5 levels, 17 lessons from absolute foundations to live execution. Quizzes lock in every concept.",               c:"#EA580C", lock:true},
    {icon:<Target size={20}/>,     title:"Setups Playbook",        desc:"6 complete ICT setups with step-by-step execution checklists. London Sweep, Silver Bullet, Fractal and more.",   c:"#00E87A", lock:true},
    {icon:<BarChart2 size={20}/>,  title:"Pairs Guide",            desc:"XAUUSD, NAS100, EURUSD, GBPUSD, BTC, Silver — killzone maps, pip values, and sizing guides for each.",          c:"#FB923C", lock:true},
    {icon:<BookMarked size={20}/>, title:"Trade Journal",          desc:"Log every trade with persistent storage. Win rate, avg RR, and streak stats tracked automatically.",             c:"#A78BFA", lock:true},
    {icon:<Calculator size={20}/>, title:"Calculators",            desc:"Position size, risk/reward, and daily target planner — all calibrated to ICT rules.",                            c:"#F472B6", lock:true},
    {icon:<Clock size={20}/>,      title:"Live Session Clock",     desc:"Real-time NY and EAT clocks with active session indicator and Silver Bullet window countdown.",                   c:"#00E87A", lock:false},
    {icon:<Zap size={20}/>,        title:"Killzone Countdown",     desc:"Exact seconds until the next London, NY AM, or Silver Bullet window opens. Always know when to be ready.",       c:"#EA580C", lock:false},
  ];

  const TESTIMONIALS = [
    {name:"K. Mutua",   loc:"Nairobi",   text:"I've watched ICT YouTube for 2 years and never had everything in one place like this. The daily bias alone is worth 5x the price.",                      stars:5, verified:true},
    {name:"D. Ochieng", loc:"Mombasa",   text:"The course structure is insane. Quiz after every lesson means I actually retain the concepts instead of just reading and forgetting.",                    stars:5, verified:true},
    {name:"A. Wanjiku", loc:"Nairobi",   text:"I was skeptical paying 5K monthly but after one week using the daily bias and Silver Bullet setups I made it back in a single trade. No joke.",         stars:5, verified:true},
    {name:"B. Otieno",  loc:"Kisumu",    text:"The live killzone clock changed how I trade. I used to stare at charts all day. Now I open the app at 9AM, trade London, close at 12. Done.",          stars:5, verified:true},
  ];

  const COMPARISON = [
    {label:"Daily bias analysis",       vault:true,  free:false},
    {label:"Full ICT course (5 levels)",vault:true,  free:false},
    {label:"All 6 setup playbooks",     vault:true,  free:false},
    {label:"Pairs guide + sizing",      vault:true,  free:false},
    {label:"Trade journal + stats",     vault:true,  free:false},
    {label:"All 3 calculators",         vault:true,  free:false},
    {label:"Live session clock",        vault:true,  free:true},
    {label:"Killzone countdown",        vault:true,  free:true},
    {label:"First 2 ICT lessons",       vault:true,  free:true},
    {label:"1 setup preview",           vault:true,  free:true},
  ];

  const FAQS = [
    {q:"Is this suitable for a complete beginner?",      a:"Yes. Level 1 of the course assumes zero trading knowledge and builds up from how markets actually work. By Level 3 you are executing real ICT setups."},
    {q:"How is this different from free ICT content?",   a:"ICT's free YouTube content is thousands of hours with no structure. This vault is the distilled, structured version — daily bias, live tools, and a progressive course you can actually finish."},
    {q:"Do I need a funded account to benefit?",        a:"No. Many members use the course and tools to learn on a demo account first. The journal, calculators and daily bias work regardless of account size."},
    {q:"How do I pay?",                                  a:"Via M-PESA. After clicking Upgrade, you will see payment instructions with a till/paybill number. Activation is manual and typically within 1 hour."},
    {q:"Can I cancel?",                                  a:"Yes, any time. There are no long-term contracts. Cancel before your next billing cycle and you will not be charged again."},
    {q:"How often is the daily bias posted?",           a:"Every trading day before the London session opens (by 8:30AM EAT). On major news days, the bias will note the event and advise caution."},
  ];

  return(
    <div>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <div style={{textAlign:"center",padding:"clamp(48px,8vh,90px) 0 clamp(32px,5vh,60px)",position:"relative",marginBottom:"0"}}>
        {/* Glow layer */}
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 90% 70% at 50% 0%,rgba(234,88,12,0.1) 0%,transparent 65%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 50% 50% at 80% 80%,rgba(56,189,248,0.06) 0%,transparent 55%)",pointerEvents:"none"}}/>

        {/* Tag */}
        <div style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(234,88,12,0.07)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"20px",padding:"6px 16px",marginBottom:"22px",animation:"fadeUp .4s ease both"}}>
          <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 8px #00E87A",animation:"pulse 1.5s infinite"}}/>
          <span className="mono" style={{fontSize:"10px",color:"var(--gold)",letterSpacing:".2em"}}>BLAZEZONE · PREMIUM ICT PLATFORM</span>
        </div>

        {/* Main headline */}
        <div className="disp" style={{fontSize:"clamp(48px,12vw,118px)",letterSpacing:".04em",lineHeight:.86,background:"linear-gradient(160deg,#FFFFFF 0%,#EA580C 40%,#FB923C 70%,#F472B6 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 50px rgba(234,88,12,0.18))",animation:"glitch 12s infinite, fadeUp .4s .08s ease both",marginBottom:"18px"}}>
          STOP LOSING.<br/>START READING<br/>THE MARKET.
        </div>

        <div style={{fontSize:"clamp(14px,2.5vw,18px)",color:"var(--muted)",lineHeight:"1.7",maxWidth:"560px",margin:"0 auto 32px",animation:"fadeUp .4s .16s ease both",fontWeight:400}}>
          The complete <strong style={{color:"var(--text)",fontWeight:700}}>Inner Circle Trader methodology</strong> — structured course, daily bias, live tools, and trade journal. Everything retail traders wish they had from day one.
        </div>

        {/* CTA buttons */}
        <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap",animation:"fadeUp .4s .24s ease both",marginBottom:"48px"}}>
          {!isVault
            ?<>
              <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"15px 36px",fontSize:"15px",display:"inline-flex",alignItems:"center",gap:"9px",letterSpacing:".03em"}}>
                <Unlock size={16} strokeWidth={2.5}/> Unlock Vault — KSH 5,000/mo
              </button>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center"}}>
                <span style={{fontSize:"11px",color:"var(--dim)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".1em"}}>M-PESA · INSTANT ACCESS</span>
                <span style={{fontSize:"11px",color:"var(--dim)",fontFamily:"'Share Tech Mono',monospace",letterSpacing:".1em"}}>CANCEL ANYTIME</span>
              </div>
            </>
            :<div style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(0,232,122,0.08)",border:"1px solid rgba(0,232,122,0.3)",borderRadius:"10px",padding:"14px 24px"}}>
              <CheckCircle2 size={18} style={{color:"#00E87A"}}/><span style={{fontWeight:700,color:"#00E87A",fontSize:"15px"}}>You have Vault access</span>
            </div>
          }
        </div>

        {/* Social proof row */}
        <div style={{display:"flex",gap:"clamp(20px,4vw,48px)",justifyContent:"center",flexWrap:"wrap",animation:"fadeUp .4s .32s ease both"}}>
          {[{n:"47",l:"Active members"},{n:"5K",l:"KSH per month"},{n:<><span>5</span><Star size={16} fill="#EA580C" strokeWidth={0} style={{color:"#EA580C",verticalAlign:"middle",marginLeft:"2px"}}/></>,l:"Average rating"},{n:"17",l:"Course lessons"}].map((s,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <div className="disp" style={{fontSize:"clamp(28px,5vw,42px)",color:"var(--gold)",letterSpacing:".05em",textShadow:"0 0 20px rgba(234,88,12,0.3)"}}>{s.n}</div>
              <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginTop:"2px"}}>{s.l.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── LIVE CLOCK (members see this on home) ──────────────── */}
      <div style={{borderTop:"1px solid var(--b1)",borderBottom:"1px solid var(--b1)",padding:"32px 0",marginBottom:"64px"}}>
        <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".35em",textAlign:"center",marginBottom:"20px"}}>LIVE MARKET CLOCK</div>
        <KillzoneCountdown/>
      </div>

      {/* ── PROBLEM / AGITATION ───────────────────────────────── */}
      <div style={{marginBottom:"64px"}}>
        <div style={{textAlign:"center",marginBottom:"36px"}}>
          <div className="mono" style={{fontSize:"10px",color:"var(--red)",letterSpacing:".35em",marginBottom:"10px"}}>THE PROBLEM</div>
          <div className="disp" style={{fontSize:"clamp(26px,5vw,44px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1}}>WHY MOST TRADERS<br/>NEVER MAKE MONEY</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,420px),1fr))",gap:"14px"}}>
          {[
            {icon:<AlertTriangle size={18}/>, title:"Trading random hours",   body:"Opening charts at 8PM for no reason. No killzone structure. Paying spread to trade noise. Every candle looks like a setup.", c:"#F87171"},
            {icon:<AlertTriangle size={18}/>, title:"No directional bias",    body:"Entering longs and shorts on the same instrument in the same session. No HTF analysis. Reacting to price instead of reading it.", c:"#F87171"},
            {icon:<AlertTriangle size={18}/>, title:"Chasing breakouts",      body:"Buying the breakout of 'resistance' right as institutions are selling into those buy orders. The Judas Swing traps you every time.", c:"#F87171"},
            {icon:<AlertTriangle size={18}/>, title:"Moving stop losses",     body:"Giving trades 'more room' and turning a 1% loss into a 6% loss. One bad habit compounds into an account wipeout.", c:"#F87171"},
            {icon:<AlertTriangle size={18}/>, title:"No consistent model",    body:"Switching strategies every two weeks. A new indicator, a new YouTube guru. No edge because no consistency.", c:"#F87171"},
            {icon:<AlertTriangle size={18}/>, title:"Scattered education",    body:"Thousands of hours of free content with no structure. Knowing 40 concepts but not knowing how they connect.", c:"#F87171"},
          ].map((item,i)=>(
            <div key={i} className="card" style={{padding:"18px 20px",borderColor:"rgba(248,113,113,0.15)",animation:`floatIn .35s ${i*.05}s ease both`}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,rgba(248,113,113,0.6),transparent)",borderRadius:"12px 12px 0 0"}}/>
              <div style={{display:"flex",gap:"10px",alignItems:"flex-start"}}>
                <div style={{color:"#F87171",flexShrink:0,marginTop:"1px"}}>{item.icon}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:"13px",color:"#F87171",marginBottom:"6px"}}>{item.title}</div>
                  <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.6"}}>{item.body}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SOLUTION ──────────────────────────────────────────── */}
      <div style={{marginBottom:"64px",position:"relative"}}>
        {/* Section label + headline */}
        <div style={{textAlign:"center",marginBottom:"40px"}}>
          <div className="mono" style={{fontSize:"10px",color:"var(--gold)",letterSpacing:".35em",marginBottom:"12px"}}>THE SOLUTION</div>
          <div className="disp" style={{fontSize:"clamp(26px,5vw,48px)",letterSpacing:".05em",color:"var(--text)",lineHeight:.95,marginBottom:"16px"}}>
            ONE PLATFORM.<br/>
            <span style={{background:"linear-gradient(135deg,#EA580C,#FB923C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>ZERO NOISE.</span>
          </div>
          <div style={{fontSize:"14px",color:"var(--mid)",maxWidth:"480px",margin:"0 auto",lineHeight:"1.7"}}>
            Everything scattered across 800 YouTube videos — condensed into one structured system built for execution.
          </div>
        </div>

        {/* Three pillars */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,420px),1fr))",gap:"14px",marginBottom:"32px"}}>
          {[
            {
              icon:<BookOpen size={22}/>,
              accent:"#EA580C",
              tag:"PILLAR ONE",
              headline:"STRUCTURED INTELLIGENCE",
              sub:"A course built like a system, not a playlist.",
              points:[
                "5 progressive levels — Foundations to Live Execution",
                "17 lessons with quizzes that lock in every concept",
                "You cannot proceed without understanding the previous level",
                "No more watching hours of content and retaining nothing",
              ],
              verdict:"You will understand ICT. Not just recognise it.",
            },
            {
              icon:<TrendingUp size={22}/>,
              accent:"#38BDF8",
              tag:"PILLAR TWO",
              headline:"INSTITUTIONAL DAILY EDGE",
              sub:"Know the direction before the session opens.",
              points:[
                "HTF bias posted every morning before London opens",
                "Draw on Liquidity identified — you know the target",
                "ICT model called in advance, not explained after the move",
                "Stop reacting to price. Start anticipating it.",
              ],
              verdict:"Read the market the way institutions do.",
            },
            {
              icon:<Zap size={22}/>,
              accent:"#00E87A",
              tag:"PILLAR THREE",
              headline:"PRECISION EXECUTION TOOLS",
              sub:"Every tool calibrated to the ICT ruleset.",
              points:[
                "Live session clock — know exactly when to be ready",
                "Silver Bullet countdown — seconds until the window opens",
                "Position size calculator built around 1–2% risk rules",
                "Trade journal that tracks your edge over time",
              ],
              verdict:"Stop guessing lot sizes. Stop missing windows.",
            },
          ].map((pillar,i)=>(
            <div key={i} className="card" style={{padding:"26px 24px",borderColor:`${pillar.accent}22`,animation:`floatIn .4s ${i*.1}s ease both`,position:"relative",overflow:"hidden"}}>
              {/* Top accent bar */}
              <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${pillar.accent},${pillar.accent}44)`,borderRadius:"12px 12px 0 0"}}/>
              {/* BG glow */}
              <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 100% 0%,${pillar.accent}07,transparent 55%)`,pointerEvents:"none"}}/>

              {/* Icon + tag */}
              <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"18px",position:"relative"}}>
                <div style={{width:"42px",height:"42px",borderRadius:"12px",background:`${pillar.accent}10`,border:`1px solid ${pillar.accent}30`,display:"flex",alignItems:"center",justifyContent:"center",color:pillar.accent,flexShrink:0}}>
                  {pillar.icon}
                </div>
                <div>
                  <div className="mono" style={{fontSize:"8px",color:pillar.accent,letterSpacing:".25em",marginBottom:"2px"}}>{pillar.tag}</div>
                  <div className="disp" style={{fontSize:"clamp(16px,3vw,20px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1}}>{pillar.headline}</div>
                </div>
              </div>

              {/* Sub-headline */}
              <div style={{fontSize:"14px",color:"var(--muted)",fontStyle:"italic",lineHeight:"1.5",marginBottom:"18px",paddingBottom:"16px",borderBottom:`1px solid ${pillar.accent}18`,position:"relative"}}>
                "{pillar.sub}"
              </div>

              {/* Points */}
              <div style={{display:"grid",gap:"9px",marginBottom:"20px",position:"relative"}}>
                {pillar.points.map((pt,j)=>(
                  <div key={j} style={{display:"flex",alignItems:"flex-start",gap:"10px"}}>
                    <div style={{width:"18px",height:"18px",borderRadius:"5px",background:`${pillar.accent}12`,border:`1px solid ${pillar.accent}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                      <CheckCircle2 size={10} style={{color:pillar.accent}}/>
                    </div>
                    <span style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.55"}}>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Verdict */}
              <div style={{padding:"12px 14px",background:`${pillar.accent}08`,borderRadius:"8px",border:`1px solid ${pillar.accent}20`,position:"relative"}}>
                <div style={{display:"flex",alignItems:"center",gap:"7px"}}>
                  <div style={{width:"3px",height:"32px",background:`linear-gradient(to bottom,${pillar.accent},${pillar.accent}44)`,borderRadius:"2px",flexShrink:0}}/>
                  <span style={{fontSize:"12px",color:pillar.accent,fontWeight:700,lineHeight:"1.5"}}>{pillar.verdict}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom divider line */}
        <div style={{display:"flex",alignItems:"center",gap:"16px",marginBottom:"28px"}}>
          <div style={{flex:1,height:"1px",background:"linear-gradient(to right,transparent,var(--b2))"}}/>
          <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".3em",whiteSpace:"nowrap"}}>ONE METHODOLOGY · ONE EDGE · ONE PLATFORM</div>
          <div style={{flex:1,height:"1px",background:"linear-gradient(to left,transparent,var(--b2))"}}/>
        </div>

        {!isVault&&(
          <div style={{textAlign:"center"}}>
            <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"15px 36px",fontSize:"14px",display:"inline-flex",alignItems:"center",gap:"9px"}}>
              <Unlock size={15} strokeWidth={2.5}/> Get Full Access — KSH 5,000/mo
            </button>
            <div className="mono" style={{fontSize:"9px",color:"var(--dim)",marginTop:"10px",letterSpacing:".2em"}}>M-PESA · INSTANT ACCESS · CANCEL ANYTIME</div>
          </div>
        )}
      </div>

      {/* ── FEATURES GRID ─────────────────────────────────────── */}
      <div style={{marginBottom:"64px"}}>
        <div style={{textAlign:"center",marginBottom:"36px"}}>
          <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".35em",marginBottom:"10px"}}>WHAT'S INSIDE</div>
          <div className="disp" style={{fontSize:"clamp(24px,4vw,38px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1}}>EVERY TOOL<br/>A SERIOUS TRADER NEEDS</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:"12px"}}>
          {FEATURES.map((f,i)=>(
            <div key={i} className="card" onMouseEnter={()=>setHoveredFeature(i)} onMouseLeave={()=>setHoveredFeature(null)} style={{padding:"20px 22px",cursor:f.lock&&!isVault?"pointer":"default",borderColor:hoveredFeature===i?`${f.c}44`:"var(--b1)",boxShadow:hoveredFeature===i?`0 8px 32px rgba(0,0,0,0.4),0 0 0 1px ${f.c}18`:"",animation:`floatIn .35s ${i*.04}s ease both`,transition:"border-color .2s,box-shadow .2s,transform .2s"}} onClick={f.lock&&!isVault?onUpgrade:undefined}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(to right,${f.c},${f.c}44)`,borderRadius:"12px 12px 0 0",opacity:hoveredFeature===i?1:.3,transition:"opacity .2s"}}/>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"8px",marginBottom:"12px"}}>
                <div style={{width:"36px",height:"36px",borderRadius:"10px",background:`${f.c}10`,border:`1px solid ${f.c}28`,display:"flex",alignItems:"center",justifyContent:"center",color:f.c,flexShrink:0}}>{f.icon}</div>
                {f.lock&&!isVault
                  ?<div style={{display:"flex",alignItems:"center",gap:"4px",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"6px",padding:"3px 8px"}}>
                    <Lock size={9} style={{color:"var(--gold)"}}/>
                    <span className="mono" style={{fontSize:"8px",color:"var(--gold)",letterSpacing:".1em"}}>VAULT</span>
                  </div>
                  :<div style={{display:"flex",alignItems:"center",gap:"4px",background:"rgba(56,189,248,0.07)",border:"1px solid rgba(56,189,248,0.2)",borderRadius:"6px",padding:"3px 8px"}}>
                    <span className="mono" style={{fontSize:"8px",color:"#38BDF8",letterSpacing:".1em"}}>FREE</span>
                  </div>
                }
              </div>
              <div style={{fontWeight:700,fontSize:"14px",color:"var(--text)",marginBottom:"6px"}}>{f.title}</div>
              <div style={{fontSize:"12px",color:"var(--mid)",lineHeight:"1.6"}}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FREE vs VAULT COMPARISON ──────────────────────────── */}
      {!isVault&&(
        <div style={{marginBottom:"64px"}}>
          <div style={{textAlign:"center",marginBottom:"32px"}}>
            <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".35em",marginBottom:"10px"}}>PLANS</div>
            <div className="disp" style={{fontSize:"clamp(24px,4vw,36px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1}}>FREE vs VAULT MEMBER</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",maxWidth:"600px",margin:"0 auto"}}>
            {/* Free column */}
            <div className="card" style={{padding:"20px",borderColor:"rgba(56,189,248,0.2)"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"rgba(56,189,248,0.4)",borderRadius:"12px 12px 0 0"}}/>
              <div className="disp" style={{fontSize:"18px",color:"#38BDF8",letterSpacing:".08em",marginBottom:"4px"}}>FREE</div>
              <div className="mono" style={{fontSize:"10px",color:"var(--dim)",marginBottom:"16px"}}>KSH 0</div>
              <div style={{display:"grid",gap:"8px"}}>
                {COMPARISON.map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"12px",color:row.free?"var(--muted)":"var(--dim)",opacity:row.free?1:.5}}>
                    {row.free?<CheckCircle2 size={13} style={{color:"#00E87A",flexShrink:0}}/>:<div style={{width:"13px",height:"13px",borderRadius:"50%",border:"1px solid var(--b3)",flexShrink:0}}/>}
                    {row.label}
                  </div>
                ))}
              </div>
            </div>
            {/* Vault column */}
            <div className="card" style={{padding:"20px",borderColor:"rgba(234,88,12,0.4)",boxShadow:"0 0 0 1px rgba(234,88,12,0.1),0 8px 32px rgba(234,88,12,0.06)"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#EA580C,#FB923C)",borderRadius:"12px 12px 0 0"}}/>
              <div style={{position:"absolute",top:"14px",right:"14px"}}><span className="mono" style={{fontSize:"8px",color:"var(--gold)",background:"rgba(234,88,12,0.1)",border:"1px solid rgba(234,88,12,0.3)",borderRadius:"4px",padding:"2px 7px",letterSpacing:".1em"}}>POPULAR</span></div>
              <div className="disp" style={{fontSize:"18px",color:"var(--gold)",letterSpacing:".08em",marginBottom:"4px"}}>VAULT</div>
              <div className="mono" style={{fontSize:"10px",color:"var(--dim)",marginBottom:"16px"}}>KSH 5,000/mo</div>
              <div style={{display:"grid",gap:"8px"}}>
                {COMPARISON.map((row,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"12px",color:"var(--muted)"}}>
                    <CheckCircle2 size={13} style={{color:"#00E87A",flexShrink:0}}/>
                    {row.label}
                  </div>
                ))}
              </div>
              <button className="btn-upgrade" onClick={onUpgrade} style={{width:"100%",marginTop:"18px",padding:"12px",fontSize:"13px",display:"flex",alignItems:"center",justifyContent:"center",gap:"7px"}}>
                <Unlock size={13} strokeWidth={2.5}/> Unlock Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── WHY KSH 5,000 IS NOTHING ─────────────────────────── */}
      <div style={{marginBottom:"64px",padding:"36px 28px",background:"var(--s1)",borderRadius:"16px",border:"1px solid var(--b2)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,transparent,rgba(234,88,12,0.4),transparent)"}}/>
        <div style={{textAlign:"center",marginBottom:"28px"}}>
          <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".35em",marginBottom:"10px"}}>THE MATH</div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,34px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1}}>KSH 5,000/MONTH<br/>IS LESS THAN ONE<br/>WINNING TRADE</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:"12px"}}>
          {[
            {label:"Monthly membership",     val:"KSH 5,000",   c:"#F87171", sub:"What you pay"},
            {label:"XAUUSD 3:1 trade (1%)",  val:"KSH 6,000+",  c:"#00E87A", sub:"One winning trade at 1% risk on KES 200K account"},
            {label:"NAS100 Silver Bullet",    val:"KSH 9,000+",  c:"#EA580C", sub:"One Silver Bullet at 3:1 RR on same account"},
            {label:"Monthly target (2x/day)", val:"KSH 90,000+", c:"#38BDF8", sub:"2 trades/day × 22 trading days at 3:1"},
          ].map((m,i)=>(
            <div key={i} style={{padding:"16px 18px",background:`${m.c}07`,borderRadius:"10px",border:`1px solid ${m.c}22`}}>
              <div className="mono" style={{fontSize:"9px",color:m.c,letterSpacing:".15em",marginBottom:"6px"}}>{m.label.toUpperCase()}</div>
              <div className="disp" style={{fontSize:"clamp(18px,3.5vw,26px)",color:m.c,letterSpacing:".05em",marginBottom:"4px"}}>{m.val}</div>
              <div style={{fontSize:"11px",color:"var(--dim)",lineHeight:"1.5"}}>{m.sub}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop:"24px",textAlign:"center",fontSize:"14px",color:"var(--muted)",lineHeight:"1.7",maxWidth:"500px",margin:"24px auto 0"}}>
          One Silver Bullet trade per week at 3:1 RR pays for the membership twice over. This platform is an investment in your edge, not an expense.
        </div>
      </div>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <div style={{marginBottom:"64px"}}>
        <div style={{textAlign:"center",marginBottom:"32px"}}>
          <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".35em",marginBottom:"10px"}}>FAQ</div>
          <div className="disp" style={{fontSize:"clamp(24px,4vw,36px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.1}}>QUESTIONS<br/>ANSWERED</div>
        </div>
        <div style={{display:"grid",gap:"8px",maxWidth:"680px",margin:"0 auto"}}>
          {FAQS.map((faq,i)=>(
            <FAQItem key={i} q={faq.q} a={faq.a} delay={i*.04}/>
          ))}
        </div>
      </div>


      {/* ── DISCORD COMMUNITY ─────────────────────────────────── */}
      <DiscordSection onUpgrade={onUpgrade} isVault={isVault}/>

            {/* ── FINAL CTA ──────────────────────────────────────────── */}
      {!isVault&&(
        <div style={{marginBottom:"32px",padding:"48px 28px",background:"linear-gradient(135deg,rgba(234,88,12,0.07),rgba(251,146,60,0.04),rgba(244,114,182,0.05))",borderRadius:"20px",border:"1px solid rgba(234,88,12,0.2)",textAlign:"center",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#EA580C,#FB923C,#F472B6)",borderRadius:"20px 20px 0 0"}}/>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(234,88,12,0.06),transparent 60%)",pointerEvents:"none"}}/>
          <div className="disp" style={{fontSize:"clamp(28px,6vw,54px)",letterSpacing:".06em",background:"linear-gradient(135deg,#EA580C,#FB923C,#F472B6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 30px rgba(234,88,12,0.2))",lineHeight:.9,marginBottom:"16px"}}>READY TO TRADE<br/>WITH REAL EDGE?</div>
          <div style={{fontSize:"15px",color:"var(--muted)",lineHeight:"1.7",marginBottom:"28px",maxWidth:"440px",margin:"0 auto 28px"}}>
            Join 47 members already using BLAZEZONE to understand price at a professional level.
          </div>
          <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"17px 44px",fontSize:"16px",display:"inline-flex",alignItems:"center",gap:"10px",letterSpacing:".04em",boxShadow:"0 6px 32px rgba(234,88,12,0.3)"}}>
            <Unlock size={17} strokeWidth={2.5}/> Unlock Vault — KSH 5,000/mo
          </button>
          <div style={{marginTop:"12px",display:"flex",gap:"16px",justifyContent:"center",flexWrap:"wrap"}}>
            {["M-PESA payment","Instant access","Cancel anytime","No contracts"].map((l,i)=>(
              <span key={i} style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:"var(--dim)"}}>
                <CheckCircle2 size={11} style={{color:"var(--gold)"}}/>{l}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── FAQ ACCORDION ITEM ───────────────────────────────────────────────────
function FAQItem({q,a,delay=0}){
  const [open,setOpen] = useState(false);
  return(
    <div className="card" onClick={()=>setOpen(!open)} style={{cursor:"pointer",borderColor:open?"rgba(234,88,12,0.25)":"var(--b1)",animation:`floatIn .35s ${delay}s ease both`,transition:"border-color .2s"}}>
      <div style={{padding:"16px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"}}>
        <div style={{fontWeight:600,fontSize:"14px",color:"var(--text)",lineHeight:"1.4"}}>{q}</div>
        <ChevronDown size={16} style={{color:"var(--mid)",flexShrink:0,transform:open?"rotate(180deg)":"none",transition:"transform .2s"}}/>
      </div>
      {open&&(
        <div style={{padding:"0 18px 16px",fontSize:"13px",color:"var(--muted)",lineHeight:"1.75",borderTop:"1px solid var(--b1)",paddingTop:"14px",animation:"slideDown .2s ease"}}>
          {a}
        </div>
      )}
    </div>
  );
}


// ─── DISCORD SECTION ─────────────────────────────────────────────────────
function DiscordSection({onUpgrade,isVault,hideHeader=false}){
  const [activeChannel,setActiveChannel] = useState(0);

  const CHANNELS = [
    {
      icon:<Hash size={14}/>, name:"welcome", locked:false, color:"#EA580C",
      desc:"Start here · Read before posting",
      messages:[
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"Pinned",avatar:"B",
         text:"Welcome to Blaze Zone 🔥 Before you do anything else, read this carefully.\n\nThis server exists for one purpose: to turn you into a consistently profitable ICT trader. Here's how it works:\n\n📌 DAILY BIAS is posted every morning before London open. Read it. Understand the HTF direction before your session starts. Do not trade without it.\n\n⚡ SILVER BULLET WINDOWS are 5PM–6PM, 9PM–10PM, and 3AM–4AM EAT. These are your 3 high-probability windows. Trade nothing outside them until you are consistently profitable.\n\n📊 #trade-results is your accountability channel. Post every trade — wins AND losses. No progress without honesty.\n\n❓ #ict-questions is for methodology questions only. No chart spam. Ask clearly and you'll get a clear answer.\n\n🎙️ London Open Live runs 9AM–12PM EAT. Be there. It's where the real education happens in real time.\n\nRules: No signals. No indicators. No retail nonsense. ICT methodology only. Respect every member. Respect the process.",pinned:true},
      ]
    },
    {
      icon:<Hash size={14}/>, name:"announcements", locked:false, color:"#38BDF8",
      desc:"Daily bias, setup alerts, and session updates",
      messages:[
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"8:47 AM",avatar:"B",
         text:"🟡 XAUUSD BIAS — BULLISH. 4H OB holding at 2641. Targeting PDH 2668. London open: watch for SSL sweep first, then look for 1M MSS and FVG entry. Do not rush. Let the sweep happen.",pinned:true},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"3:12 PM",avatar:"B",
         text:"⚡ SB WINDOW 1 OPEN — 5PM–6PM EAT. London high at 2658 is the sweep target. Watch 1M for MSS after the sweep. Risk 0.5% max. Stay disciplined."},
      ]
    },
    {
      icon:<Hash size={14}/>, name:"daily-bias-chat", locked:true, color:"#A78BFA",
      desc:"Discuss the HTF analysis posted each session",
      messages:[
        {user:"K. Mutua",role:"MEMBER",color:"#A78BFA",time:"9:03 AM",avatar:"K",
         text:"Called it again. London swept the Asian low exactly like the bias said. Got in at 2643 targeting 2668. Running 1:1 already, moved to BE 🔥"},
        {user:"D. Ochieng",role:"MEMBER",color:"#A78BFA",time:"9:18 AM",avatar:"D",
         text:"Same entry. FVG at 2643.5 was clean. Stop below the sweep wick. This setup is becoming too consistent lol"},
        {user:"A. Wanjiku",role:"MEMBER",color:"#A78BFA",time:"9:31 AM",avatar:"A",
         text:"Hit TP1 at 2:1, moved stop to BE. Letting the runner go to 2668 DOL 📈"},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"9:45 AM",avatar:"B",
         text:"Good discipline all round. This is exactly the process. Bias first, wait for the sweep, enter on MSS. Every single day."},
      ]
    },
    {
      icon:<Hash size={14}/>, name:"trade-results", locked:true, color:"#00E87A",
      desc:"Log your wins and losses — accountability channel",
      messages:[
        {user:"B. Otieno",role:"MEMBER",color:"#A78BFA",time:"7:22 PM",avatar:"B",
         text:"NAS100 SB Window 1 ✅\nSwept London high at 19,842. MSS on 1M. FVG entry 19,838. TP at 19,780. 3.2:1 RR. Third green SB this week. Consistency is building."},
        {user:"K. Mutua",role:"MEMBER",color:"#A78BFA",time:"7:45 PM",avatar:"K",
         text:"XAUUSD loss today ❌ Entered too early before the full sweep completed. Took 1% L. Lesson relearned: wait for the full wick beyond the level before triggering entry."},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"8:01 PM",avatar:"B",
         text:"@K. Mutua That self-awareness is the whole game. Most traders repeat the same mistake 50 times and blame the market. You logged it, named it, and you won't do it again. Back at it tomorrow 💪"},
      ]
    },
    {
      icon:<Hash size={14}/>, name:"silver-bullet", locked:true, color:"#FB923C",
      desc:"SB Window setups — post your entries and results",
      messages:[
        {user:"D. Ochieng",role:"MEMBER",color:"#A78BFA",time:"5:34 PM",avatar:"D",
         text:"SB1 XAUUSD ✅ — 5:28PM sweep of the London high. MSS printed on 1M at 5:31. FVG entry 2654.2, TP 2648.0. 2.8:1. Clean."},
        {user:"A. Wanjiku",role:"MEMBER",color:"#A78BFA",time:"5:41 PM",avatar:"A",
         text:"Same window, different entry. Waited for the second touch of the FVG at 5:33. Got a better fill. 3.1:1. SB is becoming my most consistent session."},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"5:55 PM",avatar:"B",
         text:"SB Window 1 closed. 4 members posted entries, 3 green, 1 scratch. This is what patience looks like. Well done."},
      ]
    },
    {
      icon:<Hash size={14}/>, name:"ict-questions", locked:true, color:"#38BDF8",
      desc:"Ask Blazetradez anything about ICT methodology",
      messages:[
        {user:"A. Wanjiku",role:"MEMBER",color:"#A78BFA",time:"2:15 PM",avatar:"A",
         text:"Quick question — when an FVG forms during the Asian session, does it carry the same weight as one formed during London killzone?"},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"2:22 PM",avatar:"B",
         text:"Good question. Asian FVGs are valid zones but carry less institutional weight. Priority ranking: Killzone FVG > Asian session FVG > random time FVG. Use Asian FVGs as confluence with a killzone setup — never as a standalone entry signal."},
        {user:"A. Wanjiku",role:"MEMBER",color:"#A78BFA",time:"2:24 PM",avatar:"A",
         text:"That makes complete sense. So the killzone context is what gives the FVG its weight, not just the gap itself. Got it 🙏"},
        {user:"Blazetradez",role:"FOUNDER",color:"#EA580C",time:"2:26 PM",avatar:"B",
         text:"Exactly. The FVG is just the vehicle. The killzone context and the HTF bias are what load the gun. Never forget that."},
      ]
    },
  ];

  const ch = CHANNELS[activeChannel];
  const DISCORD_INVITE = "https://discord.gg/bf55KNbwV5";

  return(
    <div style={{marginBottom:"64px"}}>
      {/* Section header */}
      {!hideHeader&&(
      <div style={{textAlign:"center",marginBottom:"40px"}}>
        <div className="mono" style={{fontSize:"10px",color:"#5865F2",letterSpacing:".35em",marginBottom:"10px"}}>BLAZE ZONE COMMUNITY</div>
        <div className="disp" style={{fontSize:"clamp(26px,5vw,44px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1.05,marginBottom:"14px"}}>
          JOIN THE<br/>BLAZE ZONE
        </div>
        <div style={{fontSize:"15px",color:"var(--muted)",lineHeight:"1.7",maxWidth:"500px",margin:"0 auto"}}>
          Blaze Zone is Blazetradez's private ICT trading community. Live London open calls every morning, daily bias breakdowns, Silver Bullet setups in real-time, and direct access to ask anything about ICT methodology.
        </div>
      </div>
      )}

      {/* Main Discord mockup */}
      <div style={{borderRadius:"16px",overflow:"hidden",border:"1px solid rgba(88,101,242,0.3)",boxShadow:"0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(88,101,242,0.1)",background:"#0D0D1C",position:"relative",animation:"fadeUp .5s ease both"}}>

        {/* Top bar */}
        <div style={{background:"rgba(88,101,242,0.12)",borderBottom:"1px solid rgba(88,101,242,0.2)",padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            {/* Discord-style logo */}
            <div style={{width:"32px",height:"32px",borderRadius:"50%",background:"linear-gradient(135deg,#5865F2,#7289DA)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,animation:"discordFloat 3s ease infinite"}}>
              <MessageCircle size={16} style={{color:"#fff"}}/>
            </div>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
                <div style={{fontWeight:700,fontSize:"14px",color:"var(--text)"}}>Blaze Zone</div>
                <div style={{display:"inline-flex",alignItems:"center",gap:"3px",background:"rgba(88,101,242,0.15)",border:"1px solid rgba(88,101,242,0.3)",borderRadius:"4px",padding:"1px 5px"}}>
                  <Shield size={8} style={{color:"#5865F2"}}/>
                  <span className="mono" style={{fontSize:"7px",color:"#5865F2",letterSpacing:".08em"}}>VERIFIED</span>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:"6px",marginTop:"2px"}}>
                <div style={{width:"7px",height:"7px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 6px #00E87A",animation:"dotBreath 2s ease infinite"}}/>
                <span className="mono" style={{fontSize:"9px",color:"#00E87A",letterSpacing:".1em"}}>47 MEMBERS ONLINE</span>
              </div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <Bell size={14} style={{color:"var(--mid)"}}/>
            <div style={{display:"flex",gap:"4px"}}>
              {[...Array(3)].map((_,i)=><div key={i} style={{width:"5px",height:"5px",borderRadius:"50%",background:"var(--b3)"}}/>)}
            </div>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"200px 1fr",minHeight:"540px"}}>

          {/* Sidebar */}
          <div style={{borderRight:"1px solid rgba(255,255,255,0.05)",background:"rgba(7,7,15,0.6)",padding:"12px 0",overflowY:"auto"}}>

            {/* Server header */}
            <div style={{padding:"10px 14px 16px",borderBottom:"1px solid rgba(255,255,255,0.05)",marginBottom:"10px"}}>
              <div style={{fontWeight:700,fontSize:"14px",color:"var(--text)",marginBottom:"3px"}}>Blaze Zone</div>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".1em"}}>ICT TRADING SERVER</div>
            </div>

            {/* Channel categories */}
            <div style={{padding:"0 8px"}}>

              {/* GENERAL — free for all */}
              <div style={{padding:"6px 8px",marginBottom:"6px"}}>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"7px"}}>GENERAL</div>
                {CHANNELS.slice(0,2).map((ch2,i)=>{
                  const isActive=activeChannel===i;
                  return(
                    <div key={i} className="discord-channel" onClick={()=>setActiveChannel(i)} style={{display:"flex",alignItems:"center",gap:"7px",padding:"6px 8px",borderRadius:"6px",background:isActive?"rgba(255,255,255,0.07)":"transparent",transition:"background .15s",marginBottom:"2px"}}>
                      <span style={{color:isActive?ch2.color:"var(--dim)",flexShrink:0}}>{ch2.icon}</span>
                      <span style={{fontSize:"12px",color:isActive?"var(--text)":"var(--mid)",fontWeight:isActive?600:400,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ch2.name}</span>
                      {i===0&&!isActive&&<div style={{width:"7px",height:"7px",borderRadius:"50%",background:"#EA580C",boxShadow:"0 0 4px #EA580C",flexShrink:0}}/>}
                    </div>
                  );
                })}
              </div>

              {/* MEMBERS — vault locked */}
              <div style={{padding:"6px 8px",marginBottom:"6px"}}>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"7px",display:"flex",alignItems:"center",gap:"4px"}}><Star size={9} fill="currentColor" strokeWidth={0}/>MEMBERS ONLY</div>
                {CHANNELS.slice(2).map((ch2,i)=>{
                  const idx=i+2;
                  const isActive=activeChannel===idx;
                  return(
                    <div key={i} className="discord-channel" onClick={()=>setActiveChannel(idx)} style={{display:"flex",alignItems:"center",gap:"7px",padding:"6px 8px",borderRadius:"6px",background:isActive?"rgba(255,255,255,0.07)":"transparent",transition:"background .15s",marginBottom:"2px"}}>
                      <span style={{color:isActive?ch2.color:"var(--dim)",flexShrink:0}}>{ch2.icon}</span>
                      <span style={{fontSize:"12px",color:isActive?"var(--text)":"var(--mid)",fontWeight:isActive?600:400,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ch2.name}</span>
                      {!isVault&&<Lock size={9} style={{color:"var(--dim)",flexShrink:0}}/>}
                    </div>
                  );
                })}
              </div>

              {/* VOICE CHANNELS */}
              <div style={{padding:"6px 8px"}}>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"7px"}}>VOICE CHANNELS</div>
                {[
                  {name:"london-open-live",members:6,color:"#A78BFA",initials:["K","D","A","B","E","F"]},
                  {name:"ny-am-session",members:0,color:"#00E87A",initials:[]},
                ].map((v,i)=>(
                  <div key={i} style={{padding:"5px 8px",borderRadius:"6px",marginBottom:"3px",opacity:v.members>0?1:0.5}}>
                    <div style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:v.members>0?"5px":"0"}}>
                      <Volume2 size={12} style={{color:v.members>0?v.color:"var(--dim)",flexShrink:0}}/>
                      <span style={{fontSize:"12px",color:v.members>0?"var(--text)":"var(--mid)",flex:1}}>{v.name}</span>
                      {v.members>0&&(
                        <div style={{display:"flex",alignItems:"center",gap:"3px"}}>
                          <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",animation:"dotBreath 2s infinite"}}/>
                          <span className="mono" style={{fontSize:"8px",color:"#00E87A"}}>{v.members}</span>
                        </div>
                      )}
                    </div>
                    {v.members>0&&(
                      <div style={{paddingLeft:"19px",display:"flex",gap:"3px",flexWrap:"wrap"}}>
                        {v.initials.slice(0,4).map((init,j)=>(
                          <div key={j} style={{width:"16px",height:"16px",borderRadius:"50%",background:`hsl(${j*50+200},55%,52%)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                            <span style={{fontSize:"8px",color:"#fff",fontWeight:700}}>{init}</span>
                          </div>
                        ))}
                        {v.members>4&&<span className="mono" style={{fontSize:"8px",color:"var(--dim)",lineHeight:"16px"}}>+{v.members-4}</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Member count footer */}
            <div style={{margin:"14px 8px 4px",padding:"10px 12px",borderRadius:"8px",background:"rgba(0,232,122,0.05)",border:"1px solid rgba(0,232,122,0.1)"}}>
              <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"3px"}}>
                <div style={{width:"7px",height:"7px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 6px #00E87A",animation:"dotBreath 2s infinite"}}/>
                <span className="mono" style={{fontSize:"8px",color:"#00E87A",letterSpacing:".1em"}}>47 ONLINE NOW</span>
              </div>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".06em"}}>112 TOTAL · MOST ACTIVE: 9AM–12PM EAT</div>
            </div>
          </div>

          {/* Chat area */}
          <div style={{display:"flex",flexDirection:"column",background:"var(--bg)"}}>

            {/* Channel header */}
            <div style={{padding:"12px 18px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",alignItems:"center",gap:"10px",flexShrink:0}}>
              <span style={{color:ch.color}}>{ch.icon}</span>
              <div>
                <div style={{fontWeight:700,fontSize:"13px",color:"var(--text)"}}>{ch.name}</div>
                <div style={{fontSize:"11px",color:"var(--mid)"}}>{ch.desc}</div>
              </div>
              {ch.locked&&!isVault&&(
                <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:"6px",background:"rgba(234,88,12,0.07)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"6px",padding:"4px 10px"}}>
                  <Lock size={10} style={{color:"var(--gold)"}}/>
                  <span className="mono" style={{fontSize:"8px",color:"var(--gold)",letterSpacing:".1em"}}>VAULT ONLY</span>
                </div>
              )}
            </div>

            {/* Messages */}
            <div style={{flex:1,overflowY:"auto",padding:"16px 18px",display:"flex",flexDirection:"column",gap:"16px",maxHeight:"360px",scrollbarWidth:"none"}}>
              {ch.messages.map((msg,i)=>(
                <div key={i} className="discord-msg" style={{display:"flex",gap:"10px",alignItems:"flex-start",animation:`msgSlide .3s ${i*.08}s ease both`,opacity:ch.locked&&!isVault?0.35:1,filter:ch.locked&&!isVault?"blur(2px)":"none",transition:"filter .2s,opacity .2s"}}>
                  {/* Avatar */}
                  <div style={{width:"36px",height:"36px",borderRadius:"50%",background:msg.isSystem?"rgba(167,139,250,0.15)":msg.role==="FOUNDER"?"linear-gradient(135deg,rgba(234,88,12,0.35),rgba(251,146,60,0.2))":"linear-gradient(135deg,rgba(167,139,250,0.2),rgba(88,101,242,0.12))",border:`1.5px solid ${msg.color}40`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"13px",fontWeight:800,color:msg.color,fontFamily:"'Inter',sans-serif"}}>
                    {msg.avatar}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"4px",flexWrap:"wrap"}}>
                      <span style={{fontWeight:700,fontSize:"13px",color:msg.isSystem?"#A78BFA":msg.role==="FOUNDER"?"#EA580C":"var(--text)"}}>{msg.user}</span>
                      {msg.role&&<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:"8px",color:msg.color,background:`${msg.color}12`,border:`1px solid ${msg.color}2A`,borderRadius:"4px",padding:"1px 6px",letterSpacing:".08em"}}>{msg.role}</span>}
                      <span className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>{msg.time}</span>
                      {msg.pinned&&<span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:"8px",color:"#EA580C",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"4px",padding:"1px 6px",letterSpacing:".08em",display:"inline-flex",alignItems:"center",gap:"3px"}}><Pin size={8}/>PINNED</span>}
                    </div>
                    <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7",whiteSpace:"pre-line"}}>{msg.text}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input area */}
            <div style={{padding:"12px 18px",borderTop:"1px solid rgba(255,255,255,0.05)",flexShrink:0}}>
              {ch.locked&&!isVault?(
                <div onClick={onUpgrade} style={{display:"flex",alignItems:"center",gap:"10px",background:"rgba(234,88,12,0.05)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"10px",padding:"11px 16px",cursor:"pointer",transition:"all .18s"}} onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(234,88,12,0.4)"} onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(234,88,12,0.2)"}>
                  <Lock size={13} style={{color:"var(--gold)",flexShrink:0}}/>
                  <span style={{fontSize:"13px",color:"var(--dim)",flex:1}}>Unlock Vault to join the conversation...</span>
                  <span className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".1em",flexShrink:0}}>UPGRADE →</span>
                </div>
              ):(
                <div style={{display:"flex",alignItems:"center",gap:"10px",background:"var(--s2)",border:"1px solid var(--b2)",borderRadius:"10px",padding:"11px 16px"}}>
                  <AtSign size={13} style={{color:"var(--mid)",flexShrink:0}}/>
                  <span style={{fontSize:"13px",color:"var(--dim)",flex:1}}>Message #{ch.name}</span>
                  <Send size={13} style={{color:"var(--dim)",flexShrink:0}}/>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Feature pills below mockup */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:"10px",marginTop:"20px"}}>
        {[
          {icon:<Radio size={15}/>,        title:"London Open Live",          desc:"Blazetradez in voice 9AM–12PM EAT calling setups in real time. Be there every morning.",              c:"#A78BFA"},
          {icon:<Hash size={15}/>,         title:"Daily Bias Chat",           desc:"Members discuss the HTF analysis every session. Accountability and live chart reading, together.",   c:"#38BDF8"},
          {icon:<TrendingUp size={15}/>,   title:"Silver Bullet Channel",     desc:"Dedicated SB channel for posting Window 1, 2, and 3 entries and results every day.",               c:"#FB923C"},
          {icon:<Users size={15}/>,        title:"Direct Access to Blazetradez",    desc:"Post your chart, ask your question in #ict-questions. Every question gets a clear answer.",            c:"#EA580C"},
        ].map((f,i)=>(
          <div key={i} className="card" style={{padding:"16px 18px",borderColor:`${f.c}18`,animation:`floatIn .35s ${i*.07}s ease both`}}>
            <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"8px"}}>
              <div style={{width:"28px",height:"28px",borderRadius:"8px",background:`${f.c}10`,border:`1px solid ${f.c}25`,display:"flex",alignItems:"center",justifyContent:"center",color:f.c,flexShrink:0}}>{f.icon}</div>
              <div style={{fontWeight:700,fontSize:"12px",color:"var(--text)"}}>{f.title}</div>
            </div>
            <div style={{fontSize:"12px",color:"var(--mid)",lineHeight:"1.6"}}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Join CTA */}
      {!isVault&&(
        <div style={{marginTop:"24px",padding:"24px 28px",background:"linear-gradient(135deg,rgba(88,101,242,0.07),rgba(88,101,242,0.03))",borderRadius:"14px",border:"1px solid rgba(88,101,242,0.22)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"20px",flexWrap:"wrap",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#5865F2,rgba(114,137,218,0.3))"}}/>
          <div>
            <div style={{fontWeight:700,fontSize:"15px",color:"var(--text)",marginBottom:"4px"}}>Ready to join Blaze Zone?</div>
            <div style={{fontSize:"13px",color:"var(--muted)"}}>Discord access is included with every membership. No extra cost.</div>
          </div>
          <button className="btn-upgrade" onClick={onUpgrade} style={{padding:"13px 28px",fontSize:"13px",display:"inline-flex",alignItems:"center",gap:"8px",whiteSpace:"nowrap",flexShrink:0}}>
            <MessageCircle size={14} strokeWidth={2.5}/> Join Blaze Zone — KSH 5,000/mo
          </button>
        </div>
      )}
      {isVault&&(
        <div style={{marginTop:"20px",textAlign:"center"}}>
          <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"
            style={{display:"inline-flex",alignItems:"center",gap:"10px",background:"#5865F2",borderRadius:"12px",padding:"15px 36px",color:"#fff",fontWeight:800,fontSize:"14px",textDecoration:"none",boxShadow:"0 4px 24px rgba(88,101,242,0.45)",transition:"all .2s",letterSpacing:".02em"}}
            onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(88,101,242,0.6)";}}
            onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 24px rgba(88,101,242,0.45)";}}>
            <MessageCircle size={16}/> Open Blaze Zone
          </a>
          <div className="mono" style={{fontSize:"9px",color:"var(--dim)",marginTop:"10px",letterSpacing:".18em"}}>ICT TRADING SERVER · EAST AFRICA</div>
        </div>
      )}
    </div>
  );
}


// ─── COMMUNITY TAB ───────────────────────────────────────────────────────
function CommunityTab({isVault,onUpgrade}){
  const DISCORD_URL="https://discord.gg/bf55KNbwV5";
  const [joined,setJoined]=useState(false);

  return(
    <div style={{maxWidth:"900px",margin:"0 auto"}}>

      {/* ── INVITE HERO CARD ── */}
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:"52px",animation:"fadeUp .5s ease both"}}>

        {/* "You're invited" label */}
        <div className="mono" style={{fontSize:"9px",color:"#5865F2",letterSpacing:".35em",marginBottom:"18px",display:"flex",alignItems:"center",gap:"8px"}}>
          <div style={{width:"28px",height:"1px",background:"rgba(88,101,242,0.4)"}}/>
          YOU'VE BEEN INVITED
          <div style={{width:"28px",height:"1px",background:"rgba(88,101,242,0.4)"}}/>
        </div>

        {/* Card */}
        <div style={{
          position:"relative",overflow:"hidden",
          background:"linear-gradient(145deg,rgba(13,13,28,0.98),rgba(9,9,18,0.99))",
          border:"1px solid rgba(88,101,242,0.35)",
          borderRadius:"20px",padding:"36px 40px 32px",
          boxShadow:"0 0 0 1px rgba(88,101,242,0.08),0 32px 80px rgba(88,101,242,0.14),0 0 60px rgba(88,101,242,0.05)",
          textAlign:"center",width:"100%",maxWidth:"380px",
          animation:"floatIn .5s .1s ease both",
        }}>
          {/* Top bar */}
          <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:"linear-gradient(to right,#5865F2,#7289DA,#5865F2)"}}/>
          {/* Glow */}
          <div style={{position:"absolute",top:"-40px",left:"50%",transform:"translateX(-50%)",width:"200px",height:"200px",borderRadius:"50%",background:"radial-gradient(circle,rgba(88,101,242,0.12),transparent 70%)",pointerEvents:"none"}}/>

          {/* Server icon */}
          <div style={{
            width:"80px",height:"80px",borderRadius:"28px",
            background:"linear-gradient(135deg,#5865F2,#7289DA)",
            display:"flex",alignItems:"center",justifyContent:"center",
            margin:"0 auto 18px",
            animation:"discordFloat 3s ease infinite",
            boxShadow:"0 8px 40px rgba(88,101,242,0.5)",
            position:"relative",
          }}>
            <svg viewBox="0 0 36 36" width="40" height="40">
              <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(234,88,12,0.35)" strokeWidth="1.2"/>
              <circle cx="18" cy="18" r="9" fill="none" stroke="rgba(234,88,12,0.22)" strokeWidth="1"/>
              <line x1="18" y1="4" x2="18" y2="18" stroke="#EA580C" strokeWidth="2" strokeLinecap="round"
                style={{transformOrigin:"18px 18px",animation:"radarSpin 4s linear infinite"}}/>
              <circle cx="18" cy="18" r="2.5" fill="#EA580C" opacity="0.95"/>
            </svg>
            {/* Online dot */}
            <div style={{position:"absolute",bottom:"-3px",right:"-3px",width:"20px",height:"20px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 8px #00E87A",border:"3px solid #09091A",animation:"dotBreath 2s infinite"}}/>
          </div>

          <div className="disp" style={{fontSize:"30px",color:"var(--text)",letterSpacing:".06em",marginBottom:"6px",lineHeight:1}}>BLAZE ZONE</div>
          <div style={{fontSize:"12px",color:"var(--mid)",marginBottom:"18px"}}>ICT Trading Community · East Africa</div>

          {/* Stats row */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"20px",marginBottom:"24px",padding:"12px 20px",background:"rgba(255,255,255,0.03)",borderRadius:"10px",border:"1px solid rgba(255,255,255,0.05)"}}>
            <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
              <div style={{width:"8px",height:"8px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 6px #00E87A",animation:"dotBreath 2s infinite"}}/>
              <span className="mono" style={{fontSize:"10px",color:"#00E87A",letterSpacing:".1em"}}>47 ONLINE</span>
            </div>
            <div style={{width:"1px",height:"16px",background:"rgba(255,255,255,0.07)"}}/>
            <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
              <div style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--b3)"}}/>
              <span className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".1em"}}>112 MEMBERS</span>
            </div>
          </div>

          {isVault?(
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"
              onClick={()=>setJoined(true)}
              style={{
                display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",
                background:joined?"#00E87A":"#5865F2",
                borderRadius:"12px",padding:"15px 32px",
                color:"#fff",fontWeight:800,fontSize:"14px",letterSpacing:".04em",
                textDecoration:"none",
                boxShadow:joined?"0 4px 24px rgba(0,232,122,0.45)":"0 4px 24px rgba(88,101,242,0.5)",
                transition:"all .2s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=joined?"0 8px 32px rgba(0,232,122,0.5)":"0 8px 32px rgba(88,101,242,0.6)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow=joined?"0 4px 24px rgba(0,232,122,0.45)":"0 4px 24px rgba(88,101,242,0.5)";}}>
              {joined?<CheckCircle2 size={16} strokeWidth={2.5}/>:<MessageCircle size={16}/>}
              {joined?"JOINED — OPEN SERVER":"JOIN SERVER"}
            </a>
          ):(
            <button onClick={onUpgrade} style={{
              display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",
              background:"linear-gradient(135deg,#EA580C,#FB923C)",
              borderRadius:"12px",padding:"15px 32px",
              color:"#07070F",fontWeight:800,fontSize:"14px",letterSpacing:".04em",
              border:"none",cursor:"pointer",width:"100%",
              boxShadow:"0 4px 24px rgba(234,88,12,0.4)",
              transition:"all .2s",
            }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(234,88,12,0.55)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 24px rgba(234,88,12,0.4)";}}>
              <Unlock size={16} strokeWidth={2.5}/>
              UPGRADE TO JOIN
            </button>
          )}

          {!isVault&&(
            <div style={{marginTop:"12px",fontSize:"11px",color:"var(--dim)",lineHeight:"1.5"}}>
              Included with every membership. No extra cost.
            </div>
          )}
        </div>

        <div className="mono" style={{fontSize:"8px",color:"var(--b3)",marginTop:"14px",letterSpacing:".3em"}}>DISCORD · ICT TRADING SERVER · EAST AFRICA</div>
      </div>

      {/* ── ACT 2: SERVER DESCRIPTION BANNER ── */}
      <div style={{marginBottom:"48px",borderRadius:"16px",background:"linear-gradient(145deg,rgba(13,13,28,0.9),rgba(9,9,18,0.95))",border:"1px solid rgba(88,101,242,0.2)",overflow:"hidden",animation:"fadeUp .5s .15s ease both"}}>
        <div style={{height:"2px",background:"linear-gradient(to right,#5865F2,rgba(114,137,218,0.2))"}}/>
        <div style={{padding:"28px 32px"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"16px",marginBottom:"22px",flexWrap:"wrap"}}>
            <div style={{flex:1,minWidth:"200px"}}>
              <div className="mono" style={{fontSize:"9px",color:"#5865F2",letterSpacing:".3em",marginBottom:"8px"}}>ABOUT THIS SERVER</div>
              <div style={{fontSize:"15px",color:"var(--text)",fontWeight:600,lineHeight:"1.6",marginBottom:"10px"}}>Blaze Zone is Blazetradez's private ICT trading server, built for serious traders in East Africa.</div>
              <div style={{fontSize:"13px",color:"var(--mid)",lineHeight:"1.75"}}>
                Every morning before London open, a full HTF bias is posted. Members trade the same killzone windows, log every result publicly, and ask questions that get real answers. No signals. No indicators. Pure ICT methodology — executed as a group.
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"8px",minWidth:"160px"}}>
              {[
                {label:"47 members online",   dot:"#00E87A"},
                {label:"112 total members",    dot:"var(--b3)"},
                {label:"Active since 2024",    dot:"#5865F2"},
                {label:"East Africa timezone", dot:"#FB923C"},
              ].map((s,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <div style={{width:"7px",height:"7px",borderRadius:"50%",background:s.dot,flexShrink:0}}/>
                  <span className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".06em"}}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,200px),1fr))",gap:"10px"}}>
            {[
              {icon:<Radio size={14}/>,       label:"London Open Live",     c:"#A78BFA"},
              {icon:<MessageCircle size={14}/>,label:"Daily Bias Chat",      c:"#5865F2"},
              {icon:<Zap size={14}/>,          label:"Silver Bullet Channel",c:"#FB923C"},
              {icon:<Users size={14}/>,        label:"Ask Blazetradez",      c:"var(--gold)"},
            ].map((f,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"9px",padding:"10px 14px",background:"rgba(255,255,255,0.03)",borderRadius:"8px",border:"1px solid rgba(255,255,255,0.05)"}}>
                <div style={{width:"26px",height:"26px",borderRadius:"7px",background:`${f.c}12`,border:`1px solid ${f.c}22`,display:"flex",alignItems:"center",justifyContent:"center",color:f.c,flexShrink:0}}>{f.icon}</div>
                <span style={{fontSize:"12px",fontWeight:600,color:"var(--text)"}}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ACT 3: LIVE CHANNEL PREVIEW ── */}
      <DiscordSection onUpgrade={onUpgrade} isVault={isVault} hideHeader/>
    </div>
  );
}

// ─── CONTEXTUAL PAYWALL CARD ─────────────────────────────────────────────
function PaywallCard({accentColor, icon, tag, headline, subline, features, onUpgrade}){
  return(
    <div style={{
      position:"relative",
      borderRadius:"20px",
      border:`1px solid ${accentColor}30`,
      overflow:"hidden",
      background:`linear-gradient(145deg, rgba(13,13,28,0.98) 0%, rgba(7,7,15,0.99) 100%)`,
      boxShadow:`0 0 0 1px ${accentColor}12, 0 32px 80px rgba(0,0,0,0.7)`,
      maxWidth:"480px",
      margin:"0 auto",
      animation:"paywall-enter .45s cubic-bezier(0.16,1,0.3,1) both",
    }}>
      {/* Top accent line */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right, transparent, ${accentColor}, ${accentColor}66, transparent)`}}/>

      {/* Soft glow behind content */}
      <div style={{position:"absolute",top:"-60px",left:"50%",transform:"translateX(-50%)",width:"260px",height:"260px",borderRadius:"50%",background:`radial-gradient(circle, ${accentColor}10 0%, transparent 70%)`,pointerEvents:"none"}}/>

      <div style={{padding:"clamp(20px,4vw,28px) clamp(18px,4vw,28px)",position:"relative"}}>

        {/* Icon */}
        <div style={{display:"flex",justifyContent:"center",marginBottom:"14px"}}>
          <div style={{
            width:"52px",height:"52px",borderRadius:"14px",
            background:`linear-gradient(135deg,${accentColor}18,${accentColor}06)`,
            border:`1px solid ${accentColor}35`,
            display:"flex",alignItems:"center",justifyContent:"center",
            animation:"icon-float 3s ease infinite",
            boxShadow:`0 6px 20px ${accentColor}14`,
          }}>
            {icon}
          </div>
        </div>

        {/* Tag */}
        <div style={{textAlign:"center",marginBottom:"6px"}}>
          <span style={{
            fontFamily:"'Share Tech Mono',monospace",fontSize:"9px",
            color:`${accentColor}99`,letterSpacing:".4em",
            padding:"3px 12px",borderRadius:"20px",
            background:`${accentColor}08`,
            border:`1px solid ${accentColor}18`,
          }}>{tag}</span>
        </div>

        {/* Headline */}
        <div style={{
          fontFamily:"'Bebas Neue',sans-serif",
          fontSize:"clamp(24px,5vw,36px)",
          letterSpacing:".06em",lineHeight:.95,
          color:"var(--text)",textAlign:"center",
          marginBottom:"10px",
        }}>{headline}</div>

        {/* Subline */}
        <div style={{
          fontSize:"13px",color:"var(--mid)",
          lineHeight:"1.65",textAlign:"center",
          marginBottom:"18px",maxWidth:"360px",margin:"0 auto 18px",
        }}>{subline}</div>

        {/* Feature pills */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"7px",marginBottom:"18px"}}>
          {features.map((f,i)=>(
            <div key={i} style={{
              display:"flex",alignItems:"center",gap:"9px",
              padding:"8px 10px",
              background:"rgba(255,255,255,0.03)",
              borderRadius:"10px",
              border:`1px solid ${f.c}18`,
              transition:"all .18s",
            }}>
              <div style={{
                width:"28px",height:"28px",borderRadius:"8px",flexShrink:0,
                background:`${f.c}10`,border:`1px solid ${f.c}25`,
                display:"flex",alignItems:"center",justifyContent:"center",color:f.c,
              }}>{f.icon}</div>
              <span style={{fontSize:"12px",color:"var(--muted)",fontWeight:500,lineHeight:"1.3"}}>{f.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          className="btn-upgrade"
          onClick={onUpgrade}
          style={{width:"100%",padding:"13px",fontSize:"13px",display:"flex",alignItems:"center",justifyContent:"center",gap:"9px",letterSpacing:".03em",borderRadius:"10px"}}
        >
          <Unlock size={16} strokeWidth={2.5}/> Unlock Vault — KSH 5,000/mo
        </button>

        {/* Trust line */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",marginTop:"10px",flexWrap:"wrap"}}>
          {["M-PESA","Instant Access","Cancel Anytime"].map((l,i)=>(
            <span key={i} style={{display:"flex",alignItems:"center",gap:"4px",fontSize:"11px",color:"var(--dim)"}}>
              <CheckCircle2 size={10} style={{color:`${accentColor}66`,flexShrink:0}}/>{l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── GHOST WRAPPER ────────────────────────────────────────────────────────
function GhostWrapper({children, accentColor, icon, tag, headline, subline, features, onUpgrade}){
  return(
    <div style={{position:"relative"}}>
      {/* Ghost — capped height, fades out quickly */}
      <div style={{
        filter:"blur(3px) saturate(0.2)",
        opacity:0.15,
        pointerEvents:"none",
        userSelect:"none",
        overflow:"hidden",
        maxHeight:"180px",
        maskImage:"linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:"linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
      }}>
        {children}
      </div>

      {/* Overlay fade */}
      <div style={{
        position:"absolute",top:0,left:0,right:0,bottom:0,
        background:"linear-gradient(to bottom, rgba(7,7,15,0) 0%, rgba(7,7,15,0.75) 50%, rgba(7,7,15,1) 100%)",
        pointerEvents:"none",
      }}/>

      {/* Paywall card — pulled up tight over the fade */}
      <div style={{position:"relative",zIndex:2,marginTop:"-40px"}}>
        <PaywallCard
          accentColor={accentColor}
          icon={icon}
          tag={tag}
          headline={headline}
          subline={subline}
          features={features}
          onUpgrade={onUpgrade}
        />
      </div>
    </div>
  );
}


// ─── ICT CHEAT SHEET ─────────────────────────────────────────────────────
const CHEAT_SECTIONS = [
  {
    title:"MARKET STRUCTURE",c:"#38BDF8",
    items:[
      {term:"HH / HL",def:"Higher High / Higher Low — bullish trend structure"},
      {term:"LH / LL",def:"Lower High / Lower Low — bearish trend structure"},
      {term:"CHoCH",def:"Change of Character — first break against prevailing trend"},
      {term:"MSS",def:"Market Structure Shift — CHoCH + displacement candle (entry trigger)"},
      {term:"BOS",def:"Break of Structure — continuation signal in trend direction"},
      {term:"DOL",def:"Draw on Liquidity — where price is algorithmically targeting today"},
    ]
  },
  {
    title:"PRICE CONCEPTS",c:"#EA580C",
    items:[
      {term:"FVG",def:"Fair Value Gap — 3-candle imbalance, price returns to fill it"},
      {term:"IFVG",def:"Inversion FVG — violated FVG that flips to opposite polarity"},
      {term:"OB",def:"Order Block — last opposing candle before a displacement move"},
      {term:"BB",def:"Breaker Block — violated OB acting as opposite S/R"},
      {term:"OTE",def:"Optimal Trade Entry — Fib 61.8%–79% retracement zone"},
      {term:"EQ",def:"Equilibrium — 50% midpoint of any range or FVG (fair value)"},
    ]
  },
  {
    title:"LIQUIDITY",c:"#F472B6",
    items:[
      {term:"BSL",def:"Buy-Side Liquidity — stops above swing highs / equal highs"},
      {term:"SSL",def:"Sell-Side Liquidity — stops below swing lows / equal lows"},
      {term:"EQH",def:"Equal Highs — stacked BSL, high probability sweep target"},
      {term:"EQL",def:"Equal Lows — stacked SSL, high probability sweep target"},
      {term:"PDH",def:"Previous Day High — primary BSL target for London/NY"},
      {term:"PDL",def:"Previous Day Low — primary SSL target for London/NY"},
    ]
  },
  {
    title:"SESSIONS & TIME",c:"#00E87A",
    items:[
      {term:"KZ",def:"Killzone — institutional trading window (London / NY AM only)"},
      {term:"SB",def:"Silver Bullet — 1-hour precision window (5–6PM, 9–10PM, 3–4AM EAT)"},
      {term:"PO3",def:"Power of Three — Accumulation → Manipulation → Distribution"},
      {term:"Judas Swing",def:"False opening move designed to trap retail before real direction"},
      {term:"Asia Range",def:"Overnight accumulation range — HIGH and LOW = liquidity targets"},
      {term:"NDOG",def:"New Day Opening Gap — gap between previous close and midnight open"},
    ]
  },
  {
    title:"PREMIUM / DISCOUNT",c:"#A78BFA",
    items:[
      {term:"Premium",def:"Above 50% of range — institutional selling zone"},
      {term:"Discount",def:"Below 50% of range — institutional buying zone"},
      {term:"IRL",def:"Internal Range Liquidity — FVGs/OBs inside a dealing range"},
      {term:"ERL",def:"External Range Liquidity — swing H/L outside the range (price target)"},
      {term:"PD Array",def:"Premium/Discount Array — ranked zones: OB > FVG > EQ > IFVG > BB"},
      {term:"Dealing Range",def:"Price range between two significant highs/lows, IRL→ERL always"},
    ]
  },
  {
    title:"ENTRY RULES",c:"#FB923C",
    items:[
      {term:"Entry Sequence",def:"Sweep → CHoCH → MSS → FVG → Limit order at 50%"},
      {term:"Stop Placement",def:"Beyond the sweep wick — not just behind the FVG entry"},
      {term:"TP1",def:"2:1 RR — take partial, move stop to breakeven"},
      {term:"TP2",def:"3:1 RR — full target or HTF Draw on Liquidity"},
      {term:"Risk Rule",def:"Maximum 1–2% account risk per trade, no exceptions"},
      {term:"Min RR",def:"Never enter below 2:1. Target 3:1. A+ setups give 5:1–12:1"},
    ]
  },
];

function CheatSheet(){
  const [copied,setCopied]=useState(false);
  const [searchTerm,setSearchTerm]=useState("");
  const [activeSection,setActiveSection]=useState(null);

  const allItems=CHEAT_SECTIONS.flatMap(s=>s.items.map(i=>({...i,section:s.title,c:s.c})));
  const filtered=searchTerm.trim()
    ?allItems.filter(i=>i.term.toLowerCase().includes(searchTerm.toLowerCase())||i.def.toLowerCase().includes(searchTerm.toLowerCase()))
    :null;

  return(
    <div style={{animation:"fadeUp .4s ease both"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",marginBottom:"24px",flexWrap:"wrap"}}>
        <div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,32px)",letterSpacing:".08em",color:"var(--gold)"}}>ICT CHEAT SHEET</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".2em",marginTop:"4px"}}>36 TERMS · 6 CATEGORIES · QUICK REFERENCE</div>
        </div>
        <div style={{display:"flex",gap:"8px",flexShrink:0}}>
          <button onClick={()=>{const text=CHEAT_SECTIONS.flatMap(s=>[`\n── ${s.title} ──`,...s.items.map(i=>`${i.term}: ${i.def}`)]).join("\n");navigator.clipboard?.writeText(text);setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{display:"flex",alignItems:"center",gap:"6px",background:copied?"rgba(0,232,122,0.1)":"rgba(255,255,255,0.04)",border:`1px solid ${copied?"rgba(0,232,122,0.4)":"var(--b2)"}`,borderRadius:"8px",padding:"8px 14px",color:copied?"#00E87A":"var(--mid)",cursor:"pointer",fontSize:"12px",fontWeight:600,transition:"all .2s",outline:"none"}}>
            {copied?<CheckCircle2 size={13}/>:<Copy size={13}/>}{copied?"Copied!":"Copy All"}
          </button>
        </div>
      </div>

      {/* Search */}
      <div style={{position:"relative",marginBottom:"20px"}}>
        <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Search any term or definition..." className="inp" style={{paddingLeft:"40px",borderRadius:"10px",fontSize:"14px"}}/>
        <Target size={15} style={{position:"absolute",left:"14px",top:"50%",transform:"translateY(-50%)",color:"var(--dim)",pointerEvents:"none"}}/>
        {searchTerm&&<button onClick={()=>setSearchTerm("")} style={{position:"absolute",right:"12px",top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"var(--dim)",cursor:"pointer",padding:"4px",display:"flex"}}><Minus size={13}/></button>}
      </div>

      {/* Search results */}
      {filtered&&(
        <div className="card" style={{padding:"16px 18px",marginBottom:"20px",borderColor:"rgba(234,88,12,0.2)"}}>
          <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"12px"}}>{filtered.length} RESULT{filtered.length!==1?"S":""} FOR "{searchTerm.toUpperCase()}"</div>
          {filtered.length===0
            ?<div style={{fontSize:"13px",color:"var(--dim)",textAlign:"center",padding:"16px"}}>No terms found</div>
            :<div style={{display:"grid",gap:"8px"}}>
              {filtered.map((item,i)=>(
                <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",padding:"10px 12px",background:"rgba(255,255,255,0.02)",borderRadius:"8px",border:`1px solid ${item.c}18`,animation:`floatIn .25s ${i*.04}s ease both`}}>
                  <div style={{minWidth:"90px",fontFamily:"'Share Tech Mono',monospace",fontSize:"11px",color:item.c,fontWeight:700,letterSpacing:".05em",paddingTop:"1px"}}>{item.term}</div>
                  <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.5"}}>{item.def}</div>
                  <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginLeft:"auto",flexShrink:0,paddingTop:"2px"}}>{item.section}</div>
                </div>
              ))}
            </div>
          }
        </div>
      )}

      {/* Category grid */}
      {!filtered&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,420px),1fr))",gap:"14px"}}>
          {CHEAT_SECTIONS.map((section,si)=>{
            const isOpen=activeSection===si;
            return(
              <div key={si} className="card cheat-card" style={{borderColor:isOpen?`${section.c}44`:"var(--b1)",animation:`floatIn .35s ${si*.05}s ease both`}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${section.c},${section.c}44)`,borderRadius:"12px 12px 0 0"}}/>
                {isOpen&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 0%,${section.c}07,transparent 55%)`,pointerEvents:"none",borderRadius:"12px"}}/>}
                {/* Section header */}
                <div onClick={()=>setActiveSection(isOpen?null:si)} style={{padding:"16px 18px",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"10px",position:"relative"}}>
                  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                    <div style={{width:"32px",height:"32px",borderRadius:"8px",background:`${section.c}12`,border:`1px solid ${section.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <BookText size={15} style={{color:section.c}}/>
                    </div>
                    <div>
                      <div className="disp" style={{fontSize:"16px",letterSpacing:".1em",color:section.c}}>{section.title}</div>
                      <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginTop:"1px"}}>{section.items.length} TERMS</div>
                    </div>
                  </div>
                  <ChevronRight size={14} style={{color:"var(--dim)",transform:isOpen?"rotate(90deg)":"none",transition:"transform .2s",flexShrink:0}}/>
                </div>
                {/* Always show first 2 as preview */}
                {!isOpen&&(
                  <div style={{padding:"0 18px 14px",display:"grid",gap:"6px"}}>
                    {section.items.slice(0,2).map((item,i)=>(
                      <div key={i} style={{display:"flex",gap:"10px",alignItems:"flex-start"}}>
                        <span className="mono" style={{fontSize:"10px",color:section.c,minWidth:"72px",fontWeight:700,letterSpacing:".03em",flexShrink:0}}>{item.term}</span>
                        <span style={{fontSize:"12px",color:"var(--dim)",lineHeight:"1.5"}}>{item.def.slice(0,55)}{item.def.length>55?"…":""}</span>
                      </div>
                    ))}
                    <div className="mono" style={{fontSize:"9px",color:"var(--dim)",marginTop:"2px",cursor:"pointer"}} onClick={()=>setActiveSection(si)}>+{section.items.length-2} more terms →</div>
                  </div>
                )}
                {/* Expanded — all items */}
                {isOpen&&(
                  <div style={{padding:"0 18px 16px",animation:"slideDown .2s ease",position:"relative"}}>
                    <div style={{display:"grid",gap:"0"}}>
                      {section.items.map((item,i)=>(
                        <div key={i} style={{display:"flex",gap:"12px",alignItems:"flex-start",padding:"9px 0",borderBottom:i<section.items.length-1?`1px solid ${section.c}10`:"none"}}>
                          <div style={{minWidth:"88px",fontFamily:"'Share Tech Mono',monospace",fontSize:"11px",color:section.c,fontWeight:700,letterSpacing:".04em",paddingTop:"1px",flexShrink:0}}>{item.term}</div>
                          <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.6"}}>{item.def}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Quick reference card at bottom */}
      <div className="card" style={{padding:"20px 22px",marginTop:"20px",borderColor:"rgba(234,88,12,0.15)",background:"linear-gradient(135deg,rgba(234,88,12,0.04),transparent)"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#EA580C,#FB923C,#F472B6)",borderRadius:"12px 12px 0 0"}}/>
        <div className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".3em",marginBottom:"14px",display:"flex",alignItems:"center",gap:"6px"}}><Zap size={11}/>THE ENTRY SEQUENCE — MEMORISE THIS</div>
        <div style={{display:"flex",gap:"0",alignItems:"center",flexWrap:"wrap"}}>
          {["MARK HTF BIAS","→","IDENTIFY DOL","→","FIND POI (OB/FVG)","→","WAIT FOR KILLZONE","→","SWEEP OCCURS","→","CHoCH → MSS","→","FVG ENTRY","→","MANAGE TRADE"].map((step,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center"}}>
              {step==="→"
                ?<span style={{color:"var(--dim)",fontSize:"12px",padding:"0 6px"}}>→</span>
                :<div style={{padding:"6px 10px",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"6px",fontSize:"11px",fontWeight:600,color:"var(--muted)",whiteSpace:"nowrap",margin:"3px 0"}}>{step}</div>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


// ─── SETUP OF THE DAY ────────────────────────────────────────────────────
function SetupOfTheDay({user,isAdmin}){
  const[sotd,setSotd]=useState(null);const[loading,setLoading]=useState(true);
  const[showForm,setShowForm]=useState(false);
  const INIT_SOTD={date:new Date().toISOString().split("T")[0],pair:"XAUUSD",setup:"London Open Sweep",grade:"A+",session:"London · 9AM–12PM EAT",entry:"",sl:"",tp:"",rr:"3:1",what_to_watch:"",reasoning:"",invalidation:""};
  const[form,setForm]=useState(INIT_SOTD);

  const loadSotd=async()=>{
    try{
      const{data,error}=await supabase.from('sotd').select('*').order('created_at',{ascending:false}).limit(1);
      if(error)throw error;
      if(data&&data.length>0)setSotd({...data[0].sotd_data,_dbId:data[0].id});else setSotd(null);
    }catch(e){console.error('[SOTD] fetch error:',e.message);}
    setLoading(false);
  };
  useEffect(()=>{
    loadSotd();
    const ch=supabase.channel('sotd_ch').on('postgres_changes',{event:'*',schema:'public',table:'sotd'},loadSotd).subscribe();
    return()=>supabase.removeChannel(ch);
  },[]);

  const post=async()=>{
    const sotd_data={...form,postedAt:new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})};
    try{await supabase.from('sotd').insert({sotd_data,posted_by:user?.id});}catch(e){console.error(e);}
    setShowForm(false);setForm(INIT_SOTD);
  };
  const clear=async()=>{
    if(sotd?._dbId){try{await supabase.from('sotd').delete().eq('id',sotd._dbId);}catch{}}
    setSotd(null);
  };

  const GRADE_C={"A+":"#00E87A","A":"#EA580C","B+":"#38BDF8","B":"#A78BFA"};
  const gc=GRADE_C[sotd?.grade||"A+"]||"#00E87A";

  return(
    <div>
      {/* Header */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",marginBottom:"20px",flexWrap:"wrap"}}>
        <div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,32px)",letterSpacing:".08em",color:"#00E87A"}}>SETUP OF THE DAY</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".2em",marginTop:"4px"}}>BLAZETRADEZ DAILY PICK · WATCH THIS CLOSELY</div>
        </div>
        <div style={{display:"flex",gap:"8px"}}>
          {isAdmin&&sotd&&<button onClick={clear} className="btn-ghost" style={{fontSize:"11px",padding:"8px 12px",display:"flex",alignItems:"center",gap:"5px"}}><Minus size={12}/>Clear</button>}
          {isAdmin&&<button onClick={()=>setShowForm(!showForm)} className={showForm?"btn-ghost":"btn-gr"} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"12px",padding:"9px 16px"}}>
            {showForm?<><Minus size={13}/>Cancel</>:<><Pin size={13}/>Pin Setup</>}
          </button>}
        </div>
      </div>

      {/* Post form */}
      {isAdmin&&showForm&&(
        <div className="card" style={{padding:"22px",marginBottom:"20px",borderColor:"rgba(0,232,122,0.2)",animation:"slideDown .25s ease"}}>
          <div style={{fontWeight:700,fontSize:"14px",color:"#00E87A",marginBottom:"16px",display:"flex",alignItems:"center",gap:"8px"}}><Pin size={15}/>Pin Today's Setup</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:"10px",marginBottom:"12px"}}>
            {[
              {l:"DATE",k:"date",t:"date"},
              {l:"PAIR",k:"pair",t:"sel",o:["XAUUSD","EURUSD","GBPUSD","NAS100","BTCUSDT","XAGUSD","US30"]},
              {l:"SETUP TYPE",k:"setup",t:"sel",o:["London Open Sweep","Silver Bullet","HTF OB + LTF FVG","Judas Swing","IFVG Retest","Breaker Block","OTE Entry"]},
              {l:"GRADE",k:"grade",t:"sel",o:["A+","A","B+","B"]},
              {l:"SESSION",k:"session",t:"sel",o:["London · 9AM–12PM EAT","NY AM · 3:30–7PM EAT","SB Window 1 · 5–6PM EAT","SB Window 2 · 9–10PM EAT"]},
              {l:"RR TARGET",k:"rr",t:"sel",o:["2:1","3:1","4:1","5:1","6:1+"]},
              {l:"ENTRY ZONE",k:"entry",t:"text",ph:"e.g. 2641–2645"},
              {l:"STOP LOSS",k:"sl",t:"text",ph:"e.g. below 2636"},
              {l:"TAKE PROFIT",k:"tp",t:"text",ph:"e.g. 2668 BSL"},
            ].map((f,i)=>(
              <div key={i}>
                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"5px"}}>{f.l}</div>
                {f.t==="sel"
                  ?<select value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} className="inp" style={{padding:"9px 10px",fontSize:"12px",borderRadius:"7px"}}>{f.o.map(o=><option key={o}>{o}</option>)}</select>
                  :<input type={f.t==="text"?"text":"date"} value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} placeholder={f.ph||""} className="inp" style={{padding:"9px 10px",fontSize:"12px",borderRadius:"7px"}}/>
                }
              </div>
            ))}
          </div>
          {[
            {l:"WHAT TO WATCH FOR",k:"what_to_watch",ph:"e.g. Wait for Asian low at 2640 to get swept at London open, then watch 1M for CHoCH..."},
            {l:"REASONING (HTF ANALYSIS)",k:"reasoning",ph:"e.g. 4H structure bullish, price in discount, OB holding at 2641. Daily DOL is PDH at 2668..."},
            {l:"INVALIDATION",k:"invalidation",ph:"e.g. If price closes below the 4H OB at 2636, setup is invalid — no trade."},
          ].map((f,i)=>(
            <div key={i} style={{marginBottom:"10px"}}>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"5px"}}>{f.l}</div>
              <textarea value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))} placeholder={f.ph} rows={2} className="inp" style={{resize:"vertical",borderRadius:"8px",lineHeight:1.6,fontSize:"13px"}}/>
            </div>
          ))}
          <button className="btn-gr" onClick={post} style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",padding:"13px",fontSize:"13px"}}>
            <Pin size={14}/> Pin This Setup
          </button>
        </div>
      )}

      {/* Display pinned setup */}
      {loading?<div className="mono" style={{color:"var(--dim)",textAlign:"center",padding:"32px",fontSize:"11px"}}>LOADING...</div>:
       !sotd?(
        <div className="card" style={{padding:"40px",textAlign:"center",borderStyle:"dashed"}}>
          <div style={{marginBottom:"12px",display:"flex",justifyContent:"center",opacity:.3}}><Target size={32} style={{color:"var(--mid)"}}/></div>
          <div style={{fontWeight:600,color:"var(--muted)",marginBottom:"5px"}}>No setup pinned yet</div>
          <div className="mono" style={{fontSize:"11px",color:"var(--dim)"}}>Pin today's A+ setup before London opens</div>
        </div>
       ):(
        <div style={{display:"grid",gridTemplateColumns:"1fr",gap:"14px"}}>
          {/* Main setup card */}
          <div className="card" style={{padding:"26px 28px",borderColor:`${gc}33`,animation:"sotdFloat 4s ease infinite",background:`linear-gradient(135deg,${gc}06,transparent)`}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:"4px",background:`linear-gradient(to right,${gc},${gc}66,transparent)`,borderRadius:"12px 12px 0 0"}}/>
            <div style={{position:"absolute",top:0,right:0,bottom:0,width:"200px",background:`radial-gradient(ellipse at 100% 50%,${gc}08,transparent 70%)`,pointerEvents:"none",borderRadius:"12px"}}/>

            {/* Header row */}
            <div style={{display:"flex",alignItems:"flex-start",gap:"14px",marginBottom:"20px",flexWrap:"wrap",position:"relative"}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"6px",flexWrap:"wrap"}}>
                  <div className="disp" style={{fontSize:"clamp(24px,5vw,36px)",color:gc,letterSpacing:".08em",textShadow:`0 0 24px ${gc}44`}}>{sotd.pair}</div>
                  <div style={{padding:"4px 12px",background:`${gc}15`,border:`1px solid ${gc}40`,borderRadius:"20px",fontFamily:"'Share Tech Mono',monospace",fontSize:"11px",color:gc,fontWeight:700,letterSpacing:".08em"}}>GRADE {sotd.grade}</div>
                </div>
                <div className="mono" style={{fontSize:"11px",color:`${gc}88`,letterSpacing:".1em"}}>{sotd.setup}</div>
              </div>
              <div style={{marginLeft:"auto",textAlign:"right"}}>
                <div className="mono" style={{fontSize:"9px",color:"var(--dim)",marginBottom:"4px"}}>{sotd.date} · {sotd.postedAt}</div>
                <div style={{display:"inline-flex",alignItems:"center",gap:"5px",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.2)",borderRadius:"8px",padding:"4px 10px"}}>
                  <Pin size={11} style={{color:"var(--gold)"}}/>
                  <span className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".1em"}}>BLAZETRADEZ PICK</span>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:"8px",marginBottom:"20px",paddingBottom:"20px",borderBottom:`1px solid ${gc}18`}}>
              {[
                {l:"SESSION",v:sotd.session.split("·")[0].trim(),c:gc},
                {l:"RR TARGET",v:sotd.rr,c:"#EA580C"},
                {l:"ENTRY ZONE",v:sotd.entry||"—",c:"#38BDF8"},
                {l:"STOP LOSS",v:sotd.sl||"—",c:"#F87171"},
                {l:"TAKE PROFIT",v:sotd.tp||"—",c:"#00E87A"},
              ].map((s,i)=>(
                <div key={i} style={{padding:"10px 12px",background:"rgba(255,255,255,0.03)",borderRadius:"8px",border:`1px solid ${s.c}15`}}>
                  <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".15em",marginBottom:"4px"}}>{s.l}</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"16px",color:s.c,letterSpacing:".06em",lineHeight:1.1}}>{s.v}</div>
                </div>
              ))}
            </div>

            {/* Analysis sections */}
            <div style={{display:"grid",gap:"12px",position:"relative"}}>
              {[
                {l:"WHAT TO WATCH FOR",v:sotd.what_to_watch,c:"#38BDF8",icon:<Target size={13}/>},
                {l:"HTF REASONING",v:sotd.reasoning,c:"#EA580C",icon:<TrendingUp size={13}/>},
                {l:"INVALIDATION",v:sotd.invalidation,c:"#F87171",icon:<AlertTriangle size={13}/>},
              ].filter(s=>s.v).map((s,i)=>(
                <div key={i} style={{padding:"14px 16px",background:"rgba(255,255,255,0.02)",borderRadius:"10px",border:`1px solid ${s.c}18`,borderLeft:`3px solid ${s.c}66`}}>
                  <div style={{display:"flex",alignItems:"center",gap:"6px",marginBottom:"7px",color:s.c}}>
                    {s.icon}
                    <div className="mono" style={{fontSize:"8px",letterSpacing:".25em",fontWeight:700}}>{s.l}</div>
                  </div>
                  <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>{s.v}</div>
                </div>
              ))}
              {sotd.chart_image&&(
                <div style={{marginTop:"16px",paddingTop:"16px",borderTop:"1px solid var(--b1)"}}>
                  <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em",marginBottom:"8px",display:"flex",alignItems:"center",gap:"6px"}}>
                    <Camera size={13} strokeWidth={1.8}/> CHART ANALYSIS
                  </div>
                  <img src={sotd.chart_image} alt="Chart analysis" style={{width:"100%",borderRadius:"8px",border:"1px solid var(--b1)",objectFit:"contain",background:"var(--s2)",display:"block",maxHeight:"520px"}}/>
                </div>
              )}
            </div>
          </div>
        </div>
       )
      }
    </div>
  );
}


// ─── MONTHLY PERFORMANCE TRACKER ─────────────────────────────────────────
function MonthlyTracker(){
  const[data,setData]=useState({});
  const[loading,setLoading]=useState(true);
  const[selYear,setSelYear]=useState(new Date().getFullYear());
  const[selMonth,setSelMonth]=useState(new Date().getMonth());
  const[editing,setEditing]=useState(null);
  const[entryVal,setEntryVal]=useState("");
  const[journalTrades,setJournalTrades]=useState([]);
  const[autoMode,setAutoMode]=useState(true);
  const[tick,setTick]=useState(0); // forces re-read on manual refresh
  const inputRef=useRef(null);
  const KEY=`v20_monthly_${selYear}_${selMonth}`;

  // Single effect — runs whenever KEY or tick changes
  // tick changes when user clicks refresh, KEY changes on month nav
  useEffect(()=>{
    let cancelled=false;
    (async()=>{
      setLoading(true);
      const [d,jt]=await Promise.all([
        store.getJSON(KEY),
        store.getJSON("v20_trades"),
      ]);
      if(!cancelled){
        setData(d||{});
        setJournalTrades(jt||[]);
        setLoading(false);
      }
    })();
    return()=>{cancelled=true;};
  },[KEY,tick]);

  // Journal-derived daily P&L for current month
  const journalDayPnl={};
  journalTrades.forEach(t=>{
    if(!t||!t.date)return;
    const td=new Date(t.date+"T12:00:00"); // noon to avoid timezone day shifts
    if(td.getFullYear()===selYear&&td.getMonth()===selMonth){
      const day=td.getDate();
      const pnl=typeof t.pnlPct==="number"?t.pnlPct:parseFloat(t.pnlPct)||0;
      journalDayPnl[String(day)]=(journalDayPnl[String(day)]||0)+pnl;
    }
  });

  // Effective data: manual > auto
  const DAYS_IN=new Date(selYear,selMonth+1,0).getDate();
  const effectiveData={};
  for(let d=1;d<=DAYS_IN;d++){
    const key=String(d);
    if(data[key]!==undefined)effectiveData[key]=data[key];
    else if(autoMode&&journalDayPnl[key]!==undefined)
      effectiveData[key]=Math.round(journalDayPnl[key]*100)/100;
  }

  const saveDay=async(day,val)=>{
    const pct=parseFloat(val);
    const updated={...data};
    if(isNaN(pct)||String(val).trim()===""){delete updated[String(day)];}
    else{updated[String(day)]=Math.round(pct*100)/100;}
    setData(updated);
    await store.set(KEY,JSON.stringify(updated));
  };

  const getDay=day=>{
    const v=effectiveData[String(day)];
    return(v!==undefined&&typeof v==="number"&&!isNaN(v))?v:undefined;
  };
  const isAutoDay=day=>autoMode&&
    journalDayPnl[String(day)]!==undefined&&
    data[String(day)]===undefined;

  const MONTHS=["January","February","March","April","May","June",
    "July","August","September","October","November","December"];
  const FIRST_DOW=new Date(selYear,selMonth,1).getDay();
  const days=Array.from({length:DAYS_IN},(_,i)=>i+1);

  const entries=Object.values(effectiveData).filter(v=>typeof v==="number"&&!isNaN(v));
  const wins=entries.filter(v=>v>0);
  const losses=entries.filter(v=>v<0);
  const totalPct=entries.reduce((a,v)=>a+v,0);
  const bestDay=wins.length?Math.max(...wins):0;
  const worstDay=losses.length?Math.min(...losses):0;
  const wr=entries.length?Math.round(wins.length/entries.length*100):0;
  const journalEntryCount=Object.keys(journalDayPnl).length;
  const safeFixed=n=>typeof n==="number"&&!isNaN(n)?n.toFixed(1):"0.0";

  const getCellColor=(pct,isAuto)=>{
    if(pct===undefined||pct===null||isNaN(pct))return null;
    const a=isAuto?.7:1;
    if(pct===0)return{bg:"rgba(234,88,12,0.12)",border:"rgba(234,88,12,0.35)",text:`rgba(234,88,12,${a})`};
    if(pct>0){const i=Math.min(pct/3,1);return{bg:`rgba(0,232,122,${.07+i*.2})`,border:`rgba(0,232,122,${.2+i*.4})`,text:`rgba(0,232,122,${a})`};}
    const i=Math.min(Math.abs(pct)/2,1);return{bg:`rgba(248,113,113,${.07+i*.2})`,border:`rgba(248,113,113,${.2+i*.4})`,text:`rgba(248,113,113,${a})`};
  };

  const prevM=()=>{if(selMonth===0){setSelYear(y=>y-1);setSelMonth(11);}else setSelMonth(m=>m-1);};
  const nextM=()=>{if(selMonth===11){setSelYear(y=>y+1);setSelMonth(0);}else setSelMonth(m=>m+1);};

  return(
    <div style={{animation:"fadeUp .4s ease both"}}>

      {/* ── HEADER ── */}
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"12px",marginBottom:"16px",flexWrap:"wrap"}}>
        <div>
          <div className="disp" style={{fontSize:"clamp(22px,4vw,32px)",letterSpacing:".08em",color:"#A78BFA"}}>MONTHLY TRACKER</div>
          <div className="mono" style={{fontSize:"10px",color:"var(--mid)",letterSpacing:".2em",marginTop:"4px"}}>CLICK ANY DAY · LOG % P&L · AUTO-SYNCS FROM JOURNAL</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
          {/* Refresh button */}
          <button onClick={()=>setTick(t=>t+1)} title="Sync from Journal" style={{width:"32px",height:"32px",borderRadius:"8px",border:"1px solid var(--b2)",background:"var(--s1)",color:"var(--mid)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none",transition:"all .2s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(0,232,122,0.4)";e.currentTarget.style.color="#00E87A";}} onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--b2)";e.currentTarget.style.color="var(--mid)";}}>
            <RefreshCw size={13}/>
          </button>
          <button onClick={prevM} style={{width:"32px",height:"32px",borderRadius:"8px",border:"1px solid var(--b2)",background:"var(--s1)",color:"var(--mid)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none"}}>
            <ChevronRight size={14} style={{transform:"rotate(180deg)"}}/>
          </button>
          <div className="disp" style={{fontSize:"18px",color:"var(--text)",letterSpacing:".06em",minWidth:"160px",textAlign:"center"}}>{MONTHS[selMonth]} {selYear}</div>
          <button onClick={nextM} style={{width:"32px",height:"32px",borderRadius:"8px",border:"1px solid var(--b2)",background:"var(--s1)",color:"var(--mid)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",outline:"none"}}>
            <ChevronRight size={14}/>
          </button>
        </div>
      </div>

      {/* ── AUTO-SYNC TOGGLE ── */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",background:autoMode?"rgba(0,232,122,0.05)":"rgba(255,255,255,0.02)",borderRadius:"12px",border:`1px solid ${autoMode?"rgba(0,232,122,0.2)":"var(--b2)"}`,marginBottom:"14px",transition:"all .25s"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <div style={{width:"32px",height:"32px",borderRadius:"9px",background:autoMode?"rgba(0,232,122,0.12)":"rgba(255,255,255,0.04)",border:`1px solid ${autoMode?"rgba(0,232,122,0.25)":"var(--b2)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Activity size={15} style={{color:autoMode?"#00E87A":"var(--dim)"}}/>
          </div>
          <div>
            <div style={{fontSize:"13px",fontWeight:700,color:autoMode?"#00E87A":"var(--muted)"}}>Auto-sync from Journal</div>
            <div className="mono" style={{fontSize:"9px",color:"var(--dim)",marginTop:"2px",letterSpacing:".1em"}}>
              {autoMode
                ?journalEntryCount>0
                  ?`${journalEntryCount} day${journalEntryCount!==1?"s":""} calculated this month — hit refresh after logging trades`
                  :"No journal trades this month yet"
                :"Manual mode — all values entered manually"}
            </div>
          </div>
        </div>
        {/* Toggle */}
        <div onClick={()=>setAutoMode(!autoMode)} style={{width:"44px",height:"24px",borderRadius:"12px",background:autoMode?"#00E87A":"var(--b2)",cursor:"pointer",position:"relative",transition:"background .2s",flexShrink:0,boxShadow:autoMode?"0 0 12px rgba(0,232,122,0.3)":"none"}}>
          <div style={{position:"absolute",top:"3px",left:autoMode?"23px":"3px",width:"18px",height:"18px",borderRadius:"50%",background:"#fff",transition:"left .2s",boxShadow:"0 1px 4px rgba(0,0,0,0.35)"}}/>
        </div>
      </div>

      {/* ── STATS ROW ── */}
      {entries.length>0&&(
        <div style={{display:"flex",gap:"6px",flexWrap:"wrap",marginBottom:"10px"}}>
          {[
            {l:"DAYS",     v:entries.length,                                       c:"#EA580C"},
            {l:"WIN RATE", v:`${wr}%`,                                             c:wr>=60?"#00E87A":wr>=50?"#EA580C":"#F87171"},
            {l:"GREEN",    v:wins.length,                                           c:"#00E87A"},
            {l:"RED",      v:losses.length,                                         c:"#F87171"},
            {l:"TOTAL P&L",v:`${totalPct>=0?"+":""}${safeFixed(totalPct)}%`,       c:totalPct>=0?"#00E87A":"#F87171"},
            {l:"BEST",     v:`+${safeFixed(bestDay)}%`,                             c:"#00E87A"},
            {l:"WORST",    v:`${safeFixed(worstDay)}%`,                             c:"#F87171"},
          ].map((s,i)=>(
            <div key={i} style={{flex:"1 1 auto",minWidth:"70px",padding:"8px 10px",background:"var(--s1)",border:`1px solid ${s.c}18`,borderRadius:"8px",textAlign:"center",animation:`countUp .35s ${i*.04}s ease both`}}>
              <div className="disp" style={{fontSize:"clamp(14px,2.5vw,20px)",color:s.c,letterSpacing:".04em",lineHeight:1}}>{s.v}</div>
              <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".12em",marginTop:"3px"}}>{s.l}</div>
            </div>
          ))}
        </div>
      )}

      {/* ── CALENDAR ── */}
      <div className="card" style={{padding:"12px 12px 10px",borderColor:"rgba(167,139,250,0.15)"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#A78BFA,#A78BFA44)",borderRadius:"12px 12px 0 0"}}/>

        {/* Day headers */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"3px",marginBottom:"4px"}}>
          {["S","M","T","W","T","F","S"].map((d,i)=>(
            <div key={i} className="mono" style={{fontSize:"8px",color:"var(--dim)",textAlign:"center",letterSpacing:".04em",padding:"2px 0"}}>{d}</div>
          ))}
        </div>

        {/* Cells */}
        {loading?(
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",padding:"20px",color:"var(--dim)"}}>
            <RefreshCw size={14} style={{animation:"spin 1s linear infinite"}}/><span className="mono" style={{fontSize:"10px"}}>LOADING...</span>
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"3px"}}>
            {Array.from({length:FIRST_DOW},(_,i)=><div key={`e${i}`}/>)}
            {days.map(day=>{
              const pct=getDay(day);
              const auto=isAutoDay(day);
              const col=getCellColor(pct,auto);
              const isToday=new Date().getDate()===day&&new Date().getMonth()===selMonth&&new Date().getFullYear()===selYear;
              const isEd=editing===day;
              // Intensity-based colors: deeper = bigger magnitude
              const mag=pct!==undefined?Math.abs(pct):0;
              const intensity=Math.min(mag/4,1); // saturates at 4%
              const getBg=()=>{
                if(isEd)return "rgba(167,139,250,0.12)";
                if(col){
                  if(pct>0)return `rgba(0,232,122,${0.06+intensity*0.28})`;
                  if(pct<0)return `rgba(248,113,113,${0.06+intensity*0.28})`;
                  return "rgba(234,88,12,0.1)";
                }
                return isToday?"rgba(234,88,12,0.04)":"rgba(255,255,255,0.01)";
              };
              const getBorder=()=>{
                if(isToday)return "2px solid rgba(234,88,12,0.7)";
                if(isEd)return "1px solid rgba(167,139,250,0.7)";
                if(col){
                  if(pct>0)return `1px solid rgba(0,232,122,${0.15+intensity*0.45})`;
                  if(pct<0)return `1px solid rgba(248,113,113,${0.15+intensity*0.45})`;
                  return "1px solid rgba(234,88,12,0.3)";
                }
                return "1px solid var(--b1)";
              };
              return(
                <div
                  key={day}
                  className="month-cell"
                  onClick={()=>{
                    if(!isEd){
                      setEditing(day);
                      setEntryVal(data[String(day)]!==undefined?String(data[String(day)]):"");
                      setTimeout(()=>inputRef.current?.focus(),50);
                    }
                  }}
                  style={{
                    height:"52px",borderRadius:"6px",
                    border:getBorder(),
                    background:getBg(),
                    display:"flex",flexDirection:"column",
                    cursor:"pointer",position:"relative",overflow:"hidden",
                    outline:auto&&!isEd?`1px dashed rgba(0,232,122,0.3)`:"none",
                    outlineOffset:"-2px",
                    transition:"border-color .15s,background .15s",
                    padding:"4px 5px 3px",
                  }}
                >
                  {/* Day number — top left */}
                  <div className="mono" style={{fontSize:"8px",color:isToday?"var(--gold)":col?col.text:"var(--dim)",fontWeight:isToday?700:400,lineHeight:1,flexShrink:0}}>
                    {day}
                  </div>
                  {/* P&L value — centered */}
                  {isEd?(
                    <input
                      ref={inputRef}
                      type="number"
                      value={entryVal}
                      onChange={e=>setEntryVal(e.target.value)}
                      onBlur={()=>{saveDay(day,entryVal);setEditing(null);}}
                      onKeyDown={e=>{
                        if(e.key==="Enter"){saveDay(day,entryVal);setEditing(null);}
                        if(e.key==="Escape")setEditing(null);
                      }}
                      placeholder="0"
                      step="0.1"
                      style={{flex:1,width:"100%",background:"transparent",border:"none",outline:"none",textAlign:"center",fontSize:"11px",color:"#A78BFA",fontFamily:"'Share Tech Mono',monospace",padding:"0",minWidth:0}}
                    />
                  ):pct!==undefined?(
                    <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <div className="mono" style={{fontSize:mag>=2?"13px":"11px",color:col?.text||"var(--mid)",fontWeight:700,lineHeight:1,letterSpacing:".02em"}}>
                        {pct>0?"+":""}{safeFixed(pct)}
                      </div>
                    </div>
                  ):<div style={{flex:1}}/>}
                  {/* Auto journal dot */}
                  {auto&&pct!==undefined&&<div style={{position:"absolute",top:"3px",right:"3px",width:"3px",height:"3px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 3px #00E87A"}}/>}
                </div>
              );
            })}
          </div>
        )}

        {/* Legend */}
        <div style={{display:"flex",gap:"10px",marginTop:"8px",paddingTop:"8px",borderTop:"1px solid var(--b1)",flexWrap:"wrap",alignItems:"center"}}>
          <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".08em"}}>TAP TO EDIT · ESC CANCEL</div>
          {/* Intensity scale */}
          <div style={{display:"flex",alignItems:"center",gap:"2px",marginLeft:"auto"}}>
            <span className="mono" style={{fontSize:"7px",color:"var(--dim)",marginRight:"4px"}}>LESS</span>
            {[0.08,0.14,0.22,0.3,0.38].map((a,i)=>(
              <div key={i} style={{width:"10px",height:"10px",borderRadius:"2px",background:`rgba(0,232,122,${a})`}}/>
            ))}
            <span className="mono" style={{fontSize:"7px",color:"var(--dim)",marginLeft:"4px",marginRight:"8px"}}>MORE</span>
            {[0.08,0.14,0.22,0.3,0.38].map((a,i)=>(
              <div key={i} style={{width:"10px",height:"10px",borderRadius:"2px",background:`rgba(248,113,113,${a})`}}/>
            ))}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"4px"}}>
            <div style={{width:"6px",height:"6px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 3px #00E87A"}}/>
            <span className="mono" style={{fontSize:"7px",color:"var(--dim)"}}>Auto</span>
          </div>
          <div style={{width:"12px",height:"12px",borderRadius:"3px",border:"2px solid rgba(234,88,12,0.7)",background:"rgba(234,88,12,0.04)"}}/>
          <span className="mono" style={{fontSize:"7px",color:"var(--dim)",marginLeft:"-6px"}}>Today</span>
          {journalEntryCount>0&&<span className="mono" style={{fontSize:"7px",color:"var(--dim)"}}>{journalEntryCount} auto</span>}
        </div>
      </div>
    </div>
  );
}

const TAB_ICONS=[LayoutDashboard,TrendingUp,BookOpen,Target,BarChart2,BookMarked,Calculator,Pin,BookText,CalendarRange,Shield,Users,CheckSquare];
const TABS=[{l:"HOME"},{l:"BIAS"},{l:"ICT BIBLE"},{l:"SETUPS"},{l:"PAIRS"},{l:"JOURNAL"},{l:"CALCS"},{l:"SETUP OTD"},{l:"CHEAT SHEET"},{l:"TRACKER"},{l:"ADMIN",adminOnly:true},{l:"COMMUNITY"},{l:"CONFLUENCE"}];

// ─── LIVE TICKER ──────────────────────────────────────────────────────────
const TICKER_SYMBOLS = [
  {sym:"XAUUSD", label:"XAU/USD",  type:"forex", id:"XAUUSD=X"},
  {sym:"XAGUSD", label:"XAG/USD",  type:"forex", id:"XAGUSD=X"},
  {sym:"NAS100", label:"NAS100",   type:"index", id:"NQ=F"},
  {sym:"SPX",    label:"S&P 500",  type:"index", id:"^GSPC"},
  {sym:"BTCUSD", label:"BTC/USD",  type:"crypto",id:"BTC-USD"},
  {sym:"ETHUSD", label:"ETH/USD",  type:"crypto",id:"ETH-USD"},
  {sym:"EURUSD", label:"EUR/USD",  type:"forex", id:"EURUSD=X"},
  {sym:"GBPUSD", label:"GBP/USD",  type:"forex", id:"GBPUSD=X"},
  {sym:"USDJPY", label:"USD/JPY",  type:"forex", id:"USDJPY=X"},
  {sym:"USDKES", label:"USD/KES",  type:"forex", id:"USDKES=X"},
  {sym:"DXY",    label:"DXY",      type:"index", id:"DX-Y.NYB"},
  {sym:"US10Y",  label:"US 10Y",   type:"bond",  id:"^TNX"},
];

const TYPE_C = {forex:"#EA580C", index:"#38BDF8", crypto:"#A78BFA", bond:"#FB923C"};

function LiveTicker(){
  const [prices, setPrices] = useState({});
  const [prevPrices, setPrevPrices] = useState({});
  const [lastFetch, setLastFetch] = useState(null);
  const [fetchErr, setFetchErr] = useState(false);

  const fetchPrices = async () => {
    // Use Yahoo Finance v8 API — public, no key needed
    const ids = TICKER_SYMBOLS.map(s=>s.id).join(",");
    try {
      const res = await fetch(
        `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${ids}&fields=regularMarketPrice,regularMarketChangePercent,regularMarketChange`,
        {headers:{"Accept":"application/json"}}
      );
      if(!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      const quotes = data?.quoteResponse?.result || [];
      const newPrices = {};
      quotes.forEach(q => {
        const match = TICKER_SYMBOLS.find(s => s.id === q.symbol);
        if(match){
          newPrices[match.sym] = {
            price: q.regularMarketPrice,
            change: q.regularMarketChange,
            changePct: q.regularMarketChangePercent,
          };
        }
      });
      if(Object.keys(newPrices).length > 0){
        setPrevPrices(prev => ({...prev,...prices}));
        setPrices(newPrices);
        setLastFetch(new Date());
        setFetchErr(false);
      }
    } catch(e){
      setFetchErr(true);
    }
  };

  useEffect(() => {
    fetchPrices();
    const id = setInterval(fetchPrices, 30000); // refresh every 30s
    return () => clearInterval(id);
  }, []);

  // Format price based on instrument
  const fmtPrice = (sym, price) => {
    if(!price && price !== 0) return "—";
    if(sym==="BTCUSD") return `$${price.toLocaleString("en-US",{maximumFractionDigits:0})}`;
    if(sym==="ETHUSD") return `$${price.toLocaleString("en-US",{maximumFractionDigits:2})}`;
    if(sym==="NAS100"||sym==="SPX") return price.toLocaleString("en-US",{maximumFractionDigits:2});
    if(sym==="USDJPY") return price.toFixed(3);
    if(sym==="USDKES") return price.toFixed(2);
    if(sym==="US10Y") return `${price.toFixed(3)}%`;
    if(sym==="DXY") return price.toFixed(3);
    if(sym==="XAUUSD"||sym==="XAGUSD") return price.toFixed(2);
    return price.toFixed(4);
  };

  // Fallback static data when API not available
  const FALLBACK = {
    XAUUSD:{price:2662.40,changePct:0.42},XAGUSD:{price:31.18,changePct:0.85},
    NAS100:{price:21340,changePct:0.62},SPX:{price:5890,changePct:0.38},
    BTCUSD:{price:104200,changePct:1.24},ETHUSD:{price:3840,changePct:2.1},
    EURUSD:{price:1.0842,changePct:-0.12},GBPUSD:{price:1.2634,changePct:0.08},
    USDJPY:{price:149.82,changePct:-0.22},USDKES:{price:129.50,changePct:0.05},
    DXY:{price:104.21,changePct:-0.18},US10Y:{price:4.312,changePct:0.02},
  };

  const items = TICKER_SYMBOLS.map(s => {
    const d = prices[s.sym] || FALLBACK[s.sym];
    const prev = prevPrices[s.sym];
    const up = d?.changePct >= 0;
    const flash = prev && prices[s.sym] && prev.price !== prices[s.sym].price;
    return {
      ...s,
      price: fmtPrice(s.sym, d?.price),
      changePct: d?.changePct != null ? d.changePct.toFixed(2) : null,
      up,
      flash,
      live: !!prices[s.sym],
    };
  });

  const renderItem = (item, i) => (
    <span key={`${item.sym}-${i}`} style={{
      display:"inline-flex",alignItems:"center",gap:"7px",
      padding:"0 20px",borderRight:"1px solid rgba(255,255,255,0.05)",
      animation: item.flash?"digitFlip .3s ease":"none",
    }}>
      {/* Label */}
      <span style={{
        fontFamily:"'Share Tech Mono',monospace",fontSize:"10px",
        color:TYPE_C[item.type]||"var(--gold)",letterSpacing:".1em",fontWeight:600,
      }}>{item.label}</span>
      {/* Price */}
      <span style={{
        fontFamily:"'Share Tech Mono',monospace",fontSize:"10px",
        color:"var(--text)",letterSpacing:".05em",
      }}>{item.price}</span>
      {/* Change */}
      {item.changePct != null && (
        <span style={{
          fontFamily:"'Share Tech Mono',monospace",fontSize:"9px",
          color:item.up?"#00E87A":"#F87171",
          display:"flex",alignItems:"center",gap:"2px",
        }}>
          {item.up?"▲":"▼"}{Math.abs(item.changePct)}%
        </span>
      )}
      {/* Live dot */}
      {item.live && (
        <span style={{width:"4px",height:"4px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 5px #00E87A",flexShrink:0}}/>
      )}
    </span>
  );

  return(
    <div style={{overflow:"hidden",background:"rgba(7,7,15,0.97)",borderBottom:"1px solid var(--b1)",padding:"0",backdropFilter:"blur(12px)",position:"relative",zIndex:10,height:"36px",display:"flex",alignItems:"center"}}>
      {/* Left fade */}
      <div style={{position:"absolute",left:0,top:0,bottom:0,width:"60px",background:"linear-gradient(to right,rgba(7,7,15,0.97),transparent)",zIndex:2,pointerEvents:"none"}}/>
      {/* Right fade */}
      <div style={{position:"absolute",right:0,top:0,bottom:0,width:"60px",background:"linear-gradient(to left,rgba(7,7,15,0.97),transparent)",zIndex:2,pointerEvents:"none"}}/>
      {/* Status dot far left */}
      <div style={{position:"absolute",left:"12px",zIndex:3,display:"flex",alignItems:"center",gap:"4px",flexShrink:0}}>
        <div style={{width:"5px",height:"5px",borderRadius:"50%",background:fetchErr?"#F87171":Object.keys(prices).length>0?"#00E87A":"#EA580C",boxShadow:`0 0 6px ${fetchErr?"#F87171":Object.keys(prices).length>0?"#00E87A":"#EA580C"}`,animation:"dotBreath 2s infinite"}}/>
      </div>
      {/* Scrolling content */}
      <div style={{display:"flex",whiteSpace:"nowrap",animation:"ticker 60s linear infinite",paddingLeft:"32px"}}>
        {[...items,...items].map((item,i) => renderItem(item, i))}
      </div>
    </div>
  );
}


function SectionHead({title,sub,c,compact=false}){
  return(
    <div style={{marginBottom:compact?"12px":"28px"}}>
      <div className="disp" style={{fontSize:compact?"clamp(20px,4vw,28px)":"clamp(24px,5vw,38px)",letterSpacing:".08em",color:c,textShadow:`0 0 24px ${c}22`}}>{title}</div>
      <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginTop:"4px",letterSpacing:".2em"}}>{sub}</div>
    </div>
  );
}

// ─── EAT CLOCK (top bar) ─────────────────────────────────────────────────────
function EATClock(){
  const now=useClock();
  const eat=eatHMS(now);
  return(
    <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
      <div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 5px #00E87A",animation:"dotBreath 2s infinite",flexShrink:0}}/>
      <span className="mono" style={{fontSize:"10px",color:"var(--text)",letterSpacing:".1em"}}>{p2(eat.h)}:{p2(eat.m)}:{p2(eat.s)}</span>
      <span className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".1em"}}>EAT</span>
    </div>
  );
}

// ─── SIDEBAR NAV STRUCTURE ───────────────────────────────────────────────────
const NAV_SECTIONS=[
  {label:"OVERVIEW",items:[
    {idx:0,label:"Home",       Icon:LayoutDashboard},
    {idx:1,label:"Daily Bias", Icon:TrendingUp,   dot:"green"},
    {idx:7,label:"Setup OTD",  Icon:Pin,          dot:"gold"},
  ]},
  {label:"EDUCATION",items:[
    {idx:2,label:"ICT Bible",  Icon:BookOpen},
    {idx:3,label:"Setups",     Icon:Target},
    {idx:4,label:"Pairs",      Icon:Globe},
    {idx:8,label:"Cheat Sheet",Icon:BookText},
  ]},
  {label:"TRADING TOOLS",items:[
    {idx:5, label:"Journal",    Icon:BookMarked},
    {idx:6, label:"Calculators",Icon:Calculator},
    {idx:9, label:"Tracker",    Icon:CalendarRange},
    {idx:12,label:"Confluence", Icon:CheckSquare},
  ]},
  {label:"COMMUNITY",items:[
    {idx:11,label:"Discord",   Icon:MessageCircle, dot:"discord", href:"https://discord.gg/MFvUzxZws6"},
  ]},
];

// ─── SIDEBAR COMPONENT ───────────────────────────────────────────────────────
function Sidebar({tab,setTab,isVault,isAdmin,user,onLock,openUpgrade,hasBiasToday,hasSotd,collapsed,onToggle}){
  const C=collapsed; // shorthand
  const itemStyle=(active)=>({
    background:active?"rgba(234,88,12,0.08)":"none",
    borderLeftColor:active?"var(--gold)":"transparent",
    justifyContent:C?"center":"flex-start",
  });
  return(
    <div className={`sidebar-nav${C?" sb-collapsed":""}`} style={{width:C?'64px':'220px',transition:'width 250ms ease'}}>
      {/* Logo */}
      <div style={{padding:"16px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",alignItems:"center",justifyContent:C?"center":"flex-start",gap:"10px",minHeight:"60px"}}>
        <svg viewBox="0 0 36 36" width="28" height="28" style={{flexShrink:0}}>
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(234,88,12,0.12)" strokeWidth="1.2"/>
          <circle cx="18" cy="18" r="9" fill="none" stroke="rgba(234,88,12,0.2)" strokeWidth="1"/>
          <line x1="18" y1="4" x2="18" y2="18" stroke="#EA580C" strokeWidth="2" strokeLinecap="round"
            style={{transformOrigin:"18px 18px",animation:"radarSpin 4s linear infinite"}}/>
          <circle cx="18" cy="18" r="2.5" fill="#EA580C" opacity="0.8"/>
        </svg>
        {!C&&(
          <div style={{overflow:"hidden",whiteSpace:"nowrap"}}>
            <div className="disp" style={{fontSize:"16px",color:"var(--gold)",letterSpacing:".1em",lineHeight:1}}>BLAZE</div>
            <div className="disp" style={{fontSize:"16px",color:"var(--text)",letterSpacing:".1em",lineHeight:1}}>ZONE</div>
          </div>
        )}
      </div>

      {/* Nav sections */}
      <div style={{flex:1,overflowY:"auto",padding:"6px 0",scrollbarWidth:"none"}}>
        {NAV_SECTIONS.map((section,si)=>(
          <div key={si}>
            {!C&&<div className="sb-section">{section.label}</div>}
            {C&&si>0&&<div style={{height:"1px",background:"rgba(255,255,255,0.04)",margin:"4px 10px"}}/>}
            {section.items.map(item=>{
              const active=tab===item.idx;
              if(item.href) return(
                <a key={item.idx} href={item.href} target="_blank" rel="noopener noreferrer"
                  className="sidebar-item"
                  style={{...itemStyle(false),textDecoration:"none"}}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(88,101,242,0.08)";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="none";}}>
                  <div className="sb-icon" style={{color:"#7289DA"}}><item.Icon size={15} strokeWidth={1.8}/></div>
                  {!C&&<span className="sb-label" style={{color:"#7289DA"}}>{item.label}</span>}
                  {!C&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#5865F2",boxShadow:"0 0 5px #5865F2",marginLeft:"auto",flexShrink:0,animation:"dotBreath 2s infinite"}}/>}
                  <span className="sidebar-tooltip">{item.label}</span>
                </a>
              );
              return(
                <button key={item.idx} className={`sidebar-item${active?" active":""}`}
                  onClick={()=>setTab(item.idx)}
                  style={itemStyle(active)}>
                  <div className="sb-icon"><item.Icon size={15} strokeWidth={active?2.2:1.8}/></div>
                  {!C&&<span className="sb-label">{item.label}</span>}
                  {!C&&item.dot==="green"&&hasBiasToday&&!active&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",boxShadow:"0 0 5px #00E87A",marginLeft:"auto",flexShrink:0,animation:"dotBreath 2s infinite"}}/>}
                  {!C&&item.dot==="gold"&&hasSotd&&!active&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"var(--gold)",boxShadow:"0 0 5px var(--gold)",marginLeft:"auto",flexShrink:0,animation:"dotBreath 2s infinite"}}/>}
                  <span className="sidebar-tooltip">{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
        {isAdmin&&(
          <div>
            {!C&&<div className="sb-section">ADMIN</div>}
            {C&&<div style={{height:"1px",background:"rgba(255,255,255,0.04)",margin:"4px 10px"}}/>}
            <button className={`sidebar-item${tab===10?" active":""}`} onClick={()=>setTab(10)} style={itemStyle(tab===10)}>
              <div className="sb-icon"><Shield size={15} strokeWidth={tab===10?2.2:1.8}/></div>
              {!C&&<span className="sb-label">Admin Panel</span>}
              <span className="sidebar-tooltip">Admin Panel</span>
            </button>
          </div>
        )}
      </div>

      {/* Collapse/expand toggle */}
      <div style={{padding:"4px 8px",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <button onClick={onToggle}
          style={{width:"100%",height:"34px",display:"flex",alignItems:"center",justifyContent:C?"center":"flex-start",gap:"8px",background:"none",border:"none",borderRadius:"8px",cursor:"pointer",color:"var(--dim)",padding:C?"0":"0 10px",transition:"background .15s,color .15s"}}
          onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,0.04)";e.currentTarget.style.color="var(--muted)";}}
          onMouseLeave={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color="var(--dim)";}}>
          <ChevronRight size={13} style={{transform:C?"rotate(0deg)":"rotate(180deg)",transition:"transform 250ms ease",flexShrink:0}}/>
          {!C&&<span className="mono" style={{fontSize:"9px",letterSpacing:".15em"}}>COLLAPSE</span>}
          <span className="sidebar-tooltip">{C?"Expand sidebar":"Collapse sidebar"}</span>
        </button>
      </div>

      {/* User profile */}
      <div style={{padding:"8px 8px 10px",borderTop:"1px solid rgba(255,255,255,0.05)"}}>
        {!C&&(
          <div style={{padding:"6px 10px",marginBottom:"4px"}}>
            <div style={{fontSize:"10px",color:"var(--muted)",fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"168px"}}>{user?.email}</div>
            <div style={{marginTop:"4px"}}>
              {isVault
                ?<span className="vault-badge" style={{fontSize:"8px",padding:"2px 7px"}}><Star size={8} fill="currentColor" strokeWidth={0}/>VAULT</span>
                :<button onClick={openUpgrade} style={{cursor:"pointer",background:"rgba(56,189,248,0.08)",border:"1px solid rgba(56,189,248,0.22)",color:"#38BDF8",fontSize:"7px",padding:"2px 7px",borderRadius:"20px",fontFamily:"'Share Tech Mono',monospace",fontWeight:700,letterSpacing:".05em"}}>FREE → UPGRADE</button>
              }
            </div>
          </div>
        )}
        <button className="sidebar-item" onClick={onLock} style={itemStyle(false)}>
          <div className="sb-icon" style={{color:"var(--dim)"}}><LogOut size={14} strokeWidth={1.8}/></div>
          {!C&&<span className="sb-label" style={{color:"var(--dim)",fontSize:"11px"}}>Sign Out</span>}
          <span className="sidebar-tooltip">Sign Out</span>
        </button>
      </div>
    </div>
  );
}

// ─── MOBILE BOTTOM NAV ───────────────────────────────────────────────────────
function MobileNav({tab,setTab,isAdmin,openDrawer}){
  const MOB=[
    {idx:0,label:"Home",   Icon:LayoutDashboard},
    {idx:1,label:"Bias",   Icon:TrendingUp},
    {idx:2,label:"Course", Icon:BookOpen},
    {idx:5,label:"Journal",Icon:BookMarked},
    {idx:6,label:"Calcs",  Icon:Calculator},
  ];
  return(
    <div className="mobile-bottom-nav">
      <div className="mob-nav-inner">
        {MOB.map(t=>(
          <button key={t.idx} className={`mob-tab${tab===t.idx?" active":""}`} onClick={()=>setTab(t.idx)}>
            <t.Icon size={17} strokeWidth={tab===t.idx?2.2:1.8}/>
            <span className="mob-tab-label">{t.label}</span>
          </button>
        ))}
        <button className="mob-tab" onClick={openDrawer}>
          <Layers size={17} strokeWidth={1.8}/>
          <span className="mob-tab-label">MORE</span>
        </button>
      </div>
    </div>
  );
}

// ─── MOBILE DRAWER ───────────────────────────────────────────────────────────
function MobileDrawer({tab,setTab,isVault,isAdmin,user,onLock,openUpgrade,onClose,hasBiasToday,hasSotd}){
  return(
    <>
      <div className="mobile-overlay" onClick={onClose}/>
      <div className="mobile-drawer">
        <div style={{padding:"18px 16px 12px",borderBottom:"1px solid rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0}}>
          <div className="disp" style={{fontSize:"19px",color:"var(--gold)",letterSpacing:".1em"}}>BLAZEZONE</div>
          <button onClick={onClose} style={{background:"none",border:"none",color:"var(--dim)",cursor:"pointer",padding:"4px"}}><X size={18}/></button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"6px 0"}}>
          {NAV_SECTIONS.map((section,si)=>(
            <div key={si}>
              <div className="sb-section" style={{display:"block"}}>{section.label}</div>
              {section.items.map(item=>{
                const active=tab===item.idx;
                if(item.href) return(
                  <a key={item.idx} href={item.href} target="_blank" rel="noopener noreferrer"
                    className="sidebar-item" onClick={onClose}
                    style={{background:"none",borderLeftColor:"transparent",textDecoration:"none"}}>
                    <div className="sb-icon" style={{color:"#7289DA"}}><item.Icon size={15} strokeWidth={1.8}/></div>
                    <span className="sb-label" style={{display:"block",color:"#7289DA"}}>{item.label}</span>
                    <div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#5865F2",boxShadow:"0 0 5px #5865F2",marginLeft:"auto",flexShrink:0,animation:"dotBreath 2s infinite"}}/>
                  </a>
                );
                return(
                  <button key={item.idx} className={`sidebar-item${active?" active":""}`}
                    onClick={()=>{setTab(item.idx);onClose();}}
                    style={{background:active?"rgba(234,88,12,0.08)":"none",borderLeftColor:active?"var(--gold)":"transparent"}}>
                    <div className="sb-icon"><item.Icon size={15} strokeWidth={active?2.2:1.8}/></div>
                    <span className="sb-label" style={{display:"block"}}>{item.label}</span>
                    {item.dot==="green"&&hasBiasToday&&!active&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",marginLeft:"auto",flexShrink:0}}/>}
                    {item.dot==="gold"&&hasSotd&&!active&&<div style={{width:"5px",height:"5px",borderRadius:"50%",background:"var(--gold)",marginLeft:"auto",flexShrink:0}}/>}
                  </button>
                );
              })}
            </div>
          ))}
          {isAdmin&&(
            <div>
              <div className="sb-section" style={{display:"block"}}>ADMIN</div>
              <button className={`sidebar-item${tab===10?" active":""}`}
                onClick={()=>{setTab(10);onClose();}}
                style={{background:tab===10?"rgba(234,88,12,0.08)":"none",borderLeftColor:tab===10?"var(--gold)":"transparent"}}>
                <div className="sb-icon"><Shield size={15}/></div>
                <span className="sb-label" style={{display:"block"}}>Admin Panel</span>
              </button>
            </div>
          )}
        </div>
        <div style={{padding:"12px 16px",borderTop:"1px solid rgba(255,255,255,0.06)",flexShrink:0}}>
          <div style={{fontSize:"10px",color:"var(--muted)",marginBottom:"8px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user?.email}</div>
          {isVault
            ?<div className="vault-badge" style={{fontSize:"9px",padding:"2px 10px",marginBottom:"10px"}}><Star size={9} fill="currentColor" strokeWidth={0}/>VAULT MEMBER</div>
            :<button className="btn-upgrade" onClick={()=>{openUpgrade();onClose();}} style={{width:"100%",padding:"10px",fontSize:"12px",marginBottom:"10px",display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"}}><Unlock size={13}/>Upgrade to Vault</button>
          }
          <button onClick={()=>{onLock();onClose();}} style={{display:"flex",alignItems:"center",gap:"8px",background:"none",border:"none",color:"var(--dim)",cursor:"pointer",fontSize:"12px",padding:"4px 0"}}><LogOut size={14}/>Sign Out</button>
        </div>
      </div>
    </>
  );
}

// ─── DASHBOARD (logged-in home view) ─────────────────────────────────────────
function Dashboard({isVault,isAdmin,onUpgrade,user,setTab}){
  const now=useClock();
  const h=nyH(now);
  const eat=eatHMS(now);
  const aS=actSess(h);
  const isKZ=aS>=0&&SESS[aS]?.kz;
  const sessColor=aS>=0?SESS[aS].c:"#50508A";

  // Journal stats from local store
  const[trades,setTrades]=useState([]);
  const[tradesLoaded,setTradesLoaded]=useState(false);
  useEffect(()=>{(async()=>{const d=await store.getJSON("v20_trades");if(d)setTrades(d);setTradesLoaded(true);})();},[]);
  const wins=trades.filter(t=>t.result==="WIN");
  const beT=trades.filter(t=>t.result==="BE");
  const losses=trades.filter(t=>t.result==="LOSS");
  const wr=trades.length?Math.round(wins.length/trades.length*100):0;
  let streak=0,streakType="";
  for(const t of trades){
    if(streak===0){streakType=t.result;streak=1;}
    else if(t.result===streakType)streak++;
    else break;
  }

  // Today's bias
  const[todayBias,setTodayBias]=useState(null);
  const[biasLoading,setBiasLoading]=useState(true);
  useEffect(()=>{
    const today=new Date().toISOString().split("T")[0];
    supabase.from('daily_biases').select('*').order('created_at',{ascending:false}).limit(20)
      .then(({data})=>{
        const all=(data||[]).map(r=>({...r.bias_data,id:r.id}));
        const tb=all.filter(b=>b.date===today);
        setTodayBias(tb[0]||null);
        setBiasLoading(false);
      });
  },[]);

  // Pinned SOTD
  const[sotdD,setSotdD]=useState(null);
  const[sotdLoading,setSotdLoading]=useState(true);
  useEffect(()=>{
    supabase.from('sotd').select('*').order('created_at',{ascending:false}).limit(1)
      .then(({data})=>{
        if(data&&data.length>0)setSotdD({...data[0].sotd_data,_dbId:data[0].id});
        setSotdLoading(false);
      });
  },[]);

  const Skel=({w,h=14,mb=0})=>(
    <div className="skeleton" style={{width:w,height:h,marginBottom:mb,display:"block"}}/>
  );

  const biasColor=todayBias?(DC[todayBias.htf]||"#EA580C"):"#EA580C";
  const sotdGrades={"A+":"#00E87A","A":"#EA580C","B+":"#38BDF8","B":"#A78BFA"};
  const gc=sotdD?(sotdGrades[sotdD.grade]||"#00E87A"):"#00E87A";

  const greetHr=eat.h<12?"MORNING":eat.h<17?"AFTERNOON":"EVENING";

  return(
    <div style={{animation:"fadeUp .3s ease both"}}>
      {/* Greeting */}
      <div style={{marginBottom:"24px"}}>
        <div className="disp" style={{fontSize:"clamp(22px,4vw,34px)",letterSpacing:".06em",color:"var(--text)",lineHeight:1}}>
          GOOD {greetHr}
        </div>
        <div className="mono" style={{fontSize:"10px",color:"var(--dim)",letterSpacing:".2em",marginTop:"6px"}}>
          {isKZ?<><span style={{color:sessColor}}>● {SESS[aS].n} ACTIVE</span> · {SESS[aS].eat} EAT</>:<span>MARKETS QUIET · NEXT KZ APPROACHING</span>}
        </div>
      </div>

      {/* ── ROW 1: STAT CARDS ── */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,180px),1fr))",gap:"10px",marginBottom:"14px"}}>
        {[
          {label:"ACTIVE SESSION",value:isKZ?SESS[aS].n:"OFF HOURS",sub:isKZ?SESS[aS].eat+" EAT":"Markets quiet",color:isKZ?sessColor:"var(--dim)",icon:<Activity size={16}/>},
          {label:"WIN RATE",value:tradesLoaded?(trades.length?`${wr}%`:"—"):<Skel w={50} h={22}/>,sub:tradesLoaded?`from ${trades.length} trades`:<Skel w={80}/>,color:wr>=60?"#00E87A":wr>=50?"#EA580C":"#F87171",icon:<TrendingUp size={16}/>},
          {label:"TOTAL TRADES",value:tradesLoaded?trades.length:<Skel w={40} h={22}/>,sub:tradesLoaded?`${wins.length}W · ${losses.length}L · ${beT.length}BE`:<Skel w={80}/>,color:"#38BDF8",icon:<BarChart2 size={16}/>},
          {label:"STREAK",value:tradesLoaded?(streak?`${streak} ${streakType}`:"—"):<Skel w={60} h={22}/>,sub:tradesLoaded?(streak?`${streakType} streak running`:"No trades yet"):<Skel w={80}/>,color:streakType==="WIN"?"#00E87A":streakType==="LOSS"?"#F87171":"#EA580C",icon:<Flame size={16}/>},
        ].map((s,i)=>(
          <div key={i} className="card" style={{padding:"14px 16px",borderColor:`${s.color}1A`,position:"relative",overflow:"hidden",background:"rgba(13,13,28,0.8)",backdropFilter:"blur(8px)"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(to right,${s.color},${s.color}44)`}}/>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"8px"}}>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em"}}>{s.label}</div>
              <div style={{color:s.color,opacity:.55}}>{s.icon}</div>
            </div>
            <div className="disp" style={{fontSize:"clamp(18px,3.5vw,26px)",color:s.color,letterSpacing:".05em",textShadow:`0 0 18px ${s.color}33`,lineHeight:1,marginBottom:"5px"}}>{s.value}</div>
            <div style={{fontSize:"11px",color:"var(--mid)"}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── ROW 2: BIAS + SOTD ── */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))",gap:"10px",marginBottom:"14px"}}>

        {/* Today's Bias */}
        <div className="card" onClick={()=>setTab(1)} style={{padding:"16px 18px",borderColor:`${biasColor}1A`,cursor:"pointer",background:"rgba(13,13,28,0.8)",backdropFilter:"blur(8px)",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${biasColor},${biasColor}44)`}}/>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"10px"}}>
            <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em"}}>TODAY'S BIAS</div>
            {todayBias&&<div style={{display:"flex",alignItems:"center",gap:"4px"}}><div style={{width:"5px",height:"5px",borderRadius:"50%",background:"#00E87A",animation:"dotBreath 2s infinite"}}/><span className="mono" style={{fontSize:"7px",color:"#00E87A",letterSpacing:".1em"}}>LIVE</span></div>}
          </div>
          {biasLoading?(
            <div><Skel w="55%" h={22} mb={8}/><Skel w="75%" h={11} mb={6}/><Skel w="40%" h={11}/></div>
          ):todayBias?(
            <>
              <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px",flexWrap:"wrap"}}>
                <div className="disp" style={{fontSize:"22px",color:biasColor,letterSpacing:".08em"}}>{todayBias.pair}</div>
                <div className="pill" style={{background:`${biasColor}14`,color:biasColor,border:`1px solid ${biasColor}30`}}>{DI[todayBias.htf]}</div>
              </div>
              <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginBottom:"10px"}}>{todayBias.model}</div>
              {isVault
                ?<button className="btn-b" onClick={e=>{e.stopPropagation();setTab(1);}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}>View Analysis <ChevronRight size={12}/></button>
                :<button className="btn-upgrade" onClick={e=>{e.stopPropagation();onUpgrade();}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}><Lock size={11}/>Unlock Analysis</button>
              }
            </>
          ):(
            <div style={{textAlign:"center",padding:"14px 0"}}>
              <div style={{opacity:.35,marginBottom:"6px",display:"flex",justifyContent:"center"}}><TrendingUp size={22} style={{color:"var(--mid)"}}/></div>
              <div style={{fontSize:"12px",color:"var(--dim)",marginBottom:"8px"}}>No bias posted today</div>
              {isAdmin&&<button className="btn-b" onClick={e=>{e.stopPropagation();setTab(1);}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}><Plus size={12}/>Post Bias</button>}
            </div>
          )}
        </div>

        {/* Setup OTD */}
        <div className="card" onClick={()=>setTab(7)} style={{padding:"16px 18px",borderColor:`${gc}1A`,cursor:"pointer",background:"rgba(13,13,28,0.8)",backdropFilter:"blur(8px)",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${gc},${gc}44)`}}/>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"10px"}}>
            <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em"}}>SETUP OF THE DAY</div>
            {sotdD&&<span className="pill" style={{background:`${gc}14`,color:gc,border:`1px solid ${gc}30`,fontSize:"10px"}}>GRADE {sotdD.grade}</span>}
          </div>
          {sotdLoading?(
            <div><Skel w="45%" h={22} mb={8}/><Skel w="70%" h={11} mb={6}/><Skel w="35%" h={11}/></div>
          ):sotdD?(
            <>
              <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px"}}>
                <div className="disp" style={{fontSize:"22px",color:gc,letterSpacing:".08em"}}>{sotdD.pair}</div>
              </div>
              <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginBottom:"10px"}}>{sotdD.setup}</div>
              {isVault
                ?<button className="btn-gr" onClick={e=>{e.stopPropagation();setTab(7);}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}>View Setup <ChevronRight size={12}/></button>
                :<button className="btn-upgrade" onClick={e=>{e.stopPropagation();onUpgrade();}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}><Lock size={11}/>Unlock Details</button>
              }
            </>
          ):(
            <div style={{textAlign:"center",padding:"14px 0"}}>
              <div style={{opacity:.35,marginBottom:"6px",display:"flex",justifyContent:"center"}}><Pin size={22} style={{color:"var(--mid)"}}/></div>
              <div style={{fontSize:"12px",color:"var(--dim)",marginBottom:"8px"}}>No setup pinned today</div>
              {isAdmin&&<button className="btn-gr" onClick={e=>{e.stopPropagation();setTab(7);}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}><Pin size={12}/>Pin Setup</button>}
            </div>
          )}
        </div>
      </div>

      {/* ── ROW 3: KILLZONE CLOCK ── */}
      <div style={{marginBottom:"14px"}}>
        <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".3em",marginBottom:"10px"}}>LIVE KILLZONE CLOCK</div>
        <KillzoneCountdown/>
      </div>

      {/* ── ROW 4: CONTINUE LEARNING + RECENT TRADES ── */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,280px),1fr))",gap:"10px"}}>

        {/* Continue Learning */}
        <div className="card" onClick={()=>setTab(2)} style={{padding:"16px 18px",borderColor:"rgba(234,88,12,0.1)",cursor:"pointer",background:"rgba(13,13,28,0.8)",backdropFilter:"blur(8px)",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#EA580C,#EA580C44)"}}/>
          <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"12px"}}>CONTINUE LEARNING</div>
          <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"12px"}}>
            <div style={{width:"38px",height:"38px",borderRadius:"10px",background:"rgba(234,88,12,0.08)",border:"1px solid rgba(234,88,12,0.15)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <BookOpen size={16} style={{color:"var(--gold)"}}/>
            </div>
            <div>
              <div style={{fontWeight:700,fontSize:"13px",color:"var(--text)"}}>ICT Bible Course</div>
              <div style={{fontSize:"11px",color:"var(--mid)"}}>5 levels · 17 lessons</div>
            </div>
          </div>
          <div style={{marginBottom:"10px"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:"5px"}}>
              <span className="mono" style={{fontSize:"8px",color:"var(--dim)"}}>LEVEL 1 — FOUNDATIONS</span>
              <span className="mono" style={{fontSize:"8px",color:"var(--gold)"}}>20%</span>
            </div>
            <div style={{height:"3px",background:"rgba(255,255,255,0.06)",borderRadius:"2px",overflow:"hidden"}}>
              <div style={{height:"100%",background:"linear-gradient(to right,#EA580C,#FB923C)",width:"20%",borderRadius:"2px"}}/>
            </div>
          </div>
          <button className="btn-g" onClick={e=>{e.stopPropagation();setTab(2);}} style={{fontSize:"11px",padding:"7px 14px",display:"inline-flex",alignItems:"center",gap:"6px"}}><GraduationCap size={12}/>Open Course</button>
        </div>

        {/* Recent Trades */}
        <div className="card" onClick={()=>setTab(5)} style={{padding:"16px 18px",borderColor:"rgba(167,139,250,0.1)",cursor:"pointer",background:"rgba(13,13,28,0.8)",backdropFilter:"blur(8px)",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(to right,#A78BFA,#A78BFA44)"}}/>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"12px"}}>
            <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em"}}>RECENT TRADES</div>
            {tradesLoaded&&<span className="mono" style={{fontSize:"8px",color:"#A78BFA",letterSpacing:".1em"}}>{trades.length} TOTAL</span>}
          </div>
          {!tradesLoaded?(
            <div>{[1,2,3].map(i=><div key={i} style={{display:"flex",gap:"8px",marginBottom:"8px",alignItems:"center"}}><Skel w={38} h={11}/><Skel w="50%" h={11}/><Skel w={28} h={11}/></div>)}</div>
          ):trades.length===0?(
            <div style={{textAlign:"center",padding:"14px 0"}}>
              <div style={{opacity:.35,marginBottom:"6px",display:"flex",justifyContent:"center"}}><BookMarked size={22} style={{color:"var(--mid)"}}/></div>
              <div style={{fontSize:"12px",color:"var(--dim)",marginBottom:"8px"}}>No trades logged yet</div>
              <button className="btn-ghost" onClick={e=>{e.stopPropagation();setTab(5);}} style={{fontSize:"11px",padding:"6px 14px"}}>Open Journal</button>
            </div>
          ):(
            <>
              {trades.slice(0,3).map((t,i)=>{
                const c=t.result==="WIN"?"#00E87A":t.result==="LOSS"?"#F87171":"#EA580C";
                return(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:"10px",padding:"6px 0",borderBottom:i<Math.min(2,trades.length-1)?"1px solid rgba(255,255,255,0.04)":"none"}}>
                    <div style={{width:"6px",height:"6px",borderRadius:"50%",background:c,flexShrink:0}}/>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{display:"flex",justifyContent:"space-between",gap:"6px"}}>
                        <span style={{fontSize:"12px",fontWeight:600,color:"var(--text)"}}>{t.pair}</span>
                        <span className="mono" style={{fontSize:"9px",color:c,flexShrink:0}}>{t.result}</span>
                      </div>
                      <div className="mono" style={{fontSize:"8px",color:"var(--dim)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.date} · {t.setup} · {t.rr}:1</div>
                    </div>
                  </div>
                );
              })}
              <button className="btn-ghost" onClick={e=>{e.stopPropagation();setTab(5);}} style={{marginTop:"10px",fontSize:"11px",padding:"6px 14px",width:"100%",textAlign:"center"}}>View All Trades</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PLATFORM ─────────────────────────────────────────────────────────────────
// ─── CONFLUENCE CHECKER ──────────────────────────────────────────────────────
const CHECKS_DEFAULT={
  s1_htf:false,s1_choch:false,s1_pd:false,s1_sweep:false,
  s2_eq:false,s2_asian:false,s2_bsl:false,s2_weekly:false,
  s3_fvg:false,s3_ob:false,s3_ifvg:false,s3_bb:false,
  s4_kz:false,s4_news:false,s4_friday:false,
  s5_mss:false,s5_fvg:false,
};
const CONF_POINTS={
  s1_htf:8,s1_choch:6,s1_pd:6,s1_sweep:5,
  s2_eq:8,s2_asian:7,s2_bsl:5,s2_weekly:5,
  s3_fvg:10,s3_ob:8,s3_ifvg:7,s3_bb:5,
  s4_kz:6,s4_news:5,s4_friday:4,
  s5_mss:3,s5_fvg:2,
};
const CONF_SECTIONS=[
  {
    key:"structure",label:"STRUCTURE",c:"var(--gold)",bc:"rgba(234,88,12,0.18)",pts:25,
    items:[
      {k:"s1_htf",  pts:8,label:"HTF is bullish/bearish structure confirmed (4H or Daily)"},
      {k:"s1_choch",pts:6,label:"CHoCH confirmed in direction of bias"},
      {k:"s1_pd",   pts:6,label:"Price trading in correct premium/discount zone"},
      {k:"s1_sweep",pts:5,label:"Previous day high or low has been swept"},
    ]
  },
  {
    key:"liquidity",label:"LIQUIDITY",c:"#38BDF8",bc:"rgba(56,189,248,0.15)",pts:25,
    items:[
      {k:"s2_eq",    pts:8,label:"Equal highs or equal lows visible and untouched"},
      {k:"s2_asian", pts:7,label:"Asian session range high or low not yet swept"},
      {k:"s2_bsl",   pts:5,label:"BSL or SSL resting at logical target"},
      {k:"s2_weekly",pts:5,label:"Weekly high or low in play as draw on liquidity"},
    ]
  },
  {
    key:"poi",label:"POINTS OF INTEREST",c:"#A78BFA",bc:"rgba(167,139,250,0.15)",pts:30,
    items:[
      {k:"s3_fvg", pts:10,label:"FVG present on 1H or 4H in direction of bias"},
      {k:"s3_ob",  pts:8, label:"Order Block identified at entry level"},
      {k:"s3_ifvg",pts:7, label:"IFVG present as additional confluence"},
      {k:"s3_bb",  pts:5, label:"Breaker Block supporting the setup"},
    ]
  },
  {
    key:"session",label:"SESSION & TIME",c:"#00E87A",bc:"rgba(0,232,122,0.13)",pts:15,
    items:[
      {k:"s4_kz",    pts:6,label:"Currently inside London or NY AM killzone"},
      {k:"s4_news",  pts:5,label:"No major news within next 30 minutes"},
      {k:"s4_friday",pts:4,label:"Not Friday afternoon (after 3PM EAT)"},
    ]
  },
  {
    key:"ltf",label:"LTF CONFIRMATION",c:"#FB923C",bc:"rgba(251,146,60,0.13)",pts:5,
    items:[
      {k:"s5_mss",pts:3,label:"MSS confirmed on 5M or 15M in trade direction"},
      {k:"s5_fvg", pts:2,label:"FVG entry available on 1M or 2M"},
    ]
  },
];

function ConfluenceChecker({setTab,onPrefillJournal}){
  const[checks,setChecks]=useState(()=>{
    try{const d=JSON.parse(localStorage.getItem('tv_confluence')||'{}');return{...CHECKS_DEFAULT,...(d.checks||{})};}
    catch{return CHECKS_DEFAULT;}
  });
  const[pair,setPair]=useState(()=>{
    try{return JSON.parse(localStorage.getItem('tv_confluence')||'{}').pair||'XAUUSD';}catch{return 'XAUUSD';}
  });
  const[dir,setDir]=useState(()=>{
    try{return JSON.parse(localStorage.getItem('tv_confluence')||'{}').dir||'LONG';}catch{return 'LONG';}
  });

  useEffect(()=>{
    try{localStorage.setItem('tv_confluence',JSON.stringify({checks,pair,dir}));}catch{}
  },[checks,pair,dir]);

  const score=Object.entries(checks).reduce((s,[k,v])=>s+(v?CONF_POINTS[k]||0:0),0);
  const toggle=k=>setChecks(c=>({...c,[k]:!c[k]}));
  const reset=()=>setChecks(CHECKS_DEFAULT);
  const logTrade=()=>{onPrefillJournal({pair,dir});setTab(5);};

  const checkedCount=Object.values(checks).filter(Boolean).length;
  const totalItems=Object.keys(CHECKS_DEFAULT).length;

  const ringColor=score>=91?"#00E87A":score>=76?"#00E87A":score>=61?"#EA580C":score>=41?"#FB923C":"#F87171";
  const ringGlow=score>=91?"0 0 28px rgba(0,232,122,0.5)":score>=76?"0 0 20px rgba(0,232,122,0.3)":score>=61?"0 0 20px rgba(234,88,12,0.3)":"none";
  const R=54;const C=2*Math.PI*R;const offset=C-(score/100)*C;
  const verdict=score>=91?"A+ SETUP — Full confluence. High conviction entry.":score>=76?"STRONG — Most factors aligned. Proceed with discipline.":score>=61?"MODERATE — Good setup but missing key factors.":score>=41?"WAIT — Some factors present. Not enough.":"NO TRADE — Confluence too weak. Stand aside.";
  const verdictColor=score>=76?ringColor:score>=61?"#EA580C":score>=41?"#FB923C":"#F87171";

  return(
    <div className="conf-layout">

      {/* ── LEFT: controls + checklist ── */}
      <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>

        {/* Pair + direction selector */}
        <div className="card" style={{padding:"18px 20px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"16px",flexWrap:"wrap"}}>
            <div>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"8px"}}>INSTRUMENT</div>
              <div style={{display:"flex",gap:"6px"}}>
                {["XAUUSD","EURUSD","GBPUSD"].map(p=>(
                  <button key={p} onClick={()=>setPair(p)} style={{padding:"6px 12px",borderRadius:"8px",background:pair===p?"rgba(234,88,12,0.12)":"rgba(255,255,255,0.03)",border:`1px solid ${pair===p?"rgba(234,88,12,0.45)":"rgba(255,255,255,0.08)"}`,color:pair===p?"var(--gold)":"var(--mid)",fontSize:"11px",fontFamily:"'Share Tech Mono',monospace",fontWeight:pair===p?700:400,cursor:"pointer",letterSpacing:".04em",transition:"all .15s"}}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"8px"}}>DIRECTION</div>
              <div style={{display:"flex",gap:"6px"}}>
                {[["LONG","#00E87A","rgba(0,232,122,0.12)","rgba(0,232,122,0.4)"],["SHORT","#F87171","rgba(248,113,113,0.1)","rgba(248,113,113,0.4)"]].map(([d,c,bg,border])=>(
                  <button key={d} onClick={()=>setDir(d)} style={{padding:"6px 18px",borderRadius:"8px",background:dir===d?bg:"rgba(255,255,255,0.03)",border:`1px solid ${dir===d?border:"rgba(255,255,255,0.08)"}`,color:dir===d?c:"var(--mid)",fontSize:"11px",fontFamily:"'Share Tech Mono',monospace",fontWeight:dir===d?700:400,cursor:"pointer",letterSpacing:".04em",transition:"all .15s"}}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Checklist sections */}
        {CONF_SECTIONS.map(sec=>(
          <div key={sec.key} className="card" style={{overflow:"hidden",borderLeft:`3px solid ${sec.c}`}}>
            <div style={{padding:"12px 18px 10px",borderBottom:"1px solid var(--b1)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                <span className="mono" style={{fontSize:"9px",color:sec.c,letterSpacing:".22em"}}>{sec.label}</span>
                <span className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".1em"}}>{sec.pts} PTS</span>
              </div>
              <span className="mono" style={{fontSize:"8px",color:"var(--dim)"}}>
                {sec.items.filter(it=>checks[it.k]).length}/{sec.items.length} checked
              </span>
            </div>
            <div style={{padding:"6px 0"}}>
              {sec.items.map(it=>(
                <div key={it.k}
                  onClick={()=>toggle(it.k)}
                  style={{
                    display:"flex",alignItems:"center",gap:"12px",padding:"10px 18px",cursor:"pointer",
                    background:checks[it.k]?sec.bc:"transparent",
                    transition:"background .15s",
                    animation:checks[it.k]?"cellPop .18s ease":"none",
                  }}
                  onMouseEnter={e=>{if(!checks[it.k])e.currentTarget.style.background="rgba(255,255,255,0.03)";}}
                  onMouseLeave={e=>{if(!checks[it.k])e.currentTarget.style.background="transparent";}}
                >
                  <div style={{width:"20px",height:"20px",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",transition:"transform .15s",transform:checks[it.k]?"scale(1.1)":"scale(1)"}}>
                    {checks[it.k]
                      ?<CheckCircle2 size={18} strokeWidth={2} style={{color:sec.c}}/>
                      :<div style={{width:"18px",height:"18px",borderRadius:"50%",border:"1.5px solid var(--b3)"}}/>
                    }
                  </div>
                  <div style={{flex:1,fontSize:"13px",color:checks[it.k]?"var(--text)":"var(--mid)",fontWeight:checks[it.k]?500:400,lineHeight:"1.4"}}>
                    {it.label}
                  </div>
                  <div className="mono" style={{fontSize:"9px",color:checks[it.k]?sec.c:"var(--dim)",letterSpacing:".08em",flexShrink:0}}>
                    +{it.pts}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── RIGHT: score panel (sticky) ── */}
      <div style={{position:"sticky",top:"80px",display:"flex",flexDirection:"column",gap:"14px"}}>

        {/* Score ring card */}
        <div className="card" style={{padding:"28px 20px",textAlign:"center",borderColor:`${ringColor}22`}}>
          <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".28em",marginBottom:"20px"}}>CONFLUENCE SCORE</div>

          {/* SVG ring */}
          <div style={{display:"flex",justifyContent:"center",marginBottom:"16px",position:"relative"}}>
            <svg width="136" height="136" style={{filter:score>=76?`drop-shadow(${ringGlow})`:"none",transition:"filter .4s"}}>
              {/* Track */}
              <circle cx="68" cy="68" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8"/>
              {/* Progress */}
              <circle cx="68" cy="68" r={R} fill="none" stroke={ringColor} strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={offset}
                style={{transform:"rotate(-90deg)",transformOrigin:"50% 50%",transition:"stroke-dashoffset .6s ease, stroke .4s ease"}}
              />
              {/* Score number */}
              <text x="68" y="62" textAnchor="middle" fontFamily="'Bebas Neue',sans-serif" fontSize="34" fill={ringColor} style={{transition:"fill .4s"}}>
                {score}
              </text>
              <text x="68" y="80" textAnchor="middle" fontFamily="'Share Tech Mono',monospace" fontSize="9" fill="rgba(255,255,255,0.28)" letterSpacing="2">
                / 100
              </text>
            </svg>
          </div>

          {/* Verdict */}
          <div style={{fontSize:"12px",color:verdictColor,fontWeight:700,lineHeight:"1.45",marginBottom:"6px",transition:"color .4s"}}>
            {verdict}
          </div>
          <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".12em"}}>
            {checkedCount} OF {totalItems} FACTORS CONFIRMED
          </div>
        </div>

        {/* Factor summary */}
        <div className="card" style={{padding:"16px 18px"}}>
          <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".22em",marginBottom:"12px"}}>FACTOR SUMMARY</div>
          <div style={{display:"flex",flexDirection:"column",gap:"6px",maxHeight:"240px",overflowY:"auto",scrollbarWidth:"none"}}>
            {CONF_SECTIONS.flatMap(sec=>sec.items).filter(it=>checks[it.k]).map(it=>(
              <div key={it.k} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",color:"#00E87A"}}>
                <CheckCircle2 size={11} strokeWidth={2} style={{flexShrink:0}}/>
                <span style={{lineHeight:"1.3"}}>{it.label}</span>
              </div>
            ))}
            {CONF_SECTIONS.flatMap(sec=>sec.items).filter(it=>!checks[it.k]&&CONF_POINTS[it.k]>=6).map(it=>(
              <div key={it.k} style={{display:"flex",alignItems:"center",gap:"6px",fontSize:"11px",color:"var(--dim)"}}>
                <div style={{width:"11px",height:"11px",borderRadius:"50%",border:"1px solid var(--b3)",flexShrink:0}}/>
                <span style={{lineHeight:"1.3"}}>{it.label}</span>
              </div>
            ))}
            {checkedCount===0&&<div style={{fontSize:"11px",color:"var(--dim)"}}>Start checking factors above.</div>}
          </div>
        </div>

        {/* Action buttons */}
        <button onClick={reset} className="btn-ghost" style={{width:"100%",padding:"10px",fontSize:"12px",display:"flex",alignItems:"center",justifyContent:"center",gap:"7px"}}>
          <RotateCcw size={13}/>Clear Checklist
        </button>
        <button onClick={logTrade} className="btn-upgrade" style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",padding:"13px",fontSize:"13px"}}>
          <BookMarked size={14} strokeWidth={2.5}/>Log This Trade
        </button>
      </div>
    </div>
  );
}

function Platform({onLock,user,isAdmin,initialTier,onTierUpgrade}){
  const[tab,setTab]=useState(0);
  const[openICT,setOpenICT]=useState(null);
  const[openSetup,setOpenSetup]=useState(null);
  const[openPair,setOpenPair]=useState(null);
  const[tier,setTier]=useState(initialTier||"FREE");
  const[showModal,setShowModal]=useState(false);
  const[mobileDrawer,setMobileDrawer]=useState(false);
  const[journalPrefill,setJournalPrefill]=useState(null);
  const[hasBiasToday,setHasBiasToday]=useState(false);
  const[hasSotd,setHasSotd]=useState(false);
  const[sidebarCollapsed,setSidebarCollapsed]=useState(()=>{
    try{const s=localStorage.getItem('tv_sb_collapsed');return s===null?true:s==='1';}
    catch{return true;}
  });
  const toggleSidebar=()=>setSidebarCollapsed(c=>{
    const next=!c;
    try{localStorage.setItem('tv_sb_collapsed',next?'1':'0');}catch{}
    return next;
  });
  // Sync tier when profile loads (profile arrives async after Platform mounts)
  useEffect(()=>{if(initialTier)setTier(initialTier);},[initialTier]);
  useEffect(()=>{
    const today=new Date().toISOString().split("T")[0];
    supabase.from('daily_biases').select('id,bias_data').order('created_at',{ascending:false}).limit(10)
      .then(({data})=>{const all=(data||[]).map(r=>({...r.bias_data,id:r.id}));setHasBiasToday(all.some(b=>b.date===today));});
    supabase.from('sotd').select('id').limit(1).then(({data})=>setHasSotd(!!(data&&data.length>0)));
  },[]);
  const isVault=tier==="VAULT"||isAdmin;
  const openUpgrade=()=>setShowModal(true);
  const handleUpgrade=()=>{
    setTier("VAULT");setShowModal(false);
    if(onTierUpgrade)onTierUpgrade("VAULT");
  };
  const TAB_NAMES=["Home","Daily Bias","ICT Bible","Setups","Pairs","Journal","Calculators","Setup OTD","Cheat Sheet","Tracker","Admin","Community","Confluence"];

  return(
    <div style={{minHeight:"100vh",background:"var(--bg)"}}>
      {showModal&&<UpgradeModal onClose={()=>setShowModal(false)} onUpgrade={handleUpgrade}/>}

      {/* Fixed sidebar */}
      <Sidebar tab={tab} setTab={(t)=>{setTab(t);setMobileDrawer(false);}} isVault={isVault} isAdmin={isAdmin} user={user} onLock={onLock} openUpgrade={openUpgrade} hasBiasToday={hasBiasToday} hasSotd={hasSotd} collapsed={sidebarCollapsed} onToggle={toggleSidebar}/>

      {/* Mobile drawer overlay */}
      {mobileDrawer&&<MobileDrawer tab={tab} setTab={setTab} isVault={isVault} isAdmin={isAdmin} user={user} onLock={onLock} openUpgrade={openUpgrade} onClose={()=>setMobileDrawer(false)} hasBiasToday={hasBiasToday} hasSotd={hasSotd}/>}

      {/* Main content area */}
      <div className="content-area" style={{marginLeft:sidebarCollapsed?'64px':'220px',transition:'margin-left 250ms ease'}}>
        <LiveTicker/>

        {/* Mobile top bar */}
        <div className="mobile-top-bar">
          <button onClick={()=>setMobileDrawer(true)} style={{background:"none",border:"none",color:"var(--muted)",cursor:"pointer",padding:"6px",marginRight:"6px",display:"flex",alignItems:"center"}}><Layers size={20}/></button>
          <div className="disp" style={{fontSize:"18px",color:"var(--gold)",letterSpacing:".1em",flex:1,textAlign:"center"}}>BLAZEZONE</div>
          {isVault
            ?<span className="vault-badge" style={{fontSize:"8px",padding:"2px 8px"}}><Star size={9} fill="currentColor" strokeWidth={0}/>V</span>
            :<button onClick={openUpgrade} style={{background:"none",border:"1px solid rgba(234,88,12,0.4)",borderRadius:"8px",color:"var(--gold)",cursor:"pointer",fontSize:"9px",padding:"4px 8px",fontFamily:"'Share Tech Mono',monospace",fontWeight:700}}>UPGRADE</button>}
        </div>

        {/* Desktop/tablet breadcrumb + EAT clock */}
        <div className="top-content-bar">
          <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
            <span className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".2em"}}>BLAZEZONE</span>
            <span style={{color:"var(--b3)",fontSize:"14px",lineHeight:1}}>›</span>
            <span className="mono" style={{fontSize:"9px",color:"var(--gold)",letterSpacing:".2em"}}>{TAB_NAMES[tab]?.toUpperCase()}</span>
          </div>
          <EATClock/>
        </div>

        {/* Page content */}
        <main style={{width:"100%",padding:"clamp(16px,3vw,28px) clamp(12px,3vw,28px)",position:"relative",zIndex:1}}>
          <div key={tab} className="page-transition">

          {/* ── HOME → DASHBOARD ── */}
          {tab===0&&(
            <Dashboard isVault={isVault} isAdmin={isAdmin} onUpgrade={openUpgrade} user={user} setTab={setTab}/>
          )}

        {/* ── BIAS ── */}
        {tab===1&&(
          isVault?<DailyBias user={user} isAdmin={isAdmin}/>:(
            <div>
              <SectionHead title="DAILY BIAS" sub="HTF ANALYSIS — POSTED BEFORE EVERY SESSION" c="#38BDF8" compact/>
              <GhostWrapper
                accentColor="#38BDF8"
                icon={<CalendarDays size={30} style={{color:"#38BDF8"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>UNLOCK TODAY'S<br/>MARKET DIRECTION</>}
                subline="Get institutional high-timeframe analysis posted before every London and NY session. Know the bias, the target, and the model — before the market opens."
                features={[
                  {icon:<TrendingUp size={14}/>,label:"HTF bias per pair",c:"#00E87A"},
                  {icon:<Target size={14}/>,label:"Draw on liquidity",c:"#38BDF8"},
                  {icon:<Activity size={14}/>,label:"ICT model called",c:"#A78BFA"},
                  {icon:<Globe size={14}/>,label:"All major sessions",c:"#FB923C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,380px),1fr))",gap:"12px",marginBottom:"12px"}}>
                  {[
                    {pair:"XAUUSD",dc:"#00E87A",dir:"BULLISH",model:"London Open Sweep",session:"London",notes:"Price swept Asian low at 2641. 4H OB holding. Bias bullish targeting 2668 BSL."},
                    {pair:"NAS100",dc:"#F87171",dir:"BEARISH",model:"Silver Bullet",session:"NY AM",notes:"Failed to break prior high. IFVG formed at 19,840. Targeting SSL at 19,620."},
                    {pair:"BTCUSDT",dc:"#EA580C",dir:"NEUTRAL",model:"HTF OB + LTF FVG",session:"Both",notes:"Dealing range 94,800–97,200. Waiting for clear sweep of either side."},
                  ].map((b,i)=>(
                    <div key={i} className="card" style={{padding:"18px 20px",borderColor:`${b.dc}22`}}>
                      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${b.dc},${b.dc}44)`,borderRadius:"12px 12px 0 0"}}/>
                      <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px"}}>
                        <div className="disp" style={{fontSize:"20px",color:b.dc}}>{b.pair}</div>
                        <div className="pill" style={{background:`${b.dc}14`,color:b.dc,border:`1px solid ${b.dc}33`}}>{b.dir==="BULLISH"?"↑":b.dir==="BEARISH"?"↓":"—"} {b.dir}</div>
                        <div className="badge" style={{color:"var(--mid)",borderColor:"var(--b2)",marginLeft:"auto"}}>{b.session}</div>
                      </div>
                      <div style={{fontSize:"12px",color:"var(--muted)",lineHeight:"1.6"}}>{b.notes}</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{padding:"16px 18px"}}>
                  {[80,55,70].map((w,i)=><div key={i} style={{height:"8px",background:"var(--b2)",borderRadius:"4px",width:`${w}%`,marginBottom:"10px"}}/>)}
                </div>
              </GhostWrapper>
            </div>
          )
        )}

        {/* ── ICT BIBLE ── */}
        {tab===2&&(
          <ICTCourse isVault={isVault} onUpgrade={openUpgrade}/>
        )}

        {/* ── SETUPS ── */}
        {tab===3&&(
          <>
            <SectionHead title="SETUPS PLAYBOOK" sub="6 SETUPS — FULL EXECUTION CHECKLISTS" c="#00E87A"/>
            {!isVault&&<div style={{marginBottom:"16px"}}><LockOverlay onUpgrade={openUpgrade} label="VAULT MEMBERS ONLY" compact/></div>}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,420px),1fr))",gap:"14px"}}>
              {SETUPS.slice(0,isVault?SETUPS.length:FREE_SETUPS).map((s,i)=>(
                <div key={s.id} className="card" onClick={()=>setOpenSetup(openSetup===i?null:i)} style={{padding:"20px",cursor:"pointer",borderColor:openSetup===i?`${s.c}44`:"var(--b1)",boxShadow:openSetup===i?`0 0 0 1px ${s.c}18,0 12px 40px rgba(0,0,0,0.5)`:"",animation:`floatIn .35s ${i*.05}s ease both`}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${s.c},${s.c}44)`,borderRadius:"12px 12px 0 0",opacity:openSetup===i?1:.3,transition:"opacity .2s"}}/>
                  {openSetup===i&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 0%,${s.c}07 0%,transparent 55%)`,pointerEvents:"none",borderRadius:"12px"}}/>}
                  <div style={{display:"flex",alignItems:"flex-start",gap:"10px",position:"relative"}}>
                    <span style={{fontSize:"22px",flexShrink:0}}>{s.icon}</span>
                    <div style={{flex:1}}>
                      <div className="disp" style={{fontSize:"clamp(16px,3.5vw,21px)",letterSpacing:".08em",color:s.c,marginBottom:"2px"}}>{s.title}</div>
                      <div className="mono" style={{fontSize:"9px",color:"var(--dim)"}}>{s.session}</div>
                      <div style={{display:"flex",gap:"6px",marginTop:"8px",flexWrap:"wrap"}}>
                        <span className="pill" style={{background:"rgba(0,232,122,0.1)",color:"#00E87A",border:"1px solid rgba(0,232,122,0.25)"}}>Grade {s.grade}</span>
                        <span className="pill" style={{background:`${s.c}10`,color:s.c,border:`1px solid ${s.c}30`}}>RR {s.rr}</span>
                      </div>
                    </div>
                    <span style={{color:s.c,fontSize:"12px",transition:"transform .2s",transform:openSetup===i?"rotate(180deg)":"none",flexShrink:0,marginTop:"4px"}}>▼</span>
                  </div>
                  <div className="mono" style={{fontSize:"10px",color:"var(--mid)",marginTop:"10px"}}>{s.pairs}</div>
                  <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7",marginTop:"8px",paddingTop:"10px",borderTop:"1px solid var(--b1)"}}>{s.summary}</div>
                  {openSetup===i&&(
                    <div style={{marginTop:"16px",paddingTop:"14px",borderTop:"1px solid var(--b1)",animation:"slideDown .25s ease"}}>
                      <div className="mono" style={{fontSize:"8px",color:s.c,letterSpacing:".3em",marginBottom:"10px"}}>EXECUTION CHECKLIST</div>
                      {s.steps.map((step,j)=>(
                        <div key={j} style={{display:"flex",gap:"10px",padding:"8px 0",borderBottom:j<s.steps.length-1?"1px solid rgba(255,255,255,0.04)":"none"}}>
                          <span className="mono" style={{fontSize:"11px",color:s.c,minWidth:"24px",fontWeight:700,paddingTop:"1px"}}>0{j+1}</span>
                          <div style={{fontSize:"12px",color:"var(--muted)",lineHeight:"1.6"}}>{step}</div>
                        </div>
                      ))}
                      <div style={{marginTop:"12px",padding:"12px 14px",background:"rgba(234,88,12,0.05)",borderRadius:"8px",border:"1px solid rgba(234,88,12,0.15)",fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>
                        <span style={{color:"var(--gold)",fontWeight:700,display:"inline-flex",alignItems:"center",gap:"4px"}}><Zap size={12}/>TIP — </span>{s.tip}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {!isVault&&<PreviewGate onUpgrade={openUpgrade} previewCount={FREE_SETUPS} total={SETUPS.length} label={`${SETUPS.length - FREE_SETUPS} more setups with full checklists unlocked with Vault`}>{null}</PreviewGate>}
          </>
        )}

        {/* ── PAIRS ── */}
        {tab===4&&(
          <>
            <SectionHead title="TRADEABLE PAIRS" sub="8 INSTRUMENTS — DEEP ANALYSIS — KILLZONE MAPS — ICT RATINGS" c="#38BDF8" compact/>
            {!isVault?(
              <GhostWrapper
                accentColor="#38BDF8"
                icon={<Globe size={30} style={{color:"#38BDF8"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>8 INSTRUMENTS.<br/>ZERO GUESSWORK.</>}
                subline="XAUUSD, NAS100, EURUSD, GBPUSD, GBPJPY, US30, BTC, Silver — deep analysis, killzone maps, correlations, news drivers, pip values and ICT ratings."
                features={[
                  {icon:<Clock size={14}/>,      label:"Killzone maps",      c:"#38BDF8"},
                  {icon:<DollarSign size={14}/>,  label:"Pip values",         c:"#EA580C"},
                  {icon:<Target size={14}/>,      label:"ICT ratings",        c:"#00E87A"},
                  {icon:<Shield size={14}/>,      label:"Correlations",       c:"#FB923C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:"12px"}}>
                  {PAIRS_DATA.map((p,i)=>(
                    <div key={i} className="card" style={{padding:"16px",borderColor:`${p.c}18`}}>
                      <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px"}}>
                        <PairSymbol sym={p.icon} c={p.c} size={28}/>
                        <div><div className="disp" style={{fontSize:"17px",color:p.c}}>{p.pair}</div><div style={{fontSize:"11px",color:"var(--mid)"}}>{p.name}</div></div>
                        <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginLeft:"auto"}}>{p.type}</div>
                      </div>
                      <div style={{fontSize:"11px",color:"var(--muted)",lineHeight:"1.5"}}>{p.why.slice(0,80)}...</div>
                    </div>
                  ))}
                </div>
              </GhostWrapper>
            ):(
              <div style={{display:"grid",gap:"14px"}}>
                {PAIRS_DATA.map((p,i)=>{
                  const isOpen=openPair===i;
                  const DIFF_C={"BEGINNER":"#00E87A","INTERMEDIATE":"#EA580C","ADVANCED":"#F87171"};
                  return(
                    <div key={p.pair} className="card" style={{borderColor:isOpen?`${p.c}44`:"var(--b1)",boxShadow:isOpen?`0 0 0 1px ${p.c}18,0 16px 48px rgba(0,0,0,0.55)`:"",animation:`floatIn .35s ${i*.05}s ease both`,transition:"border-color .2s,box-shadow .2s"}}>
                      <div style={{position:"absolute",top:0,left:0,right:0,height:"3px",background:`linear-gradient(to right,${p.c},${p.c}44)`,borderRadius:"12px 12px 0 0",opacity:isOpen?1:.3,transition:"opacity .2s"}}/>
                      {isOpen&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 100% 0%,${p.c}07 0%,transparent 50%)`,pointerEvents:"none",borderRadius:"12px"}}/>}

                      {/* ── HEADER ROW ── */}
                      <div onClick={()=>setOpenPair(isOpen?null:i)} style={{padding:"18px 20px",cursor:"pointer",display:"flex",alignItems:"center",gap:"14px",flexWrap:"wrap",position:"relative"}}>
                        <PairSymbol sym={p.icon} c={p.c} size={36}/>
                        <div style={{flex:1,minWidth:"160px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap",marginBottom:"3px"}}>
                            <div className="disp" style={{fontSize:"clamp(20px,4vw,28px)",letterSpacing:".08em",color:p.c}}>{p.pair}</div>
                            <span className="badge" style={{color:p.c,borderColor:`${p.c}33`,fontSize:"8px"}}>{p.type}</span>
                            <span className="badge" style={{color:DIFF_C[p.difficulty]||"var(--mid)",borderColor:`${DIFF_C[p.difficulty]||"var(--b2)"}33`,fontSize:"8px"}}>{p.difficulty}</span>
                          </div>
                          <div style={{fontSize:"13px",color:"var(--mid)",fontWeight:500}}>{p.name}</div>
                        </div>
                        {/* Stats */}
                        <div style={{display:"flex",gap:"12px",flexWrap:"wrap",alignItems:"center"}}>
                          {[
                            {l:"SPREAD",v:p.spread,c:p.c},
                            {l:"AVG DAILY",v:p.adr,c:"var(--muted)"},
                            {l:"ICT RATING",v:p.ictiRating,c:p.ictiRating==="A+"?"#00E87A":p.ictiRating==="A"||p.ictiRating==="A-"?"#EA580C":"#38BDF8"},
                          ].map((s,si)=>(
                            <div key={si} style={{textAlign:"center"}}>
                              <div className="mono" style={{fontSize:"7px",color:"var(--dim)",letterSpacing:".15em",marginBottom:"2px"}}>{s.l}</div>
                              <div className="mono" style={{fontSize:"11px",color:s.c,fontWeight:700}}>{s.v}</div>
                            </div>
                          ))}
                          <div style={{fontSize:"14px"}}>{p.vol}</div>
                        </div>
                        <ChevronRight size={15} style={{color:"var(--dim)",transform:isOpen?"rotate(90deg)":"none",transition:"transform .2s",flexShrink:0}}/>
                      </div>

                      {/* Summary always visible */}
                      <div style={{padding:"0 20px 16px",fontSize:"13px",color:"var(--muted)",lineHeight:"1.75",position:"relative"}}>{p.why}</div>

                      {/* ── EXPANDED CONTENT ── */}
                      {isOpen&&(
                        <div style={{borderTop:"1px solid var(--b1)",animation:"slideDown .25s ease",position:"relative"}}>

                          {/* Characteristics */}
                          <div style={{padding:"16px 20px",borderBottom:"1px solid var(--b1)"}}>
                            <div className="mono" style={{fontSize:"8px",color:p.c,letterSpacing:".3em",marginBottom:"10px"}}>KEY CHARACTERISTICS</div>
                            <div style={{display:"grid",gap:"7px"}}>
                              {p.characteristics.map((ch,ci)=>(
                                <div key={ci} style={{display:"flex",gap:"9px",alignItems:"flex-start"}}>
                                  <div style={{width:"16px",height:"16px",borderRadius:"4px",background:`${p.c}12`,border:`1px solid ${p.c}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:"1px"}}>
                                    <CheckCircle2 size={9} style={{color:p.c}}/>
                                  </div>
                                  <div style={{fontSize:"12px",color:"var(--muted)",lineHeight:"1.6"}}>{ch}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Killzones */}
                          <div style={{padding:"16px 20px",borderBottom:"1px solid var(--b1)"}}>
                            <div className="mono" style={{fontSize:"8px",color:"#00E87A",letterSpacing:".3em",marginBottom:"10px"}}>KILLZONE SCHEDULE (EAT)</div>
                            <div style={{display:"grid",gap:"6px"}}>
                              {p.kz.map((k,ki)=>{
                                const isAvoid=k.toLowerCase().includes("avoid");
                                return(
                                  <div key={ki} style={{display:"flex",gap:"9px",alignItems:"flex-start",padding:"8px 10px",background:isAvoid?"rgba(248,113,113,0.05)":"rgba(0,232,122,0.04)",borderRadius:"7px",border:`1px solid ${isAvoid?"rgba(248,113,113,0.15)":"rgba(0,232,122,0.12)"}`}}>
                                    <span style={{color:isAvoid?"#F87171":"#00E87A",fontSize:"11px",flexShrink:0,marginTop:"1px"}}>{isAvoid?<X size={11}/>:"→"}</span>
                                    <div style={{fontSize:"12px",color:isAvoid?"rgba(248,113,113,0.8)":"var(--muted)",lineHeight:"1.6"}}>{k}</div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Correlations + News */}
                          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0",borderBottom:"1px solid var(--b1)"}}>
                            <div style={{padding:"16px 20px",borderRight:"1px solid var(--b1)"}}>
                              <div className="mono" style={{fontSize:"8px",color:"#A78BFA",letterSpacing:".3em",marginBottom:"10px"}}>CORRELATIONS</div>
                              <div style={{display:"grid",gap:"6px"}}>
                                {p.correlated.map((co,ci)=>(
                                  <div key={ci} style={{fontSize:"11px",color:"var(--muted)",lineHeight:"1.5",display:"flex",gap:"7px",alignItems:"flex-start"}}>
                                    <span style={{color:"#A78BFA",flexShrink:0,fontSize:"10px",marginTop:"1px"}}>⟷</span>{co}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div style={{padding:"16px 20px"}}>
                              <div className="mono" style={{fontSize:"8px",color:"#F87171",letterSpacing:".3em",marginBottom:"10px"}}>NEWS DRIVERS</div>
                              <div style={{display:"grid",gap:"6px"}}>
                                {p.news.map((n,ni)=>(
                                  <div key={ni} style={{fontSize:"11px",color:"var(--muted)",lineHeight:"1.5",display:"flex",gap:"7px",alignItems:"flex-start"}}>
                                    <span style={{color:"#F87171",flexShrink:0,fontSize:"10px",marginTop:"1px"}}>!</span>{n}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Pip + Sizing + Ratings */}
                          <div style={{padding:"16px 20px",borderBottom:"1px solid var(--b1)",display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:"8px"}}>
                            {[
                              {l:"PIP VALUE",v:p.pip,c:p.c},
                              {l:"POSITION SIZING",v:p.size,c:"#00E87A"},
                              {l:"ICT SETUP RATING",v:p.ictiRating,c:p.ictiRating==="A+"?"#00E87A":"#EA580C"},
                              {l:"SILVER BULLET RATING",v:p.sbRating,c:"#EA580C"},
                            ].map((item,ii)=>(
                              <div key={ii} style={{padding:"12px 14px",background:`${item.c}07`,borderRadius:"8px",border:`1px solid ${item.c}18`}}>
                                <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".15em",marginBottom:"5px"}}>{item.l}</div>
                                <div style={{fontSize:"12px",color:item.c,fontWeight:600,lineHeight:"1.5"}}>{item.v}</div>
                              </div>
                            ))}
                          </div>

                          {/* Pro Tips */}
                          <div style={{padding:"16px 20px"}}>
                            <div className="mono" style={{fontSize:"8px",color:"#EA580C",letterSpacing:".3em",marginBottom:"10px"}}><Zap size={11} style={{marginRight:"5px"}}/>BLAZETRADEZ TIPS</div>
                            <div style={{display:"grid",gap:"8px"}}>
                              {p.tips.map((tip,ti)=>(
                                <div key={ti} style={{padding:"10px 14px",background:"rgba(234,88,12,0.04)",borderRadius:"8px",border:"1px solid rgba(234,88,12,0.12)",borderLeft:"3px solid rgba(234,88,12,0.5)",fontSize:"13px",color:"var(--muted)",lineHeight:"1.7"}}>{tip}</div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ── JOURNAL ── */}
        {tab===5&&(
          <>
            <SectionHead title="TRADE JOURNAL" sub="LOG EVERY TRADE — TRACK YOUR EDGE — PERSISTENT STORAGE" c="#A78BFA" compact/>
            {isVault?<JournalTab initialEntry={journalPrefill} onMount={()=>setJournalPrefill(null)}/>:(
              <GhostWrapper
                accentColor="#A78BFA"
                icon={<BookMarked size={30} style={{color:"#A78BFA"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>AUTOMATE YOUR<br/>ANALYTICS</>}
                subline="Track your win rate, average risk-to-reward, and streaks automatically with persistent storage. Your edge becomes visible over time."
                features={[
                  {icon:<PieChart size={14}/>,  label:"Win rate tracker",c:"#00E87A"},
                  {icon:<Activity size={14}/>,  label:"RR over time",    c:"#A78BFA"},
                  {icon:<BarChart2 size={14}/>, label:"Setup breakdown", c:"#38BDF8"},
                  {icon:<LineChart size={14}/>, label:"Streak tracking", c:"#EA580C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(100px,1fr))",gap:"8px",marginBottom:"12px"}}>
                  {[{l:"TRADES",v:"24",c:"#EA580C"},{l:"WIN RATE",v:"68%",c:"#00E87A"},{l:"WINS",v:"16",c:"#00E87A"},{l:"LOSSES",v:"6",c:"#F87171"},{l:"BE",v:"2",c:"#EA580C"},{l:"AVG RR",v:"2.8:1",c:"#38BDF8"}].map((s,i)=>(
                    <div key={i} className="card" style={{padding:"12px",textAlign:"center",borderColor:`${s.c}15`}}>
                      <div className="disp" style={{fontSize:"22px",color:s.c}}>{s.v}</div>
                      <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginTop:"3px"}}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{overflow:"hidden"}}>
                  {[{pair:"XAUUSD",dir:"LONG",setup:"Silver Bullet",result:"WIN",rr:"3.2"},{pair:"NAS100",dir:"SHORT",setup:"London Sweep",result:"WIN",rr:"2.8"},{pair:"EURUSD",dir:"LONG",setup:"OTE+FVG",result:"LOSS",rr:"1.0"},{pair:"BTCUSDT",dir:"LONG",setup:"HTF OB+LTF FVG",result:"WIN",rr:"4.1"}].map((t,i)=>(
                    <div key={i} style={{display:"flex",gap:"8px",padding:"10px 14px",borderBottom:i<3?"1px solid var(--b1)":"none",alignItems:"center",background:i%2===0?"transparent":"rgba(255,255,255,0.01)"}}>
                      <span className="disp" style={{fontSize:"13px",color:"var(--gold)",minWidth:"64px"}}>{t.pair}</span>
                      <span className="pill" style={{background:t.dir==="LONG"?"rgba(0,232,122,0.08)":"rgba(248,113,113,0.08)",color:t.dir==="LONG"?"#00E87A":"#F87171",border:`1px solid ${t.dir==="LONG"?"rgba(0,232,122,0.25)":"rgba(248,113,113,0.25)"}`,fontSize:"10px"}}>{t.dir}</span>
                      <span className="badge" style={{color:"var(--mid)",borderColor:"var(--b2)",fontSize:"8px"}}>{t.setup}</span>
                      <span className="mono" style={{marginLeft:"auto",fontSize:"10px",color:"var(--mid)"}}>{t.rr}:1</span>
                      <span className="disp" style={{fontSize:"15px",color:t.result==="WIN"?"#00E87A":"#F87171"}}>{t.result}</span>
                    </div>
                  ))}
                </div>
              </GhostWrapper>
            )}
          </>
        )}

        {/* ── CALCS ── */}
        {tab===6&&(
          <>
            <SectionHead title="CALCULATORS" sub="POSITION SIZE · RISK/REWARD · DAILY TARGETS" c="#FB923C" compact/>
            {isVault?<CalcTab/>:(
              <GhostWrapper
                accentColor="#FB923C"
                icon={<Calculator size={30} style={{color:"#FB923C"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>PRECISION RISK<br/>MANAGEMENT</>}
                subline="Instantly calculate your exact position size, risk/reward metrics, and daily targets — calibrated to strict 1–2% ICT risk rules. Stop guessing lot sizes."
                features={[
                  {icon:<DollarSign size={14}/>,label:"Position sizer",  c:"#FB923C"},
                  {icon:<Percent size={14}/>,   label:"RR calculator",   c:"#EA580C"},
                  {icon:<Target size={14}/>,    label:"Daily planner",   c:"#00E87A"},
                  {icon:<Shield size={14}/>,    label:"ICT risk rules",  c:"#38BDF8"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div style={{display:"flex",gap:"8px",marginBottom:"12px",flexWrap:"wrap"}}>
                  {["POSITION SIZE","RISK / REWARD","DAILY TARGETS"].map((l,i)=>(
                    <div key={i} style={{flex:"1 1 auto",padding:"10px 14px",background:i===0?"rgba(251,146,60,0.08)":"rgba(255,255,255,0.03)",border:`1px solid ${i===0?"rgba(251,146,60,0.3)":"var(--b2)"}`,borderRadius:"8px",textAlign:"center",fontWeight:700,fontSize:"11px",color:i===0?"#FB923C":"var(--dim)"}}>{l}</div>
                  ))}
                </div>
                <div className="card" style={{padding:"22px",borderColor:"rgba(251,146,60,0.12)"}}>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:"14px",marginBottom:"16px"}}>
                    {[{l:"ACCOUNT",v:"$1,000",bar:50},{l:"RISK %",v:"1%",bar:20},{l:"STOP",v:"20 pts",bar:35},{l:"INSTRUMENT",v:"XAUUSD",bar:0}].map((f,i)=>(
                      <div key={i}>
                        <div className="mono" style={{fontSize:"8px",color:"var(--dim)",letterSpacing:".18em",marginBottom:"6px"}}>{f.l}</div>
                        <div className="disp" style={{fontSize:"22px",color:"#FB923C",marginBottom:"6px"}}>{f.v}</div>
                        {f.bar>0&&<div style={{height:"3px",background:"var(--b2)",borderRadius:"2px"}}><div style={{height:"100%",background:"#FB923C55",borderRadius:"2px",width:`${f.bar}%`}}/></div>}
                      </div>
                    ))}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"8px",paddingTop:"14px",borderTop:"1px solid var(--b1)"}}>
                    {[{l:"RISK AMT",v:"$10",c:"#F87171"},{l:"LOT SIZE",v:"0.01",c:"#00E87A"},{l:"AT 3:1",v:"$30",c:"#EA580C"}].map((s,i)=>(
                      <div key={i} className="card" style={{padding:"12px",textAlign:"center",borderColor:`${s.c}18`}}>
                        <div className="disp" style={{fontSize:"20px",color:s.c}}>{s.v}</div>
                        <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginTop:"3px"}}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </GhostWrapper>
            )}
          </>
        )}

        {/* ── SETUP OF THE DAY ── */}
        {tab===7&&(
          <>
            {isVault?<SetupOfTheDay user={user} isAdmin={isAdmin}/>:(
              <GhostWrapper
                accentColor="#00E87A"
                icon={<Pin size={30} style={{color:"#00E87A"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>TODAY'S<br/>PINNED SETUP</>}
                subline="One A+ setup pinned by Blazetradez every morning. Entry zone, stop loss, take profit, HTF reasoning and invalidation — all in one card."
                features={[
                  {icon:<Target size={14}/>,    label:"Entry zone",      c:"#38BDF8"},
                  {icon:<Shield size={14}/>,    label:"Stop + TP",       c:"#F87171"},
                  {icon:<TrendingUp size={14}/>,label:"HTF reasoning",   c:"#EA580C"},
                  {icon:<AlertTriangle size={14}/>,label:"Invalidation",  c:"#FB923C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div className="card" style={{padding:"22px 24px",borderColor:"rgba(0,232,122,0.2)"}}>
                  <div style={{display:"flex",gap:"12px",alignItems:"center",marginBottom:"14px"}}>
                    <div className="disp" style={{fontSize:"28px",color:"#00E87A"}}>XAUUSD</div>
                    <div className="pill" style={{background:"rgba(0,232,122,0.12)",color:"#00E87A",border:"1px solid rgba(0,232,122,0.3)"}}>GRADE A+</div>
                    <div className="badge" style={{color:"#EA580C",borderColor:"rgba(234,88,12,0.3)",marginLeft:"auto"}}>BLAZETRADEZ PICK</div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"8px",marginBottom:"12px"}}>
                    {[{l:"ENTRY",v:"2641–2645"},{l:"STOP",v:"Below 2636"},{l:"TARGET",v:"2668 BSL"}].map((s,i)=>(
                      <div key={i} style={{padding:"10px",background:"rgba(255,255,255,0.03)",borderRadius:"8px"}}>
                        <div className="mono" style={{fontSize:"8px",color:"var(--dim)",marginBottom:"3px"}}>{s.l}</div>
                        <div style={{fontSize:"12px",color:"var(--text)",fontWeight:600}}>{s.v}</div>
                      </div>
                    ))}
                  </div>
                  {[60,80,45].map((w,i)=><div key={i} style={{height:"8px",background:"var(--b2)",borderRadius:"4px",width:`${w}%`,marginBottom:"8px"}}/>)}
                </div>
              </GhostWrapper>
            )}
          </>
        )}

        {/* ── CHEAT SHEET ── */}
        {tab===8&&(
          <>
            {isVault?<CheatSheet/>:(
              <GhostWrapper
                accentColor="var(--gold)"
                icon={<BookText size={30} style={{color:"var(--gold)"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>ICT<br/>CHEAT SHEET</>}
                subline="36 terms across 6 categories — Market Structure, Liquidity, Price Concepts, Sessions, PD Arrays, Entry Rules. Searchable. Copyable."
                features={[
                  {icon:<BookText size={14}/>,  label:"36 ICT terms",    c:"#EA580C"},
                  {icon:<Target size={14}/>,    label:"Searchable",      c:"#38BDF8"},
                  {icon:<Copy size={14}/>,      label:"Copy all",        c:"#00E87A"},
                  {icon:<Zap size={14}/>,       label:"Entry sequence",  c:"#FB923C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,340px),1fr))",gap:"10px"}}>
                  {CHEAT_SECTIONS.slice(0,4).map((s,i)=>(
                    <div key={i} className="card" style={{padding:"14px 16px",borderColor:`${s.c}18`}}>
                      <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(to right,${s.c},${s.c}44)`,borderRadius:"12px 12px 0 0"}}/>
                      <div className="disp" style={{fontSize:"13px",color:s.c,letterSpacing:".08em",marginBottom:"8px"}}>{s.title}</div>
                      {s.items.slice(0,2).map((item,j)=>(
                        <div key={j} style={{display:"flex",gap:"8px",marginBottom:"5px"}}>
                          <span className="mono" style={{fontSize:"9px",color:s.c,minWidth:"60px",fontWeight:700}}>{item.term}</span>
                          <span style={{fontSize:"11px",color:"var(--dim)",lineHeight:"1.4"}}>{item.def.slice(0,40)}...</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </GhostWrapper>
            )}
          </>
        )}

        {/* ── MONTHLY TRACKER ── */}
        {tab===9&&(
          <>
            {isVault?<MonthlyTracker/>:(
              <GhostWrapper
                accentColor="#A78BFA"
                icon={<CalendarRange size={30} style={{color:"#A78BFA"}}/>}
                tag="VAULT EXCLUSIVE"
                headline={<>MONTHLY<br/>PERFORMANCE</>}
                subline="Click any day to log your % P&L. Visual calendar fills with green, red, and gold. See your trading patterns at a glance."
                features={[
                  {icon:<CalendarRange size={14}/>,label:"Visual calendar",  c:"#A78BFA"},
                  {icon:<PieChart size={14}/>,     label:"Win rate stats",   c:"#00E87A"},
                  {icon:<Activity size={14}/>,     label:"P&L tracking",     c:"#38BDF8"},
                  {icon:<Trophy size={14}/>,       label:"Best/worst day",   c:"#EA580C"},
                ]}
                onUpgrade={openUpgrade}
              >
                <div className="card" style={{padding:"16px"}}>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"4px",marginBottom:"6px"}}>
                    {["S","M","T","W","T","F","S"].map((d,i)=><div key={i} className="mono" style={{fontSize:"8px",color:"var(--dim)",textAlign:"center"}}>{d}</div>)}
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"4px"}}>
                    {[...Array(31)].map((_,i)=>{
                      const pcts=[null,2.1,null,-0.8,null,null,1.4,null,3.2,-1.2,null,null,0.9,2.4,null,-0.5,1.8,null,null,4.1,-0.3,null,1.1,null,null,null,2.8,-1.5,null,0.6,null];
                      const p=pcts[i];
                      return <div key={i} style={{aspectRatio:"1",borderRadius:"5px",background:p===null?"rgba(255,255,255,0.02)":p>0?"rgba(0,232,122,0.18)":p<0?"rgba(248,113,113,0.18)":"rgba(234,88,12,0.14)",border:`1px solid ${p===null?"var(--b1)":p>0?"rgba(0,232,122,0.3)":p<0?"rgba(248,113,113,0.3)":"rgba(234,88,12,0.3)"}`,display:"flex",alignItems:"center",justifyContent:"center",minHeight:"28px"}}>
                        {p!==null&&<span className="mono" style={{fontSize:"7px",color:p>0?"#00E87A":p<0?"#F87171":"#EA580C",fontWeight:700}}>{p>0?"+":""}{p}</span>}
                      </div>;
                    })}
                  </div>
                </div>
              </GhostWrapper>
            )}
          </>
        )}

        {/* ── ADMIN ── */}
        {tab===10&&isAdmin&&<AdminDashboard user={user}/>}

        {/* ── COMMUNITY ── */}
        {tab===11&&<CommunityTab isVault={isVault} onUpgrade={openUpgrade}/>}

        {/* ── CONFLUENCE CHECKER ── */}
        {tab===12&&(
          <>
            <SectionHead title="CONFLUENCE CHECKER" sub="CHECK ALL ICT FACTORS BEFORE ENTERING ANY TRADE" c="var(--gold)" compact/>
            {isVault
              ?<ConfluenceChecker setTab={setTab} onPrefillJournal={setJournalPrefill}/>
              :<GhostWrapper
                  accentColor="var(--gold)"
                  icon={<CheckSquare size={30} style={{color:"var(--gold)"}}/>}
                  tag="VAULT EXCLUSIVE"
                  headline={<>PRE-TRADE<br/>CONFLUENCE</>}
                  subline="Score your ICT setup across 17 factors before every trade. Stop entering low-probability setups."
                  features={[
                    {icon:<CheckSquare size={14}/>,label:"17-factor checklist",c:"var(--gold)"},
                    {icon:<Activity size={14}/>,   label:"Live score 0–100",   c:"#00E87A"},
                    {icon:<Target size={14}/>,     label:"A+ setup detection", c:"#38BDF8"},
                    {icon:<BookMarked size={14}/>, label:"Journal pre-fill",   c:"#A78BFA"},
                  ]}
                  onUpgrade={openUpgrade}
                >
                  <div className="card" style={{padding:"16px"}}><div style={{height:"40px",background:"var(--b2)",borderRadius:"4px",width:"60%",marginBottom:"10px"}}/><div style={{height:"12px",background:"var(--b1)",borderRadius:"4px",width:"90%"}}/></div>
                </GhostWrapper>
            }
          </>
        )}

          </div>{/* end page-transition */}
        </main>

        <footer style={{textAlign:"center",padding:"22px 16px",borderTop:"1px solid var(--b1)",fontFamily:"'Share Tech Mono',monospace",fontSize:"9px",color:"var(--dim)",letterSpacing:".3em",background:"rgba(7,7,15,0.9)",backdropFilter:"blur(8px)",position:"relative",zIndex:1}}>
          BLAZEZONE · ICT METHODOLOGY · {new Date().getFullYear()} · NOT FINANCIAL ADVICE
        </footer>
      </div>{/* end content-area */}

      <MobileNav tab={tab} setTab={(t)=>{setTab(t);setMobileDrawer(false);}} isAdmin={isAdmin} openDrawer={()=>setMobileDrawer(true)}/>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────
export default function App(){
  const[session,setSession]=useState(null);
  const[loading,setLoading]=useState(true);
  const[profile,setProfile]=useState({tier:"FREE",is_admin:false});
  const loadingRef=useRef(false); // guard against double-call

  // Derive admin status from env var — works even if DB row is missing
  const isAdminEmail=(email="")=>{
    const admin=import.meta.env.VITE_ADMIN_EMAIL||"";
    return !!(admin&&email.toLowerCase()===admin.toLowerCase());
  };

  useEffect(()=>{
    // getSession handles the initial page-load session
    supabase.auth.getSession().then(({data:{session}})=>{
      setSession(session);
      if(session)loadProfile(session.user);
      else setLoading(false);
    });

    // onAuthStateChange handles subsequent sign-in / sign-out / token-refresh
    // Skip INITIAL_SESSION — getSession above already handles it
    const{data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
      if(event==="INITIAL_SESSION")return;
      setSession(session);
      if(session)loadProfile(session.user);
      else{setProfile({tier:"FREE",is_admin:false});setLoading(false);}
    });
    return()=>subscription.unsubscribe();
  },[]);

  const loadProfile=async(user)=>{
    // Prevent concurrent duplicate calls from getSession + onAuthStateChange
    if(loadingRef.current)return;
    loadingRef.current=true;

    const uid=user.id;
    const email=user.email||"";
    const adminFlag=isAdminEmail(email);
    setDbUserId(uid);

    try{
      // 1. Try fetching existing profile row
      const{data,error}=await supabase.from("profiles").select("*").eq("id",uid).maybeSingle();
      if(error)throw error;

      if(data){
        // Row exists — patch is_admin if the email matches admin but flag not set
        if(adminFlag&&(!data.is_admin||data.tier!=="VAULT")){
          await supabase.from("profiles").update({is_admin:true,tier:"VAULT"}).eq("id",uid);
          setProfile({...data,is_admin:true,tier:"VAULT"});
        }else{
          setProfile(data);
        }
      }else{
        // No row yet (trigger didn't fire) — insert it
        const fresh={id:uid,email,tier:adminFlag?"VAULT":"FREE",is_admin:adminFlag};
        const{data:inserted}=await supabase
          .from("profiles").upsert(fresh,{onConflict:"id"}).select().maybeSingle();
        setProfile(inserted||fresh);
      }
    }catch(e){
      console.error("[Auth] loadProfile error:",e.message);
      // DB unreachable or RLS block — fall back to email-only detection
      setProfile({id:uid,email,tier:adminFlag?"VAULT":"FREE",is_admin:adminFlag});
    }finally{
      loadingRef.current=false;
      setLoading(false);
    }
  };

  const handleTierUpgrade=(tier)=>{
    setProfile(p=>({...p,tier}));
    if(session?.user?.id)
      supabase.from("profiles").update({tier}).eq("id",session.user.id);
  };

  // ── Auth modal state (lifted here so landing page never unmounts) ──
  const[showAuthModal,setShowAuthModal]=useState(false);
  const[authMode,setAuthMode]=useState("signin");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[confirm,setConfirm]=useState("");
  const[showPw,setShowPw]=useState(false);
  const[err,setErr]=useState("");
  const[authLoading,setAuthLoading]=useState(false);
  const[shake,setShake]=useState(false);
  const doShake=()=>{setShake(true);setTimeout(()=>setShake(false),600);};
  const openAuthModal=(m="signup")=>{setAuthMode(m);setErr("");setShowAuthModal(true);};
  const handleSignIn=async()=>{
    if(!email||!password){setErr("Enter your email and password");doShake();return;}
    setAuthLoading(true);setErr("");
    const{error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
    setAuthLoading(false);
    if(error){setErr(error.message);doShake();}
  };
  const handleSignUp=async()=>{
    if(!email||!password){setErr("Enter your email and password");doShake();return;}
    if(password!==confirm){setErr("Passwords don't match");doShake();return;}
    if(password.length<6){setErr("Minimum 6 characters");doShake();return;}
    setAuthLoading(true);setErr("");
    const{error}=await supabase.auth.signUp({email:email.trim(),password});
    setAuthLoading(false);
    if(error){setErr(error.message);doShake();}
    else setAuthMode("check_email");
  };
  const handleForgot=async()=>{
    if(!email){setErr("Enter your email address");doShake();return;}
    setAuthLoading(true);setErr("");
    const{error}=await supabase.auth.resetPasswordForEmail(email.trim());
    setAuthLoading(false);
    if(error){setErr(error.message);doShake();}
    else setAuthMode("check_email");
  };
  const errBox=msg=>msg&&(
    <div style={{display:"flex",alignItems:"center",gap:"8px",color:"#F87171",fontSize:"12px",marginTop:"10px",padding:"10px 14px",background:"rgba(248,113,113,0.07)",borderRadius:"8px",border:"1px solid rgba(248,113,113,0.18)",animation:"fadeUp .2s ease"}}>
      <AlertTriangle size={13} style={{flexShrink:0}}/>{msg}
    </div>
  );

  return(
    <>
      <style>{FONTS+CSS}</style>
      <div style={{position:"fixed",left:0,right:0,height:"2px",background:"linear-gradient(to right,transparent 0%,rgba(234,88,12,0.12) 35%,rgba(251,146,60,0.1) 65%,transparent 100%)",animation:"scan 9s linear infinite",pointerEvents:"none",zIndex:9999,top:0}}/>
      {loading&&(
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh",position:"relative",zIndex:1}}>
          <div style={{textAlign:"center"}}>
            <div className="mono" style={{color:"var(--gold)",fontSize:"13px",letterSpacing:".4em",animation:"blink 1s infinite",marginBottom:"20px"}}>LOADING VAULT...</div>
            <div style={{display:"flex",gap:"5px",justifyContent:"center"}}>
              {[0,1,2,3,4].map(i=><div key={i} style={{width:"3px",height:"22px",background:"var(--gold)",opacity:.3,borderRadius:"2px",animation:`pulse 1s ${i*.14}s infinite`}}/>)}
            </div>
          </div>
        </div>
      )}
      {!loading&&!session&&<AuthScreen openAuthModal={openAuthModal}/>}
      {!session&&showAuthModal&&(
        <div onClick={()=>setShowAuthModal(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",backdropFilter:"blur(8px)",zIndex:9000,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",animation:"overlayIn .2s ease"}}>
          <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:"420px",position:"relative",animation:"floatIn .25s ease"}}>
            <button onClick={()=>setShowAuthModal(false)} style={{position:"absolute",top:"-40px",right:0,background:"none",border:"none",color:"rgba(255,255,255,0.4)",cursor:"pointer",padding:"8px"}}><X size={18}/></button>
            {authMode==="check_email"?(
              <div style={{padding:"32px 28px",background:"rgba(13,13,28,0.97)",borderRadius:"16px",border:"1px solid rgba(0,232,122,0.2)",textAlign:"center"}}>
                <div style={{width:"52px",height:"52px",borderRadius:"50%",background:"rgba(0,232,122,0.1)",border:"1px solid rgba(0,232,122,0.3)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><CheckCircle2 size={24} style={{color:"#00E87A"}}/></div>
                <div style={{fontWeight:700,fontSize:"16px",color:"#00E87A",marginBottom:"10px"}}>Check Your Email</div>
                <div style={{fontSize:"13px",color:"var(--muted)",lineHeight:"1.7",marginBottom:"20px"}}>Sent a link to <strong style={{color:"var(--text)"}}>{email}</strong>. Click it to confirm.</div>
                <button className="auth-btn-ghost" onClick={()=>setAuthMode("signin")}>← Back to sign in</button>
              </div>
            ):authMode==="forgot"?(
              <div style={{background:"rgba(13,13,28,0.97)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.08)",padding:"28px 24px",backdropFilter:"blur(12px)"}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"20px",justifyContent:"center"}}>
                  <RefreshCw size={13} style={{color:"#38BDF8",opacity:.8}}/>
                  <span className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".3em"}}>PASSWORD RESET</span>
                </div>
                <div style={shake?{animation:"shake 0.5s ease"}:{}}>
                  <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"6px"}}>YOUR EMAIL</div>
                  <input type="email" value={email} onChange={e=>{setEmail(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&handleForgot()} placeholder="your@email.com" className="auth-inp" style={{fontSize:"15px",letterSpacing:".05em"}} autoFocus/>
                  {errBox(err)}
                  <button className="auth-btn-primary" onClick={handleForgot} disabled={authLoading} style={{background:"linear-gradient(135deg,rgba(56,189,248,0.25),rgba(56,189,248,0.1))",border:"1px solid rgba(56,189,248,0.45)",color:"#38BDF8",marginTop:"12px",marginBottom:"10px",opacity:authLoading?0.7:1}}>
                    <RefreshCw size={15} strokeWidth={2}/>{authLoading?"Sending...":"Send Reset Link"}
                  </button>
                  <button className="auth-btn-ghost" onClick={()=>{setAuthMode("signin");setErr("");}}>← Back to sign in</button>
                </div>
              </div>
            ):(
              <div style={{background:"rgba(13,13,28,0.97)",borderRadius:"16px",border:"1px solid rgba(255,255,255,0.08)",overflow:"hidden",backdropFilter:"blur(12px)"}}>
                <div style={{height:"3px",background:"linear-gradient(to right,#EA580C,#FB923C,#F472B6)"}}/>
                <div style={{padding:"26px 24px"}}>
                  <div style={{display:"flex",background:"rgba(255,255,255,0.03)",borderRadius:"9px",padding:"3px",marginBottom:"20px",border:"1px solid rgba(255,255,255,0.06)"}}>
                    {[{id:"signin",l:"SIGN IN"},{id:"signup",l:"JOIN VAULT"}].map(m=>(
                      <button key={m.id} onClick={()=>{setAuthMode(m.id);setErr("");setConfirm("");}} style={{flex:1,padding:"9px",border:"none",borderRadius:"7px",cursor:"pointer",fontWeight:700,fontSize:"11px",letterSpacing:".1em",fontFamily:"'Share Tech Mono',monospace",transition:"all .18s",background:authMode===m.id?"rgba(234,88,12,0.12)":"transparent",color:authMode===m.id?"var(--gold)":"var(--dim)",outline:"none"}}>{m.l}</button>
                    ))}
                  </div>
                  <div style={shake?{animation:"shake 0.5s ease"}:{}}>
                    <div style={{marginBottom:"13px"}}>
                      <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"6px"}}>EMAIL</div>
                      <input type="email" value={email} onChange={e=>{setEmail(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&(authMode==="signin"?handleSignIn():handleSignUp())} placeholder="your@email.com" className="auth-inp" style={{fontSize:"15px",letterSpacing:".05em"}} autoFocus/>
                    </div>
                    <div style={{position:"relative",marginBottom:authMode==="signup"?"13px":"0"}}>
                      <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"6px"}}>PASSWORD</div>
                      <input type={showPw?"text":"password"} value={password} onChange={e=>{setPassword(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&(authMode==="signin"?handleSignIn():handleSignUp())} placeholder={authMode==="signup"?"Min. 6 characters":"Enter your password"} className="auth-inp" style={{fontSize:"15px"}}/>
                      <button onClick={()=>setShowPw(!showPw)} style={{position:"absolute",right:"14px",bottom:"14px",background:"none",border:"none",color:"var(--dim)",cursor:"pointer",padding:"4px",display:"flex"}}>{showPw?<EyeOff size={15}/>:<Eye size={15}/>}</button>
                    </div>
                    {authMode==="signup"&&(
                      <div>
                        <div className="mono" style={{fontSize:"9px",color:"var(--dim)",letterSpacing:".25em",marginBottom:"6px"}}>CONFIRM PASSWORD</div>
                        <input type="password" value={confirm} onChange={e=>{setConfirm(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&handleSignUp()} placeholder="Repeat your password" className="auth-inp" style={{fontSize:"15px"}}/>
                      </div>
                    )}
                    {errBox(err)}
                    <button className="auth-btn-primary" onClick={authMode==="signin"?handleSignIn:handleSignUp} disabled={authLoading}
                      style={{background:authLoading?"rgba(234,88,12,0.1)":authMode==="signin"?"linear-gradient(135deg,#EA580C,#FB923C)":"linear-gradient(135deg,#00E87A,#00C46A)",color:"#07070F",marginTop:"13px",boxShadow:authLoading?"none":authMode==="signin"?"0 6px 24px rgba(234,88,12,0.35)":"0 6px 24px rgba(0,232,122,0.3)",opacity:authLoading?0.7:1,cursor:authLoading?"not-allowed":"pointer"}}>
                      {authLoading?"Processing...":authMode==="signin"?<><KeyRound size={16} strokeWidth={2}/>Enter the Vault</>:<><ShieldCheck size={16} strokeWidth={2}/>Create Account</>}
                    </button>
                    {authMode==="signin"&&<button className="auth-btn-ghost" onClick={()=>{setAuthMode("forgot");setErr("");}} style={{marginTop:"10px"}}>Forgot password? Reset via email</button>}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {!loading&&session&&(
        <Platform
          onLock={()=>supabase.auth.signOut()}
          user={session.user}
          isAdmin={profile.is_admin}
          initialTier={profile.tier}
          onTierUpgrade={handleTierUpgrade}
        />
      )}
    </>
  );
}
