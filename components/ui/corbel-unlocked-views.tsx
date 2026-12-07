"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Globe,
  HelpCircle,
  LayoutGrid,
  List,
  Mail,
  MessageSquare,
  Minus,
  Package,
  Paperclip,
  Play,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Tag,
  ThumbsUp,
  Trash2,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const money2 = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const num = (n: number) => Math.round(n).toLocaleString("en-US");
const initialsOf = (name: string) =>
  name.replace(/&/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join("");

export interface UnlockedMember {
  initials: string;
  name: string;
  hue: number;
}

interface SharedProps {
  toast: (t: string) => void;
  ownerName?: string;
  storeName?: string;
  team?: UnlockedMember[];
}

/* ── shared lightweight primitives matching Corbel tokens ───────────────── */
function LocalSwitch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!on);
      }}
      className={`relative inline-flex h-7 w-12 flex-none items-center rounded-full p-[3px] transition-colors duration-300 ${on ? "bg-[var(--cb-pill)]" : "bg-[var(--cb-line-2)]"}`}
    >
      <motion.span
        aria-hidden="true"
        className={`block h-[22px] w-[22px] rounded-full shadow-[0_1px_3px_rgba(0,0,0,.2)] ${on ? "bg-[var(--cb-on-pill)]" : "bg-white"}`}
        initial={false}
        animate={{ x: on ? 20 : 0 }}
        transition={{ duration: 0.35, ease: CALM }}
      />
    </button>
  );
}

function SideDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <motion.div
            className="absolute inset-0 bg-[rgba(14,24,32,.28)] backdrop-blur-[6px] [.cb[data-theme=dark]_&]:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={typeof title === "string" ? title : "Details"}
            className="cb-float absolute bottom-3 right-3 top-3 flex w-[min(480px,calc(100vw-24px))] flex-col overflow-hidden rounded-[28px] max-sm:inset-0 max-sm:w-full max-sm:rounded-none"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 0.5, ease: EXPO }}
          >
            <div className="flex items-start gap-2.5 border-b border-[var(--cb-line)] px-[22px] py-5">
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-[20px] font-bold tracking-[-0.02em]">{title}</h2>
                {subtitle && <p className="cb-faint mt-0.5 text-[12.5px]">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="cb-muted ml-auto grid h-9 w-9 flex-none place-items-center rounded-full transition-colors hover:bg-[var(--cb-well)] hover:text-[var(--cb-text)]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="cb-scroll grid flex-1 content-start gap-[18px] overflow-y-auto p-[22px]">{children}</div>
            {footer && (
              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--cb-line)] px-[22px] py-3.5 max-sm:pb-[max(14px,env(safe-area-inset-bottom))]">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PercentRing({ value, label, size = 56, color = "var(--cb-c1)" }: { value: number; label?: string; size?: number; color?: string }) {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="relative flex-none" style={{ width: size, height: size }}>
        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
          <circle cx="18" cy="18" r="14" fill="none" strokeWidth="4" stroke="var(--cb-well)" />
          <motion.circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            stroke={color}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: Math.min(1, Math.max(0, value / 100)) }}
            transition={{ duration: 0.9, ease: EXPO }}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center text-[11px] font-bold">{Math.round(value)}%</span>
      </div>
      {label && <span className="cb-muted text-xs font-medium">{label}</span>}
    </div>
  );
}

/* =========================================================================
   1. Products
   ========================================================================= */
interface Product {
  id: string;
  sku: string;
  name: string;
  category: "Kitchen" | "Home" | "Desk" | "Garden";
  price: number;
  cost: number;
  stock: number;
  sold30: number;
  hue: number;
  trend: number[];
}

const SEED_PRODUCTS: Product[] = [
  { id: "p1", sku: "CRB-104", name: "Stoneware Mug, Fog", category: "Kitchen", price: 24, cost: 8.5, stock: 84, sold30: 142, hue: 210, trend: [18, 22, 24, 21, 29, 34, 38] },
  { id: "p2", sku: "CRB-112", name: "Oak Serving Board", category: "Kitchen", price: 58, cost: 23, stock: 12, sold30: 54, hue: 35, trend: [7, 9, 8, 11, 12, 10, 14] },
  { id: "p3", sku: "CRB-118", name: "Glass Carafe, 1 L", category: "Kitchen", price: 28, cost: 10.5, stock: 61, sold30: 76, hue: 190, trend: [10, 12, 11, 14, 15, 13, 18] },
  { id: "p4", sku: "CRB-124", name: "Enamel Colander", category: "Kitchen", price: 44, cost: 18, stock: 0, sold30: 38, hue: 12, trend: [12, 10, 9, 7, 5, 3, 0] },
  { id: "p5", sku: "CRB-203", name: "Wool Throw, Moss", category: "Home", price: 118, cost: 48, stock: 29, sold30: 31, hue: 120, trend: [4, 5, 4, 6, 5, 7, 8] },
  { id: "p6", sku: "CRB-209", name: "Waffle Bath Towel", category: "Home", price: 42, cost: 16, stock: 47, sold30: 68, hue: 195, trend: [9, 10, 12, 11, 13, 12, 15] },
  { id: "p7", sku: "CRB-215", name: "Beeswax Candles, pair", category: "Home", price: 22, cost: 6.5, stock: 110, sold30: 124, hue: 45, trend: [16, 18, 20, 19, 22, 25, 28] },
  { id: "p8", sku: "CRB-301", name: "Brass Desk Lamp", category: "Desk", price: 129, cost: 54, stock: 9, sold30: 27, hue: 42, trend: [3, 4, 5, 4, 5, 6, 7] },
  { id: "p9", sku: "CRB-308", name: "Walnut Pen Tray", category: "Desk", price: 36, cost: 13, stock: 34, sold30: 44, hue: 25, trend: [6, 7, 6, 8, 7, 9, 10] },
  { id: "p10", sku: "CRB-402", name: "Copper Watering Can", category: "Garden", price: 74, cost: 31, stock: 0, sold30: 29, hue: 20, trend: [8, 7, 6, 5, 4, 2, 0] },
  { id: "p11", sku: "CRB-409", name: "Ceramic Planter, Sand", category: "Garden", price: 38, cost: 14, stock: 19, sold30: 49, hue: 40, trend: [7, 8, 9, 8, 10, 11, 12] },
  { id: "p12", sku: "CRB-132", name: "Pour-over Kettle", category: "Kitchen", price: 89, cost: 39, stock: 14, sold30: 41, hue: 200, trend: [5, 6, 7, 6, 8, 9, 10] },
];

type ProductStatus = "all" | "in" | "low" | "out";
type ProductSort = "sold" | "stock-asc" | "stock-desc" | "margin" | "price";

function productStatusOf(stock: number): Exclude<ProductStatus, "all"> {
  if (stock <= 0) return "out";
  if (stock <= 15) return "low";
  return "in";
}

function ProductMiniSpark({ pts }: { pts: number[] }) {
  const id = useId().replace(/:/g, "");
  const lo = Math.min(...pts) * 0.9;
  const hi = Math.max(...pts, lo + 1);
  const xy = pts.map((v, i) => [4 + i * (152 / Math.max(1, pts.length - 1)), 42 - ((v - lo) / (hi - lo)) * 34] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 160 48" className="h-12 w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}p`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0.25 }} />
          <stop offset="1" style={{ stopColor: "var(--cb-c1)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={`${line} L156 48 L4 48 Z`} fill={`url(#${id}p)`} />
      <path d={line} fill="none" stroke="var(--cb-c1)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProductsView({ toast }: SharedProps) {
  const [items, setItems] = useState<Product[]>(SEED_PRODUCTS);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [status, setStatus] = useState<ProductStatus>("all");
  const [sort, setSort] = useState<ProductSort>("sold");
  const [mode, setMode] = useState<"grid" | "table">("grid");
  const [activeId, setActiveId] = useState<string | null>(null);

  const stockValue = useMemo(() => items.reduce((s, p) => s + p.stock * p.cost, 0), [items]);
  const lowCount = useMemo(() => items.filter((p) => productStatusOf(p.stock) === "low").length, [items]);
  const outCount = useMemo(() => items.filter((p) => productStatusOf(p.stock) === "out").length, [items]);
  const avgMargin = useMemo(
    () => items.reduce((s, p) => s + (p.price - p.cost) / p.price, 0) / Math.max(1, items.length),
    [items],
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items
      .filter((p) => {
        if (cat !== "All" && p.category !== cat) return false;
        if (status !== "all" && productStatusOf(p.stock) !== status) return false;
        if (query && !`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sort === "sold") return b.sold30 - a.sold30;
        if (sort === "stock-asc") return a.stock - b.stock;
        if (sort === "stock-desc") return b.stock - a.stock;
        if (sort === "margin") return (b.price - b.cost) / b.price - (a.price - a.cost) / a.price;
        return b.price - a.price;
      });
  }, [items, q, cat, status, sort]);

  const active = items.find((p) => p.id === activeId) ?? null;

  const updateStock = (id: string, delta: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)));
  };

  return (
    <div className="flex flex-col gap-4">
      <section aria-label="Catalogue figures" className="grid grid-cols-2 gap-4 max-sm:gap-2.5 xl:grid-cols-4">
        <motion.div className="cb-tile cb-sky grid gap-1.5 rounded-[22px] px-5 py-[18px] max-sm:p-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EXPO }}>
          <p className="cb-muted text-[12.5px] font-semibold">Stock value at cost</p>
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.025em] max-sm:text-[22px]">{money(stockValue)}</p>
          <p className="cb-faint text-[12.5px]">{num(items.reduce((s, p) => s + p.stock, 0))} units on hand</p>
        </motion.div>
        <motion.div className="cb-pane grid gap-1.5 px-5 py-[18px] max-sm:p-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EXPO, delay: 0.06 }}>
          <p className="cb-muted text-[12.5px] font-semibold">Low stock</p>
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.025em] max-sm:text-[22px]">{lowCount}</p>
          <p className="cb-faint text-[12.5px]">15 units or fewer left</p>
        </motion.div>
        <motion.div className="cb-pane grid gap-1.5 px-5 py-[18px] max-sm:p-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EXPO, delay: 0.12 }}>
          <p className="cb-muted text-[12.5px] font-semibold">Out of stock</p>
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.025em] max-sm:text-[22px]">{outCount}</p>
          <p className="cb-faint text-[12.5px]">Needs reorder now</p>
        </motion.div>
        <motion.div className="cb-pane grid gap-2 px-5 py-[18px] max-sm:p-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: EXPO, delay: 0.18 }}>
          <p className="cb-muted text-[12.5px] font-semibold">Average margin</p>
          <p className="text-[26px] font-semibold leading-[1.1] tracking-[-0.025em] max-sm:text-[22px]">{Math.round(avgMargin * 100)}%</p>
          <span className="cb-well h-1.5 overflow-hidden rounded-full">
            <span className="block h-full rounded-full bg-[var(--cb-c1)]" style={{ width: `${Math.round(avgMargin * 100)}%` }} />
          </span>
        </motion.div>
      </section>

      <div className="flex flex-wrap items-center gap-2.5">
        <label className="relative min-w-0 flex-[1_1_220px] sm:max-w-[280px]">
          <span className="sr-only">Search products</span>
          <Search size={16} className="cb-faint pointer-events-none absolute left-[13px] top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input className="cb-input rounded-full pl-9 max-md:text-base" placeholder="Product or SKU" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Category">
          {["All", "Kitchen", "Home", "Desk", "Garden"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`h-8 rounded-full px-3 text-[12.5px] font-semibold transition-colors ${cat === c ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted bg-[var(--cb-glass-2)] shadow-[inset_0_0_0_1px_var(--cb-line)] hover:text-[var(--cb-text)]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          aria-label="Filter by stock status"
          value={status}
          onChange={(e) => setStatus(e.target.value as ProductStatus)}
          className="cb-input h-8 w-auto rounded-full px-3 text-[12.5px] font-semibold"
        >
          <option value="all">All statuses</option>
          <option value="in">In stock</option>
          <option value="low">Low stock</option>
          <option value="out">Out of stock</option>
        </select>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => setSort(e.target.value as ProductSort)}
          className="cb-input h-8 w-auto rounded-full px-3 text-[12.5px] font-semibold"
        >
          <option value="sold">Best sellers (30d)</option>
          <option value="stock-asc">Lowest stock</option>
          <option value="stock-desc">Highest stock</option>
          <option value="margin">Highest margin</option>
          <option value="price">Highest price</option>
        </select>
        <div className="cb-well ml-auto inline-flex gap-1 rounded-full p-1">
          <button
            type="button"
            aria-label="Card grid view"
            onClick={() => setMode("grid")}
            className={`grid h-7 w-8 place-items-center rounded-full transition-colors ${mode === "grid" ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            type="button"
            aria-label="Table view"
            onClick={() => setMode("table")}
            className={`grid h-7 w-8 place-items-center rounded-full transition-colors ${mode === "table" ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {mode === "grid" ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => {
            const st = productStatusOf(p.stock);
            const coverDays = p.sold30 > 0 ? Math.round((p.stock / p.sold30) * 30) : 99;
            const barPct = Math.min(100, Math.round((coverDays / 45) * 100));
            return (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className="cb-pane flex flex-col p-3.5 text-left transition-transform hover:-translate-y-0.5"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EXPO, delay: Math.min(i, 8) * 0.03 }}
              >
                <div className="cb-thumb flex h-24 w-full items-end justify-between rounded-[14px] p-3" style={{ ["--h" as string]: String(p.hue) } as CSSProperties}>
                  <span className="rounded-full bg-[var(--cb-float)]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--cb-text)]">{p.category}</span>
                  <span className="rounded-full bg-[var(--cb-float)]/85 px-2.5 py-0.5 text-[11px] font-bold text-[var(--cb-text)]">{p.sku}</span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <b className="truncate text-[14.5px] font-semibold">{p.name}</b>
                  <span className="font-semibold">{money(p.price)}</span>
                </div>
                <div className="cb-faint mt-1 flex items-center justify-between text-xs">
                  <span>{p.sold30} sold / 30d</span>
                  <span>{Math.round(((p.price - p.cost) / p.price) * 100)}% margin</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                  <span style={{ color: st === "out" ? "var(--cb-down)" : st === "low" ? "var(--cb-warn)" : "var(--cb-up)" }}>
                    {st === "out" ? "Out of stock" : st === "low" ? `Low · ${p.stock} left` : `${p.stock} in stock`}
                  </span>
                  <span className="cb-faint font-normal">{p.stock === 0 ? "0d cover" : `${coverDays}d cover`}</span>
                </div>
                <span className="cb-well mt-1.5 h-1.5 w-full overflow-hidden rounded-full">
                  <span
                    className="block h-full rounded-full transition-all"
                    style={{
                      width: `${Math.max(4, barPct)}%`,
                      background: st === "out" ? "var(--cb-c4)" : st === "low" ? "var(--cb-c5)" : "var(--cb-c3)",
                    }}
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="cb-pane overflow-hidden">
          <div className="cb-scroll overflow-x-auto">
            <table className="w-full border-collapse text-[13.5px]">
              <thead>
                <tr className="cb-muted bg-[var(--cb-surface-2)] text-left text-xs">
                  <th className="border-b border-[var(--cb-line)] py-2.5 pl-5 pr-3.5 font-semibold">Product</th>
                  <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 font-semibold">SKU</th>
                  <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 font-semibold max-sm:hidden">Category</th>
                  <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 text-right font-semibold">Price</th>
                  <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 text-right font-semibold max-md:hidden">30d sold</th>
                  <th className="border-b border-[var(--cb-line)] py-2.5 pl-3.5 pr-5 text-right font-semibold">Stock</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const st = productStatusOf(p.stock);
                  return (
                    <tr key={p.id} onClick={() => setActiveId(p.id)} className="cb-row cursor-pointer border-b border-[var(--cb-line)] last:border-b-0">
                      <td className="py-2.5 pl-5 pr-3.5 font-semibold">
                        <span className="flex items-center gap-2.5">
                          <span className="cb-thumb h-8 w-8 rounded-[9px] text-[11px]" style={{ ["--h" as string]: String(p.hue) } as CSSProperties}>
                            {initialsOf(p.name)}
                          </span>
                          {p.name}
                        </span>
                      </td>
                      <td className="cb-muted px-3.5 py-2.5">{p.sku}</td>
                      <td className="cb-muted px-3.5 py-2.5 max-sm:hidden">{p.category}</td>
                      <td className="px-3.5 py-2.5 text-right font-semibold">{money2(p.price)}</td>
                      <td className="cb-muted px-3.5 py-2.5 text-right max-md:hidden">{p.sold30}</td>
                      <td className="py-2.5 pl-3.5 pr-5 text-right font-semibold" style={{ color: st === "out" ? "var(--cb-down)" : st === "low" ? "var(--cb-warn)" : "var(--cb-up)" }}>
                        {p.stock}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="cb-pane cb-muted grid place-items-center gap-1.5 px-4 py-12 text-center">
          <b className="font-semibold text-[var(--cb-text)]">No matching products</b>
          <span>Try clearing your search or category filters.</span>
        </div>
      )}

      <SideDrawer
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active?.name ?? "Product"}
        subtitle={active ? `${active.sku} · ${active.category}` : undefined}
        footer={
          active && (
            <>
              <button
                type="button"
                className="cb-btn"
                onClick={() => {
                  updateStock(active.id, 25);
                  toast(`Added 25 units to ${active.name}`);
                }}
              >
                <Plus size={15} /> Restock +25
              </button>
              <button type="button" className="cb-btn cb-btn-ink" onClick={() => setActiveId(null)}>
                Done
              </button>
            </>
          )
        }
      >
        {active && (
          <>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Retail</p>
                <p className="mt-1 text-lg font-bold">{money2(active.price)}</p>
              </div>
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Cost</p>
                <p className="mt-1 text-lg font-bold">{money2(active.cost)}</p>
              </div>
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Margin</p>
                <p className="mt-1 text-lg font-bold">{Math.round(((active.price - active.cost) / active.price) * 100)}%</p>
              </div>
            </div>
            <div className="cb-well rounded-[16px] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[13px] font-semibold">30-day sales pace</span>
                <span className="cb-muted text-xs">{active.sold30} units sold</span>
              </div>
              <ProductMiniSpark pts={active.trend} />
            </div>
            <div className="flex items-center justify-between rounded-[16px] border border-[var(--cb-line)] p-4">
              <div>
                <p className="font-semibold">Stock on hand</p>
                <p className="cb-faint text-xs">
                  {active.sold30 > 0 ? `${Math.round((active.stock / active.sold30) * 30)} days of cover at current pace` : "No recent sales"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease stock"
                  onClick={() => updateStock(active.id, -1)}
                  className="cb-well grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--cb-line)]"
                >
                  <Minus size={15} />
                </button>
                <span className="min-w-10 text-center text-base font-bold">{active.stock}</span>
                <button
                  type="button"
                  aria-label="Increase stock"
                  onClick={() => updateStock(active.id, 1)}
                  className="cb-well grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--cb-line)]"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>
          </>
        )}
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   2. Customers
   ========================================================================= */
type CustSegment = "all" | "vip" | "wholesale" | "new" | "subscribers";
interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  segment: Exclude<CustSegment, "all">;
  orders: number;
  ltv: number;
  lastSeen: string;
  hue: number;
  note: string;
  monthly: number[];
}

const SEED_CUSTOMERS: Customer[] = [
  { id: "c1", name: "Sofia Bianchi", email: "sofia@bianchistudio.com", city: "Brooklyn, NY", segment: "vip", orders: 14, ltv: 1840, lastSeen: "22 min ago", hue: 181, note: "Prefers linen gift wrapping.", monthly: [180, 240, 120, 310, 420, 570] },
  { id: "c2", name: "Wren & Field Café", email: "orders@wrenfield.co", city: "Denver, CO", segment: "wholesale", orders: 22, ltv: 8420, lastSeen: "7 h ago", hue: 150, note: "Net-15 wholesale account for stoneware.", monthly: [950, 1200, 1450, 1100, 1620, 2100] },
  { id: "c3", name: "The Linen Room", email: "buying@linenroom.co", city: "Charleston, SC", segment: "wholesale", orders: 11, ltv: 5290, lastSeen: "19 h ago", hue: 209, note: "Restocks bath towels quarterly.", monthly: [600, 820, 740, 910, 1080, 1140] },
  { id: "c4", name: "Ravi Kapoor", email: "ravi.kapoor@gmail.com", city: "Phoenix, AZ", segment: "new", orders: 1, ltv: 61, lastSeen: "2 h ago", hue: 60, note: "First order via Apple Pay.", monthly: [0, 0, 0, 0, 0, 61] },
  { id: "c5", name: "Amara Okoye", email: "amara.okoye@me.com", city: "Austin, TX", segment: "vip", orders: 9, ltv: 1465, lastSeen: "5 h ago", hue: 25, note: "Visits Harbor shop when in NY.", monthly: [140, 210, 180, 265, 310, 360] },
  { id: "c6", name: "Hana Sato", email: "hana.sato@icloud.com", city: "San Diego, CA", segment: "subscribers", orders: 4, ltv: 492, lastSeen: "3 h ago", hue: 350, note: "Subscribed to seasonal drop alerts.", monthly: [60, 0, 118, 92, 104, 118] },
  { id: "c7", name: "Theo Lindqvist", email: "theo@nordicdesk.io", city: "Seattle, WA", segment: "subscribers", orders: 5, ltv: 635, lastSeen: "9 h ago", hue: 200, note: "Interested in brass desk accessories.", monthly: [89, 120, 95, 110, 132, 89] },
  { id: "c8", name: "Elena Marsh", email: "elena@marshhome.com", city: "Portland, OR", segment: "new", orders: 2, ltv: 248, lastSeen: "15 h ago", hue: 330, note: "Ordered wool throw + candles.", monthly: [0, 0, 0, 0, 108, 140] },
];

const SEG_BADGE: Record<Exclude<CustSegment, "all">, { label: string; bg: string; fg: string }> = {
  vip: { label: "VIP", bg: "var(--cb-primary-soft)", fg: "var(--cb-primary-ink)" },
  wholesale: { label: "Wholesale", bg: "var(--cb-sea-soft)", fg: "var(--cb-sea)" },
  new: { label: "New", bg: "var(--cb-up-soft)", fg: "var(--cb-up)" },
  subscribers: { label: "Subscriber", bg: "var(--cb-warn-soft)", fg: "var(--cb-warn)" },
};

export function CustomersView({ toast }: SharedProps) {
  const [customers, setCustomers] = useState<Customer[]>(SEED_CUSTOMERS);
  const [seg, setSeg] = useState<CustSegment>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"ltv" | "orders" | "name">("ltv");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftEmail, setDraftEmail] = useState("");
  const [draftCity, setDraftCity] = useState("");
  const [draftSeg, setDraftSeg] = useState<Exclude<CustSegment, "all">>("new");
  const [noteDraft, setNoteDraft] = useState("");

  const segList = useMemo(() => customers.filter((c) => seg === "all" || c.segment === seg), [customers, seg]);
  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    return segList
      .filter((c) => !query || `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(query))
      .sort((a, b) => (sort === "ltv" ? b.ltv - a.ltv : sort === "orders" ? b.orders - a.orders : a.name.localeCompare(b.name)));
  }, [segList, q, sort]);

  const active = customers.find((c) => c.id === activeId) ?? null;

  const openCustomer = (c: Customer) => {
    setActiveId(c.id);
    setNoteDraft(c.note);
  };

  const addCustomer = (e: FormEvent) => {
    e.preventDefault();
    if (!draftName.trim() || !draftEmail.trim()) {
      toast("Enter customer name and email");
      return;
    }
    const created: Customer = {
      id: `c-${Date.now()}`,
      name: draftName.trim(),
      email: draftEmail.trim(),
      city: draftCity.trim() || "New York, NY",
      segment: draftSeg,
      orders: 0,
      ltv: 0,
      lastSeen: "just now",
      hue: 40 + customers.length * 37,
      note: "Added manually.",
      monthly: [0, 0, 0, 0, 0, 0],
    };
    setCustomers((prev) => [created, ...prev]);
    setDraftName("");
    setDraftEmail("");
    setDraftCity("");
    setAdding(false);
    toast(`Added ${created.name}`);
  };

  const exportCsv = () => {
    const rows = [["Name", "Email", "City", "Segment", "Orders", "LTV"], ...shown.map((c) => [c.name, c.email, c.city, c.segment, c.orders, c.ltv])];
    const csv = rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n");
    try {
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `corbel-customers-${seg}.csv`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { /* ignore in sandbox */ }
    toast(`Exported ${shown.length} customers`);
  };

  const avgLtv = segList.reduce((s, c) => s + c.ltv, 0) / Math.max(1, segList.length);
  const repeatRate = segList.filter((c) => c.orders > 1).length / Math.max(1, segList.length);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="cb-well inline-flex flex-wrap gap-1 rounded-full p-1" role="tablist" aria-label="Customer segments">
          {([
            ["all", "All"],
            ["vip", "VIP"],
            ["wholesale", "Wholesale"],
            ["new", "New"],
            ["subscribers", "Subscribers"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={seg === id}
              onClick={() => setSeg(id)}
              className={`h-8 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${seg === id ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted hover:text-[var(--cb-text)]"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <button type="button" className="cb-btn cb-btn-sm" onClick={exportCsv}>
            <Download size={14} /> Export CSV
          </button>
          <button type="button" className="cb-btn cb-btn-ink cb-btn-sm" onClick={() => setAdding(true)}>
            <Plus size={14} /> Add customer
          </button>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-4 max-sm:gap-2.5 xl:grid-cols-4">
        <div className="cb-tile cb-mint grid gap-1 rounded-[22px] px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Customers</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{segList.length}</p>
          <p className="cb-faint text-xs">In selected segment</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">New this month</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{segList.filter((c) => c.segment === "new" || c.orders <= 2).length}</p>
          <p className="cb-faint text-xs">First-time buyers</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Repeat rate</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{Math.round(repeatRate * 100)}%</p>
          <p className="cb-faint text-xs">2+ completed orders</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Avg. lifetime value</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{money(avgLtv)}</p>
          <p className="cb-faint text-xs">Across all orders</p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2.5">
        <label className="relative min-w-0 flex-[1_1_220px] sm:max-w-[320px]">
          <span className="sr-only">Search customers</span>
          <Search size={16} className="cb-faint pointer-events-none absolute left-[13px] top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input className="cb-input rounded-full pl-9 max-md:text-base" placeholder="Name, email or city" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select
          aria-label="Sort customers"
          value={sort}
          onChange={(e) => setSort(e.target.value as "ltv" | "orders" | "name")}
          className="cb-input ml-auto h-9 w-auto rounded-full px-3.5 text-[12.5px] font-semibold"
        >
          <option value="ltv">Sort: Lifetime value</option>
          <option value="orders">Sort: Orders</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
      </div>

      <div className="cb-pane overflow-hidden">
        <div className="cb-scroll overflow-x-auto">
          <table className="w-full border-collapse text-[13.5px]">
            <thead>
              <tr className="cb-muted bg-[var(--cb-surface-2)] text-left text-xs">
                <th className="border-b border-[var(--cb-line)] py-2.5 pl-5 pr-3.5 font-semibold">Customer</th>
                <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 font-semibold max-md:hidden">City</th>
                <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 font-semibold">Segment</th>
                <th className="border-b border-[var(--cb-line)] px-3.5 py-2.5 text-right font-semibold max-sm:hidden">Orders</th>
                <th className="border-b border-[var(--cb-line)] py-2.5 pl-3.5 pr-5 text-right font-semibold">Lifetime spend</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((c) => {
                const badge = SEG_BADGE[c.segment];
                return (
                  <tr key={c.id} onClick={() => openCustomer(c)} className="cb-row cursor-pointer border-b border-[var(--cb-line)] last:border-b-0">
                    <td className="py-2.5 pl-5 pr-3.5">
                      <span className="flex items-center gap-2.5">
                        <span className="cb-av h-8 w-8 text-[11px]" style={{ ["--h" as string]: String(c.hue) } as CSSProperties}>
                          {initialsOf(c.name)}
                        </span>
                        <span className="min-w-0">
                          <b className="block truncate font-semibold">{c.name}</b>
                          <small className="cb-faint block truncate text-xs">{c.email}</small>
                        </span>
                      </span>
                    </td>
                    <td className="cb-muted px-3.5 py-2.5 max-md:hidden">{c.city}</td>
                    <td className="px-3.5 py-2.5">
                      <span className="inline-flex rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold" style={{ background: badge.bg, color: badge.fg }}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="cb-muted px-3.5 py-2.5 text-right max-sm:hidden">{c.orders}</td>
                    <td className="py-2.5 pl-3.5 pr-5 text-right font-semibold">{money(c.ltv)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <SideDrawer
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active?.name ?? "Customer"}
        subtitle={active ? `${active.email} · ${active.city}` : undefined}
        footer={
          active && (
            <button
              type="button"
              className="cb-btn cb-btn-ink"
              onClick={() => {
                setCustomers((prev) => prev.map((c) => (c.id === active.id ? { ...c, note: noteDraft } : c)));
                toast("Customer note saved");
              }}
            >
              Save note
            </button>
          )
        }
      >
        {active && (
          <>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Orders</p>
                <p className="mt-1 text-lg font-bold">{active.orders}</p>
              </div>
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Lifetime value</p>
                <p className="mt-1 text-lg font-bold">{money(active.ltv)}</p>
              </div>
              <div className="cb-well rounded-[14px] p-3">
                <p className="cb-faint text-xs font-semibold">Last active</p>
                <p className="mt-1 text-sm font-bold">{active.lastSeen}</p>
              </div>
            </div>
            <div className="cb-well rounded-[16px] p-4">
              <p className="mb-3 text-[13px] font-semibold">6-month spend</p>
              <div className="flex h-24 items-end gap-2">
                {active.monthly.map((val, idx) => {
                  const mx = Math.max(1, ...active.monthly);
                  return (
                    <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-t-[6px] bg-[var(--cb-primary)]" style={{ height: `${Math.max(8, (val / mx) * 76)}px`, opacity: idx === 5 ? 1 : 0.45 }} />
                      <span className="cb-faint text-[10px]">{["May", "Jun", "Jul", "Aug", "Sep", "Oct"][idx]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <label className="grid gap-1.5">
              <span className="cb-muted text-[12.5px] font-semibold">Private note</span>
              <textarea
                rows={3}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className="cb-input h-auto resize-none py-2.5"
              />
            </label>
          </>
        )}
      </SideDrawer>

      <SideDrawer
        open={adding}
        onClose={() => setAdding(false)}
        title="Add customer"
        subtitle="Create a customer profile for online or in-store orders."
        footer={
          <>
            <button type="button" className="cb-btn cb-btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
            <button type="submit" form="cb-add-cust-form" className="cb-btn cb-btn-ink">Create profile</button>
          </>
        }
      >
        <form id="cb-add-cust-form" onSubmit={addCustomer} className="grid gap-3.5">
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Full name</span>
            <input className="cb-input" placeholder="Clara Jensen" value={draftName} onChange={(e) => setDraftName(e.target.value)} />
          </label>
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Email</span>
            <input type="email" className="cb-input" placeholder="clara@shop.com" value={draftEmail} onChange={(e) => setDraftEmail(e.target.value)} />
          </label>
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">City</span>
            <input className="cb-input" placeholder="Madison, WI" value={draftCity} onChange={(e) => setDraftCity(e.target.value)} />
          </label>
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Segment</span>
            <select className="cb-input" value={draftSeg} onChange={(e) => setDraftSeg(e.target.value as Exclude<CustSegment, "all">)}>
              <option value="new">New</option>
              <option value="vip">VIP</option>
              <option value="wholesale">Wholesale</option>
              <option value="subscribers">Subscriber</option>
            </select>
          </label>
        </form>
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   3. Feedback
   ========================================================================= */
interface FeedbackNote {
  id: string;
  kind: "Idea" | "Problem" | "Praise";
  area: string;
  text: string;
  rating: number;
  status: "In review" | "Planned" | "Shipped";
  ago: string;
}

interface FeatureReq {
  id: string;
  title: string;
  area: string;
  votes: number;
  upvoted: boolean;
}

export function FeedbackView({ toast }: SharedProps) {
  const [kind, setKind] = useState<"Idea" | "Problem" | "Praise">("Idea");
  const [rating, setRating] = useState(0);
  const [area, setArea] = useState("Orders & fulfilment");
  const [msg, setMsg] = useState("");
  const [attached, setAttached] = useState(false);
  const [sentAnim, setSentAnim] = useState(false);

  const [notes, setNotes] = useState<FeedbackNote[]>([
    { id: "f1", kind: "Idea", area: "Orders & fulfilment", text: "Batch print packing slips for all packed orders in one click.", rating: 5, status: "Shipped", ago: "3 days ago" },
    { id: "f2", kind: "Idea", area: "Inventory", text: "Auto-alert when a top seller drops below 10 days of cover.", rating: 4, status: "Planned", ago: "1 week ago" },
    { id: "f3", kind: "Praise", area: "Dashboard", text: "The travelling revenue lens makes comparing months super quick.", rating: 5, status: "In review", ago: "2 weeks ago" },
  ]);

  const [requests, setRequests] = useState<FeatureReq[]>([
    { id: "r1", title: "Split shipments across two warehouse locations", area: "Orders", votes: 143, upvoted: false },
    { id: "r2", title: "Bundle SKUs with shared component inventory", area: "Products", votes: 128, upvoted: true },
    { id: "r3", title: "POS offline receipt queue for weekend markets", area: "In store", votes: 96, upvoted: false },
    { id: "r4", title: "Scheduled weekly PDF executive digest", area: "Analytics", votes: 71, upvoted: false },
  ]);

  const canSend = rating > 0 && area.length > 0 && msg.trim().length >= 10;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    setNotes((prev) => [
      { id: `f-${Date.now()}`, kind, area, text: msg.trim(), rating, status: "In review", ago: "just now" },
      ...prev,
    ]);
    setMsg("");
    setRating(0);
    setAttached(false);
    setSentAnim(true);
    window.setTimeout(() => setSentAnim(false), 1800);
    toast("Thank you — feedback received");
  };

  const toggleVote = (id: string) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, upvoted: !r.upvoted, votes: r.votes + (r.upvoted ? -1 : 1) } : r)),
    );
  };

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
      <form onSubmit={submit} className="cb-pane flex flex-col gap-4 p-5 sm:p-6">
        <div>
          <h2 className="text-[17px] font-semibold">Share product feedback</h2>
          <p className="cb-faint mt-0.5 text-[13px]">Tell us what is working or what would save your team time.</p>
        </div>

        <div className="cb-well inline-flex self-start gap-1 rounded-full p-1">
          {(["Idea", "Problem", "Praise"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`h-8 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${kind === k ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted hover:text-[var(--cb-text)]"}`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="grid gap-1.5">
          <span className="cb-muted text-[12.5px] font-semibold">How is Corbel feeling today?</span>
          <div className="flex gap-1.5" role="radiogroup" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`${n} out of 5 stars`}
                onClick={() => setRating(n)}
                className="grid h-10 w-10 place-items-center rounded-xl transition-transform hover:scale-105"
              >
                <Star
                  size={22}
                  style={{
                    fill: n <= rating ? "var(--cb-c5)" : "transparent",
                    stroke: n <= rating ? "var(--cb-c5)" : "var(--cb-line-2)",
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <label className="grid gap-1.5">
          <span className="cb-muted text-[12.5px] font-semibold">Area</span>
          <select className="cb-input" value={area} onChange={(e) => setArea(e.target.value)}>
            <option>Dashboard</option>
            <option>Orders &amp; fulfilment</option>
            <option>Inventory</option>
            <option>Customers</option>
            <option>Automations</option>
            <option>POS &amp; hardware</option>
          </select>
        </label>

        <label className="grid gap-1.5">
          <div className="flex items-center justify-between">
            <span className="cb-muted text-[12.5px] font-semibold">Message</span>
            <span className={`text-xs ${msg.trim().length >= 10 ? "cb-faint" : "text-[var(--cb-warn)]"}`}>
              {msg.trim().length} / 10 min chars
            </span>
          </div>
          <textarea
            rows={4}
            placeholder="Describe your idea, workflow, or issue..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className="cb-input h-auto resize-none py-3"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setAttached((a) => !a)}
            className={`cb-btn cb-btn-sm ${attached ? "bg-[var(--cb-primary-soft)] text-[var(--cb-primary-ink)]" : ""}`}
          >
            <Paperclip size={14} /> {attached ? "dashboard-capture.png attached" : "Attach screenshot"}
          </button>
          <button
            type="submit"
            disabled={!canSend && !sentAnim}
            className={`cb-btn cb-btn-ink ml-auto ${!canSend && !sentAnim ? "opacity-45 cursor-not-allowed" : ""}`}
          >
            {sentAnim ? <><Check size={15} /> Sent</> : <>Send feedback</>}
          </button>
        </div>
      </form>

      <div className="grid gap-4">
        <section className="cb-pane grid gap-3 p-5">
          <h2 className="text-[15.5px] font-semibold">Your feedback</h2>
          <div className="grid gap-2.5">
            {notes.map((n) => (
              <div key={n.id} className="cb-well flex items-start gap-3 rounded-[14px] p-3.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold">{n.kind}</span>
                    <span className="cb-faint text-xs">· {n.area} · {n.ago}</span>
                  </div>
                  <p className="mt-1 text-[13.5px]">{n.text}</p>
                </div>
                <span
                  className="flex-none rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                  style={{
                    background: n.status === "Shipped" ? "var(--cb-up-soft)" : n.status === "Planned" ? "var(--cb-warn-soft)" : "var(--cb-primary-soft)",
                    color: n.status === "Shipped" ? "var(--cb-up)" : n.status === "Planned" ? "var(--cb-warn)" : "var(--cb-primary-ink)",
                  }}
                >
                  {n.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="cb-pane grid gap-3 p-5">
          <h2 className="text-[15.5px] font-semibold">Top requests from other shops</h2>
          <div className="grid gap-2">
            {requests.map((r) => (
              <div key={r.id} className="flex items-center gap-3 rounded-[14px] border border-[var(--cb-line)] p-3">
                <button
                  type="button"
                  onClick={() => toggleVote(r.id)}
                  aria-pressed={r.upvoted}
                  className={`flex h-11 w-12 flex-none flex-col items-center justify-center rounded-[11px] text-xs font-bold transition-colors ${r.upvoted ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-well hover:bg-[var(--cb-line)]"}`}
                >
                  <ArrowUp size={13} />
                  <span>{r.votes}</span>
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold">{r.title}</p>
                  <p className="cb-faint text-xs">{r.area}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* =========================================================================
   4. Messages (3-pane inbox, live customer replies, customer details)
   ========================================================================= */
interface ThreadMsg {
  from: "customer" | "me";
  text: string;
  time: string;
}

interface Thread {
  id: string;
  customer: string;
  email: string;
  channel: "Chat" | "Email" | "Instagram";
  hue: number;
  unread: boolean;
  done: boolean;
  starred: boolean;
  tag: string;
  ago: string;
  note: string;
  orders: { id: string; total: number; status: string }[];
  messages: ThreadMsg[];
}

const SEED_THREADS: Thread[] = [
  {
    id: "m1",
    customer: "Sofia Bianchi",
    email: "sofia@bianchistudio.com",
    channel: "Chat",
    hue: 181,
    unread: true,
    done: false,
    starred: true,
    tag: "Order #10482",
    ago: "4m",
    note: "Always sends gifts to her Brooklyn studio.",
    orders: [
      { id: "#10482", total: 102, status: "Pending" },
      { id: "#10419", total: 148, status: "Delivered" },
    ],
    messages: [
      { from: "customer", text: "Hi! Could I add a handwritten gift note to order #10482 before it packs?", time: "10:12 AM" },
      { from: "me", text: "Of course, Sofia! Send over the note text and we will tuck a card inside.", time: "10:14 AM" },
      { from: "customer", text: "Thank you so much — 'Happy housewarming, Nina!'", time: "10:15 AM" },
    ],
  },
  {
    id: "m2",
    customer: "Wren & Field Café",
    email: "orders@wrenfield.co",
    channel: "Email",
    hue: 150,
    unread: true,
    done: false,
    starred: false,
    tag: "Wholesale",
    ago: "38m",
    note: "Wholesale account, ships in double-walled cartons.",
    orders: [{ id: "#10478", total: 912, status: "Packed" }],
    messages: [
      { from: "customer", text: "Checking in on the tracking number for the 24 Stoneware Mugs.", time: "9:40 AM" },
    ],
  },
  {
    id: "m3",
    customer: "Elena Marsh",
    email: "elena@marshhome.com",
    channel: "Instagram",
    hue: 330,
    unread: false,
    done: false,
    starred: false,
    tag: "Restock",
    ago: "2h",
    note: "Waiting on Copper Watering Can restock.",
    orders: [{ id: "#10475", total: 140, status: "Shipped" }],
    messages: [
      { from: "customer", text: "Saw your reel — when is the Copper Watering Can coming back?", time: "Yesterday" },
      { from: "me", text: "Next Tuesday morning! Want us to ping you first?", time: "Yesterday" },
    ],
  },
  {
    id: "m4",
    customer: "Marcus Hale",
    email: "marcus.hale@outlook.com",
    channel: "Chat",
    hue: 215,
    unread: false,
    done: true,
    starred: false,
    tag: "Pickup",
    ago: "1d",
    note: "Picked up skillet in store.",
    orders: [{ id: "#10476", total: 96, status: "Delivered" }],
    messages: [
      { from: "customer", text: "Picked it up from Main Street, looks great!", time: "Yesterday" },
    ],
  },
];

export function MessagesView({ toast }: SharedProps) {
  const [threads, setThreads] = useState<Thread[]>(SEED_THREADS);
  const [filter, setFilter] = useState<"all" | "unread" | "done">("all");
  const [selectedId, setSelectedId] = useState<string>("m1");
  const [compose, setCompose] = useState("");
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimer.current) window.clearTimeout(replyTimer.current);
    };
  }, []);

  const visible = threads.filter((t) => (filter === "all" ? true : filter === "unread" ? t.unread : t.done));
  const active = threads.find((t) => t.id === selectedId) ?? visible[0] ?? threads[0];

  const selectThread = (id: string) => {
    setSelectedId(id);
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };

  const sendMessage = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || !active) return;
    const tid = active.id;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === tid
          ? { ...t, unread: false, ago: "now", messages: [...t.messages, { from: "me", text: clean, time: "Just now" }] }
          : t,
      ),
    );
    setCompose("");
    replyTimer.current = window.setTimeout(() => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === tid
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  { from: "customer", text: "Got it, thank you for getting back so quickly!", time: "Just now" },
                ],
              }
            : t,
        ),
      );
    }, 900);
  };

  return (
    <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[minmax(250px,0.9fr)_minmax(0,1.6fr)] xl:grid-cols-[minmax(240px,0.9fr)_minmax(0,1.65fr)_minmax(240px,0.95fr)]">
      {/* Inbox list */}
      <section className="cb-pane flex flex-col p-3">
        <div className="mb-2.5 flex items-center justify-between px-1">
          <h2 className="text-[15px] font-semibold">Inbox</h2>
          <span className="cb-well rounded-full px-2 py-0.5 text-xs font-semibold">{threads.filter((t) => t.unread).length} unread</span>
        </div>
        <div className="cb-well mb-2.5 grid grid-cols-3 gap-1 rounded-full p-1">
          {(["all", "unread", "done"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`h-7 rounded-full text-xs font-semibold capitalize transition-colors ${filter === f ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid gap-1">
          {visible.map((t) => {
            const on = active?.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectThread(t.id)}
                className={`flex items-start gap-2.5 rounded-[14px] p-2.5 text-left transition-colors ${on ? "bg-[var(--cb-primary-soft)]" : "hover:bg-[var(--cb-well)]"}`}
              >
                <span className="cb-av h-9 w-9 text-[11px]" style={{ ["--h" as string]: String(t.hue) } as CSSProperties}>
                  {initialsOf(t.customer)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1">
                    <b className="truncate text-[13.5px] font-semibold">{t.customer}</b>
                    <small className="cb-faint text-[11px]">{t.ago}</small>
                  </span>
                  <span className="cb-muted mt-0.5 block truncate text-xs">{t.messages[t.messages.length - 1]?.text}</span>
                </span>
                {t.unread && <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-[var(--cb-primary)]" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Conversation */}
      {active && (
        <section className="cb-pane flex min-h-[460px] flex-col p-4">
          <div className="flex flex-wrap items-center gap-2.5 border-b border-[var(--cb-line)] pb-3">
            <span className="cb-av h-9 w-9 text-[11px]" style={{ ["--h" as string]: String(active.hue) } as CSSProperties}>
              {initialsOf(active.customer)}
            </span>
            <div className="min-w-0 flex-1">
              <b className="block truncate text-[14.5px] font-semibold">{active.customer}</b>
              <small className="cb-faint text-xs">{active.channel} · {active.tag}</small>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Star conversation"
                onClick={() => setThreads((prev) => prev.map((t) => (t.id === active.id ? { ...t, starred: !t.starred } : t)))}
                className="cb-well grid h-8 w-8 place-items-center rounded-full"
              >
                <Star size={14} style={{ fill: active.starred ? "var(--cb-c5)" : "transparent", stroke: active.starred ? "var(--cb-c5)" : "currentColor" }} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setThreads((prev) => prev.map((t) => (t.id === active.id ? { ...t, unread: true } : t)));
                  toast("Marked as unread");
                }}
                className="cb-btn cb-btn-sm"
              >
                Unread
              </button>
              <button
                type="button"
                onClick={() => {
                  setThreads((prev) => prev.map((t) => (t.id === active.id ? { ...t, done: !t.done } : t)));
                  toast(active.done ? "Reopened conversation" : "Marked as done");
                }}
                className={`cb-btn cb-btn-sm ${active.done ? "cb-btn-ink" : ""}`}
              >
                <Check size={14} /> {active.done ? "Done" : "Resolve"}
              </button>
            </div>
          </div>

          <div className="cb-scroll my-3 flex flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
            {active.messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[80%] rounded-[18px] px-3.5 py-2.5 text-[13.5px] ${m.from === "me" ? "self-end bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-well self-start"}`}
              >
                <p>{m.text}</p>
                <span className={`mt-1 block text-[10.5px] ${m.from === "me" ? "opacity-70" : "cb-faint"}`}>{m.time}</span>
              </div>
            ))}
          </div>

          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {["We are packing this today!", "Tracking sent to your email.", "Happy to help with that!"].map((qr) => (
              <button
                key={qr}
                type="button"
                onClick={() => sendMessage(qr)}
                className="cb-well rounded-full px-3 py-1 text-xs font-medium hover:bg-[var(--cb-line)]"
              >
                {qr}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(compose);
            }}
            className="flex items-center gap-2"
          >
            <input
              className="cb-input rounded-full"
              placeholder={`Reply to ${active.customer}...`}
              value={compose}
              onChange={(e) => setCompose(e.target.value)}
            />
            <button type="submit" aria-label="Send reply" className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[var(--cb-pill)] text-[var(--cb-on-pill)]">
              <Send size={15} />
            </button>
          </form>
        </section>
      )}

      {/* Customer context pane */}
      {active && (
        <aside className="cb-pane hidden flex-col gap-3.5 p-4 xl:flex">
          <div className="grid justify-items-center text-center">
            <span className="cb-av h-12 w-12 text-sm" style={{ ["--h" as string]: String(active.hue) } as CSSProperties}>
              {initialsOf(active.customer)}
            </span>
            <b className="mt-2.5 text-[15px] font-semibold">{active.customer}</b>
            <span className="cb-faint text-xs">{active.email}</span>
          </div>
          <div className="cb-well rounded-[14px] p-3">
            <p className="cb-faint text-[11px] font-semibold uppercase tracking-wider">Note</p>
            <p className="mt-1 text-[13px]">{active.note}</p>
          </div>
          <div>
            <p className="cb-muted mb-2 text-xs font-semibold">Recent orders</p>
            <div className="grid gap-1.5">
              {active.orders.map((o) => (
                <div key={o.id} className="flex items-center justify-between rounded-[12px] border border-[var(--cb-line)] px-3 py-2 text-xs">
                  <b className="font-semibold">{o.id}</b>
                  <span className="cb-muted">{o.status}</span>
                  <span className="font-semibold">{money(o.total)}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

/* =========================================================================
   5. Email Campaigns
   ========================================================================= */
type CampStatus = "Sent" | "Scheduled" | "Draft";
interface Campaign {
  id: string;
  subject: string;
  previewText: string;
  status: CampStatus;
  date: string;
  openRate: number;
  clickRate: number;
  revenue: number;
  hue: number;
}

const SEED_CAMPAIGNS: Campaign[] = [
  { id: "e1", subject: "Autumn tabletop arrivals", previewText: "Stoneware mugs, oak boards, and beeswax pairs for the season.", status: "Sent", date: "Oct 12", openRate: 48, clickRate: 12, revenue: 4820, hue: 196 },
  { id: "e2", subject: "Back in stock: Pour-over Kettle", previewText: "Our matte black kettle is back online and in both shops.", status: "Sent", date: "Oct 4", openRate: 41, clickRate: 9, revenue: 3190, hue: 35 },
  { id: "e3", subject: "Weekend Harbor walk event", previewText: "Join us in Cold Spring for complimentary coffee and linen previews.", status: "Scheduled", date: "Oct 24", openRate: 0, clickRate: 0, revenue: 0, hue: 330 },
  { id: "e4", subject: "Early VIP holiday edit", previewText: "First access to winter throws and brass lighting before public launch.", status: "Draft", date: "Edited 2h ago", openRate: 0, clickRate: 0, revenue: 0, hue: 120 },
  { id: "e5", subject: "September bestsellers recap", previewText: "What shoppers loved online and in store last month.", status: "Sent", date: "Sep 28", openRate: 52, clickRate: 14, revenue: 5410, hue: 210 },
];

export function EmailView({ toast, storeName = "Corbel Supply Co." }: SharedProps) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(SEED_CAMPAIGNS);
  const [tab, setTab] = useState<"All" | CampStatus>("All");
  const [q, setQ] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [newSubj, setNewSubj] = useState("");
  const [newPrev, setNewPrev] = useState("");

  const shown = campaigns.filter(
    (c) => (tab === "All" || c.status === tab) && (!q.trim() || c.subject.toLowerCase().includes(q.trim().toLowerCase())),
  );
  const active = campaigns.find((c) => c.id === activeId) ?? null;

  const sent = campaigns.filter((c) => c.status === "Sent");
  const avgOpen = sent.reduce((s, c) => s + c.openRate, 0) / Math.max(1, sent.length);
  const avgClick = sent.reduce((s, c) => s + c.clickRate, 0) / Math.max(1, sent.length);
  const emailRev = sent.reduce((s, c) => s + c.revenue, 0);

  const createDraft = (e: FormEvent) => {
    e.preventDefault();
    if (!newSubj.trim()) return;
    const item: Campaign = {
      id: `e-${Date.now()}`,
      subject: newSubj.trim(),
      previewText: newPrev.trim() || "New seasonal update from our store.",
      status: "Draft",
      date: "Just now",
      openRate: 0,
      clickRate: 0,
      revenue: 0,
      hue: 180,
    };
    setCampaigns((prev) => [item, ...prev]);
    setNewSubj("");
    setNewPrev("");
    setCreating(false);
    toast("Draft campaign created");
  };

  return (
    <div className="flex flex-col gap-4">
      <section className="grid grid-cols-2 gap-4 max-sm:gap-2.5 xl:grid-cols-4">
        <div className="cb-tile cb-lemon grid gap-1 rounded-[22px] px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Subscribers</p>
          <p className="text-[26px] font-semibold leading-[1.1]">8,420</p>
          <p className="cb-faint text-xs">+312 this month</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Avg. open rate</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{Math.round(avgOpen)}%</p>
          <p className="cb-faint text-xs">Across {sent.length} sent</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Avg. click rate</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{Math.round(avgClick)}%</p>
          <p className="cb-faint text-xs">Storefront links</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Email revenue (30d)</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{money(emailRev)}</p>
          <p className="cb-faint text-xs">Attributed orders</p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="cb-well inline-flex gap-1 rounded-full p-1">
          {(["All", "Sent", "Scheduled", "Draft"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`h-8 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${tab === t ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <label className="relative min-w-0 flex-[1_1_200px] sm:max-w-[260px]">
          <span className="sr-only">Search campaigns</span>
          <Search size={16} className="cb-faint pointer-events-none absolute left-[13px] top-1/2 -translate-y-1/2" />
          <input className="cb-input rounded-full pl-9" placeholder="Search subject" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button type="button" className="cb-btn cb-btn-ink ml-auto" onClick={() => setCreating(true)}>
          <Plus size={15} /> New campaign
        </button>
      </div>

      <div className="cb-pane grid divide-y divide-[var(--cb-line)] overflow-hidden">
        {shown.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActiveId(c.id)}
            className="cb-row flex flex-wrap items-center gap-3.5 px-5 py-4 text-left"
          >
            <span className="cb-thumb h-10 w-10 rounded-[12px]" style={{ ["--h" as string]: String(c.hue) } as CSSProperties}>
              <Mail size={17} />
            </span>
            <span className="min-w-[180px] flex-1">
              <b className="block text-[14.5px] font-semibold">{c.subject}</b>
              <small className="cb-faint block truncate text-xs">{c.previewText}</small>
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold"
              style={{
                background: c.status === "Sent" ? "var(--cb-up-soft)" : c.status === "Scheduled" ? "var(--cb-primary-soft)" : "var(--cb-well)",
                color: c.status === "Sent" ? "var(--cb-up)" : c.status === "Scheduled" ? "var(--cb-primary-ink)" : "var(--cb-muted)",
              }}
            >
              {c.status} · {c.date}
            </span>
            {c.status === "Sent" && (
              <span className="hidden items-center gap-4 md:flex">
                <PercentRing value={c.openRate} label="Open" size={40} color="var(--cb-c1)" />
                <PercentRing value={c.clickRate} label="Click" size={40} color="var(--cb-c3)" />
              </span>
            )}
            <span className="min-w-16 text-right font-semibold">{c.revenue > 0 ? money(c.revenue) : "—"}</span>
          </button>
        ))}
      </div>

      <SideDrawer
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active?.subject ?? "Campaign"}
        subtitle={active ? `${active.status} · ${active.date}` : undefined}
        footer={
          active && (
            <>
              <button
                type="button"
                className="cb-btn cb-btn-sm"
                onClick={() => {
                  const dup: Campaign = { ...active, id: `e-${Date.now()}`, subject: `${active.subject} (Copy)`, status: "Draft", date: "Just now", openRate: 0, clickRate: 0, revenue: 0 };
                  setCampaigns((prev) => [dup, ...prev]);
                  toast("Campaign duplicated as draft");
                }}
              >
                <Copy size={14} /> Duplicate
              </button>
              <button type="button" className="cb-btn cb-btn-sm" onClick={() => toast("Test email sent to your inbox")}>
                Send test
              </button>
              {active.status === "Draft" && (
                <>
                  <button
                    type="button"
                    className="cb-btn cb-btn-sm"
                    onClick={() => {
                      setCampaigns((prev) => prev.filter((c) => c.id !== active.id));
                      setActiveId(null);
                      toast("Draft deleted");
                    }}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                  <button
                    type="button"
                    className="cb-btn cb-btn-ink cb-btn-sm"
                    onClick={() => {
                      setCampaigns((prev) =>
                        prev.map((c) => (c.id === active.id ? { ...c, status: "Sent", date: "Just now", openRate: 44, clickRate: 11, revenue: 1280 } : c)),
                      );
                      toast("Campaign sent to 8,420 subscribers");
                    }}
                  >
                    Send now
                  </button>
                </>
              )}
            </>
          )
        }
      >
        {active && (
          <>
            {active.status === "Sent" && (
              <div className="grid grid-cols-2 gap-3">
                <div className="cb-well flex items-center justify-center rounded-[16px] p-4">
                  <PercentRing value={active.openRate} label="Open rate" size={56} color="var(--cb-c1)" />
                </div>
                <div className="cb-well flex items-center justify-center rounded-[16px] p-4">
                  <PercentRing value={active.clickRate} label="Click rate" size={56} color="var(--cb-c3)" />
                </div>
              </div>
            )}
            <div className="rounded-[18px] border border-[var(--cb-line)] bg-[var(--cb-surface)] p-5">
              <p className="cb-faint text-[11px] font-semibold uppercase tracking-wider">{storeName} · Email preview</p>
              <h3 className="mt-2 text-lg font-bold">{active.subject}</h3>
              <p className="cb-muted mt-2 text-[13.5px] leading-relaxed">{active.previewText}</p>
              <div className="cb-well mt-4 grid h-28 place-items-center rounded-[12px] text-xs font-semibold">Featured seasonal collection</div>
              <span className="mt-4 inline-flex rounded-full bg-[var(--cb-pill)] px-4 py-2 text-xs font-semibold text-[var(--cb-on-pill)]">
                Shop the collection
              </span>
            </div>
          </>
        )}
      </SideDrawer>

      <SideDrawer
        open={creating}
        onClose={() => setCreating(false)}
        title="New email campaign"
        footer={
          <button type="submit" form="cb-new-camp-form" className="cb-btn cb-btn-ink">
            Save draft
          </button>
        }
      >
        <form id="cb-new-camp-form" onSubmit={createDraft} className="grid gap-3.5">
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Subject line</span>
            <input className="cb-input" placeholder="Winter stoneware preview" value={newSubj} onChange={(e) => setNewSubj(e.target.value)} />
          </label>
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Preview text</span>
            <textarea rows={3} className="cb-input h-auto resize-none py-2.5" placeholder="A short line shown in inboxes..." value={newPrev} onChange={(e) => setNewPrev(e.target.value)} />
          </label>
        </form>
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   6. Analytics
   ========================================================================= */
type RangeKey = "7d" | "30d" | "90d" | "12m";
type ChannelKey = "all" | "online" | "store";

const ANALYTICS_DATA: Record<RangeKey, Record<ChannelKey, { rev: number; orders: number; aov: number; conv: number; ret: number; series: number[]; prev: number[]; onlineShare: number }>> = {
  "7d": {
    all: { rev: 11420, orders: 162, aov: 70.5, conv: 4.9, ret: 34, series: [12, 15, 14, 18, 17, 21, 19], prev: [10, 12, 11, 14, 15, 17, 16], onlineShare: 64 },
    online: { rev: 7310, orders: 114, aov: 64.1, conv: 4.1, ret: 31, series: [8, 10, 9, 12, 11, 13, 12], prev: [6, 8, 7, 9, 10, 11, 10], onlineShare: 100 },
    store: { rev: 4110, orders: 48, aov: 85.6, conv: 7.6, ret: 42, series: [4, 5, 5, 6, 6, 8, 7], prev: [4, 4, 4, 5, 5, 6, 6], onlineShare: 0 },
  },
  "30d": {
    all: { rev: 39500, orders: 556, aov: 71.0, conv: 4.8, ret: 36, series: [28, 34, 31, 40, 38, 44, 49], prev: [22, 26, 28, 30, 32, 35, 37], onlineShare: 66 },
    online: { rev: 26100, orders: 408, aov: 64.0, conv: 3.9, ret: 32, series: [18, 22, 20, 27, 25, 29, 33], prev: [14, 17, 18, 19, 21, 23, 24], onlineShare: 100 },
    store: { rev: 13400, orders: 148, aov: 90.5, conv: 7.4, ret: 44, series: [10, 12, 11, 13, 13, 15, 16], prev: [8, 9, 10, 11, 11, 12, 13], onlineShare: 0 },
  },
  "90d": {
    all: { rev: 114800, orders: 1612, aov: 71.2, conv: 4.7, ret: 38, series: [32, 38, 35, 42, 46, 51, 56], prev: [26, 29, 31, 33, 36, 39, 41], onlineShare: 65 },
    online: { rev: 74600, orders: 1165, aov: 64.0, conv: 3.8, ret: 34, series: [21, 25, 23, 28, 30, 34, 37], prev: [17, 19, 20, 21, 23, 25, 27], onlineShare: 100 },
    store: { rev: 40200, orders: 447, aov: 89.9, conv: 7.2, ret: 46, series: [11, 13, 12, 14, 16, 17, 19], prev: [9, 10, 11, 12, 13, 14, 14], onlineShare: 0 },
  },
  "12m": {
    all: { rev: 342100, orders: 4818, aov: 71.0, conv: 4.6, ret: 41, series: [19, 22, 26, 24, 29, 39, 43], prev: [15, 17, 21, 20, 24, 30, 34], onlineShare: 63 },
    online: { rev: 215500, orders: 3367, aov: 64.0, conv: 3.7, ret: 37, series: [11, 13, 17, 14, 19, 25, 28], prev: [8, 10, 12, 12, 14, 19, 22], onlineShare: 100 },
    store: { rev: 126600, orders: 1451, aov: 87.2, conv: 7.1, ret: 49, series: [8, 9, 9, 10, 10, 14, 15], prev: [7, 7, 9, 8, 10, 11, 12], onlineShare: 0 },
  },
};

export function AnalyticsView() {
  const [range, setRange] = useState<RangeKey>("30d");
  const [channel, setChannel] = useState<ChannelKey>("all");
  const d = ANALYTICS_DATA[range][channel];
  const maxS = Math.max(...d.series, ...d.prev);
  const toPath = (arr: number[]) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"}${(i * (300 / (arr.length - 1))).toFixed(1)} ${(92 - (v / maxS) * 76).toFixed(1)}`).join(" ");

  const tiles = [
    { label: "Revenue", val: money(d.rev), delta: "+14.2%", tone: "cb-tile cb-sky" },
    { label: "Orders", val: num(d.orders), delta: "+8.9%", tone: "cb-tile cb-mint" },
    { label: "Avg. order value", val: money2(d.aov), delta: "+4.8%", tone: "cb-tile cb-lemon" },
    { label: "Conversion", val: `${d.conv}%`, delta: "+0.3 pt", tone: "cb-tile cb-coral" },
    { label: "Returning", val: `${d.ret}%`, delta: "+2.1 pt", tone: "cb-pane" },
  ];

  const funnel = [
    { step: "Visits", count: "214.8k", pct: 100 },
    { step: "Product views", count: "138.2k", pct: 64 },
    { step: "Added to bag", count: "26.4k", pct: 38 },
    { step: "Checkout started", count: "14.1k", pct: 21 },
    { step: "Purchased", count: num(d.orders), pct: 12 },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="cb-well inline-flex gap-1 rounded-full p-1">
          {([
            ["7d", "7 days"],
            ["30d", "30 days"],
            ["90d", "90 days"],
            ["12m", "12 months"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setRange(id)}
              className={`h-8 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${range === id ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="cb-well inline-flex gap-1 rounded-full p-1">
          {([
            ["all", "All channels"],
            ["online", "Online"],
            ["store", "In store"],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setChannel(id)}
              className={`h-8 rounded-full px-3.5 text-[12.5px] font-semibold transition-colors ${channel === id ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className={`${t.tone} grid gap-1.5 rounded-[22px] p-4`}>
            <p className="cb-muted text-xs font-semibold">{t.label}</p>
            <p className="text-[24px] font-semibold leading-[1.1] tracking-[-0.02em]">{t.val}</p>
            <span className="cb-delta self-start">{t.delta}</span>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <section className="cb-pane p-5 xl:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold">Revenue over time</h2>
            <span className="cb-faint text-xs">Current vs previous period</span>
          </div>
          <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-48 w-full overflow-visible">
            <path d={`${toPath(d.series)} L300 100 L0 100 Z`} fill="var(--cb-hatch-bg)" />
            <path d={toPath(d.prev)} fill="none" stroke="var(--cb-line-2)" strokeWidth={2} strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            <motion.path
              key={`${range}-${channel}`}
              d={toPath(d.series)}
              fill="none"
              stroke="var(--cb-c1)"
              strokeWidth={2.6}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: EXPO }}
            />
          </svg>
        </section>

        <section className="cb-pane flex flex-col justify-between p-5">
          <h2 className="text-[15px] font-semibold">Online vs in store</h2>
          <div className="my-4 grid place-items-center">
            <div
              className="relative grid h-40 w-40 place-items-center rounded-full"
              style={{ background: `conic-gradient(var(--cb-c1) 0 ${d.onlineShare}%, var(--cb-c2) 0 100%)` }}
            >
              <div className="grid h-24 w-24 place-items-center rounded-full bg-[var(--cb-float)] text-center">
                <b className="text-xl font-bold">{d.onlineShare}%</b>
                <small className="cb-faint text-[11px]">Online</small>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-[var(--cb-c1)]" /> Online {d.onlineShare}%</span>
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-[var(--cb-c2)]" /> In store {100 - d.onlineShare}%</span>
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <section className="cb-pane p-5">
          <h2 className="mb-3.5 text-[15px] font-semibold">Conversion funnel</h2>
          <div className="grid gap-2.5">
            {funnel.map((f, idx) => (
              <div key={f.step} className="grid gap-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">{f.step}</span>
                  <span className="cb-faint">{f.count}</span>
                </div>
                <span className="cb-well h-2.5 overflow-hidden rounded-full">
                  <span className="block h-full rounded-full bg-[var(--cb-c1)]" style={{ width: `${f.pct}%`, opacity: 1 - idx * 0.14 }} />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="cb-pane p-5">
          <h2 className="mb-3.5 text-[15px] font-semibold">When people buy</h2>
          <div className="grid grid-cols-7 gap-1.5">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
              <span key={idx} className="cb-faint text-center text-[11px]">{day}</span>
            ))}
            {Array.from({ length: 28 }, (_, i) => {
              const lvl = (i * 3 + (i % 7) * 2) % 5;
              return <span key={i} className="aspect-square rounded-[6px]" style={{ background: `var(--cb-heat-${lvl})` }} />;
            })}
          </div>
        </section>

        <section className="cb-pane p-5">
          <h2 className="mb-3.5 text-[15px] font-semibold">Top products</h2>
          <div className="grid gap-2.5">
            {SEED_PRODUCTS.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center gap-2.5">
                <span className="cb-thumb h-8 w-8 rounded-[9px] text-[11px]" style={{ ["--h" as string]: String(p.hue) } as CSSProperties}>
                  {initialsOf(p.name)}
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">{p.name}</span>
                <span className="text-xs font-bold">{money(p.price * p.sold30)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* =========================================================================
   7. Automations
   ========================================================================= */
interface FlowStep {
  id: string;
  kind: "Trigger" | "Wait" | "Email" | "Condition" | "Tag" | "Task";
  detail: string;
  color: string;
}

interface Automation {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
  runs: number;
  conv: string;
  edited: string;
  hue: number;
  steps: FlowStep[];
}

const SEED_AUTOMATIONS: Automation[] = [
  {
    id: "a1",
    name: "Post-purchase thank-you",
    desc: "Sends a personal care guide 2 days after delivery.",
    enabled: true,
    runs: 842,
    conv: "11.4%",
    edited: "Edited 3d ago",
    hue: 208,
    steps: [
      { id: "s1", kind: "Trigger", detail: "Order marked delivered", color: "var(--cb-c1)" },
      { id: "s2", kind: "Wait", detail: "Wait 2 days", color: "var(--cb-c5)" },
      { id: "s3", kind: "Email", detail: "Care guide & review ask", color: "var(--cb-c2)" },
      { id: "s4", kind: "Tag", detail: "Add tag: Post-purchase sent", color: "var(--cb-c3)" },
    ],
  },
  {
    id: "a2",
    name: "VIP milestone reward",
    desc: "Emails a $20 thank-you credit on a customer's 5th order.",
    enabled: true,
    runs: 194,
    conv: "28.6%",
    edited: "Edited 1w ago",
    hue: 195,
    steps: [
      { id: "s1", kind: "Trigger", detail: "Customer reaches 5 orders", color: "var(--cb-c1)" },
      { id: "s2", kind: "Condition", detail: "Lifetime spend > $350", color: "var(--cb-c4)" },
      { id: "s3", kind: "Tag", detail: "Assign segment: VIP", color: "var(--cb-c3)" },
      { id: "s4", kind: "Email", detail: "Send $20 VIP voucher", color: "var(--cb-c2)" },
    ],
  },
  {
    id: "a3",
    name: "Win-back after 90 days",
    desc: "Re-engages lapsed shoppers with seasonal favourites.",
    enabled: false,
    runs: 318,
    conv: "6.8%",
    edited: "Edited 2w ago",
    hue: 328,
    steps: [
      { id: "s1", kind: "Trigger", detail: "90 days since last order", color: "var(--cb-c1)" },
      { id: "s2", kind: "Email", detail: "Seasonal arrivals digest", color: "var(--cb-c2)" },
      { id: "s3", kind: "Wait", detail: "Wait 5 days", color: "var(--cb-c5)" },
    ],
  },
  {
    id: "a4",
    name: "Low stock reorder task",
    desc: "Assigns a workspace task when cover drops below 10 days.",
    enabled: true,
    runs: 46,
    conv: "100%",
    edited: "Edited yesterday",
    hue: 38,
    steps: [
      { id: "s1", kind: "Trigger", detail: "SKU cover < 10 days", color: "var(--cb-c1)" },
      { id: "s2", kind: "Task", detail: "Notify Jonah Okafor", color: "var(--cb-c3)" },
    ],
  },
];

export function AutomationsView({ toast }: SharedProps) {
  const [flows, setFlows] = useState<Automation[]>(SEED_AUTOMATIONS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = flows.find((f) => f.id === activeId) ?? null;

  const activeCount = flows.filter((f) => f.enabled).length;
  const totalRuns = flows.reduce((s, f) => s + f.runs, 0);

  const toggle = (id: string) => {
    setFlows((prev) => prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f)));
  };

  const nextId = useRef(100);
  const handleAddFromTemplate = (name: string) => {
    const id = `a-${++nextId.current}`;
    const created: Automation = {
      id,
      name,
      desc: "Created from template — ready to customise.",
      enabled: true,
      runs: 0,
      conv: "—",
      edited: "Just now",
      hue: 165,
      steps: [
        { id: "s1", kind: "Trigger", detail: "Order event triggered", color: "var(--cb-c1)" },
        { id: "s2", kind: "Wait", detail: "Wait 24 hours", color: "var(--cb-c5)" },
        { id: "s3", kind: "Email", detail: `Send ${name}`, color: "var(--cb-c2)" },
      ],
    };
    setFlows((prev) => [created, ...prev]);
    setActiveId(id);
    toast(`Created "${name}" flow`);
  };

  return (
    <div className="flex flex-col gap-4">
      <section className="grid grid-cols-2 gap-4 max-sm:gap-2.5 xl:grid-cols-4">
        <div className="cb-tile cb-sky grid gap-1 rounded-[22px] px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Active automations</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{activeCount}</p>
          <p className="cb-faint text-xs">Of {flows.length} total flows</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Runs in 30 days</p>
          <p className="text-[26px] font-semibold leading-[1.1]">{num(totalRuns)}</p>
          <p className="cb-faint text-xs">Automated executions</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Revenue influenced</p>
          <p className="text-[26px] font-semibold leading-[1.1]">$9,840</p>
          <p className="cb-faint text-xs">Last 30 days</p>
        </div>
        <div className="cb-pane grid gap-1 px-5 py-[18px] max-sm:p-4">
          <p className="cb-muted text-[12.5px] font-semibold">Conversions</p>
          <p className="text-[26px] font-semibold leading-[1.1]">138</p>
          <p className="cb-faint text-xs">Orders attributed</p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <span className="cb-muted text-xs font-semibold">Quick templates:</span>
        {["Abandoned cart nudge", "First-order welcome", "Wholesale invoice reminder"].map((tpl) => (
          <button key={tpl} type="button" onClick={() => handleAddFromTemplate(tpl)} className="cb-btn cb-btn-sm">
            <Plus size={13} /> {tpl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {flows.map((f) => (
          <div
            key={f.id}
            role="button"
            tabIndex={0}
            onClick={() => setActiveId(f.id)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActiveId(f.id); } }}
            className="cb-pane flex cursor-pointer flex-col gap-3.5 p-5 text-left transition-transform hover:-translate-y-0.5"
          >
            <div className="flex items-start gap-3">
              <span className="cb-thumb h-10 w-10 rounded-[12px]" style={{ ["--h" as string]: String(f.hue) } as CSSProperties}>
                <Zap size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <b className="block truncate text-[15px] font-semibold">{f.name}</b>
                <p className="cb-faint text-xs">{f.desc}</p>
              </div>
              <LocalSwitch
                on={f.enabled}
                onChange={() => {
                  toggle(f.id);
                  toast(`${f.name} ${f.enabled ? "paused" : "activated"}`);
                }}
                label={`Toggle ${f.name}`}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {f.steps.map((s, idx) => (
                <div key={s.id} className="flex items-center gap-1.5">
                  {idx > 0 && <span className="h-[2px] w-4 bg-[var(--cb-line-2)]" />}
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] px-2.5 py-1 text-xs font-semibold" style={{ background: `color-mix(in srgb, ${s.color} 22%, transparent)` }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.kind}
                  </span>
                </div>
              ))}
            </div>

            <div className="cb-faint flex items-center justify-between border-t border-dashed border-[var(--cb-line-2)] pt-3 text-xs">
              <span><b className="text-[var(--cb-text)]">{num(f.runs)}</b> runs</span>
              <span><b className="text-[var(--cb-text)]">{f.conv}</b> conversion</span>
              <span>{f.edited}</span>
            </div>
          </div>
        ))}
      </div>

      <SideDrawer
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active?.name ?? "Flow"}
        subtitle={active?.desc}
        footer={
          active && (
            <>
              <button
                type="button"
                className="cb-btn cb-btn-sm"
                onClick={() => {
                  setFlows((prev) =>
                    prev.map((f) =>
                      f.id === active.id
                        ? {
                            ...f,
                            edited: "Edited just now",
                            steps: [...f.steps, { id: `s-${Date.now()}`, kind: "Task", detail: "Follow up in Workspace", color: "var(--cb-c3)" }],
                          }
                        : f,
                    ),
                  );
                  toast("Added follow-up step");
                }}
              >
                <Plus size={14} /> Add step
              </button>
              <button type="button" className="cb-btn cb-btn-ink cb-btn-sm" onClick={() => toast(`Simulated test run for "${active.name}"`)}>
                <Play size={14} /> Test flow
              </button>
            </>
          )
        }
      >
        {active && (
          <div className="grid gap-3">
            {active.steps.map((s, idx) => (
              <div key={s.id} className="grid gap-2 rounded-[16px] border border-[var(--cb-line)] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    Step {idx + 1}: {s.kind}
                  </span>
                </div>
                <input
                  className="cb-input h-9 text-[13px]"
                  value={s.detail}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFlows((prev) =>
                      prev.map((f) =>
                        f.id === active.id
                          ? { ...f, edited: "Edited just now", steps: f.steps.map((st) => (st.id === s.id ? { ...st, detail: val } : st)) }
                          : f,
                      ),
                    );
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   8. Integrations (12 apps, Connect permissions drawer, Manage/Sync/Disconnect)
   ========================================================================= */
type AppCategory = "All" | "Payments" | "POS" | "Shipping" | "Accounting" | "Marketing" | "Support";

interface IntegrationApp {
  id: string;
  name: string;
  category: Exclude<AppCategory, "All">;
  desc: string;
  connected: boolean;
  lastSync: string;
  hue: number;
  permissions: string[];
}

const SEED_APPS: IntegrationApp[] = [
  { id: "i1", name: "Stripe", category: "Payments", desc: "Online card, Apple Pay, and instant payout reconciliation.", connected: true, lastSync: "5 min ago", hue: 235, permissions: ["Read payments & refunds", "Sync payout settlements"] },
  { id: "i2", name: "Square POS", category: "POS", desc: "Sync Main Street & Harbor register sales in real time.", connected: true, lastSync: "Just now", hue: 195, permissions: ["Read in-store receipts", "Update shop inventory counts"] },
  { id: "i3", name: "ShipStation", category: "Shipping", desc: "Automated carrier rates, packing slips, and tracking links.", connected: true, lastSync: "18 min ago", hue: 160, permissions: ["Read open orders", "Write tracking numbers"] },
  { id: "i4", name: "QuickBooks", category: "Accounting", desc: "Daily sales journal entries and sales tax summaries.", connected: false, lastSync: "Not connected", hue: 130, permissions: ["Create journal entries", "Sync tax rates"] },
  { id: "i5", name: "Klaviyo", category: "Marketing", desc: "Customer segments, purchase events, and automated campaigns.", connected: true, lastSync: "12 min ago", hue: 25, permissions: ["Read customer profiles", "Sync order events"] },
  { id: "i6", name: "Gorgias", category: "Support", desc: "Order context inside customer support tickets.", connected: false, lastSync: "Not connected", hue: 210, permissions: ["Read orders & tracking", "Post ticket replies"] },
  { id: "i7", name: "Apple Pay", category: "Payments", desc: "One-tap mobile checkout across iOS Safari.", connected: true, lastSync: "2 min ago", hue: 220, permissions: ["Process express checkout tokens"] },
  { id: "i8", name: "EasyPost", category: "Shipping", desc: "USPS, UPS, and DHL label generation and verification.", connected: false, lastSync: "Not connected", hue: 205, permissions: ["Verify customer addresses", "Purchase shipping labels"] },
  { id: "i9", name: "Xero", category: "Accounting", desc: "Automated invoice matching for wholesale buyers.", connected: false, lastSync: "Not connected", hue: 190, permissions: ["Sync wholesale invoices", "Reconcile bank feeds"] },
  { id: "i10", name: "Instagram Shop", category: "Marketing", desc: "Tag products in reels and sync direct messages.", connected: false, lastSync: "Not connected", hue: 335, permissions: ["Sync product catalogue", "Read & reply to DMs"] },
  { id: "i11", name: "Loop Returns", category: "Support", desc: "Self-serve exchanges and store credit workflows.", connected: false, lastSync: "Not connected", hue: 280, permissions: ["Read order line items", "Issue exchange orders"] },
  { id: "i12", name: "Shopify POS", category: "POS", desc: "Backup mobile checkout for pop-ups and seasonal markets.", connected: false, lastSync: "Not connected", hue: 110, permissions: ["Read pop-up orders", "Sync shared stock"] },
];

export function IntegrationsView({ toast }: SharedProps) {
  const [apps, setApps] = useState<IntegrationApp[]>(SEED_APPS);
  const [cat, setCat] = useState<AppCategory>("All");
  const [q, setQ] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);

  const connectedApps = apps.filter((a) => a.connected);
  const shown = apps.filter(
    (a) => (cat === "All" || a.category === cat) && (!q.trim() || `${a.name} ${a.desc}`.toLowerCase().includes(q.trim().toLowerCase())),
  );
  const active = apps.find((a) => a.id === activeId) ?? null;

  return (
    <div className="flex flex-col gap-4">
      <div className="cb-pane flex flex-wrap items-center gap-x-5 gap-y-3 p-5">
        <div>
          <p className="text-[24px] font-bold leading-none">{connectedApps.length} / {apps.length}</p>
          <p className="cb-faint mt-1 text-xs">Connected apps</p>
        </div>
        <div className="min-w-[160px] flex-1">
          <div className="cb-well h-2.5 overflow-hidden rounded-full">
            <div className="h-full rounded-full bg-[var(--cb-c1)] transition-all duration-500" style={{ width: `${(connectedApps.length / apps.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex">
          {connectedApps.slice(0, 5).map((a, i) => (
            <span
              key={a.id}
              title={a.name}
              className="cb-thumb -ml-1.5 h-8 w-8 rounded-[10px] text-[11px] shadow-[0_0_0_2px_var(--cb-float)] first:ml-0"
              style={{ ["--h" as string]: String(a.hue), zIndex: 6 - i } as CSSProperties}
            >
              {initialsOf(a.name)}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Payments", "POS", "Shipping", "Accounting", "Marketing", "Support"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`h-8 rounded-full px-3 text-[12.5px] font-semibold transition-colors ${cat === c ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted bg-[var(--cb-glass-2)] shadow-[inset_0_0_0_1px_var(--cb-line)]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative ml-auto min-w-0 flex-[1_1_200px] sm:max-w-[260px]">
          <span className="sr-only">Search integrations</span>
          <Search size={16} className="cb-faint pointer-events-none absolute left-[13px] top-1/2 -translate-y-1/2" />
          <input className="cb-input rounded-full pl-9" placeholder="Search apps" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((a) => (
          <div key={a.id} className="cb-pane flex flex-col justify-between gap-3.5 p-4">
            <div className="flex items-start gap-3">
              <span className="cb-thumb h-11 w-11 rounded-[13px] text-xs" style={{ ["--h" as string]: String(a.hue) } as CSSProperties}>
                {initialsOf(a.name)}
              </span>
              <div className="min-w-0 flex-1">
                <b className="block text-[15px] font-semibold">{a.name}</b>
                <span className="cb-faint text-xs">{a.category}</span>
              </div>
              {a.connected && (
                <span className="rounded-full bg-[var(--cb-up-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--cb-up)]">
                  Connected
                </span>
              )}
            </div>
            <p className="cb-muted text-[13px]">{a.desc}</p>
            <div className="flex items-center justify-between border-t border-[var(--cb-line)] pt-3">
              <span className="cb-faint text-xs">{a.connected ? `Synced ${a.lastSync}` : "Ready to connect"}</span>
              <button
                type="button"
                onClick={() => setActiveId(a.id)}
                className={`cb-btn cb-btn-sm ${a.connected ? "" : "cb-btn-ink"}`}
              >
                {a.connected ? "Manage" : "Connect"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <SideDrawer
        open={!!active}
        onClose={() => setActiveId(null)}
        title={active?.name ?? "Integration"}
        subtitle={active ? `${active.category} · ${active.connected ? `Synced ${active.lastSync}` : "Not connected"}` : undefined}
        footer={
          active &&
          (active.connected ? (
            <>
              <button
                type="button"
                className="cb-btn cb-btn-sm"
                onClick={() => {
                  setApps((prev) => prev.map((a) => (a.id === active.id ? { ...a, connected: false, lastSync: "Not connected" } : a)));
                  toast(`Disconnected ${active.name}`);
                  setActiveId(null);
                }}
              >
                Disconnect
              </button>
              <button
                type="button"
                className="cb-btn cb-btn-ink cb-btn-sm"
                onClick={() => {
                  setApps((prev) => prev.map((a) => (a.id === active.id ? { ...a, lastSync: "Just now" } : a)));
                  toast(`Synced ${active.name}`);
                }}
              >
                <RefreshCw size={14} /> Sync now
              </button>
            </>
          ) : (
            <button
              type="button"
              className="cb-btn cb-btn-ink"
              onClick={() => {
                setApps((prev) => prev.map((a) => (a.id === active.id ? { ...a, connected: true, lastSync: "Just now" } : a)));
                toast(`Connected ${active.name}`);
                setActiveId(null);
              }}
            >
              Approve &amp; connect
            </button>
          ))
        }
      >
        {active && (
          <>
            <p className="cb-muted text-[13.5px]">{active.desc}</p>
            <div className="cb-well grid gap-2 rounded-[16px] p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck size={14} /> Permissions
              </p>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-[13px]">
                {active.permissions.map((perm) => (
                  <li key={perm} className="flex items-center gap-2">
                    <Check size={14} className="text-[var(--cb-up)]" /> {perm}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   9. Workspace (Projects, 4 Kanban columns, move cards, checklist drawer)
   ========================================================================= */
type ColId = "todo" | "progress" | "review" | "done";
const COLS: { id: ColId; label: string; dot: string }[] = [
  { id: "todo", label: "To do", dot: "var(--cb-faint)" },
  { id: "progress", label: "In progress", dot: "var(--cb-primary)" },
  { id: "review", label: "Review", dot: "var(--cb-c5)" },
  { id: "done", label: "Done", dot: "var(--cb-up)" },
];

interface TaskCheck {
  id: string;
  text: string;
  done: boolean;
}

interface TaskCard {
  id: string;
  project: "spring" | "retail";
  col: ColId;
  title: string;
  tag: string;
  tagColor: string;
  assignee: string;
  due: string;
  urgency: "normal" | "soon" | "late";
  comments: number;
  checks: TaskCheck[];
}

const SEED_CARDS: TaskCard[] = [
  {
    id: "t1", project: "spring", col: "todo", title: "Photograph ceramic planter trio", tag: "Studio", tagColor: "var(--cb-c2)", assignee: "Ana Petrova", due: "Oct 18", urgency: "soon", comments: 3,
    checks: [{ id: "k1", text: "Natural light shots", done: true }, { id: "k2", text: "Crop 4:5 thumbnails", done: false }],
  },
  {
    id: "t2", project: "spring", col: "todo", title: "Write autumn care insert card", tag: "Copy", tagColor: "var(--cb-c3)", assignee: "Mara Reyes", due: "Oct 14", urgency: "late", comments: 1,
    checks: [{ id: "k1", text: "Draft stoneware instructions", done: false }, { id: "k2", text: "Send to print", done: false }],
  },
  {
    id: "t3", project: "spring", col: "progress", title: "Update mobile checkout shipping copy", tag: "Web", tagColor: "var(--cb-c1)", assignee: "Leo Tanaka", due: "Oct 22", urgency: "normal", comments: 5,
    checks: [{ id: "k1", text: "Free over $75 banner", done: true }, { id: "k2", text: "QA on iOS Safari", done: false }],
  },
  {
    id: "t4", project: "spring", col: "review", title: "Approve wholesale price sheet PDF", tag: "Wholesale", tagColor: "var(--cb-c4)", assignee: "Jonah Okafor", due: "Oct 19", urgency: "soon", comments: 2,
    checks: [{ id: "k1", text: "Confirm SKU margins", done: true }, { id: "k2", text: "Sign off with Mara", done: true }],
  },
  {
    id: "t5", project: "spring", col: "done", title: "Restock Oak Serving Boards (50 units)", tag: "Inventory", tagColor: "var(--cb-c3)", assignee: "Jonah Okafor", due: "Oct 10", urgency: "normal", comments: 4,
    checks: [{ id: "k1", text: "Receive carton count", done: true }, { id: "k2", text: "Update Main St shelf", done: true }],
  },
  {
    id: "t6", project: "retail", col: "todo", title: "Refresh Cold Spring window display", tag: "Harbor", tagColor: "var(--cb-c5)", assignee: "Priya Shah", due: "Oct 25", urgency: "normal", comments: 2,
    checks: [{ id: "k1", text: "Unpack brass lamps", done: false }, { id: "k2", text: "Arrange moss throws", done: false }],
  },
  {
    id: "t7", project: "retail", col: "progress", title: "Train weekend staff on Square offline mode", tag: "POS", tagColor: "var(--cb-c1)", assignee: "Jonah Okafor", due: "Oct 18", urgency: "soon", comments: 1,
    checks: [{ id: "k1", text: "Run test card swipe", done: true }, { id: "k2", text: "Print cheat sheet", done: false }],
  },
  {
    id: "t8", project: "retail", col: "done", title: "Order kraft shopping bags for holiday", tag: "Supplies", tagColor: "var(--cb-c3)", assignee: "Mara Reyes", due: "Oct 9", urgency: "normal", comments: 3,
    checks: [{ id: "k1", text: "Confirm 2,000 quantity", done: true }],
  },
];

export function WorkspaceView({ toast, ownerName = "Mara Reyes", team = [] }: SharedProps) {
  const [project, setProject] = useState<"spring" | "retail">("spring");
  const [cards, setCards] = useState<TaskCard[]>(SEED_CARDS);
  const [assigneeFilter, setAssigneeFilter] = useState<string>("All");
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [addingCol, setAddingCol] = useState<ColId | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);

  const projCards = cards.filter((c) => c.project === project);
  const doneShare = projCards.length ? (projCards.filter((c) => c.col === "done").length / projCards.length) * 100 : 0;
  const visible = projCards.filter((c) => assigneeFilter === "All" || c.assignee === assigneeFilter);
  const active = cards.find((c) => c.id === activeCardId) ?? null;

  const moveCard = (id: string, col: ColId) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, col } : c)));
    toast(`Moved card to ${COLS.find((x) => x.id === col)?.label}`);
  };

  const addCard = (e: FormEvent) => {
    e.preventDefault();
    if (!addingCol || !newTitle.trim()) return;
    const card: TaskCard = {
      id: `t-${Date.now()}`,
      project,
      col: addingCol,
      title: newTitle.trim(),
      tag: "General",
      tagColor: "var(--cb-c1)",
      assignee: ownerName,
      due: "Oct 30",
      urgency: "normal",
      comments: 0,
      checks: [{ id: "k1", text: "Review requirements", done: false }],
    };
    setCards((prev) => [card, ...prev]);
    setNewTitle("");
    setAddingCol(null);
    toast("Card added to board");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="cb-well inline-flex gap-1 rounded-full p-1">
          <button
            type="button"
            onClick={() => setProject("spring")}
            className={`h-8 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${project === "spring" ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
          >
            Spring Launch
          </button>
          <button
            type="button"
            onClick={() => setProject("retail")}
            className={`h-8 rounded-full px-4 text-[12.5px] font-semibold transition-colors ${project === "retail" ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-muted"}`}
          >
            Retail Plan
          </button>
        </div>

        <select
          aria-label="Filter by teammate"
          value={assigneeFilter}
          onChange={(e) => setAssigneeFilter(e.target.value)}
          className="cb-input h-9 w-auto rounded-full px-3.5 text-[12.5px] font-semibold"
        >
          <option value="All">All teammates</option>
          {[ownerName, "Jonah Okafor", "Ana Petrova", "Leo Tanaka", "Priya Shah"]
            .filter((v, i, a) => a.indexOf(v) === i)
            .map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
        </select>
      </div>

      <div className="cb-pane flex flex-wrap items-center gap-4 p-4 sm:px-5">
        <div className="min-w-[200px] flex-1">
          <h2 className="text-[16px] font-semibold">{project === "spring" ? "Spring Launch · Online & Wholesale" : "Retail Plan · Beacon & Cold Spring"}</h2>
          <p className="cb-faint mt-0.5 text-xs">
            {project === "spring" ? "Catalogue shoot, packaging updates, and checkout conversion checks · Due Oct 31" : "Storefront merchandising, staff POS training, and holiday bags · Due Nov 5"}
          </p>
        </div>
        <div className="flex items-center gap-3.5">
          <div className="hidden sm:flex">
            {(team.length ? team : [{ initials: "MR", name: ownerName, hue: 206 }, { initials: "JO", name: "Jonah Okafor", hue: 162 }, { initials: "AP", name: "Ana Petrova", hue: 12 }]).map((m, i) => (
              <span
                key={m.initials}
                title={m.name}
                className="cb-av -ml-1.5 h-7 w-7 text-[10px] shadow-[0_0_0_2px_var(--cb-float)] first:ml-0"
                style={{ ["--h" as string]: String(m.hue), zIndex: 5 - i } as CSSProperties}
              >
                {m.initials}
              </span>
            ))}
          </div>
          <PercentRing value={doneShare} label="done" size={44} />
          <button type="button" className="cb-btn cb-btn-ink cb-btn-sm" onClick={() => setAddingCol("todo")}>
            <Plus size={14} /> Add card
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {COLS.map((col, colIdx) => {
          const colCards = visible.filter((c) => c.col === col.id);
          return (
            <section
              key={col.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragId) {
                  moveCard(dragId, col.id);
                  setDragId(null);
                }
              }}
              className="cb-well flex min-h-[280px] flex-col gap-2.5 rounded-[20px] p-2.5"
            >
              <header className="flex items-center gap-2 px-1.5 pt-1">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: col.dot }} />
                <h3 className="text-[13.5px] font-semibold">{col.label}</h3>
                <span className="cb-faint text-xs font-semibold">{colCards.length}</span>
                <button
                  type="button"
                  aria-label={`Add card to ${col.label}`}
                  onClick={() => setAddingCol(col.id)}
                  className="cb-muted ml-auto grid h-6 w-6 place-items-center rounded-md hover:bg-[var(--cb-glass-2)]"
                >
                  <Plus size={14} />
                </button>
              </header>

              <div className="grid gap-2">
                {colCards.map((c) => {
                  const doneChecks = c.checks.filter((k) => k.done).length;
                  return (
                    <div
                      key={c.id}
                      draggable
                      onDragStart={() => setDragId(c.id)}
                      onClick={() => setActiveCardId(c.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === "Enter") setActiveCardId(c.id); }}
                      className="cb-pane cursor-pointer bg-[var(--cb-surface)] p-3.5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold">
                          <span className="h-2 w-2 rounded-full" style={{ background: c.tagColor }} />
                          {c.tag}
                        </span>
                        <span
                          className="text-[11px] font-semibold"
                          style={{
                            color: c.urgency === "late" ? "var(--cb-down)" : c.urgency === "soon" ? "var(--cb-warn)" : "var(--cb-faint)",
                          }}
                        >
                          {c.due}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] font-semibold leading-snug">{c.title}</p>
                      <div className="cb-faint mt-3 flex items-center justify-between text-[11.5px]">
                        <span>{doneChecks}/{c.checks.length} tasks · {c.comments} notes</span>
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          {colIdx > 0 && (
                            <button
                              type="button"
                              aria-label={`Move ${c.title} left`}
                              onClick={() => moveCard(c.id, COLS[colIdx - 1]!.id)}
                              className="cb-well grid h-6 w-6 place-items-center rounded-full hover:bg-[var(--cb-line)]"
                            >
                              <ArrowLeft size={12} />
                            </button>
                          )}
                          {colIdx < COLS.length - 1 && (
                            <button
                              type="button"
                              aria-label={`Move ${c.title} right`}
                              onClick={() => moveCard(c.id, COLS[colIdx + 1]!.id)}
                              className="cb-well grid h-6 w-6 place-items-center rounded-full hover:bg-[var(--cb-line)]"
                            >
                              <ArrowRight size={12} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <SideDrawer
        open={!!active}
        onClose={() => setActiveCardId(null)}
        title={active?.title ?? "Task"}
        subtitle={active ? `${active.tag} · Assigned to ${active.assignee} · Due ${active.due}` : undefined}
      >
        {active && (
          <>
            <div className="flex flex-wrap gap-1.5">
              {COLS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => moveCard(active.id, col.id)}
                  className={`h-8 rounded-full px-3 text-xs font-semibold ${active.col === col.id ? "bg-[var(--cb-pill)] text-[var(--cb-on-pill)]" : "cb-well"}`}
                >
                  {col.label}
                </button>
              ))}
            </div>
            <div className="grid gap-2">
              <p className="cb-muted text-xs font-semibold">Checklist</p>
              {active.checks.map((ck) => (
                <label key={ck.id} className="cb-well flex cursor-pointer items-center gap-2.5 rounded-[12px] p-3 text-[13.5px]">
                  <input
                    type="checkbox"
                    checked={ck.done}
                    onChange={() => {
                      setCards((prev) =>
                        prev.map((c) =>
                          c.id === active.id
                            ? { ...c, checks: c.checks.map((k) => (k.id === ck.id ? { ...k, done: !k.done } : k)) }
                            : c,
                        ),
                      );
                    }}
                    className="h-4 w-4 accent-[var(--cb-primary)]"
                  />
                  <span className={ck.done ? "cb-faint line-through" : ""}>{ck.text}</span>
                </label>
              ))}
            </div>
          </>
        )}
      </SideDrawer>

      <SideDrawer
        open={!!addingCol}
        onClose={() => setAddingCol(null)}
        title="Add workspace card"
        footer={<button type="submit" form="cb-add-card-form" className="cb-btn cb-btn-ink">Create card</button>}
      >
        <form id="cb-add-card-form" onSubmit={addCard} className="grid gap-3">
          <label className="grid gap-1.5">
            <span className="cb-muted text-[12.5px] font-semibold">Card title</span>
            <input className="cb-input" placeholder="Draft holiday window checklist" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
          </label>
        </form>
      </SideDrawer>
    </div>
  );
}

/* =========================================================================
   10. Help Center (search articles + FAQ, readable article drawer, 90d status)
   ========================================================================= */
interface HelpArticle {
  id: string;
  topic: string;
  title: string;
  summary: string;
  hue: number;
  steps: string[];
  tip: string;
}

const HELP_ARTICLES: HelpArticle[] = [
  {
    id: "h1", topic: "Getting started", title: "Connect your first retail location", hue: 208,
    summary: "Link a Square or Shopify POS register to unify online and walk-in metrics.",
    steps: ["Open Integrations from the Automations menu.", "Choose Square POS or Shopify POS and approve inventory permissions.", "Select which physical store maps to Main Street or Harbor Walk."],
    tip: "In-store sales appear in your live dashboard within 60 seconds of register sync.",
  },
  {
    id: "h2", topic: "Orders & fulfilment", title: "Advance orders from paid to delivered", hue: 30,
    summary: "Keep packing queues clean using the fulfilment drawer and keyboard shortcuts.",
    steps: ["Open Orders and filter by Paid or Packed.", "Click any row to verify items and shipping address.", "Select Mark as packed or shipped to notify the customer automatically."],
    tip: "Orders over $75 qualify for free shipping automatically unless overridden.",
  },
  {
    id: "h3", topic: "Inventory", title: "Understanding days of cover", hue: 45,
    summary: "Spot low-stock products before bestsellers run dry.",
    steps: ["Open Products and sort by Lowest stock.", "Check the cover indicator calculated from your last 30 days of unit velocity.", "Use Restock +25 or set up an Automation alert under 10 days."],
    tip: "Seasonal throws typically need a 14-day reorder lead time.",
  },
  {
    id: "h4", topic: "Analytics", title: "Exporting monthly revenue to CSV", hue: 190,
    summary: "Download clean channel-scoped figures for bookkeeping or board decks.",
    steps: ["Pick Overview, Online, or In store on the Dashboard.", "Click Export in the top-right action bar.", "Open the generated CSV in Excel, Numbers, or Google Sheets."],
    tip: "Forecast months (Nov and Dec) are clearly tagged in the exported CSV.",
  },
  {
    id: "h5", topic: "Store settings", title: "Switch palettes and invite teammates", hue: 160,
    summary: "Tailor Corbel's theme and assign role permissions across staff.",
    steps: ["Open Settings from the left dock.", "Pick Light or Dark and choose Mono, Pastel, Ocean, or Sage.", "Invite up to 10 teammates under the Team tab."],
    tip: "Theme switches smoothly with a circular wipe on supported browsers.",
  },
  {
    id: "h6", topic: "Integrations", title: "Managing OAuth app permissions", hue: 330,
    summary: "Audit connected apps, run manual syncs, or revoke access anytime.",
    steps: ["Visit Integrations and click Manage on any connected card.", "Review active scopes or click Sync now to pull latest records.", "Click Disconnect to revoke tokens immediately."],
    tip: "Disconnecting an app pauses syncs without deleting historical orders.",
  },
];

const FAQS = [
  { q: "How often does live shopper count refresh?", a: "Website and store footfall signals update continuously every few seconds on the main Dashboard." },
  { q: "Can I use different palettes for light and dark themes?", a: "Yes — any of the four palettes (Mono, Pastel, Ocean, Sage) works in both Light and Dark modes." },
  { q: "Do in-store pickups count toward Online or In store?", a: "Click & collect orders appear in the Visits donut and can be filtered under either Orders channel view." },
  { q: "How many seats are included on the team plan?", a: "Up to 10 team seats with role-based access (Admin, Store manager, Marketing, Fulfilment, Support, Viewer)." },
];

export function HelpView({ toast }: SharedProps) {
  const [q, setQ] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [articleId, setArticleId] = useState<string | null>(null);
  const [helpful, setHelpful] = useState<Record<string, "yes" | "no">>({});
  const [contactOpen, setContactOpen] = useState(false);
  const [supportMsg, setSupportMsg] = useState("");

  const query = q.trim().toLowerCase();
  const articles = HELP_ARTICLES.filter(
    (a) => !query || `${a.topic} ${a.title} ${a.summary}`.toLowerCase().includes(query),
  );
  const faqs = FAQS.filter((f) => !query || `${f.q} ${f.a}`.toLowerCase().includes(query));
  const article = HELP_ARTICLES.find((a) => a.id === articleId) ?? null;

  return (
    <div className="flex flex-col gap-4">
      <section className="cb-ocean grid gap-3 p-6">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em]">How can we help today?</h2>
        <p className="cb-muted text-[13.5px]">Search guides, store setup steps, and frequently asked questions.</p>
        <label className="relative mt-1 max-w-[460px]">
          <span className="sr-only">Search help articles</span>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 opacity-65" />
          <input
            className="h-11 w-full rounded-full bg-white/90 pl-10 pr-4 text-[14px] text-[#14202a] placeholder:text-[#5f6d78] focus:outline-none [.cb[data-theme=dark]_&]:bg-white/15 [.cb[data-theme=dark]_&]:text-white [.cb[data-theme=dark]_&]:placeholder:text-white/60"
            placeholder="Search articles, e.g. POS, CSV, fulfilment..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {articles.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setArticleId(a.id)}
            className="cb-pane flex items-start gap-3 p-4 text-left transition-transform hover:-translate-y-0.5"
          >
            <span className="cb-thumb h-10 w-10 rounded-[12px]" style={{ ["--h" as string]: String(a.hue) } as CSSProperties}>
              <BookOpen size={17} />
            </span>
            <span className="min-w-0 flex-1">
              <small className="cb-faint block text-[11px] font-semibold uppercase tracking-wider">{a.topic}</small>
              <b className="mt-0.5 block text-[14.5px] font-semibold">{a.title}</b>
              <span className="cb-muted mt-1 block text-xs">{a.summary}</span>
            </span>
          </button>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <section className="cb-pane p-5 xl:col-span-2">
          <h2 className="mb-3 text-[15.5px] font-semibold">Frequently asked questions</h2>
          <div className="divide-y divide-[var(--cb-line)]">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} className="py-3 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-3 text-left text-[14px] font-semibold"
                  >
                    {f.q}
                    <ChevronDown size={16} className={`cb-faint flex-none transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && <p className="cb-muted mt-2 text-[13px] leading-relaxed">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid gap-4">
          <section className="cb-pane grid gap-2.5 p-5">
            <h2 className="text-[15.5px] font-semibold">Need a hand?</h2>
            <p className="cb-muted text-[13px]">Our merchant team responds in under 2 hours on weekdays.</p>
            <button type="button" onClick={() => setContactOpen(true)} className="cb-btn cb-btn-ink mt-1">
              <MessageSquare size={15} /> Contact support
            </button>
          </section>

          <section className="cb-pane grid gap-3 p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[14px] font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--cb-up)]" /> All systems operational
              </span>
              <span className="cb-faint text-xs">99.98%</span>
            </div>
            {["Storefront & Checkout", "POS Sync", "Order Webhooks"].map((svc, r) => (
              <div key={svc} className="grid gap-1">
                <span className="cb-muted text-xs font-medium">{svc}</span>
                <div className="flex h-4 gap-[2px]">
                  {Array.from({ length: 24 }, (_, i) => (
                    <span
                      key={i}
                      title={`${24 - i} days ago: operational`}
                      className="flex-1 rounded-[2px]"
                      style={{ background: (i * 7 + r * 5) % 23 === 4 ? "var(--cb-c5)" : "var(--cb-up)", opacity: 0.8 }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      <SideDrawer
        open={!!article}
        onClose={() => setArticleId(null)}
        title={article?.title ?? "Guide"}
        subtitle={article?.topic}
      >
        {article && (
          <>
            <p className="cb-muted text-[14px] leading-relaxed">{article.summary}</p>
            <ol className="m-0 grid list-decimal gap-2.5 pl-5 text-[13.5px]">
              {article.steps.map((st) => <li key={st}>{st}</li>)}
            </ol>
            <div className="rounded-[16px] bg-[var(--cb-primary-soft)] p-4 text-[13px] text-[var(--cb-primary-ink)]">
              <b className="block font-bold">Tip</b>
              <p className="mt-1">{article.tip}</p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--cb-line)] pt-3">
              <span className="cb-muted text-xs font-semibold">Was this helpful?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHelpful((prev) => ({ ...prev, [article.id]: "yes" }));
                    toast("Thanks for the feedback!");
                  }}
                  className={`cb-btn cb-btn-sm ${helpful[article.id] === "yes" ? "cb-btn-ink" : ""}`}
                >
                  <ThumbsUp size={13} /> Yes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHelpful((prev) => ({ ...prev, [article.id]: "no" }));
                    toast("Thanks — we will improve this guide");
                  }}
                  className={`cb-btn cb-btn-sm ${helpful[article.id] === "no" ? "cb-btn-ink" : ""}`}
                >
                  No
                </button>
              </div>
            </div>
          </>
        )}
      </SideDrawer>

      <SideDrawer
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title="Contact support"
        subtitle="Tell us what you are working on."
        footer={
          <button
            type="button"
            className="cb-btn cb-btn-ink"
            onClick={() => {
              if (!supportMsg.trim()) return;
              setSupportMsg("");
              setContactOpen(false);
              toast("Support ticket sent — reply coming soon");
            }}
          >
            Send message
          </button>
        }
      >
        <textarea
          rows={5}
          className="cb-input h-auto resize-none py-3"
          placeholder="Describe your question or order ID..."
          value={supportMsg}
          onChange={(e) => setSupportMsg(e.target.value)}
        />
      </SideDrawer>
    </div>
  );
}
