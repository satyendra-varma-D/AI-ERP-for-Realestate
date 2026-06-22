import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, Building2, Users, CalendarDays, Handshake,
  UserCog, DollarSign, BarChart3, Sparkles, Settings, Search, Bell,
  Plus, ArrowUpRight, ArrowDownRight, MapPin, Phone, Mail, TrendingUp,
  Home, MoreHorizontal, X, AlertCircle, Circle, MessageSquare, FileText,
  Bot, Send, Target, Zap, Star, Command, Menu, ChevronRight, ChevronDown,
  LayoutGrid, List, AlignJustify, SlidersHorizontal, Download, Upload,
  RefreshCw, Activity
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

type NavId =
  | "dashboard" | "properties" | "owners" | "customers" | "leads"
  | "visits" | "deals" | "employees" | "finance" | "analytics"
  | "ai" | "settings";

type ViewMode = "grid" | "list" | "table";

// ─── Data ─────────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", revenue: 420000, target: 380000 },
  { month: "Feb", revenue: 380000, target: 400000 },
  { month: "Mar", revenue: 510000, target: 450000 },
  { month: "Apr", revenue: 475000, target: 460000 },
  { month: "May", revenue: 620000, target: 500000 },
  { month: "Jun", revenue: 588000, target: 540000 },
  { month: "Jul", revenue: 710000, target: 580000 },
];

const conversionData = [
  { name: "Leads", value: 340 },
  { name: "Qualified", value: 198 },
  { name: "Visits", value: 124 },
  { name: "Negotiation", value: 67 },
  { name: "Closed", value: 38 },
];

const pieData = [
  { name: "Residential", value: 54, color: "#2563EB" },
  { name: "Commercial", value: 28, color: "#10B981" },
  { name: "Rental", value: 18, color: "#8B5CF6" },
];

const properties = [
  { id: "P001", title: "Skyline Residences, Tower A", location: "Business Bay, Dubai", type: "Apartment", price: "AED 2,400,000", status: "Available", beds: 2, baths: 2, sqft: "1,250", owner: "Khalid Al Mansouri", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop&auto=format", badge: "Hot" },
  { id: "P002", title: "Marina Heights Penthouse", location: "Dubai Marina, Dubai", type: "Penthouse", price: "AED 8,750,000", status: "Reserved", beds: 4, baths: 4, sqft: "3,800", owner: "Sarah Chen", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop&auto=format", badge: "Exclusive" },
  { id: "P003", title: "The Grove Villa", location: "Arabian Ranches, Dubai", type: "Villa", price: "AED 5,200,000", status: "Available", beds: 5, baths: 5, sqft: "4,500", owner: "Ahmed Al Farsi", img: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&h=400&fit=crop&auto=format", badge: null },
  { id: "P004", title: "Downtown Loft Studio", location: "Downtown Dubai", type: "Studio", price: "AED 920,000", status: "Available", beds: 0, baths: 1, sqft: "620", owner: "Priya Sharma", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop&auto=format", badge: "New" },
  { id: "P005", title: "JBR Beachfront Apartment", location: "Jumeirah Beach Residence", type: "Apartment", price: "AED 3,100,000", status: "Negotiation", beds: 3, baths: 3, sqft: "1,800", owner: "Omar Hassan", img: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&h=400&fit=crop&auto=format", badge: null },
  { id: "P006", title: "DIFC Office Suite 14F", location: "DIFC, Dubai", type: "Commercial", price: "AED 4,600,000", status: "Available", beds: 0, baths: 2, sqft: "2,200", owner: "Al Zaabi Holdings", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&auto=format", badge: null },
];

const owners = [
  { id: "O001", name: "Khalid Al Mansouri", type: "Individual", phone: "+971 55 111 0001", email: "khalid@mansouri.ae", city: "Dubai", properties: 3, status: "Active", avatar: "KM", commission: "AED 124K", since: "Jan 2022", rm: "Arjun Mehta" },
  { id: "O002", name: "Sarah Chen", type: "Individual", phone: "+971 52 222 0002", email: "sarah@invest.hk", city: "Hong Kong", properties: 1, status: "Active", avatar: "SC", commission: "AED 87K", since: "Mar 2023", rm: "Sara Ahmed" },
  { id: "O003", name: "Ahmed Al Farsi", type: "Individual", phone: "+971 50 333 0003", email: "ahmed@alfarsi.ae", city: "Abu Dhabi", properties: 2, status: "Active", avatar: "AF", commission: "AED 210K", since: "Jul 2021", rm: "Arjun Mehta" },
  { id: "O004", name: "Priya Sharma", type: "Individual", phone: "+971 56 444 0004", email: "priya@sharma.in", city: "Dubai", properties: 1, status: "Active", avatar: "PS", commission: "AED 38K", since: "Nov 2023", rm: "Ravi Kumar" },
  { id: "O005", name: "Omar Hassan", type: "Individual", phone: "+971 54 555 0005", email: "omar@hassan.ae", city: "Sharjah", properties: 1, status: "Inactive", avatar: "OH", commission: "AED 62K", since: "Apr 2022", rm: "Sara Ahmed" },
  { id: "O006", name: "Al Zaabi Holdings", type: "Company", phone: "+971 4 666 0006", email: "info@alzaabi.ae", city: "Dubai", properties: 4, status: "Active", avatar: "AZ", commission: "AED 345K", since: "Feb 2020", rm: "Arjun Mehta" },
];

const leads = [
  { id: "L001", name: "James Whitmore", phone: "+971 55 123 4567", email: "james@whitmore.com", requirement: "3BR Apartment, AED 2.5M", status: "Hot", source: "Website", assigned: "Arjun Mehta", time: "2 hours ago", score: 92 },
  { id: "L002", name: "Mariam Al Rashid", phone: "+971 50 987 6543", email: "mariam@email.ae", requirement: "Villa, Arabian Ranches, AED 5–7M", status: "Warm", source: "Referral", assigned: "Sara Ahmed", time: "5 hours ago", score: 76 },
  { id: "L003", name: "David Park", phone: "+971 52 234 5678", email: "david.park@corp.com", requirement: "Office Space, DIFC, 2000+ sqft", status: "Hot", source: "LinkedIn", assigned: "Unassigned", time: "1 hour ago", score: 88 },
  { id: "L004", name: "Nadia Volkov", phone: "+971 56 345 6789", email: "nadia@volkov.ru", requirement: "Investment flat, Marina, AED 1–2M", status: "Cold", source: "WhatsApp", assigned: "Ravi Kumar", time: "Yesterday", score: 34 },
  { id: "L005", name: "Chen Wei", phone: "+971 54 456 7890", email: "chenwei@invest.hk", requirement: "Portfolio of 3+ units, anywhere", status: "Warm", source: "Event", assigned: "Arjun Mehta", time: "3 hours ago", score: 71 },
];

const customers = [
  { id: "C001", name: "James Whitmore", email: "james@whitmore.com", phone: "+971 55 123 4567", type: "Buyer", status: "Active", deals: 1, value: "AED 2.4M", avatar: "JW", lastContact: "Today, 10:30 AM", city: "Dubai" },
  { id: "C002", name: "Mariam Al Rashid", email: "mariam@email.ae", phone: "+971 50 987 6543", type: "Buyer", status: "Prospect", deals: 0, value: "AED 6M", avatar: "MA", lastContact: "Yesterday", city: "Sharjah" },
  { id: "C003", name: "Robert Tanaka", email: "r.tanaka@finance.jp", phone: "+971 55 678 9012", type: "Investor", status: "Active", deals: 4, value: "AED 18.2M", avatar: "RT", lastContact: "Jun 18", city: "Tokyo / Dubai" },
  { id: "C004", name: "Fatima Al Noor", email: "fatima@alnoor.ae", phone: "+971 52 789 0123", type: "Tenant", status: "Active", deals: 1, value: "AED 120K/yr", avatar: "FN", lastContact: "Jun 15", city: "Abu Dhabi" },
  { id: "C005", name: "Michael Reed", email: "mreed@globalcorp.com", phone: "+971 56 890 1234", type: "Corporate", status: "VIP", deals: 7, value: "AED 42.5M", avatar: "MR", lastContact: "Today, 9:15 AM", city: "Dubai" },
];

const visits = [
  { id: "V001", property: "Skyline Residences, Tower A", customer: "James Whitmore", broker: "Arjun Mehta", time: "10:00 AM", date: "Today", status: "Confirmed", address: "Business Bay, Dubai", type: "In-person" },
  { id: "V002", property: "Marina Heights Penthouse", customer: "Robert Tanaka", broker: "Sara Ahmed", time: "2:00 PM", date: "Today", status: "Pending", address: "Dubai Marina", type: "In-person" },
  { id: "V003", property: "The Grove Villa", customer: "Mariam Al Rashid", broker: "Ravi Kumar", time: "11:30 AM", date: "Tomorrow", status: "Confirmed", address: "Arabian Ranches", type: "In-person" },
  { id: "V004", property: "DIFC Office Suite 14F", customer: "David Park", broker: "Arjun Mehta", time: "4:00 PM", date: "Today", status: "Confirmed", address: "DIFC, Dubai", type: "Virtual" },
];

const deals = [
  { id: "D001", property: "Skyline Residences 1204", customer: "James Whitmore", value: "AED 2,400,000", stage: "Agreement", commission: "AED 72,000", broker: "Arjun Mehta", date: "Jun 22", probability: 85 },
  { id: "D002", property: "Marina Heights Penthouse", customer: "Robert Tanaka", value: "AED 8,750,000", stage: "Negotiation", commission: "AED 262,500", broker: "Sara Ahmed", date: "Jul 5", probability: 60 },
  { id: "D003", property: "JBR Unit 3B-22", customer: "Priya Sharma", value: "AED 3,100,000", stage: "Due Diligence", commission: "AED 93,000", broker: "Ravi Kumar", date: "Jun 30", probability: 75 },
  { id: "D004", property: "Downtown Studio 18F", customer: "Chen Wei", value: "AED 920,000", stage: "Closed", commission: "AED 27,600", broker: "Arjun Mehta", date: "Jun 15", probability: 100 },
  { id: "D005", property: "The Grove Villa 7", customer: "Mariam Al Rashid", value: "AED 5,200,000", stage: "Prospecting", commission: "AED 156,000", broker: "Sara Ahmed", date: "Aug 1", probability: 25 },
];

const employees = [
  { id: "E001", name: "Arjun Mehta", role: "Senior Broker", email: "arjun@aibos.ae", phone: "+971 55 111 2222", avatar: "AM", leads: 28, deals: 7, revenue: "AED 1.2M", status: "Active", rating: 4.8, dept: "Sales" },
  { id: "E002", name: "Sara Ahmed", role: "Broker", email: "sara@aibos.ae", phone: "+971 50 222 3333", avatar: "SA", leads: 19, deals: 4, revenue: "AED 820K", status: "Active", rating: 4.5, dept: "Sales" },
  { id: "E003", name: "Ravi Kumar", role: "Field Executive", email: "ravi@aibos.ae", phone: "+971 52 333 4444", avatar: "RK", leads: 14, deals: 3, revenue: "AED 540K", status: "Active", rating: 4.2, dept: "Operations" },
  { id: "E004", name: "Lena Petrova", role: "Telecaller", email: "lena@aibos.ae", phone: "+971 56 444 5555", avatar: "LP", leads: 62, deals: 0, revenue: "—", status: "Active", rating: 4.6, dept: "Inside Sales" },
  { id: "E005", name: "Omar Farouk", role: "Broker", email: "omar@aibos.ae", phone: "+971 54 555 6666", avatar: "OF", leads: 11, deals: 2, revenue: "AED 380K", status: "On Leave", rating: 4.0, dept: "Sales" },
];

const activities = [
  { id: 1, type: "deal", text: "Deal closed — Downtown Studio 18F", user: "Arjun Mehta", time: "32 min ago", icon: "deal" },
  { id: 2, type: "lead", text: "New hot lead: David Park (Office, DIFC)", user: "System", time: "1 hr ago", icon: "lead" },
  { id: 3, type: "visit", text: "Visit confirmed — Skyline Tower A with James Whitmore", user: "Arjun Mehta", time: "2 hr ago", icon: "visit" },
  { id: 4, type: "note", text: "Follow-up note added on Mariam Al Rashid", user: "Sara Ahmed", time: "3 hr ago", icon: "note" },
  { id: 5, type: "property", text: "New property listed — DIFC Office Suite 14F", user: "Omar Farouk", time: "5 hr ago", icon: "property" },
  { id: 6, type: "deal", text: "Negotiation started — Marina Heights Penthouse", user: "Sara Ahmed", time: "Yesterday", icon: "deal" },
];

const aiMessages = [
  { role: "assistant", content: "Good morning! Here is your briefing for today:\n\n**4 visits scheduled** — next at 10:00 AM (Skyline Tower A with James Whitmore).\n\n**3 hot leads** need follow-up before noon. I recommend calling David Park first — highest intent score (88).\n\n**1 deal** ready for agreement signing — Skyline Residences with James Whitmore.\n\nWould you like me to draft the follow-up messages or prepare the agreement?" }
];

// ─── Shared style constants ───────────────────────────────────────────────────

const inputCls = "w-full bg-muted/40 border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-card transition-colors";
const selectCls = "w-full bg-muted/40 border border-border rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:bg-card transition-colors cursor-pointer";
const iconBtnCls = "w-8 h-8 flex items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors shrink-0";

// ─── Utility components ───────────────────────────────────────────────────────

function Badge({ label, variant }: { label: string; variant: "hot" | "warm" | "cold" | "success" | "warning" | "purple" | "gray" | "blue" | "exclusive" | "new" }) {
  const map: Record<string, string> = {
    hot: "bg-red-50 text-red-600 border border-red-100",
    warm: "bg-amber-50 text-amber-600 border border-amber-100",
    cold: "bg-slate-100 text-slate-500 border border-slate-200",
    success: "bg-emerald-50 text-emerald-600 border border-emerald-100",
    warning: "bg-amber-50 text-amber-600 border border-amber-100",
    purple: "bg-purple-50 text-purple-600 border border-purple-100",
    gray: "bg-slate-100 text-slate-500",
    blue: "bg-blue-50 text-blue-600 border border-blue-100",
    exclusive: "bg-purple-50 text-purple-600 border border-purple-100",
    new: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${map[variant]}`}>{label}</span>;
}

function Avatar({ initials, size = "md", color }: { initials: string; size?: "sm" | "md" | "lg"; color?: string }) {
  const colors = ["bg-blue-500", "bg-emerald-500", "bg-purple-500", "bg-amber-500", "bg-red-500", "bg-indigo-500"];
  const hash = initials.charCodeAt(0) + (initials.charCodeAt(1) || 0);
  const bg = color || colors[hash % colors.length];
  const sz = size === "sm" ? "w-7 h-7 text-xs" : size === "lg" ? "w-10 h-10 text-base" : "w-8 h-8 text-sm";
  return <div className={`${sz} ${bg} rounded-full flex items-center justify-center text-white font-semibold shrink-0 select-none`}>{initials}</div>;
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? "text-red-600 bg-red-50" : score >= 60 ? "text-amber-600 bg-amber-50" : "text-slate-500 bg-slate-100";
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${color}`}><Zap className="w-3 h-3" />{score}</span>;
}

function KpiCard({ label, value, change, changeLabel, icon, iconBg }: { label: string; value: string; change: number; changeLabel: string; icon: React.ReactNode; iconBg: string }) {
  const positive = change >= 0;
  return (
    <div className="bg-card rounded-2xl border border-border p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>{icon}</div>
        <span className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-emerald-600" : "text-red-500"}`}>
          {positive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {Math.abs(change)}%
        </span>
      </div>
      <div>
        <p className="text-2xl font-semibold text-foreground tracking-tight">{value}</p>
        <p className="text-sm text-muted-foreground mt-0.5">{label}</p>
      </div>
      <p className="text-xs text-muted-foreground">{changeLabel}</p>
    </div>
  );
}

// ─── Drawer System ────────────────────────────────────────────────────────────

function RightDrawer({ open, onClose, title, subtitle, progress, children, footer, wide = false }: {
  open: boolean; onClose: () => void; title: string; subtitle?: string;
  progress?: number; children: React.ReactNode; footer?: React.ReactNode; wide?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      const id = requestAnimationFrame(() => setTimeout(() => setAnimating(true), 10));
      return () => cancelAnimationFrame(id as unknown as number);
    } else {
      setAnimating(false);
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ${animating ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <div className={`relative flex flex-col bg-card shadow-2xl transition-transform duration-300 ${animating ? "translate-x-0" : "translate-x-full"} ${wide ? "w-[45vw] min-w-[480px] max-w-[720px]" : "w-[400px]"}`}>
        <div className="shrink-0 px-6 py-4 border-b border-border">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-foreground">{title}</h2>
              {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
            </div>
            <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground shrink-0 mt-0.5">
              <X className="w-4 h-4" />
            </button>
          </div>
          {progress !== undefined && (
            <div className="mt-3">
              <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                <span>Profile completion</span>
                <span className="font-medium text-foreground">{progress}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">{children}</div>
        {footer && <div className="shrink-0 border-t border-border">{footer}</div>}
      </div>
    </div>
  );
}

function DrawerSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left" onClick={() => setOpen(v => !v)}>
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="p-4 space-y-3">{children}</div>}
    </div>
  );
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="flex items-center gap-1 text-xs font-medium text-muted-foreground mb-1.5">
        {label}{required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function DrawerFooter({ onDiscard, onDraft, onSave, onSaveAdd, saveLabel = "Save" }: {
  onDiscard: () => void; onDraft?: () => void; onSave: () => void; onSaveAdd?: () => void; saveLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-6 py-4 bg-card">
      <button onClick={onDiscard} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Discard</button>
      <div className="flex gap-2">
        {onDraft && <button onClick={onDraft} className="px-4 py-2 text-sm border border-border rounded-xl text-foreground hover:bg-muted transition-colors">Save Draft</button>}
        <button onClick={onSave} className="px-4 py-2 text-sm bg-muted text-foreground rounded-xl hover:bg-muted/70 transition-colors">{saveLabel}</button>
        {onSaveAdd && <button onClick={onSaveAdd} className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-xl hover:bg-blue-700 transition-colors">Save &amp; Add Another</button>}
      </div>
    </div>
  );
}

// ─── Module Header ────────────────────────────────────────────────────────────

function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (v: ViewMode) => void }) {
  return (
    <div className="flex items-center bg-muted rounded-xl p-0.5 gap-0.5">
      {([
        { id: "grid" as ViewMode, icon: <LayoutGrid className="w-3.5 h-3.5" /> },
        { id: "list" as ViewMode, icon: <List className="w-3.5 h-3.5" /> },
        { id: "table" as ViewMode, icon: <AlignJustify className="w-3.5 h-3.5" /> },
      ]).map(item => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          title={item.id.charAt(0).toUpperCase() + item.id.slice(1) + " view"}
          className={`p-1.5 rounded-lg transition-colors ${view === item.id ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
}

function ModuleHeader({ title, subtitle, addLabel, onAdd, onFilter, onExport, onRefresh, view, onView, search, onSearch, hideViewToggle }: {
  title: string; subtitle: string; addLabel?: string; onAdd?: () => void;
  onFilter?: () => void; onExport?: () => void; onRefresh?: () => void;
  view?: ViewMode; onView?: (v: ViewMode) => void;
  search?: string; onSearch?: (v: string) => void;
  hideViewToggle?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 flex-wrap">
      <div className="shrink-0">
        <h1 className="text-xl font-semibold text-foreground">{title}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {onSearch !== undefined && (
          <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 w-52">
            <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <input
              type="text"
              value={search}
              onChange={e => onSearch(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
          </div>
        )}
        {!hideViewToggle && view && onView && <ViewToggle view={view} onChange={onView} />}
        {onFilter && (
          <button onClick={onFilter} title="Filters" className={iconBtnCls}>
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        )}
        <button title="Import" className={iconBtnCls}><Upload className="w-4 h-4" /></button>
        {onExport && <button onClick={onExport} title="Export" className={iconBtnCls}><Download className="w-4 h-4" /></button>}
        {!onExport && <button title="Export" className={iconBtnCls}><Download className="w-4 h-4" /></button>}
        {onRefresh && <button onClick={onRefresh} title="Refresh" className={iconBtnCls}><RefreshCw className="w-4 h-4" /></button>}
        {!onRefresh && <button title="Refresh" className={iconBtnCls}><RefreshCw className="w-4 h-4" /></button>}
        <button title="More actions" className={iconBtnCls}><MoreHorizontal className="w-4 h-4" /></button>
        {addLabel && onAdd && (
          <button onClick={onAdd} className="flex items-center gap-2 bg-primary text-primary-foreground text-sm px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            {addLabel}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Filter Drawer ────────────────────────────────────────────────────────────

type FilterSection = { title: string; fields: { label: string; type: "select" | "range"; options?: string[] }[] };

function FilterDrawer({ open, onClose, title, sections }: { open: boolean; onClose: () => void; title: string; sections: FilterSection[] }) {
  const [tab, setTab] = useState<"basic" | "advanced" | "saved">("basic");
  return (
    <RightDrawer open={open} onClose={onClose} title={`Filter ${title}`} subtitle="Refine your results"
      footer={
        <div className="flex items-center justify-between gap-3 px-6 py-4 bg-card">
          <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">Reset All</button>
          <button className="px-5 py-2 bg-primary text-primary-foreground text-sm rounded-xl hover:bg-blue-700 transition-colors">Apply Filters</button>
        </div>
      }
    >
      <div className="flex gap-1 p-1 bg-muted rounded-xl mb-2">
        {(["basic", "advanced", "saved"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${tab === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            {t === "basic" ? "Basic" : t === "advanced" ? "Advanced" : "Saved"}
          </button>
        ))}
      </div>
      {tab === "saved" ? (
        <div className="text-center py-10 text-muted-foreground text-sm">No saved filters yet.</div>
      ) : (
        sections.map(section => (
          <DrawerSection key={section.title} title={section.title} defaultOpen>
            {section.fields.map(field => (
              <FormField key={field.label} label={field.label}>
                {field.type === "range" ? (
                  <div className="grid grid-cols-2 gap-2">
                    <input type="number" placeholder="Min" className={inputCls} />
                    <input type="number" placeholder="Max" className={inputCls} />
                  </div>
                ) : (
                  <select className={selectCls}>
                    <option value="">All</option>
                    {field.options?.map(o => <option key={o}>{o}</option>)}
                  </select>
                )}
              </FormField>
            ))}
          </DrawerSection>
        ))
      )}
    </RightDrawer>
  );
}

// ─── Add Drawers ──────────────────────────────────────────────────────────────

function useFormProgress(form: Record<string, string>, requiredKeys: string[]) {
  const filled = requiredKeys.filter(k => form[k] && form[k].trim() !== "").length;
  return Math.round((filled / requiredKeys.length) * 100);
}

function AddPropertyDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const required = ["type", "title", "address", "price", "owner"];
  const progress = useFormProgress(form, required);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Property" subtitle="New property listing" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} onSaveAdd={onClose} saveLabel="Save Property" />}>
      <DrawerSection title="Basic Information">
        <FormField label="Property Type" required><select className={selectCls} onChange={set("type")}><option value="">Select type</option>{["Apartment","Villa","Penthouse","Studio","Commercial","Office","Warehouse"].map(o=><option key={o}>{o}</option>)}</select></FormField>
        <FormField label="Listing Type"><select className={selectCls} onChange={set("listing")}><option value="">Select</option><option>For Sale</option><option>For Rent</option><option>Off-Plan</option></select></FormField>
        <FormField label="Status"><select className={selectCls} onChange={set("status")}><option value="">Select</option><option>Available</option><option>Reserved</option><option>Sold</option><option>Off Market</option></select></FormField>
        <FormField label="Title" required><input className={inputCls} placeholder="e.g. Skyline Residences 12A" onChange={set("title")} /></FormField>
        <FormField label="Description"><textarea className={inputCls + " h-20 resize-none"} placeholder="Describe the property..." onChange={set("desc")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Location">
        <FormField label="Address" required><input className={inputCls} placeholder="Building, Street" onChange={set("address")} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="City"><select className={selectCls} onChange={set("city")}><option value="">City</option><option>Dubai</option><option>Abu Dhabi</option><option>Sharjah</option></select></FormField>
          <FormField label="Area"><input className={inputCls} placeholder="e.g. Business Bay" onChange={set("area")} /></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Latitude"><input className={inputCls} placeholder="25.2048" onChange={set("lat")} /></FormField>
          <FormField label="Longitude"><input className={inputCls} placeholder="55.2708" onChange={set("lng")} /></FormField>
        </div>
      </DrawerSection>
      <DrawerSection title="Property Details">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Bedrooms"><select className={selectCls} onChange={set("beds")}><option value="">—</option>{["Studio","1","2","3","4","5","6+"].map(o=><option key={o}>{o}</option>)}</select></FormField>
          <FormField label="Bathrooms"><select className={selectCls} onChange={set("baths")}><option value="">—</option>{["1","2","3","4","5+"].map(o=><option key={o}>{o}</option>)}</select></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Area (sqft)"><input className={inputCls} placeholder="e.g. 1250" onChange={set("sqft")} /></FormField>
          <FormField label="Parking"><select className={selectCls} onChange={set("parking")}><option value="">—</option><option>None</option><option>1</option><option>2</option><option>3+</option></select></FormField>
        </div>
        <FormField label="Furnishing"><select className={selectCls} onChange={set("furnishing")}><option value="">Select</option><option>Furnished</option><option>Semi-Furnished</option><option>Unfurnished</option></select></FormField>
      </DrawerSection>
      <DrawerSection title="Pricing">
        <FormField label="Sale Price (AED)" required><input className={inputCls} placeholder="e.g. 2,400,000" onChange={set("price")} /></FormField>
        <FormField label="Rent Price (AED/yr)"><input className={inputCls} placeholder="e.g. 120,000" onChange={set("rent")} /></FormField>
        <FormField label="Security Deposit"><input className={inputCls} placeholder="e.g. 10,000" onChange={set("deposit")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Assignment">
        <FormField label="Owner" required><select className={selectCls} onChange={set("owner")}><option value="">Select owner</option>{owners.map(o=><option key={o.id}>{o.name}</option>)}</select></FormField>
        <FormField label="Assigned Executive"><select className={selectCls} onChange={set("exec")}><option value="">Select executive</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
        <FormField label="Availability Date"><input type="date" className={inputCls} onChange={set("avail")} /></FormField>
        <FormField label="Internal Notes"><textarea className={inputCls + " h-16 resize-none"} placeholder="Internal notes..." onChange={set("notes")} /></FormField>
      </DrawerSection>
      <DrawerSection title="AI Assistant" defaultOpen={false}>
        <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
          <p className="text-xs font-medium text-blue-700 mb-1 flex items-center gap-1"><Sparkles className="w-3 h-3" />AI Suggested Price</p>
          <p className="text-sm font-semibold text-blue-800">AED 2,350,000 – 2,550,000</p>
          <p className="text-xs text-blue-600 mt-0.5">Based on 12 comparable properties in Business Bay</p>
        </div>
        <button className="w-full py-2 text-sm text-blue-600 border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"><Sparkles className="w-3.5 h-3.5" />Generate AI Description</button>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddOwnerDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["firstName", "lastName", "phone", "email"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Owner" subtitle="New property owner record" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} onSaveAdd={onClose} saveLabel="Save Owner" />}>
      <DrawerSection title="Owner Information">
        <FormField label="Owner Type"><select className={selectCls} onChange={set("ownerType")}><option value="">Select</option><option>Individual</option><option>Company</option><option>Trust</option></select></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="First Name" required><input className={inputCls} placeholder="First name" onChange={set("firstName")} /></FormField>
          <FormField label="Last Name" required><input className={inputCls} placeholder="Last name" onChange={set("lastName")} /></FormField>
        </div>
        <FormField label="Company Name"><input className={inputCls} placeholder="If applicable" onChange={set("company")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Contact Details">
        <FormField label="Phone" required><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("phone")} /></FormField>
        <FormField label="WhatsApp"><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("whatsapp")} /></FormField>
        <FormField label="Email" required><input className={inputCls} placeholder="email@example.com" onChange={set("email")} /></FormField>
        <FormField label="Communication Preference"><select className={selectCls} onChange={set("commPref")}><option value="">Select</option><option>WhatsApp</option><option>Email</option><option>Phone</option></select></FormField>
      </DrawerSection>
      <DrawerSection title="Address">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Country"><select className={selectCls} onChange={set("country")}><option value="">Country</option><option>UAE</option><option>India</option><option>UK</option><option>USA</option></select></FormField>
          <FormField label="City"><input className={inputCls} placeholder="City" onChange={set("city")} /></FormField>
        </div>
        <FormField label="Full Address"><input className={inputCls} placeholder="Street, area" onChange={set("address")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Identity & Banking" defaultOpen={false}>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Emirates ID / PAN"><input className={inputCls} placeholder="ID number" onChange={set("pan")} /></FormField>
          <FormField label="GST / VAT No"><input className={inputCls} placeholder="Optional" onChange={set("gst")} /></FormField>
        </div>
        <FormField label="Bank Account (IBAN)"><input className={inputCls} placeholder="AE xx xxxx..." onChange={set("iban")} /></FormField>
        <FormField label="Bank Name"><input className={inputCls} placeholder="e.g. Emirates NBD" onChange={set("bank")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Assignment">
        <FormField label="Relationship Manager"><select className={selectCls} onChange={set("rm")}><option value="">Select RM</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
        <FormField label="Tags"><input className={inputCls} placeholder="e.g. VIP, Investor (comma separated)" onChange={set("tags")} /></FormField>
        <FormField label="Notes"><textarea className={inputCls + " h-20 resize-none"} placeholder="Internal notes..." onChange={set("notes")} /></FormField>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddCustomerDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["firstName", "lastName", "phone", "email", "type"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Customer" subtitle="New customer record" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} onSaveAdd={onClose} saveLabel="Save Customer" />}>
      <DrawerSection title="Customer Information">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Customer Type" required><select className={selectCls} onChange={set("type")}><option value="">Select</option><option>Buyer</option><option>Tenant</option><option>Investor</option><option>Corporate</option></select></FormField>
          <FormField label="Lead Source"><select className={selectCls} onChange={set("source")}><option value="">Source</option><option>Website</option><option>Referral</option><option>WhatsApp</option><option>Event</option><option>Walk-in</option></select></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="First Name" required><input className={inputCls} placeholder="First name" onChange={set("firstName")} /></FormField>
          <FormField label="Last Name" required><input className={inputCls} placeholder="Last name" onChange={set("lastName")} /></FormField>
        </div>
        <FormField label="Phone" required><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("phone")} /></FormField>
        <FormField label="WhatsApp"><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("whatsapp")} /></FormField>
        <FormField label="Email" required><input className={inputCls} placeholder="email@example.com" onChange={set("email")} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Occupation"><input className={inputCls} placeholder="e.g. Engineer" onChange={set("occupation")} /></FormField>
          <FormField label="Company"><input className={inputCls} placeholder="Company name" onChange={set("company")} /></FormField>
        </div>
      </DrawerSection>
      <DrawerSection title="Requirements">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Budget Min (AED)"><input className={inputCls} placeholder="500,000" onChange={set("budgetMin")} /></FormField>
          <FormField label="Budget Max (AED)"><input className={inputCls} placeholder="3,000,000" onChange={set("budgetMax")} /></FormField>
        </div>
        <FormField label="Preferred Location"><input className={inputCls} placeholder="e.g. Business Bay, JBR" onChange={set("location")} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Property Type"><select className={selectCls} onChange={set("propType")}><option value="">Any</option><option>Apartment</option><option>Villa</option><option>Penthouse</option><option>Studio</option></select></FormField>
          <FormField label="Bedrooms"><select className={selectCls} onChange={set("beds")}><option value="">Any</option><option>Studio</option><option>1BR</option><option>2BR</option><option>3BR</option><option>4BR+</option></select></FormField>
        </div>
        <FormField label="Move-in Date"><input type="date" className={inputCls} onChange={set("moveIn")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Assignment">
        <FormField label="Assigned Executive"><select className={selectCls} onChange={set("exec")}><option value="">Select executive</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
        <FormField label="Tags"><input className={inputCls} placeholder="e.g. VIP, Hot, Investor" onChange={set("tags")} /></FormField>
        <FormField label="Notes"><textarea className={inputCls + " h-16 resize-none"} placeholder="Additional notes..." onChange={set("notes")} /></FormField>
      </DrawerSection>
      <DrawerSection title="AI Recommendations" defaultOpen={false}>
        <div className="p-3 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-100">
          <p className="text-xs font-medium text-purple-700 mb-2 flex items-center gap-1"><Sparkles className="w-3 h-3" />Matching Properties</p>
          {properties.slice(0,2).map(p => <div key={p.id} className="flex items-center gap-2 py-1.5"><div className="w-8 h-8 bg-muted rounded-lg overflow-hidden shrink-0"><img src={p.img} alt={p.title} className="w-full h-full object-cover" /></div><div className="min-w-0"><p className="text-xs font-medium text-foreground truncate">{p.title}</p><p className="text-xs text-muted-foreground">{p.price}</p></div></div>)}
        </div>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddLeadDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["source", "priority", "status", "name", "phone"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Lead" subtitle="New lead record" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} onSaveAdd={onClose} saveLabel="Save Lead" />}>
      <DrawerSection title="Lead Classification">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Lead Source" required><select className={selectCls} onChange={set("source")}><option value="">Source</option><option>Website</option><option>WhatsApp</option><option>Referral</option><option>LinkedIn</option><option>Event</option><option>Walk-in</option></select></FormField>
          <FormField label="Lead Type"><select className={selectCls} onChange={set("type")}><option value="">Type</option><option>Buyer</option><option>Tenant</option><option>Investor</option></select></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Priority" required><select className={selectCls} onChange={set("priority")}><option value="">Priority</option><option>Hot</option><option>Warm</option><option>Cold</option></select></FormField>
          <FormField label="Status" required><select className={selectCls} onChange={set("status")}><option value="">Status</option><option>New</option><option>Contacted</option><option>Qualified</option><option>Nurturing</option></select></FormField>
        </div>
      </DrawerSection>
      <DrawerSection title="Customer Information">
        <FormField label="Full Name" required><input className={inputCls} placeholder="Full name" onChange={set("name")} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Phone" required><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("phone")} /></FormField>
          <FormField label="Email"><input className={inputCls} placeholder="email@example.com" onChange={set("email")} /></FormField>
        </div>
      </DrawerSection>
      <DrawerSection title="Requirements">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Budget Min"><input className={inputCls} placeholder="AED" onChange={set("budgetMin")} /></FormField>
          <FormField label="Budget Max"><input className={inputCls} placeholder="AED" onChange={set("budgetMax")} /></FormField>
        </div>
        <FormField label="Property Requirement"><textarea className={inputCls + " h-16 resize-none"} placeholder="e.g. 3BR Apartment, sea view, furnished..." onChange={set("requirement")} /></FormField>
        <FormField label="Preferred Areas"><input className={inputCls} placeholder="e.g. Marina, JBR, Downtown" onChange={set("areas")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Assignment &amp; Follow-up">
        <FormField label="Assigned Executive"><select className={selectCls} onChange={set("exec")}><option value="">Select executive</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
        <FormField label="Follow-up Date"><input type="datetime-local" className={inputCls} onChange={set("followup")} /></FormField>
        <FormField label="Next Action"><input className={inputCls} placeholder="e.g. Call, Schedule visit, Send brochure" onChange={set("nextAction")} /></FormField>
        <FormField label="Notes"><textarea className={inputCls + " h-16 resize-none"} onChange={set("notes")} /></FormField>
      </DrawerSection>
      <DrawerSection title="AI Insights" defaultOpen={false}>
        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
          <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
          <div><p className="text-xs font-medium text-blue-700">AI Lead Score</p><p className="text-lg font-semibold text-blue-800">—</p><p className="text-xs text-blue-600">Fill in details to generate score</p></div>
        </div>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddVisitDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["customer", "property", "exec", "date", "time"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Schedule Visit" subtitle="Book a property visit" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onSave={onClose} saveLabel="Schedule Visit" />}>
      <DrawerSection title="Participants">
        <FormField label="Customer" required><select className={selectCls} onChange={set("customer")}><option value="">Select customer</option>{customers.map(c=><option key={c.id}>{c.name}</option>)}</select></FormField>
        <FormField label="Property" required><select className={selectCls} onChange={set("property")}><option value="">Select property</option>{properties.map(p=><option key={p.id}>{p.title}</option>)}</select></FormField>
        <FormField label="Owner"><select className={selectCls} onChange={set("owner")}><option value="">Select owner</option>{owners.map(o=><option key={o.id}>{o.name}</option>)}</select></FormField>
        <FormField label="Assigned Executive" required><select className={selectCls} onChange={set("exec")}><option value="">Select executive</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
      </DrawerSection>
      <DrawerSection title="Visit Details">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Visit Date" required><input type="date" className={inputCls} onChange={set("date")} /></FormField>
          <FormField label="Visit Time" required><input type="time" className={inputCls} onChange={set("time")} /></FormField>
        </div>
        <FormField label="Visit Type"><select className={selectCls} onChange={set("visitType")}><option value="">Select</option><option>In-Person</option><option>Virtual</option></select></FormField>
        <FormField label="Meeting Point"><input className={inputCls} placeholder="e.g. Lobby, Tower A Entrance" onChange={set("meetingPoint")} /></FormField>
        <FormField label="Status"><select className={selectCls} onChange={set("status")}><option value="">Select</option><option>Pending</option><option>Confirmed</option></select></FormField>
        <FormField label="Reminder"><select className={selectCls} onChange={set("reminder")}><option value="">No reminder</option><option>30 minutes before</option><option>1 hour before</option><option>1 day before</option></select></FormField>
        <FormField label="Notes"><textarea className={inputCls + " h-16 resize-none"} placeholder="Visit notes..." onChange={set("notes")} /></FormField>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddDealDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["customer", "property", "type", "amount", "exec"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="New Deal" subtitle="Create a deal record" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} onSaveAdd={onClose} saveLabel="Save Deal" />}>
      <DrawerSection title="Parties">
        <FormField label="Customer" required><select className={selectCls} onChange={set("customer")}><option value="">Select customer</option>{customers.map(c=><option key={c.id}>{c.name}</option>)}</select></FormField>
        <FormField label="Property" required><select className={selectCls} onChange={set("property")}><option value="">Select property</option>{properties.map(p=><option key={p.id}>{p.title}</option>)}</select></FormField>
        <FormField label="Owner"><select className={selectCls} onChange={set("owner")}><option value="">Select owner</option>{owners.map(o=><option key={o.id}>{o.name}</option>)}</select></FormField>
        <FormField label="Assigned Executive" required><select className={selectCls} onChange={set("exec")}><option value="">Select executive</option>{employees.map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
      </DrawerSection>
      <DrawerSection title="Deal Details">
        <FormField label="Deal Type" required><select className={selectCls} onChange={set("type")}><option value="">Select</option><option>Sale</option><option>Rent</option><option>Off-Plan</option></select></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Deal Amount (AED)" required><input className={inputCls} placeholder="e.g. 2,400,000" onChange={set("amount")} /></FormField>
          <FormField label="Commission (AED)"><input className={inputCls} placeholder="Auto-calculated" onChange={set("commission")} /></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Deal Stage"><select className={selectCls} onChange={set("stage")}><option value="">Stage</option><option>Prospecting</option><option>Negotiation</option><option>Due Diligence</option><option>Agreement</option></select></FormField>
          <FormField label="Expected Closing"><input type="date" className={inputCls} onChange={set("closing")} /></FormField>
        </div>
        <FormField label="Notes"><textarea className={inputCls + " h-16 resize-none"} onChange={set("notes")} /></FormField>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddEmployeeDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["name", "dept", "role", "phone", "email"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Employee" subtitle="New team member" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} saveLabel="Save Employee" />}>
      <DrawerSection title="Employee Details">
        <FormField label="Employee ID"><input className={inputCls} placeholder="Auto-generated" disabled /></FormField>
        <FormField label="Full Name" required><input className={inputCls} placeholder="Full name" onChange={set("name")} /></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Department" required><select className={selectCls} onChange={set("dept")}><option value="">Select</option><option>Sales</option><option>Operations</option><option>Finance</option><option>Inside Sales</option><option>Admin</option></select></FormField>
          <FormField label="Designation"><input className={inputCls} placeholder="e.g. Senior Broker" onChange={set("designation")} /></FormField>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Branch"><select className={selectCls} onChange={set("branch")}><option value="">Branch</option><option>Dubai HQ</option><option>Abu Dhabi</option><option>Sharjah</option></select></FormField>
          <FormField label="Reporting Manager"><select className={selectCls} onChange={set("manager")}><option value="">Select</option>{employees.slice(0,2).map(e=><option key={e.id}>{e.name}</option>)}</select></FormField>
        </div>
      </DrawerSection>
      <DrawerSection title="Contact">
        <FormField label="Phone" required><input className={inputCls} placeholder="+971 5x xxx xxxx" onChange={set("phone")} /></FormField>
        <FormField label="Email" required><input className={inputCls} placeholder="name@aibos.ae" onChange={set("email")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Contract">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Joining Date"><input type="date" className={inputCls} onChange={set("joining")} /></FormField>
          <FormField label="Monthly Salary (AED)"><input className={inputCls} placeholder="e.g. 15,000" onChange={set("salary")} /></FormField>
        </div>
        <FormField label="System Role" required><select className={selectCls} onChange={set("role")}><option value="">Select</option><option>Broker</option><option>Field Executive</option><option>Telecaller</option><option>Manager</option><option>Admin</option></select></FormField>
        <FormField label="Status"><select className={selectCls} onChange={set("status")}><option>Active</option><option>Probation</option><option>Inactive</option></select></FormField>
      </DrawerSection>
    </RightDrawer>
  );
}

function AddFinanceDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({});
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value }));
  const progress = useFormProgress(form, ["txType", "amount", "payMethod"]);
  return (
    <RightDrawer open={open} onClose={onClose} title="Add Finance Entry" subtitle="Record a transaction" progress={progress} wide
      footer={<DrawerFooter onDiscard={onClose} onDraft={onClose} onSave={onClose} saveLabel="Save Transaction" />}>
      <DrawerSection title="Transaction">
        <FormField label="Transaction Type" required><select className={selectCls} onChange={set("txType")}><option value="">Select</option><option>Commission Received</option><option>Commission Paid</option><option>Deposit</option><option>Refund</option><option>Expense</option></select></FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Customer"><select className={selectCls} onChange={set("customer")}><option value="">Optional</option>{customers.map(c=><option key={c.id}>{c.name}</option>)}</select></FormField>
          <FormField label="Owner"><select className={selectCls} onChange={set("owner")}><option value="">Optional</option>{owners.map(o=><option key={o.id}>{o.name}</option>)}</select></FormField>
        </div>
        <FormField label="Related Deal"><select className={selectCls} onChange={set("deal")}><option value="">Select deal</option>{deals.map(d=><option key={d.id}>{d.property}</option>)}</select></FormField>
      </DrawerSection>
      <DrawerSection title="Financials">
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Amount (AED)" required><input className={inputCls} placeholder="0.00" onChange={set("amount")} /></FormField>
          <FormField label="Tax (AED)"><input className={inputCls} placeholder="0.00" onChange={set("tax")} /></FormField>
        </div>
        <FormField label="Payment Method" required><select className={selectCls} onChange={set("payMethod")}><option value="">Method</option><option>Bank Transfer</option><option>Cheque</option><option>Cash</option><option>Online</option></select></FormField>
        <FormField label="Transaction Date"><input type="date" className={inputCls} onChange={set("date")} /></FormField>
      </DrawerSection>
      <DrawerSection title="Documents">
        <FormField label="Invoice Number"><input className={inputCls} placeholder="INV-2026-XXXX" onChange={set("invoice")} /></FormField>
        <FormField label="Receipt Number"><input className={inputCls} placeholder="RCP-XXXX" onChange={set("receipt")} /></FormField>
        <FormField label="Remarks"><textarea className={inputCls + " h-16 resize-none"} onChange={set("remarks")} /></FormField>
      </DrawerSection>
    </RightDrawer>
  );
}

// ─── Data Table ───────────────────────────────────────────────────────────────

type ColDef = { key: string; label: string; sortable?: boolean; render?: (row: Record<string, unknown>) => React.ReactNode; className?: string };

function DataTable({ columns, data }: { columns: ColDef[]; data: Record<string, unknown>[] }) {
  const [sortKey, setSortKey] = useState("");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(0);
  const PAGE = 10;

  const sorted = sortKey ? [...data].sort((a, b) => {
    const av = String(a[sortKey] ?? ""), bv = String(b[sortKey] ?? "");
    return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
  }) : data;

  const paged = sorted.slice(page * PAGE, (page + 1) * PAGE);
  const totalPages = Math.ceil(sorted.length / PAGE);
  const allSelected = paged.length > 0 && paged.every((_, i) => selected.has(page * PAGE + i));

  const toggleAll = () => {
    const next = new Set(selected);
    if (allSelected) { paged.forEach((_, i) => next.delete(page * PAGE + i)); }
    else { paged.forEach((_, i) => next.add(page * PAGE + i)); }
    setSelected(next);
  };

  const toggleRow = (i: number) => {
    const next = new Set(selected);
    if (next.has(i)) next.delete(i); else next.add(i);
    setSelected(next);
  };

  const handleSort = (key: string) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-5 py-2.5 bg-blue-50 border-b border-blue-100">
          <span className="text-sm font-medium text-blue-700">{selected.size} selected</span>
          <button className="text-xs text-blue-600 hover:underline">Assign</button>
          <button className="text-xs text-blue-600 hover:underline">Export</button>
          <button className="text-xs text-red-500 hover:underline">Delete</button>
          <button onClick={() => setSelected(new Set())} className="ml-auto text-xs text-muted-foreground hover:text-foreground">Clear</button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-10 px-4 py-3">
                <div onClick={toggleAll} className={`w-4 h-4 rounded border-2 cursor-pointer transition-colors ${allSelected ? "bg-primary border-primary" : "border-border hover:border-primary/50"} flex items-center justify-center`}>
                  {allSelected && <div className="w-2 h-0.5 bg-white" />}
                </div>
              </th>
              {columns.map(col => (
                <th key={col.key} className={`text-left text-xs font-medium text-muted-foreground px-4 py-3 ${col.className || ""}`}>
                  {col.sortable ? (
                    <button onClick={() => handleSort(col.key)} className="flex items-center gap-1 hover:text-foreground transition-colors">
                      {col.label}
                      {sortKey === col.key ? (sortDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />) : <ChevronDown className="w-3 h-3 opacity-30" />}
                    </button>
                  ) : col.label}
                </th>
              ))}
              <th className="px-4 py-3 w-10" />
            </tr>
          </thead>
          <tbody>
            {paged.map((row, i) => {
              const globalI = page * PAGE + i;
              const isSelected = selected.has(globalI);
              return (
                <tr key={globalI} className={`border-b border-border last:border-0 transition-colors ${isSelected ? "bg-blue-50/50" : "hover:bg-muted/20"}`}>
                  <td className="px-4 py-3">
                    <div onClick={() => toggleRow(globalI)} className={`w-4 h-4 rounded border-2 cursor-pointer transition-colors ${isSelected ? "bg-primary border-primary" : "border-border hover:border-primary/50"} flex items-center justify-center`}>
                      {isSelected && <div className="w-2 h-0.5 bg-white" />}
                    </div>
                  </td>
                  {columns.map(col => (
                    <td key={col.key} className={`px-4 py-3 text-sm ${col.className || ""}`}>
                      {col.render ? col.render(row) : <span className="text-foreground">{String(row[col.key] ?? "—")}</span>}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <button className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors"><MoreHorizontal className="w-3.5 h-3.5" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-border">
          <span className="text-xs text-muted-foreground">Showing {page * PAGE + 1}–{Math.min((page + 1) * PAGE, sorted.length)} of {sorted.length}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} className="px-3 py-1.5 text-xs border border-border rounded-lg disabled:opacity-40 hover:bg-muted transition-colors">Previous</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setPage(i)} className={`w-7 h-7 text-xs rounded-lg transition-colors ${page === i ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>{i + 1}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1} className="px-3 py-1.5 text-xs border border-border rounded-lg disabled:opacity-40 hover:bg-muted transition-colors">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Views ────────────────────────────────────────────────────────────────────

function DashboardView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Good morning, Ahmed</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Saturday, June 21, 2026 · Dubai, UAE · 32°C, Sunny</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-card border border-border text-sm text-foreground px-4 py-2 rounded-xl hover:bg-muted/50 transition-colors"><Plus className="w-4 h-4" />Quick Add</button>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground text-sm px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors"><Sparkles className="w-4 h-4" />Ask AI</button>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Revenue MTD" value="AED 588K" change={14.2} changeLabel="vs last month" icon={<DollarSign className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Active Leads" value="127" change={8.7} changeLabel="18 added this week" icon={<Target className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Visits Today" value="4" change={-12.5} changeLabel="2 confirmed, 2 pending" icon={<CalendarDays className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50" />
        <KpiCard label="Open Deals" value="18" change={22.3} changeLabel="3 closing this week" icon={<Handshake className="w-5 h-5 text-purple-600" />} iconBg="bg-purple-50" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-5">
            <div><h3 className="font-semibold text-foreground">Revenue vs Target</h3><p className="text-xs text-muted-foreground mt-0.5">2026 YTD performance</p></div>
            <Badge label="On Track" variant="success" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", fontSize: 12 }} formatter={(v: number) => [`AED ${(v / 1000).toFixed(0)}K`, ""]} />
              <Area type="monotone" dataKey="target" stroke="#E2E8F0" strokeWidth={2} fill="none" strokeDasharray="4 4" />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Property Mix</h3>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={38} outerRadius={58} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} /><span className="text-muted-foreground">{d.name}</span></div>
                <span className="font-medium text-foreground">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-foreground">Today&apos;s Visits</h3><Badge label="4 scheduled" variant="blue" /></div>
          <div className="space-y-3">
            {visits.filter(v => v.date === "Today").map(visit => (
              <div key={visit.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors cursor-pointer">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${visit.status === "Confirmed" ? "bg-emerald-500" : "bg-amber-400"}`} />
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground truncate">{visit.property}</p><p className="text-xs text-muted-foreground mt-0.5">{visit.customer} · {visit.time}</p></div>
                <Badge label={visit.status} variant={visit.status === "Confirmed" ? "success" : "warning"} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-foreground">Urgent Leads</h3><Badge label="3 hot" variant="hot" /></div>
          <div className="space-y-3">
            {leads.filter(l => l.status === "Hot").map(lead => (
              <div key={lead.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors cursor-pointer">
                <Avatar initials={lead.name.split(" ").map(n => n[0]).join("")} size="sm" />
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground">{lead.name}</p><p className="text-xs text-muted-foreground truncate">{lead.requirement}</p></div>
                <ScoreBadge score={lead.score} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white">
          <div className="flex items-center gap-2 mb-4"><div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center"><Sparkles className="w-4 h-4 text-white" /></div><h3 className="font-semibold">AI Recommendations</h3></div>
          <div className="space-y-3">
            {[
              { icon: "🔥", text: "Call David Park now — highest intent, unassigned for 1hr" },
              { icon: "📋", text: "Agreement ready for James Whitmore — Skyline 1204" },
              { icon: "📍", text: "Schedule follow-up: Mariam Al Rashid — Grove Villa interest" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                <span className="text-base">{item.icon}</span>
                <p className="text-sm text-white/90 leading-snug">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {activities.map(a => {
              const iconMap: Record<string, React.ReactNode> = { deal: <Handshake className="w-3.5 h-3.5 text-blue-600" />, lead: <Target className="w-3.5 h-3.5 text-red-500" />, visit: <CalendarDays className="w-3.5 h-3.5 text-amber-600" />, note: <FileText className="w-3.5 h-3.5 text-purple-600" />, property: <Building2 className="w-3.5 h-3.5 text-emerald-600" /> };
              const bgMap: Record<string, string> = { deal: "bg-blue-50", lead: "bg-red-50", visit: "bg-amber-50", note: "bg-purple-50", property: "bg-emerald-50" };
              return (
                <div key={a.id} className="flex items-start gap-3">
                  <div className={`w-7 h-7 rounded-lg ${bgMap[a.icon]} flex items-center justify-center shrink-0 mt-0.5`}>{iconMap[a.icon]}</div>
                  <div className="flex-1 min-w-0"><p className="text-sm text-foreground">{a.text}</p><p className="text-xs text-muted-foreground mt-0.5">{a.user} · {a.time}</p></div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Conversion Funnel</h3>
          <div className="space-y-2.5">
            {conversionData.map((item, i) => {
              const pct = (item.value / conversionData[0].value) * 100;
              const colors = ["bg-blue-500","bg-indigo-500","bg-purple-500","bg-violet-500","bg-emerald-500"];
              return (
                <div key={item.name}>
                  <div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{item.name}</span><span className="font-medium text-foreground">{item.value}</span></div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className={`h-full ${colors[i]} rounded-full`} style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm"><span className="text-muted-foreground">Conversion rate</span><span className="font-semibold text-emerald-600">11.2%</span></div>
        </div>
      </div>
    </div>
  );
}

// ── Properties ──

const propertyFilters: FilterSection[] = [
  { title: "Property", fields: [{ label: "Type", type: "select", options: ["Apartment","Villa","Penthouse","Studio","Commercial"] }, { label: "Status", type: "select", options: ["Available","Reserved","Negotiation","Sold"] }, { label: "City", type: "select", options: ["Dubai","Abu Dhabi","Sharjah"] }] },
  { title: "Pricing", fields: [{ label: "Price Range (AED)", type: "range" }, { label: "Beds", type: "select", options: ["Studio","1","2","3","4","5+"] }] },
];

function PropertiesView() {
  const [view, setView] = useState<ViewMode>("grid");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = properties.filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()));

  const tableData = filtered.map(p => ({ ...p } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "title", label: "Property", sortable: true, render: row => <div className="flex items-center gap-2.5"><div className="w-10 h-10 rounded-lg overflow-hidden bg-muted shrink-0"><img src={row.img as string} alt="" className="w-full h-full object-cover" /></div><div><p className="font-medium text-foreground text-sm">{row.title as string}</p><p className="text-xs text-muted-foreground">{row.location as string}</p></div></div> },
    { key: "type", label: "Type", sortable: true },
    { key: "price", label: "Price", sortable: true, render: row => <span className="font-semibold text-foreground">{row.price as string}</span> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Available" ? "success" : row.status === "Reserved" ? "blue" : "warning") as "success" | "blue" | "warning"} /> },
    { key: "owner", label: "Owner", sortable: true },
    { key: "sqft", label: "Sqft" },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Properties" subtitle={`${properties.length} listings in inventory`} addLabel="Add Property" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(p => (
            <div key={p.id} className="bg-card rounded-2xl border border-border overflow-hidden group cursor-pointer hover:shadow-md hover:shadow-black/5 transition-all">
              <div className="relative h-44 bg-slate-100">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <Badge label={p.status} variant={p.status === "Available" ? "success" : p.status === "Reserved" ? "blue" : "warning"} />
                  {p.badge && <Badge label={p.badge} variant={p.badge === "Hot" ? "hot" : p.badge === "Exclusive" ? "exclusive" : "new"} />}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground text-sm leading-tight">{p.title}</h3>
                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground"><MapPin className="w-3 h-3" />{p.location}</div>
                <div className="flex items-center justify-between mt-3"><span className="text-base font-semibold text-foreground">{p.price}</span><span className="text-xs text-muted-foreground font-mono">{p.id}</span></div>
                <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  {p.beds > 0 && <span>{p.beds} bed</span>}<span>{p.baths} bath</span><span>{p.sqft} sqft</span><span className="ml-auto truncate">{p.owner}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(p => (
            <div key={p.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm hover:shadow-black/5 transition-all cursor-pointer">
              <div className="w-16 h-16 rounded-xl bg-muted shrink-0 overflow-hidden"><img src={p.img} alt={p.title} className="w-full h-full object-cover" /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap"><h3 className="font-semibold text-foreground text-sm">{p.title}</h3>{p.badge && <Badge label={p.badge} variant={p.badge === "Hot" ? "hot" : p.badge === "Exclusive" ? "exclusive" : "new"} />}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5"><MapPin className="w-3 h-3" />{p.location} · {p.type}{p.beds > 0 ? ` · ${p.beds}BR` : ""} · {p.sqft} sqft</div>
              </div>
              <div className="shrink-0 text-right"><p className="font-semibold text-foreground text-sm">{p.price}</p><p className="text-xs text-muted-foreground mt-0.5">{p.owner}</p></div>
              <Badge label={p.status} variant={p.status === "Available" ? "success" : p.status === "Reserved" ? "blue" : "warning"} />
              <button className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors shrink-0"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddPropertyDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Properties" sections={propertyFilters} />
    </div>
  );
}

// ── Owners ──

const ownerFilters: FilterSection[] = [
  { title: "Owner", fields: [{ label: "Type", type: "select", options: ["Individual","Company","Trust"] }, { label: "Status", type: "select", options: ["Active","Inactive"] }, { label: "City", type: "select", options: ["Dubai","Abu Dhabi","Sharjah","Other"] }] },
  { title: "Portfolio", fields: [{ label: "Properties Owned", type: "range" }, { label: "Commission", type: "range" }] },
];

function OwnersView() {
  const [view, setView] = useState<ViewMode>("grid");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = owners.filter(o => !search || o.name.toLowerCase().includes(search.toLowerCase()) || o.city.toLowerCase().includes(search.toLowerCase()));

  const tableData = filtered.map(o => ({ ...o } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "name", label: "Owner", sortable: true, render: row => <div className="flex items-center gap-2.5"><Avatar initials={row.avatar as string} size="sm" /><div><p className="font-medium text-foreground">{row.name as string}</p><p className="text-xs text-muted-foreground">{row.email as string}</p></div></div> },
    { key: "type", label: "Type", sortable: true },
    { key: "city", label: "City", sortable: true },
    { key: "properties", label: "Properties", sortable: true, render: row => <span className="font-medium text-foreground">{row.properties as number}</span> },
    { key: "commission", label: "Commission", sortable: true, render: row => <span className="font-semibold text-emerald-600">{row.commission as string}</span> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Active" ? "success" : "gray") as "success" | "gray"} /> },
    { key: "rm", label: "RM", sortable: true },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total Owners" value={String(owners.length)} change={4.2} changeLabel="2 added this month" icon={<Home className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Properties Managed" value="12" change={8.1} changeLabel="Across all owners" icon={<Building2 className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Commission Paid" value="AED 866K" change={11.3} changeLabel="YTD 2026" icon={<DollarSign className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50" />
        <KpiCard label="Active Relationships" value="5" change={2.0} changeLabel="1 inactive owner" icon={<Activity className="w-5 h-5 text-purple-600" />} iconBg="bg-purple-50" />
      </div>

      <ModuleHeader title="Owners" subtitle={`${owners.length} property owners in CRM`} addLabel="Add Owner" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(o => (
            <div key={o.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-start gap-3 mb-4">
                <Avatar initials={o.avatar} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm">{o.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{o.type} · {o.city}</p>
                </div>
                <Badge label={o.status} variant={o.status === "Active" ? "success" : "gray"} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-muted/50 rounded-xl p-2.5"><p className="text-base font-semibold text-foreground">{o.properties}</p><p className="text-xs text-muted-foreground">Props</p></div>
                <div className="bg-muted/50 rounded-xl p-2.5"><p className="text-xs font-semibold text-emerald-600">{o.commission}</p><p className="text-xs text-muted-foreground">Commission</p></div>
                <div className="bg-muted/50 rounded-xl p-2.5"><p className="text-xs font-semibold text-foreground">{o.since}</p><p className="text-xs text-muted-foreground">Since</p></div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                <span>RM: <span className="text-foreground font-medium">{o.rm}</span></span>
                <div className="flex gap-2">
                  <button className="text-blue-600 hover:text-blue-700 font-medium">View</button>
                  <button onClick={e => { e.stopPropagation(); }} className="hover:text-foreground"><Phone className="w-3 h-3" /></button>
                  <button onClick={e => { e.stopPropagation(); }} className="hover:text-foreground"><Mail className="w-3 h-3" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(o => (
            <div key={o.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <Avatar initials={o.avatar} size="md" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm">{o.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{o.type} · {o.city} · {o.email}</p>
              </div>
              <div className="text-right shrink-0"><p className="text-xs text-muted-foreground">Properties</p><p className="font-semibold text-foreground">{o.properties}</p></div>
              <div className="text-right shrink-0"><p className="text-xs text-muted-foreground">Commission</p><p className="text-sm font-semibold text-emerald-600">{o.commission}</p></div>
              <Badge label={o.status} variant={o.status === "Active" ? "success" : "gray"} />
              <button className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors shrink-0"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddOwnerDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Owners" sections={ownerFilters} />
    </div>
  );
}

// ── Customers ──

const customerFilters: FilterSection[] = [
  { title: "Customer", fields: [{ label: "Type", type: "select", options: ["Buyer","Tenant","Investor","Corporate"] }, { label: "Status", type: "select", options: ["Active","VIP","Prospect"] }, { label: "City", type: "select", options: ["Dubai","Abu Dhabi","Sharjah"] }] },
  { title: "Portfolio", fields: [{ label: "Deal Value (AED)", type: "range" }, { label: "Number of Deals", type: "range" }] },
];

function CustomersView() {
  const [view, setView] = useState<ViewMode>("grid");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = customers.filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()));
  const tableData = filtered.map(c => ({ ...c } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "name", label: "Customer", sortable: true, render: row => <div className="flex items-center gap-2.5"><Avatar initials={row.avatar as string} size="sm" /><div><p className="font-medium text-foreground">{row.name as string}</p><p className="text-xs text-muted-foreground">{row.email as string}</p></div></div> },
    { key: "type", label: "Type", sortable: true },
    { key: "city", label: "City", sortable: true },
    { key: "deals", label: "Deals", sortable: true, render: row => <span className="font-medium text-foreground">{row.deals as number}</span> },
    { key: "value", label: "Value", sortable: true, render: row => <span className="font-semibold text-foreground">{row.value as string}</span> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Active" ? "success" : row.status === "VIP" ? "purple" : "gray") as "success" | "purple" | "gray"} /> },
    { key: "lastContact", label: "Last Contact", sortable: true },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Customers" subtitle={`${customers.length} customers in CRM`} addLabel="Add Customer" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => (
            <div key={c.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-start gap-3"><Avatar initials={c.avatar} size="lg" /><div className="flex-1 min-w-0"><div className="flex items-center gap-2"><h3 className="font-semibold text-foreground text-sm">{c.name}</h3>{c.status === "VIP" && <Badge label="VIP" variant="purple" />}</div><p className="text-xs text-muted-foreground mt-0.5">{c.type} · {c.city}</p></div><Badge label={c.status} variant={c.status === "Active" ? "success" : c.status === "VIP" ? "purple" : "gray"} /></div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-border">
                <div className="text-center"><p className="text-xs text-muted-foreground">Deals</p><p className="text-sm font-semibold text-foreground mt-0.5">{c.deals}</p></div>
                <div className="text-center"><p className="text-xs text-muted-foreground">Value</p><p className="text-xs font-semibold text-foreground mt-0.5">{c.value}</p></div>
                <div className="text-center"><p className="text-xs text-muted-foreground">Last Contact</p><p className="text-xs font-medium text-foreground mt-0.5">{c.lastContact}</p></div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-colors"><Phone className="w-3 h-3" /> Call</button>
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-colors"><Mail className="w-3 h-3" /> Email</button>
                <button className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 rounded-lg bg-muted hover:bg-muted/70 text-muted-foreground hover:text-foreground transition-colors"><MessageSquare className="w-3 h-3" /> Chat</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(c => (
            <div key={c.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <Avatar initials={c.avatar} size="md" />
              <div className="flex-1 min-w-0"><p className="font-semibold text-foreground text-sm">{c.name}</p><p className="text-xs text-muted-foreground">{c.type} · {c.city}</p></div>
              <div className="text-right shrink-0"><p className="text-xs text-muted-foreground">Last contact</p><p className="text-xs font-medium text-foreground">{c.lastContact}</p></div>
              <div className="text-right shrink-0"><p className="text-xs text-muted-foreground">Value</p><p className="text-sm font-semibold text-foreground">{c.value}</p></div>
              <Badge label={c.status} variant={c.status === "Active" ? "success" : c.status === "VIP" ? "purple" : "gray"} />
              <button className="shrink-0 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddCustomerDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Customers" sections={customerFilters} />
    </div>
  );
}

// ── Leads ──

const leadFilters: FilterSection[] = [
  { title: "Lead", fields: [{ label: "Status", type: "select", options: ["Hot","Warm","Cold"] }, { label: "Source", type: "select", options: ["Website","Referral","LinkedIn","WhatsApp","Event"] }, { label: "Assigned To", type: "select", options: employees.map(e => e.name) }] },
  { title: "Requirements", fields: [{ label: "Budget (AED)", type: "range" }, { label: "Property Type", type: "select", options: ["Apartment","Villa","Studio","Commercial"] }] },
];

function LeadsView() {
  const [view, setView] = useState<ViewMode>("table");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const statusColors: Record<string, string> = { Hot: "bg-red-500", Warm: "bg-amber-400", Cold: "bg-slate-300" };
  const filtered = leads.filter(l => !search || l.name.toLowerCase().includes(search.toLowerCase()));
  const tableData = filtered.map(l => ({ ...l } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "name", label: "Name", sortable: true, render: row => <div className="flex items-center gap-2.5"><Avatar initials={(row.name as string).split(" ").map((n: string) => n[0]).join("")} size="sm" /><div><p className="font-medium text-foreground">{row.name as string}</p><p className="text-xs text-muted-foreground">{row.time as string}</p></div></div> },
    { key: "requirement", label: "Requirement", render: row => <span className="text-sm text-foreground max-w-xs truncate block">{row.requirement as string}</span> },
    { key: "status", label: "Status", sortable: true, render: row => <div className="flex items-center gap-1.5"><span className={`w-2 h-2 rounded-full ${statusColors[row.status as string]}`} /><span>{row.status as string}</span></div> },
    { key: "source", label: "Source", sortable: true },
    { key: "assigned", label: "Assigned", sortable: true, render: row => <span className={`text-sm ${row.assigned === "Unassigned" ? "text-amber-600 font-medium" : "text-muted-foreground"}`}>{row.assigned as string}</span> },
    { key: "score", label: "Score", sortable: true, render: row => <ScoreBadge score={row.score as number} /> },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Leads" subtitle={`${leads.length} leads · 3 hot, 2 warm`} addLabel="Add Lead" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(l => (
            <div key={l.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-start gap-3 mb-3"><Avatar initials={l.name.split(" ").map(n => n[0]).join("")} size="lg" /><div className="flex-1 min-w-0"><p className="font-semibold text-foreground text-sm">{l.name}</p><p className="text-xs text-muted-foreground mt-0.5">{l.phone}</p></div><div className="flex flex-col items-end gap-1"><Badge label={l.status} variant={l.status === "Hot" ? "hot" : l.status === "Warm" ? "warm" : "cold"} /><ScoreBadge score={l.score} /></div></div>
              <p className="text-xs text-muted-foreground bg-muted/50 rounded-xl p-2.5 leading-relaxed">{l.requirement}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                <span>Source: <span className="font-medium text-foreground">{l.source}</span></span>
                <span className={l.assigned === "Unassigned" ? "text-amber-600 font-medium" : ""}>{l.assigned}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(l => (
            <div key={l.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <Avatar initials={l.name.split(" ").map(n => n[0]).join("")} size="md" />
              <div className="flex-1 min-w-0"><p className="font-semibold text-foreground text-sm">{l.name}</p><p className="text-xs text-muted-foreground truncate">{l.requirement}</p></div>
              <div className="flex items-center gap-1.5 shrink-0"><span className={`w-2 h-2 rounded-full ${statusColors[l.status]}`} /><span className="text-sm text-foreground">{l.status}</span></div>
              <span className={`text-sm shrink-0 ${l.assigned === "Unassigned" ? "text-amber-600 font-medium" : "text-muted-foreground"}`}>{l.assigned}</span>
              <ScoreBadge score={l.score} />
              <button className="shrink-0 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddLeadDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Leads" sections={leadFilters} />
    </div>
  );
}

// ── Visits ──

const visitFilters: FilterSection[] = [
  { title: "Visit", fields: [{ label: "Status", type: "select", options: ["Confirmed","Pending","Completed","Cancelled"] }, { label: "Type", type: "select", options: ["In-person","Virtual"] }, { label: "Assigned Broker", type: "select", options: employees.map(e => e.name) }] },
  { title: "Schedule", fields: [{ label: "Date Range", type: "range" }] },
];

function VisitsView() {
  const [view, setView] = useState<ViewMode>("grid");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = visits.filter(v => !search || v.property.toLowerCase().includes(search.toLowerCase()) || v.customer.toLowerCase().includes(search.toLowerCase()));
  const tableData = filtered.map(v => ({ ...v } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "property", label: "Property", sortable: true, render: row => <div><p className="font-medium text-foreground text-sm">{row.property as string}</p><p className="text-xs text-muted-foreground">{row.address as string}</p></div> },
    { key: "customer", label: "Customer", sortable: true },
    { key: "broker", label: "Broker", sortable: true },
    { key: "date", label: "Date", sortable: true, render: row => <span className="font-medium text-foreground">{row.date as string}</span> },
    { key: "time", label: "Time" },
    { key: "type", label: "Type", render: row => <Badge label={row.type as string} variant="blue" /> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Confirmed" ? "success" : "warning") as "success" | "warning"} /> },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Visits" subtitle="4 visits scheduled today" addLabel="Schedule Visit" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(visit => (
            <div key={visit.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-start justify-between mb-3"><div><h3 className="font-semibold text-foreground text-sm">{visit.property}</h3><div className="flex items-center gap-1 text-xs text-muted-foreground mt-1"><MapPin className="w-3 h-3" />{visit.address}</div></div><Badge label={visit.status} variant={visit.status === "Confirmed" ? "success" : "warning"} /></div>
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div><p className="text-xs text-muted-foreground">Customer</p><p className="font-medium text-foreground mt-0.5 text-xs">{visit.customer}</p></div>
                <div><p className="text-xs text-muted-foreground">Broker</p><p className="font-medium text-foreground mt-0.5 text-xs">{visit.broker}</p></div>
                <div><p className="text-xs text-muted-foreground">Time</p><p className="font-medium text-foreground mt-0.5 text-xs">{visit.date} · {visit.time}</p></div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border"><Badge label={visit.type} variant="blue" /><div className="flex gap-2 ml-auto"><button className="text-xs text-blue-600 hover:text-blue-700 font-medium">Navigate</button><button className="text-xs text-muted-foreground hover:text-foreground">Reschedule</button></div></div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(v => (
            <div key={v.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${v.status === "Confirmed" ? "bg-emerald-500" : "bg-amber-400"}`} />
              <div className="flex-1 min-w-0"><p className="font-semibold text-foreground text-sm">{v.property}</p><p className="text-xs text-muted-foreground">{v.customer} · {v.broker}</p></div>
              <div className="text-right shrink-0"><p className="text-xs font-medium text-foreground">{v.date}</p><p className="text-xs text-muted-foreground">{v.time}</p></div>
              <Badge label={v.type} variant="blue" />
              <Badge label={v.status} variant={v.status === "Confirmed" ? "success" : "warning"} />
              <button className="shrink-0 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddVisitDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Visits" sections={visitFilters} />
    </div>
  );
}

// ── Deals ──

const dealFilters: FilterSection[] = [
  { title: "Deal", fields: [{ label: "Stage", type: "select", options: ["Prospecting","Negotiation","Due Diligence","Agreement","Closed"] }, { label: "Broker", type: "select", options: employees.map(e => e.name) }] },
  { title: "Value", fields: [{ label: "Deal Amount (AED)", type: "range" }, { label: "Probability", type: "range" }] },
];

function DealsView() {
  const [view, setView] = useState<ViewMode>("list");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const stageColors: Record<string, string> = { Prospecting: "bg-slate-100 text-slate-600", Negotiation: "bg-amber-50 text-amber-600", "Due Diligence": "bg-blue-50 text-blue-600", Agreement: "bg-purple-50 text-purple-600", Closed: "bg-emerald-50 text-emerald-600" };
  const filtered = deals.filter(d => !search || d.property.toLowerCase().includes(search.toLowerCase()) || d.customer.toLowerCase().includes(search.toLowerCase()));
  const tableData = filtered.map(d => ({ ...d } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "property", label: "Property", sortable: true, render: row => <div><p className="font-medium text-foreground">{row.property as string}</p><p className="text-xs text-muted-foreground">{row.customer as string}</p></div> },
    { key: "value", label: "Value", sortable: true, render: row => <span className="font-semibold text-foreground">{row.value as string}</span> },
    { key: "commission", label: "Commission", render: row => <span className="text-emerald-600 font-medium">{row.commission as string}</span> },
    { key: "stage", label: "Stage", sortable: true, render: row => <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${stageColors[row.stage as string]}`}>{row.stage as string}</span> },
    { key: "probability", label: "Probability", sortable: true, render: row => <div className="flex items-center gap-2"><div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${row.probability}%` }} /></div><span className="text-xs text-foreground font-medium">{row.probability as number}%</span></div> },
    { key: "broker", label: "Broker", sortable: true },
    { key: "date", label: "Close Date", sortable: true },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Deals" subtitle="AED 20.37M pipeline value" addLabel="New Deal" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(deal => (
            <div key={deal.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-start justify-between mb-3"><div><h3 className="font-semibold text-foreground text-sm">{deal.property}</h3><p className="text-xs text-muted-foreground mt-0.5">{deal.customer} · {deal.broker}</p></div><span className={`text-xs font-medium px-2 py-0.5 rounded-md ${stageColors[deal.stage]}`}>{deal.stage}</span></div>
              <div className="flex items-center justify-between"><span className="font-semibold text-foreground">{deal.value}</span><span className="text-sm text-emerald-600 font-medium">{deal.commission}</span></div>
              <div className="mt-3"><div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">Probability</span><span className="font-medium text-foreground">{deal.probability}%</span></div><div className="h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${deal.probability}%` }} /></div></div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(deal => (
            <div key={deal.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <div className="flex-1 min-w-0"><div className="flex items-center gap-2"><p className="font-semibold text-foreground text-sm">{deal.property}</p><span className={`text-xs font-medium px-2 py-0.5 rounded-md ${stageColors[deal.stage]}`}>{deal.stage}</span></div><p className="text-xs text-muted-foreground">{deal.customer} · {deal.broker}</p></div>
              <div className="text-right shrink-0"><p className="font-semibold text-foreground text-sm">{deal.value}</p><p className="text-xs text-emerald-600 font-medium">{deal.commission}</p></div>
              <div className="flex items-center gap-2 shrink-0"><div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${deal.probability}%` }} /></div><span className="text-xs text-muted-foreground">{deal.probability}%</span></div>
              <button className="shrink-0 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddDealDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Deals" sections={dealFilters} />
    </div>
  );
}

// ── Employees ──

const employeeFilters: FilterSection[] = [
  { title: "Employee", fields: [{ label: "Department", type: "select", options: ["Sales","Operations","Finance","Inside Sales","Admin"] }, { label: "Status", type: "select", options: ["Active","On Leave","Inactive"] }, { label: "Role", type: "select", options: ["Senior Broker","Broker","Field Executive","Telecaller"] }] },
];

function EmployeesView() {
  const [view, setView] = useState<ViewMode>("grid");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = employees.filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase()));
  const tableData = filtered.map(e => ({ ...e } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "name", label: "Employee", sortable: true, render: row => <div className="flex items-center gap-2.5"><Avatar initials={row.avatar as string} size="sm" /><div><p className="font-medium text-foreground">{row.name as string}</p><p className="text-xs text-muted-foreground">{row.email as string}</p></div></div> },
    { key: "role", label: "Role", sortable: true },
    { key: "dept", label: "Department", sortable: true },
    { key: "leads", label: "Leads", sortable: true, render: row => <span className="font-medium text-foreground">{row.leads as number}</span> },
    { key: "deals", label: "Deals", sortable: true, render: row => <span className="font-medium text-foreground">{row.deals as number}</span> },
    { key: "revenue", label: "Revenue", sortable: true, render: row => <span className="font-semibold text-foreground">{row.revenue as string}</span> },
    { key: "rating", label: "Rating", render: row => <div className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /><span className="font-medium text-foreground">{row.rating as number}</span></div> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Active" ? "success" : "warning") as "success" | "warning"} /> },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Employees" subtitle={`${employees.length} team members`} addLabel="Add Employee" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} search={search} onSearch={setSearch} />

      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(emp => (
            <div key={emp.id} className="bg-card rounded-2xl border border-border p-5 hover:shadow-md hover:shadow-black/5 transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-4"><Avatar initials={emp.avatar} size="lg" /><div className="flex-1 min-w-0"><h3 className="font-semibold text-foreground text-sm">{emp.name}</h3><p className="text-xs text-muted-foreground">{emp.role}</p></div><Badge label={emp.status} variant={emp.status === "Active" ? "success" : "warning"} /></div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-muted/50 rounded-xl p-2.5"><p className="text-base font-semibold text-foreground">{emp.leads}</p><p className="text-xs text-muted-foreground">Leads</p></div>
                <div className="bg-muted/50 rounded-xl p-2.5"><p className="text-base font-semibold text-foreground">{emp.deals}</p><p className="text-xs text-muted-foreground">Deals</p></div>
                <div className="bg-muted/50 rounded-xl p-2.5"><div className="flex items-center justify-center gap-0.5"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /><p className="text-base font-semibold text-foreground">{emp.rating}</p></div><p className="text-xs text-muted-foreground">Rating</p></div>
              </div>
              <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs"><span className="text-muted-foreground">Revenue: <span className="font-medium text-foreground">{emp.revenue}</span></span><div className="flex gap-2"><button className="text-blue-600 hover:text-blue-700 font-medium">View</button><button className="text-muted-foreground hover:text-foreground">Message</button></div></div>
            </div>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="space-y-2">
          {filtered.map(emp => (
            <div key={emp.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4 hover:shadow-sm transition-all cursor-pointer">
              <Avatar initials={emp.avatar} size="md" />
              <div className="flex-1 min-w-0"><p className="font-semibold text-foreground text-sm">{emp.name}</p><p className="text-xs text-muted-foreground">{emp.role} · {emp.dept}</p></div>
              <div className="text-right shrink-0"><p className="text-xs text-muted-foreground">Revenue</p><p className="text-sm font-semibold text-foreground">{emp.revenue}</p></div>
              <div className="flex items-center gap-1 shrink-0"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /><span className="text-sm font-medium text-foreground">{emp.rating}</span></div>
              <Badge label={emp.status} variant={emp.status === "Active" ? "success" : "warning"} />
              <button className="shrink-0 p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}

      {view === "table" && <DataTable columns={tableCols} data={tableData} />}

      <AddEmployeeDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Employees" sections={employeeFilters} />
    </div>
  );
}

// ── Finance ──

function FinanceView() {
  const [view, setView] = useState<ViewMode>("table");
  const [showAdd, setShowAdd] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const tableData = deals.filter(d => d.stage === "Closed" || d.stage === "Agreement").map(d => ({ ...d, status: d.stage === "Closed" ? "Paid" : "Pending" } as unknown as Record<string, unknown>));
  const tableCols: ColDef[] = [
    { key: "property", label: "Deal", sortable: true, render: row => <div><p className="font-medium text-foreground">{row.property as string}</p><p className="text-xs text-muted-foreground">{row.customer as string}</p></div> },
    { key: "broker", label: "Broker", sortable: true },
    { key: "date", label: "Date", sortable: true },
    { key: "commission", label: "Amount", sortable: true, render: row => <span className="font-semibold text-foreground">{row.commission as string}</span> },
    { key: "status", label: "Status", sortable: true, render: row => <Badge label={row.status as string} variant={(row.status === "Paid" ? "success" : "warning") as "success" | "warning"} /> },
  ];

  return (
    <div className="space-y-5">
      <ModuleHeader title="Finance" subtitle="Revenue, commissions &amp; payments" addLabel="Add Entry" onAdd={() => setShowAdd(true)} onFilter={() => setShowFilter(true)} view={view} onView={setView} hideViewToggle={false} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Total Revenue YTD" value="AED 3.7M" change={18.4} changeLabel="vs last year" icon={<TrendingUp className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Commissions Paid" value="AED 847K" change={12.1} changeLabel="Jun 2026" icon={<DollarSign className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Outstanding" value="AED 264K" change={-5.2} changeLabel="3 pending invoices" icon={<AlertCircle className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50" />
      </div>
      <div className="bg-card rounded-2xl border border-border p-5">
        <h3 className="font-semibold text-foreground mb-4">Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
            <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", fontSize: 12 }} formatter={(v: number) => [`AED ${(v / 1000).toFixed(0)}K`, ""]} />
            <Bar dataKey="revenue" fill="#2563EB" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="font-semibold text-foreground mb-3">Recent Commissions</h3>
        <DataTable columns={tableCols} data={tableData} />
      </div>
      <AddFinanceDrawer open={showAdd} onClose={() => setShowAdd(false)} />
      <FilterDrawer open={showFilter} onClose={() => setShowFilter(false)} title="Finance" sections={[{ title: "Transaction", fields: [{ label: "Type", type: "select", options: ["Commission","Deposit","Refund","Expense"] }, { label: "Status", type: "select", options: ["Paid","Pending"] }] }]} />
    </div>
  );
}

// ── Analytics ──

function AnalyticsView() {
  return (
    <div className="space-y-5">
      <ModuleHeader title="Analytics" subtitle="Performance insights and trends" hideViewToggle />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs><linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", fontSize: 12 }} formatter={(v: number) => [`AED ${(v / 1000).toFixed(0)}K`, ""]} />
              <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fill="url(#aGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Lead Funnel</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={conversionData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", fontSize: 12 }} />
              <Bar dataKey="value" fill="#2563EB" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Property Mix</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={140} height={140}>
              <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={38} outerRadius={58} paddingAngle={3} dataKey="value">{pieData.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie></PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 flex-1">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} /><span className="text-muted-foreground">{d.name}</span></div>
                  <span className="font-semibold text-foreground">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Top Performers</h3>
          <div className="space-y-3">
            {employees.filter(e => e.status === "Active").sort((a, b) => b.deals - a.deals).slice(0, 4).map((emp, i) => (
              <div key={emp.id} className="flex items-center gap-3">
                <span className="text-xs font-mono font-medium text-muted-foreground w-4">{i + 1}</span>
                <Avatar initials={emp.avatar} size="sm" />
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground">{emp.name}</p><div className="h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${(emp.deals / 7) * 100}%` }} /></div></div>
                <span className="text-sm font-semibold text-foreground">{emp.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AI Workspace ──

function AIWorkspaceView() {
  const [messages, setMessages] = useState(aiMessages);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const suggestions = ["Show me hot leads", "Find matching properties for James Whitmore", "Schedule follow-up with Mariam Al Rashid", "Generate agreement for Skyline deal", "Predict this week's revenue"];

  const send = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: "user" as const, content: input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", content: "Analyzing your request and pulling relevant data from the system. Give me a moment.\n\n*This is a demo — the full AI engine connects to your live data.*" }]);
    }, 800);
  };

  return (
    <div className="h-full flex flex-col -m-6">
      <div className="px-6 pt-6 pb-4 border-b border-border bg-background">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center"><Bot className="w-5 h-5 text-white" /></div>
          <div><h1 className="text-lg font-semibold text-foreground">AI Workspace</h1><p className="text-xs text-muted-foreground">Your intelligent brokerage assistant</p></div>
          <Badge label="Online" variant="success" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            {msg.role === "assistant" && <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shrink-0 mt-0.5"><Sparkles className="w-4 h-4 text-white" /></div>}
            <div className={`max-w-lg rounded-2xl px-4 py-3 ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground"}`}>
              <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="px-6 pb-6 pt-3 border-t border-border bg-background">
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestions.slice(0, 3).map(s => <button key={s} onClick={() => setInput(s)} className="text-xs px-3 py-1.5 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground hover:border-blue-300 transition-colors">{s}</button>)}
        </div>
        <div className="flex items-center gap-2 bg-card border border-border rounded-2xl px-4 py-2.5 focus-within:border-blue-400 transition-colors">
          <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Ask AI anything about your brokerage..." className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none" />
          <button onClick={send} className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-blue-700 transition-colors shrink-0"><Send className="w-3.5 h-3.5" /></button>
        </div>
      </div>
    </div>
  );
}

// ── Settings ──

function SettingsView() {
  return (
    <div className="space-y-5">
      <ModuleHeader title="Settings" subtitle="Manage your workspace and preferences" hideViewToggle />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="space-y-2">
          {["Organization", "Users & Roles", "Integrations", "Notifications", "Billing", "Security"].map(section => (
            <button key={section} className="w-full flex items-center justify-between px-4 py-3 bg-card border border-border rounded-xl text-sm font-medium text-foreground hover:bg-muted/40 transition-colors">
              {section}<ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Organization Profile</h3>
          <div className="space-y-4">
            {[{ label: "Company Name", value: "Al Farhan Properties LLC" }, { label: "License Number", value: "RERA-2024-0891" }, { label: "Headquarters", value: "Business Bay, Dubai, UAE" }, { label: "Admin Email", value: "admin@alfarhan.ae" }].map(field => (
              <div key={field.label}>
                <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
                <div className="mt-1 px-3 py-2 bg-muted rounded-lg text-sm text-foreground">{field.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Command Palette ──────────────────────────────────────────────────────────

function CommandPalette({ open, onClose, onNavigate }: { open: boolean; onClose: () => void; onNavigate: (id: NavId) => void }) {
  const [query, setQuery] = useState("");
  const items: { label: string; id: NavId; icon: React.ReactNode }[] = [
    { label: "Dashboard", id: "dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Properties", id: "properties", icon: <Building2 className="w-4 h-4" /> },
    { label: "Owners", id: "owners", icon: <Home className="w-4 h-4" /> },
    { label: "Customers", id: "customers", icon: <Users className="w-4 h-4" /> },
    { label: "Leads", id: "leads", icon: <Target className="w-4 h-4" /> },
    { label: "Visits", id: "visits", icon: <CalendarDays className="w-4 h-4" /> },
    { label: "Deals", id: "deals", icon: <Handshake className="w-4 h-4" /> },
    { label: "Employees", id: "employees", icon: <UserCog className="w-4 h-4" /> },
    { label: "Finance", id: "finance", icon: <DollarSign className="w-4 h-4" /> },
    { label: "Analytics", id: "analytics", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "AI Workspace", id: "ai", icon: <Sparkles className="w-4 h-4" /> },
    { label: "Settings", id: "settings", icon: <Settings className="w-4 h-4" /> },
  ];
  const filtered = query ? items.filter(i => i.label.toLowerCase().includes(query.toLowerCase())) : items;

  useEffect(() => { if (!open) setQuery(""); }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input autoFocus type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search or jump to..." className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none" />
          <kbd className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">Esc</kbd>
        </div>
        <div className="py-2 max-h-80 overflow-y-auto">
          {filtered.map(item => (
            <button key={item.id} onClick={() => { onNavigate(item.id); onClose(); }} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/60 transition-colors text-left">
              <span className="text-muted-foreground">{item.icon}</span>
              <span className="text-sm text-foreground">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

const navItems: { id: NavId; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: "properties", label: "Properties", icon: <Building2 className="w-4 h-4" /> },
  { id: "owners", label: "Owners", icon: <Home className="w-4 h-4" /> },
  { id: "customers", label: "Customers", icon: <Users className="w-4 h-4" /> },
  { id: "leads", label: "Leads", icon: <Target className="w-4 h-4" /> },
  { id: "visits", label: "Visits", icon: <CalendarDays className="w-4 h-4" /> },
  { id: "deals", label: "Deals", icon: <Handshake className="w-4 h-4" /> },
  { id: "employees", label: "Employees", icon: <UserCog className="w-4 h-4" /> },
  { id: "finance", label: "Finance", icon: <DollarSign className="w-4 h-4" /> },
  { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-4 h-4" /> },
  { id: "ai", label: "AI Workspace", icon: <Sparkles className="w-4 h-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
];

const navBadges: Partial<Record<NavId, string>> = { leads: "3", deals: "18", visits: "4" };

function Sidebar({ active, onNav, collapsed, onToggle }: { active: NavId; onNav: (id: NavId) => void; collapsed: boolean; onToggle: () => void }) {
  const mainNav = navItems.slice(0, -1);
  const settingsNav = navItems.slice(-1);
  return (
    <aside className={`${collapsed ? "w-14" : "w-56"} h-full flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-200 shrink-0`}>
      <div className="flex items-center gap-3 px-3 h-14 border-b border-sidebar-border">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shrink-0"><Building2 className="w-4 h-4 text-white" /></div>
        {!collapsed && <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground leading-none">AI-BOS</p><p className="text-xs text-muted-foreground mt-0.5">Al Farhan Properties</p></div>}
        <button onClick={onToggle} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted transition-colors shrink-0"><Menu className="w-4 h-4" /></button>
      </div>
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {mainNav.map(item => {
          const isActive = active === item.id;
          const badge = navBadges[item.id];
          return (
            <button key={item.id} onClick={() => onNav(item.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium transition-colors ${isActive ? "bg-sidebar-accent text-sidebar-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
              <span className="shrink-0">{item.icon}</span>
              {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
              {!collapsed && badge && <span className="text-xs font-semibold bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center shrink-0">{badge}</span>}
            </button>
          );
        })}
      </nav>
      <div className="px-2 pb-3 border-t border-sidebar-border pt-3 space-y-0.5">
        {settingsNav.map(item => (
          <button key={item.id} onClick={() => onNav(item.id)}
            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium transition-colors ${active === item.id ? "bg-sidebar-accent text-sidebar-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
            <span className="shrink-0">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
        <div className={`flex items-center gap-2.5 px-2.5 py-2 mt-1 ${collapsed ? "justify-center" : ""}`}>
          <Avatar initials="AO" size="sm" color="bg-blue-600" />
          {!collapsed && <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-foreground truncate">Ahmed Omar</p><p className="text-xs text-muted-foreground">Agency Owner</p></div>}
        </div>
      </div>
    </aside>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState<NavId>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setCmdOpen(v => !v); }
      if (e.key === "Escape") { setCmdOpen(false); setNotifOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const pageTitles: Record<NavId, string> = {
    dashboard: "Dashboard", properties: "Properties", owners: "Owners", customers: "Customers",
    leads: "Leads", visits: "Visits", deals: "Deals", employees: "Employees",
    finance: "Finance", analytics: "Analytics", ai: "AI Workspace", settings: "Settings",
  };

  const renderView = () => {
    switch (active) {
      case "dashboard": return <DashboardView />;
      case "properties": return <PropertiesView />;
      case "owners": return <OwnersView />;
      case "customers": return <CustomersView />;
      case "leads": return <LeadsView />;
      case "visits": return <VisitsView />;
      case "deals": return <DealsView />;
      case "employees": return <EmployeesView />;
      case "finance": return <FinanceView />;
      case "analytics": return <AnalyticsView />;
      case "ai": return <AIWorkspaceView />;
      case "settings": return <SettingsView />;
      default: return <div className="flex flex-col items-center justify-center h-64 text-muted-foreground"><Circle className="w-10 h-10 mb-3 opacity-30" /><p className="text-sm">Coming soon.</p></div>;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <Sidebar active={active} onNav={setActive} collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 flex items-center gap-3 px-5 bg-card border-b border-border shrink-0">
          <span className="text-sm font-medium text-foreground">{pageTitles[active]}</span>
          <div className="flex-1" />
          <button onClick={() => setCmdOpen(true)} className="flex items-center gap-2 bg-muted rounded-xl px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 text-xs bg-background border border-border px-1.5 py-0.5 rounded"><Command className="w-3 h-3" />K</kbd>
          </button>
          <div className="relative">
            <button onClick={() => setNotifOpen(v => !v)} className="relative w-9 h-9 rounded-xl hover:bg-muted transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-2xl shadow-xl shadow-black/10 z-40">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between"><h4 className="font-semibold text-sm text-foreground">Notifications</h4><button onClick={() => setNotifOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button></div>
                <div className="py-2 max-h-72 overflow-y-auto">
                  {[
                    { title: "Hot lead unassigned", desc: "David Park has been waiting 1hr", time: "1h", dot: "bg-red-500" },
                    { title: "Visit reminder", desc: "Skyline Tower A — James Whitmore at 10:00 AM", time: "2h", dot: "bg-amber-400" },
                    { title: "Deal closed", desc: "Arjun Mehta closed Downtown Studio 18F", time: "3h", dot: "bg-emerald-500" },
                    { title: "Agreement ready", desc: "Skyline Residences deal — needs your signature", time: "4h", dot: "bg-blue-500" },
                  ].map((n, i) => (
                    <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-muted/40 transition-colors cursor-pointer">
                      <span className={`w-2 h-2 rounded-full ${n.dot} shrink-0 mt-1.5`} />
                      <div className="flex-1 min-w-0"><p className="text-sm font-medium text-foreground">{n.title}</p><p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p></div>
                      <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Avatar initials="AO" size="sm" color="bg-blue-600" />
        </header>
        <main className={`flex-1 overflow-y-auto ${active === "ai" ? "" : "p-6"}`}>{renderView()}</main>
      </div>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} onNavigate={setActive} />
    </div>
  );
}
