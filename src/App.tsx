import React, { useState } from "react";
import { 
  Home, 
  LayoutGrid, 
  BarChart3, 
  Mail, 
  ClipboardList, 
  CreditCard, 
  FolderIcon, 
  Settings, 
  User, 
  Search, 
  Bell, 
  Moon, 
  RefreshCcw,
  ArrowUpRight,
  TrendingUp,
  Plus,
  ChevronDown,
  ArrowDownRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  Filter,
  Download
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
  ReferenceLine
} from "recharts";
import { motion, AnimatePresence } from "motion/react";

// --- Data ---
const lineData = [
  { month: "Sep", balance: 6000, expenses: 2400 },
  { month: "Oct", balance: 7200, expenses: 3100 },
  { month: "Nov", balance: 6800, expenses: 2800 },
  { month: "Dec", balance: 9780, expenses: 4200 },
  { month: "Jan", balance: 11500, expenses: 3800 },
  { month: "Feb", balance: 10120, expenses: 3500 },
];

const barData = [
  { month: "Sep", amount: 200 },
  { month: "Oct", amount: 300 },
  { month: "Nov", amount: 400 },
  { month: "Dec", amount: 500 },
  { month: "Jan", amount: 400 },
  { month: "Feb", amount: 400 },
];

const transactions = [
  { name: "Lucas Bennett", date: "20 Jan, 02:00 PM", amount: "+$25.00", positive: true, initials: "LB", color: "#c97a3a" },
  { name: "Google Drive", date: "20 Jan, 02:00 PM", amount: "-$5.00", positive: false, initials: "G", color: "#4285F4" },
  { name: "Nike Store", date: "19 Jan, 02:00 PM", amount: "-$55.00", positive: false, initials: "N", color: "#111" },
  { name: "Apple Inc.", date: "18 Jan, 09:00 AM", amount: "-$1,200.00", positive: false, initials: "A", color: "#000" },
  { name: "Salary", date: "15 Jan, 10:00 AM", amount: "+$8,500.00", positive: true, initials: "S", color: "#2ecc71" },
];

const navItems = [
  { id: "home", icon: Home, label: "Overview" },
  { id: "grid", icon: LayoutGrid, label: "Stats" },
  { id: "analytics", icon: BarChart3, label: "Analytics" },
  { id: "messages", icon: Mail, label: "Messages" },
  { id: "tasks", icon: ClipboardList, label: "Portfolio" },
  { id: "cards", icon: CreditCard, label: "My Cards" },
  { id: "files", icon: FolderIcon, label: "Documents" },
];

const messagesList = [
  { id: 1, user: "Sarah Jenkins", text: "Did you review the quarterly projection?", time: "10:15 AM", avatar: "SJ", active: true },
  { id: 2, user: "Marcus Aurelius", text: "The transaction #4510 was approved.", time: "Yesterday", avatar: "MA", active: false },
  { id: 3, user: "Elena Rodriguez", text: "Meeting at 3 PM today for portfolio review.", time: "Yesterday", avatar: "ER", active: false },
];

// --- Types ---
interface NavItemProps {
  id: string;
  icon: any;
  active: boolean;
  onClick: () => void;
  key?: string | number; // Added to handle React keys
}

interface SectionWrapperProps {
  children: React.ReactNode;
  key?: string | number; // Added to handle AnimatePresence keys
}

// --- Components ---

const SidebarItem = ({ icon: Icon, active, onClick, id }: NavItemProps) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    id={`nav-${id}`}
    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer group relative ${
      active ? "bg-brand text-white shadow-lg shadow-brand/20" : "text-gray-500 hover:bg-surface-700"
    }`}
  >
    <Icon size={20} />
    {active && (
       <motion.div 
        layoutId="active-indicator"
        className="absolute -right-3 w-1.5 h-6 bg-brand rounded-l-full"
       />
    )}
  </motion.button>
);

const SectionWrapper = ({ children }: SectionWrapperProps) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="h-full w-full overflow-y-auto custom-scrollbar pr-2"
  >
    {children}
  </motion.div>
);

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-800/95 backdrop-blur-xl border border-white/10 p-3 rounded-2xl shadow-2xl">
        <p className="text-[10px] text-gray-400 mb-1 font-medium">{payload[0].payload.month} 2024</p>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-brand"></div>
            <span className="text-sm font-bold font-mono">${payload[0].value.toLocaleString()}</span>
          </div>
          {payload[1] && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <span className="text-[10px] text-gray-400">Spent: ${payload[1].value.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
};

// --- Main Pages Content ---

const OverviewContent = ({ activeTime, setActiveTime, itemVariants }: any) => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
    <div className="lg:col-span-2 flex flex-col gap-6">
      <motion.div 
        variants={itemVariants} 
        initial="hidden" 
        animate="visible" 
        className="bg-surface-700/50 backdrop-blur-md rounded-[2.5rem] p-8 border border-surface-600 shadow-2xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
          <div>
            <h2 className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand"></div> Asset Performance
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-display font-bold font-mono tracking-tighter">$10,120.50</span>
              <span className="bg-green-500/10 text-green-400 text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-bold">
                <TrendingUp size={12} /> +2.92%
              </span>
            </div>
          </div>
          <div className="flex bg-surface-800 rounded-xl p-1 gap-1 border border-surface-600">
            {["1 year", "6 month", "3 month", "1 month"].map(t => (
              <button key={t} onClick={() => setActiveTime(t)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${activeTime === t ? "bg-brand text-white shadow-lg shadow-brand/20" : "text-gray-500 hover:text-white"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="h-[210px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c97a3a" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#c97a3a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 10 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#666", fontSize: 10 }} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="balance" stroke="#c97a3a" strokeWidth={3} fill="url(#areaGrad)" activeDot={{ r: 6, fill: "#c97a3a", stroke: "#fff", strokeWidth: 2 }} animationDuration={2000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 pt-6 border-t border-surface-600">
          <div className="text-xs text-gray-500">Predicted Yield 2026: <span className="text-brand font-bold ml-1">$142,500.00</span></div>
          <div className="flex gap-4 mt-3 sm:mt-0 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand"></div> Net Growth</div>
            <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Outflow</div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: 0.1 }} className="bg-linear-to-br from-brand to-brand-muted rounded-3xl p-6 relative overflow-hidden group shadow-xl">
          <div className="absolute -right-6 -top-6 text-9xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700">🎧</div>
          <h3 className="text-2xl font-display font-bold leading-tight mb-2 uppercase tracking-tighter">Institutional Grade<br/> Security Protocols</h3>
          <p className="text-xs text-white/70 mb-6 max-w-[180px]">Your assets are protected by cold-storage and multi-sig vaults.</p>
          <button className="bg-white text-surface-900 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest active:scale-95 transition-transform cursor-pointer shadow-xl">Secure Vault</button>
        </motion.div>

        <motion.div variants={itemVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="bg-surface-700 rounded-3xl p-6 border border-surface-600 shadow-xl">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-xs text-gray-500 font-bold uppercase tracking-widest">Monthly Goals</h3>
            <span className="text-brand text-lg font-bold font-mono">84%</span>
          </div>
          <div className="w-full bg-surface-600 h-2 rounded-full mb-6 relative overflow-hidden">
             <motion.div initial={{ width: 0 }} animate={{ width: "84%" }} transition={{ duration: 1, delay: 0.5 }} className="absolute top-0 left-0 h-full bg-brand rounded-full shadow-[0_0_10px_rgba(201,122,58,0.5)]"></motion.div>
          </div>
          <div className="space-y-3">
             {["Retirement Fund", "Tech Portfolio", "Emergency Cash"].map((goal, idx) => (
                <div key={idx} className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-1 rounded-lg transition-colors">
                   <span className="text-xs text-gray-300 group-hover:text-white">{goal}</span>
                   <div className="w-2 h-2 rounded-full bg-brand"></div>
                </div>
             ))}
          </div>
        </motion.div>
      </div>
    </div>

    <div className="flex flex-col gap-6">
      <motion.div variants={itemVariants} initial="hidden" animate="visible" className="bg-surface-700 rounded-3xl p-5 border border-surface-600 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xs uppercase tracking-widest text-gray-500">Premier Cards</h3>
          <button className="w-8 h-8 rounded-lg bg-surface-600 hover:bg-brand text-gray-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"><Plus size={16} /></button>
        </div>
        <div className="relative h-48 mb-6 perspective-1000">
          <motion.div whileHover={{ scale: 1.02, rotateX: 5 }} className="absolute inset-0 bg-linear-to-br from-[#1a1a1a] to-brand-muted/20 rounded-2xl p-5 flex flex-col justify-between shadow-2xl border border-white/5 cursor-pointer backdrop-blur-sm">
             <div className="flex justify-between items-start">
                <span className="font-display italic font-black text-xl text-white/70">AURELIUS</span>
                <div className="w-8 h-8 bg-white/10 rounded-full blur-[1px] border border-white/20"></div>
             </div>
             <div>
                <p className="font-mono text-sm tracking-[0.2em] mb-4 text-gray-400">**** **** **** 8402</p>
                <div className="flex justify-between items-end">
                   <div>
                      <p className="text-[8px] text-gray-500 uppercase tracking-widest">Balance</p>
                      <p className="font-bold font-mono text-xl">$42,950.00</p>
                   </div>
                   <p className="text-[10px] text-gray-500 font-mono">08/29</p>
                </div>
             </div>
          </motion.div>
        </div>
        <div className="flex gap-2">
           <button className="flex-1 bg-brand/10 text-brand py-3 rounded-xl text-xs font-black uppercase tracking-tighter hover:bg-brand hover:text-white transition-all cursor-pointer">Freeze</button>
           <button className="flex-1 bg-brand py-3 rounded-xl text-xs font-black uppercase tracking-tighter hover:scale-[1.02] transition-all cursor-pointer shadow-lg shadow-brand/20">Spending Limits</button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} initial="hidden" animate="visible" className="bg-surface-700 rounded-3xl p-5 border border-surface-600 shadow-xl flex-1 flex flex-col min-h-0">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xs uppercase tracking-widest text-gray-500">Live Activity</h3>
          <Filter size={14} className="text-gray-500 cursor-pointer" />
        </div>
        <div className="space-y-5 overflow-y-auto custom-scrollbar flex-1 pr-2">
          {transactions.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center gap-4 group cursor-pointer hover:bg-surface-600 p-2 rounded-2xl transition-all">
               <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-bold text-white shadow-xl flex-shrink-0" style={{ backgroundColor: t.color }}>{t.initials}</div>
               <div className="flex-1 min-w-0">
                 <div className="text-xs font-black truncate">{t.name}</div>
                 <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">{t.date}</div>
               </div>
               <div className={`text-xs font-black font-mono ${t.positive ? "text-green-400" : "text-white"}`}>{t.amount}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

const StatsContent = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-6">
    {[
      { label: "Portfolio Value", value: "$428,502.50", change: "+12.5%", color: "text-brand" },
      { label: "Monthly ROI", value: "8.42%", change: "+2.1%", color: "text-green-400" },
      { label: "Risk Factor", value: "Low-Med", change: "Stable", color: "text-blue-400" },
      { label: "Cash Reserves", value: "$32,100.00", change: "-0.4%", color: "text-white" },
    ].map((stat, i) => (
      <motion.div key={i} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.1 }} className="bg-surface-700 p-6 rounded-3xl border border-surface-600 shadow-xl hover:border-brand/40 transition-colors cursor-pointer group">
        <h4 className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-4">{stat.label}</h4>
        <p className={`text-2xl font-black font-mono mb-2 ${stat.color}`}>{stat.value}</p>
        <span className="text-[10px] bg-white/5 px-2 py-1 rounded-full font-bold text-gray-400 group-hover:bg-brand/20 group-hover:text-brand transition-colors">{stat.change}</span>
      </motion.div>
    ))}
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="md:col-span-2 lg:col-span-4 bg-surface-700 p-8 rounded-3xl border border-surface-600 shadow-xl">
       <div className="flex justify-between items-center mb-8">
          <h3 className="font-display text-xl font-bold uppercase tracking-tighter">Market Penetration</h3>
          <div className="flex gap-4">
             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand"></div> <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Crypto</span></div>
             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Equities</span></div>
          </div>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
             {[
               { name: "North America", value: 45 },
               { name: "Europe", value: 30 },
               { name: "Asia Pacific", value: 25 },
             ].map((region, i) => (
                <div key={i}>
                   <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                      <span>{region.name}</span>
                      <span>{region.value}%</span>
                   </div>
                   <div className="h-1.5 bg-surface-600 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${region.value}%` }} transition={{ duration: 1, delay: i * 0.2 }} className="h-full bg-brand"></motion.div>
                   </div>
                </div>
             ))}
          </div>
          <div className="bg-surface-800 rounded-2xl p-6 border border-surface-600 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,122,58,0.1),transparent)]"></div>
             <div className="text-center relative z-10">
                <p className="text-4xl font-black font-display text-brand tracking-tighter mb-1">99.8%</p>
                <p className="text-[8px] text-gray-500 font-bold uppercase tracking-[0.3em]">Uptime Accuracy</p>
             </div>
          </div>
       </div>
    </motion.div>
  </div>
);

const MessagesContent = () => (
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full pb-6">
    <div className="lg:col-span-1 flex flex-col gap-4">
      <div className="bg-surface-700 p-4 rounded-3xl border border-surface-600 flex-1 flex flex-col shadow-xl">
         <div className="flex justify-between items-center mb-6 px-2">
            <h3 className="font-bold text-xs uppercase tracking-widest text-gray-500">Comms Hub</h3>
            <Plus size={16} className="text-brand cursor-pointer" />
         </div>
         <div className="space-y-2 overflow-y-auto custom-scrollbar flex-1 pr-1">
            {messagesList.map((m) => (
               <div key={m.id} className={`p-4 rounded-2xl cursor-pointer transition-all border ${m.active ? "bg-surface-600 border-brand/40 shadow-xl" : "hover:bg-surface-600 border-transparent"}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="w-8 h-8 rounded-xl bg-brand text-[8px] font-black flex items-center justify-center text-white">{m.avatar}</div>
                    <span className="text-[7px] text-gray-500 font-black uppercase">{m.time}</span>
                  </div>
                  <h4 className="text-[10px] font-black truncate uppercase tracking-wider">{m.user}</h4>
                  <p className="text-[9px] text-gray-500 line-clamp-1 italic mt-1">{m.text}</p>
               </div>
            ))}
         </div>
      </div>
    </div>
    <div className="lg:col-span-3 bg-surface-700 rounded-3xl border border-surface-600 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group shadow-2xl">
       <div className="absolute inset-0 bg-linear-to-br from-brand/5 to-transparent pointer-events-none"></div>
       <div className="w-24 h-24 rounded-[3rem] bg-surface-600 border border-brand/20 flex items-center justify-center text-brand mb-8 animate-pulse shadow-2xl">
          <Mail size={48} />
       </div>
       <h3 className="text-3xl font-display font-black mb-4 uppercase tracking-tighter">Encrypted Communication</h3>
       <p className="text-gray-500 text-sm max-w-md italic mb-10 leading-relaxed">System overhead optimal. Select a node to initiate a high-frequency ephemeral communication tunnel.</p>
       <div className="flex flex-wrap justify-center gap-4">
          <div className="px-6 py-3 rounded-2xl bg-surface-800 border border-brand/10 text-[9px] font-black uppercase tracking-widest">Protocol: RSA-4096</div>
          <div className="px-6 py-3 rounded-2xl bg-surface-800 border border-brand/10 text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Signal Secure
          </div>
       </div>
    </div>
  </div>
);

const PortfolioContent = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full pb-10 overflow-y-auto custom-scrollbar pr-2">
     <div className="lg:col-span-2 space-y-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface-700 p-8 rounded-3xl border border-surface-600 shadow-xl flex justify-between items-center relative overflow-hidden">
           <div className="relative z-10">
              <h3 className="font-display text-2xl font-black uppercase tracking-tighter mb-1">Yield Optimizer</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Auto-compounding active across 4 nodes</p>
           </div>
           <button className="relative z-10 bg-brand px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-brand/20 hover:scale-105 active:scale-95 transition-all cursor-pointer">Adjust Leverage</button>
           <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-3xl rounded-full"></div>
        </motion.div>
        
        <div className="bg-surface-700 p-8 rounded-3xl border border-surface-600 shadow-xl">
           <div className="flex justify-between items-center mb-8">
              <h4 className="font-bold text-xs uppercase tracking-[0.3em] text-gray-500">Asset Stack</h4>
              <div className="flex gap-2">
                 <button className="p-2 rounded-lg bg-surface-600 text-gray-400 hover:text-white transition-colors cursor-pointer"><Settings size={14} /></button>
              </div>
           </div>
           
           <div className="space-y-3">
              {[
                { name: "Aurelius Liquid ETH", val: "$128,400", roi: "+24.5%", color: "bg-brand" },
                { name: "Global Equity Basket", val: "$84,200", roi: "+8.2%", color: "bg-blue-500" },
                { name: "Venture Real Estate", val: "$45,000", roi: "+5.1%", color: "bg-green-500" },
                { name: "Strategic Reserves", val: "$32,100", roi: "Stable", color: "bg-surface-400" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-surface-800/40 border border-transparent hover:border-brand/30 transition-all cursor-pointer group">
                   <div className="flex items-center gap-4">
                      <div className={`w-2 h-8 rounded-full ${item.color} group-hover:scale-y-125 transition-transform`}></div>
                      <div>
                         <p className="text-sm font-black uppercase tracking-wider">{item.name}</p>
                         <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-0.5">Allocation Cluster A{idx + 1}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-mono text-sm font-bold text-white tracking-widest">{item.val}</p>
                      <p className={`text-[9px] font-black uppercase ${item.roi.startsWith("+") ? "text-green-400" : "text-gray-400"}`}>{item.roi}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
     </div>
     
     <div className="space-y-6">
        <div className="bg-surface-700 p-6 rounded-3xl border border-surface-600 shadow-xl overflow-hidden relative">
           <div className="text-center py-6">
              <div className="w-16 h-16 bg-surface-600 rounded-3xl flex items-center justify-center text-brand mx-auto mb-6 shadow-2xl border border-brand/20"><TrendingUp size={32} /></div>
              <h4 className="font-display text-lg font-black uppercase tracking-tighter mb-2">Alpha Insights</h4>
              <p className="text-gray-500 text-[10px] leading-relaxed mb-6 px-4">Neural networks have detected a buy-side imbalance in the APAC semiconductor sector. Expected deviation: <span className="text-brand font-bold">+4.2%</span></p>
              <button className="w-full bg-brand/10 text-brand py-3 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] border border-brand/20 hover:bg-brand hover:text-white transition-all cursor-pointer">View Signals</button>
           </div>
        </div>
        
        <div className="bg-surface-700 p-6 rounded-3xl border border-surface-600 shadow-xl relative overflow-hidden group">
           <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-6">Recent Alerts</h4>
           <div className="space-y-4">
              {[
                { t: "Whale Movement", d: "10,000 BTC moved to cold storage", c: "text-blue-400" },
                { t: "Liquidity Alert", d: "Uniswap V3 pool depth increase", c: "text-green-400" },
              ].map((alert, i) => (
                 <div key={i} className="flex gap-4 cursor-pointer hover:translate-x-1 transition-transform">
                    <div className={`flex-shrink-0 w-1 h-8 rounded-full ${alert.c} opacity-50`}></div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-wider">{alert.t}</p>
                       <p className="text-[9px] text-gray-500 italic line-clamp-1">{alert.d}</p>
                    </div>
                 </div>
              ))}
           </div>
        </div>
     </div>
  </div>
);

// --- Main Dashboard ---

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("home");
  const [activeTime, setActiveTime] = useState("6 month");

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return <OverviewContent activeTime={activeTime} setActiveTime={setActiveTime} itemVariants={itemVariants} />;
      case "grid":
        return <StatsContent />;
      case "messages":
        return <MessagesContent />;
      case "tasks":
        return <PortfolioContent />;
      default:
        return (
          <SectionWrapper>
            <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-surface-700 border border-surface-600 rounded-[3rem] border-dashed group shadow-inner">
              <div className="w-24 h-24 bg-surface-600 text-brand rounded-[2.5rem] flex items-center justify-center mb-8 animate-pulse shadow-2xl group-hover:scale-110 transition-transform duration-500 border border-brand/10">
                {React.createElement(navItems.find(n => n.id === activeSection)?.icon || Home, { size: 40 })}
              </div>
              <h2 className="text-4xl font-display font-black mb-4 uppercase tracking-tighter text-white/90">{navItems.find(n => n.id === activeSection)?.label} Node</h2>
              <p className="text-gray-500 max-w-sm mb-12 italic text-sm leading-relaxed font-medium">Terminal synchronizing with neural data nodes. High-fidelity structures are being localized for this interface.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveSection("home")}
                  className="bg-brand px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-3 cursor-pointer shadow-2xl shadow-brand/20 active:shadow-none"
                >
                  <Home size={16} /> Dashboard Home
                </motion.button>
                <div className="px-8 py-4 rounded-2xl border border-surface-500 bg-surface-800/50 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 text-gray-500">
                   <Clock size={16} className="text-brand/50" /> Syncing Port: 8080
                </div>
              </div>
            </div>
          </SectionWrapper>
        );
    }
  };

  return (
    <div className="flex h-screen bg-surface-900 text-white font-sans overflow-hidden select-none antialiased">
      {/* Sidebar */}
      <aside className="w-18 bg-surface-800 flex flex-col items-center py-10 gap-5 border-r border-surface-600 flex-shrink-0 z-50 shadow-2xl">
        <motion.div 
          whileHover={{ rotate: 90 }}
          className="w-12 h-12 rounded-2xl bg-linear-to-br from-brand to-brand-muted flex items-center justify-center text-white mb-10 shadow-2xl shadow-brand/30 border border-white/10 cursor-pointer transition-all active:scale-90"
        >
          <span className="text-2xl font-black italic tracking-tighter">A</span>
        </motion.div>

        <div className="flex flex-col gap-3">
          {navItems.map((item) => (
            <SidebarItem 
              key={item.id} 
              id={item.id}
              icon={item.icon}
              active={activeSection === item.id} 
              onClick={() => setActiveSection(item.id)}
            />
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-8 pb-4">
          <motion.button whileHover={{ scale: 1.2 }} className="p-2 text-gray-500 hover:text-brand transition-all cursor-pointer">
            <Settings size={22} strokeWidth={2.5} />
          </motion.button>
          <div className="w-12 h-12 rounded-2xl bg-surface-700 border border-brand/20 flex items-center justify-center text-[10px] font-black text-brand cursor-pointer hover:bg-brand hover:text-white transition-all shadow-xl overflow-hidden group">
             <span className="group-hover:scale-125 transition-transform">ER</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top bar */}
        <header className="flex items-center justify-between px-10 py-6 border-b border-surface-600 bg-surface-800/80 backdrop-blur-3xl z-40 shadow-sm">
          <div className="flex items-center gap-4 bg-surface-700/50 border border-surface-600 rounded-2xl px-6 py-3 w-full max-w-sm focus-within:border-brand/50 focus-within:ring-8 focus-within:ring-brand/5 transition-all group shadow-inner">
            <Search size={18} className="text-gray-500 group-focus-within:text-brand transition-colors" />
            <input type="text" placeholder="Global Terminal Search..." className="bg-transparent border-none outline-none text-xs w-full font-bold uppercase tracking-widest placeholder:text-gray-600" />
            <div className="flex gap-1.5">
              <kbd className="bg-surface-800 text-gray-400 text-[8px] px-2 py-1 rounded border border-surface-500 font-mono font-bold shadow-sm">CMD</kbd>
              <kbd className="bg-surface-800 text-gray-400 text-[8px] px-2 py-1 rounded border border-surface-500 font-mono font-bold shadow-sm">K</kbd>
            </div>
          </div>

          <div className="flex items-center gap-10">
            <div className="flex gap-6 text-gray-500 items-center">
               <RefreshCcw size={20} className="cursor-pointer hover:text-brand transition-all active:rotate-180 hover:scale-110" strokeWidth={2.5} />
               <div className="relative cursor-pointer hover:text-brand transition-all hover:scale-110">
                  <Bell size={20} strokeWidth={2.5} />
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand rounded-full border-2 border-surface-800 shadow-sm animate-pulse"></div>
               </div>
               <Moon size={20} className="cursor-pointer hover:text-brand transition-all hover:scale-110" strokeWidth={2.5} />
            </div>
            <div className="flex items-center gap-5 pl-10 border-l border-surface-600">
              <div className="text-right hidden sm:block">
                <div className="text-[9px] text-gray-500 font-black uppercase tracking-[0.3em] mb-0.5">Admin Operator</div>
                <div className="text-sm font-black tracking-tight uppercase">Ethan Reynolds</div>
              </div>
              <div className="p-1 rounded-lg hover:bg-surface-700 transition-colors cursor-pointer">
                <ChevronDown size={18} className="text-gray-600" strokeWidth={3} />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Section Contents */}
        <div className="flex-1 px-10 pt-10 overflow-hidden relative flex flex-col">
           {/* Section Header Title */}
           <div className="flex justify-between items-end mb-10 relative z-10 flex-shrink-0">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeSection} 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h1 className="text-5xl font-display font-black uppercase tracking-tighter leading-none italic drop-shadow-2xl">{navItems.find(n => n.id === activeSection)?.label}</h1>
                  <div className="flex items-center gap-4 mt-3 ml-1">
                     <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em]">Core Interface :: Node {activeSection.toUpperCase()}</span>
                     <div className="h-0.5 w-12 bg-brand/30"></div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-4">
                 <div className="px-5 py-2.5 rounded-2xl bg-surface-700/80 backdrop-blur-md border border-brand/20 text-[9px] font-black uppercase tracking-widest flex items-center gap-3 shadow-xl">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div> 
                    <span className="text-white/80">Network Status: Optimal</span>
                 </div>
              </div>
           </div>

           <div className="flex-1 overflow-hidden">
             <AnimatePresence mode="wait">
                <SectionWrapper key={activeSection}>
                   {renderContent()}
                </SectionWrapper>
             </AnimatePresence>
           </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute bottom-4 right-10 p-4 pointer-events-none opacity-10 select-none">
           <div className="font-display font-black text-[12vw] text-surface-600 tracking-tighter leading-none uppercase mix-blend-overlay">AURELIUS.V4</div>
        </div>
      </main>
    </div>
  );
}
