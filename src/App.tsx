import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Users, 
  Settings, 
  FileText, 
  CheckCircle2, 
  Clock, 
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  LogOut,
  User,
  Building2,
  PieChart as PieChartIcon,
  BarChart3,
  History,
  ShieldCheck,
  Globe,
  Plus,
  Filter,
  Download,
  AlertTriangle,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Cell,
  Pie
} from 'recharts';
import { toast, Toaster } from 'sonner';

// --- Types ---
type TabType = 'dashboard' | 'analytics' | 'expenditures' | 'revenue' | 'woredas' | 'account' | 'settings';

interface Transaction {
  id: string;
  type: 'Income' | 'Expenditure';
  amount: number;
  source: string;
  status: 'Completed' | 'Pending' | 'Review' | 'Failed';
  date: string;
  bank: string;
}

interface PaymentRequest {
  id: string;
  title: string;
  amount: number;
  department: string;
  status: 'Approved' | 'Pending' | 'Rejected' | 'Under Review';
  submittedBy: string;
}

// --- Mock Data ---
const CHART_DATA = [
  { month: 'Oct', revenue: 4500, expenditure: 3200 },
  { month: 'Nov', revenue: 5200, expenditure: 4100 },
  { month: 'Dec', revenue: 4800, expenditure: 4500 },
  { month: 'Jan', revenue: 6100, expenditure: 3900 },
  { month: 'Feb', revenue: 5900, expenditure: 4200 },
  { month: 'Mar', revenue: 7200, expenditure: 5100 },
];

const FUNDING_DATA = [
  { name: 'Regional Taxes', value: 45, color: '#2563eb' },
  { name: 'Federal Support', value: 30, color: '#10b981' },
  { name: 'Intl Donors', value: 15, color: '#f59e0b' },
  { name: 'City Excess', value: 10, color: '#8b5cf6' },
];

const TRANSACTIONS: Transaction[] = [
  { id: 'TX-9021', type: 'Income', amount: 45000000, source: 'Regional Tax Collection', status: 'Completed', date: '2024-03-15', bank: 'Sinqee Bank' },
  { id: 'TX-9022', type: 'Expenditure', amount: 12300000, source: 'Woreda 123 Infrastructure', status: 'Pending', date: '2024-03-14', bank: 'CBE' },
  { id: 'TX-9023', type: 'Income', amount: 120000000, source: 'Federal Block Grant', status: 'Completed', date: '2024-03-12', bank: 'NBE' },
  { id: 'TX-9024', type: 'Expenditure', amount: 8500000, source: 'Health Post Supplies', status: 'Review', date: '2024-03-10', bank: 'Z-Account' },
  { id: 'TX-9025', type: 'Income', amount: 25000000, source: 'City Revenue Transfer', status: 'Completed', date: '2024-03-09', bank: 'Sinqee Bank' },
];

const REQUESTS: PaymentRequest[] = [
  { id: 'REQ-001', title: 'Regional Civil Service Salaries', amount: 850000000, department: 'Finance/HR', status: 'Approved', submittedBy: 'Desta K.' },
  { id: 'REQ-002', title: 'Alem Gena Road Maintenance', amount: 45000000, department: 'Infrastructure', status: 'Pending', submittedBy: 'Mulugeta T.' },
  { id: 'REQ-003', title: 'Primary School Textbooks', amount: 12000000, department: 'Education', status: 'Under Review', submittedBy: 'Fatuma H.' },
  { id: 'REQ-004', title: 'Emergency Drought Relief', amount: 150000000, department: 'Social Affairs', status: 'Pending', submittedBy: 'Ahmed S.' },
];

const WOREDAS_DATA = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Woreda ${100 + i}`,
  zone: ['East Shewa', 'West Arsi', 'Bale', 'Jimma'][Math.floor(Math.random() * 4)],
  budget: Math.floor(Math.random() * 50000000) + 10000000,
  status: Math.random() > 0.2 ? 'Synced' : 'Sync Error',
  transactions: Math.floor(Math.random() * 150)
}));

// --- Helper Components ---
const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'success' | 'warning' | 'error' | 'info' }) => {
  const styles = {
    default: 'bg-slate-100 text-slate-600',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    warning: 'bg-amber-50 text-amber-600 border border-amber-100',
    error: 'bg-rose-50 text-rose-600 border border-rose-100',
    info: 'bg-blue-50 text-blue-600 border border-blue-100',
  };
  return <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${styles[variant]}`}>{children}</span>;
};

// --- Main Pages ---

const Dashboard = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
    {/* Hero Section */}
    <div className="relative h-64 rounded-3xl overflow-hidden group">
      <img 
        src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/e33447da-cf18-40e3-8cb8-3655685fdf84/oromia-finance-bureau-header-a6f26dbf-1771710591427.webp" 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        alt="Bureau Header"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/60 to-transparent flex flex-col justify-center px-12">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Badge variant="info">Phase 1 & 2 Integrated</Badge>
          <h1 className="text-4xl font-black text-white mt-4 tracking-tight leading-tight">
            Integrated Revenue & Expenditure <br />Management System
          </h1>
          <p className="text-blue-100/80 mt-3 max-w-xl text-lg">
            Unified financial analytics for the Oromia Regional State Finance Bureau, connecting 323 woredas in real-time.
          </p>
        </motion.div>
      </div>
    </div>

    {/* Key Metrics */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'Total Regional Revenue', value: 'ETB 142.5B', trend: '+14.2%', icon: ArrowUpRight, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Total Expenditure', value: 'ETB 89.2B', trend: '+8.1%', icon: ArrowDownLeft, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: 'Cash On Hand (Aggregated)', value: 'ETB 53.3B', trend: 'Stable', icon: Wallet, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Integrated Woredas', value: '323 / 323', trend: '100%', icon: Globe, color: 'text-indigo-600', bg: 'bg-indigo-50' },
      ].map((m, i) => (
        <Card key={i} className="p-6 hover:shadow-lg transition-all border-none bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="flex justify-between items-start">
            <div className={`p-3 rounded-2xl ${m.bg} ${m.color}`}>
              <m.icon size={24} />
            </div>
            <span className={`text-xs font-bold ${m.trend.includes('+') ? 'text-emerald-600' : 'text-blue-600'}`}>{m.trend}</span>
          </div>
          <div className="mt-4">
            <p className="text-slate-500 text-sm font-medium">{m.label}</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{m.value}</h3>
          </div>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Revenue & Expenditure Chart */}
      <Card className="lg:col-span-2 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Financial Performance</h2>
            <p className="text-slate-500 text-sm">Monthly revenue vs expenditure comparison</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button className="px-4 py-1.5 text-xs font-bold rounded-lg bg-white shadow-sm text-blue-600">Overview</button>
            <button className="px-4 py-1.5 text-xs font-bold rounded-lg text-slate-500 hover:text-slate-900">Detailed</button>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CHART_DATA}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              <Area type="monotone" dataKey="expenditure" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorExp)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Funding Sources */}
      <Card className="p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Funding Breakdown</h2>
        <p className="text-slate-500 text-sm mb-8">Primary sources of regional income</p>
        <div className="h-[200px] w-full mb-8">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={FUNDING_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {FUNDING_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          {FUNDING_DATA.map((f, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: f.color }}></div>
                <span className="text-sm font-medium text-slate-600">{f.name}</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{f.value}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>

    {/* Recent Activities */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Transactions (Phase 1) */}
      <Card className="p-0">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Bank Transactions</h2>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All API Logs</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Transaction</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Bank</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${tx.type === 'Income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {tx.type === 'Income' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{tx.source}</p>
                        <p className="text-xs text-slate-400">{tx.date}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-medium text-slate-600">{tx.bank}</td>
                  <td className="px-8 py-5 font-mono text-sm font-bold text-slate-900">ETB {tx.amount.toLocaleString()}</td>
                  <td className="px-8 py-5">
                    <Badge variant={tx.status === 'Completed' ? 'success' : tx.status === 'Pending' ? 'warning' : 'error'}>
                      {tx.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payment Requests (Phase 2) */}
      <Card className="p-0">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Pending Approvals</h2>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 shadow-md shadow-blue-200 transition-all">
            + New Request
          </button>
        </div>
        <div className="p-4 space-y-4">
          {REQUESTS.map((req) => (
            <div key={req.id} className="p-4 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-slate-100 group-hover:border-blue-200">
                    <FileText className="text-slate-400 group-hover:text-blue-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">{req.title}</h4>
                    <p className="text-xs text-slate-500">{req.id} • Submitted by {req.submittedBy}</p>
                  </div>
                </div>
                <Badge variant={req.status === 'Approved' ? 'success' : req.status === 'Pending' ? 'warning' : 'info'}>
                  {req.status}
                </Badge>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50/50">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{req.department}</span>
                <span className="text-lg font-black text-slate-900">ETB {req.amount.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

const AnalyticsView = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-top-2 duration-700">
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Data Analytics</h1>
        <p className="text-slate-500">Deep dive into regional financial trends and design references.</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Regional Growth Forecast</h2>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenditure" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-8 bg-slate-50 relative overflow-hidden group">
        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
            <Eye size={20} className="text-blue-600" />
            <span>Design Blueprint Reference</span>
          </h2>
          <Badge variant="info">User Concept</Badge>
        </div>
        <div className="rounded-2xl overflow-hidden border-4 border-white shadow-2xl transition-transform group-hover:scale-[1.02] duration-500">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/e0a1e593-5ffc-4a7f-b621-5c10b54e3e45/1771709936910_photo_2026-02-21_13-03-37.jpg" 
            className="w-full h-auto object-cover" 
            alt="Design Blueprint" 
          />
        </div>
        <div className="mt-6 flex items-center space-x-3 text-slate-500 italic text-sm">
          <AlertTriangle size={16} className="text-amber-500" />
          <p>Implementing the visual patterns from your provided conceptual dashboard.</p>
        </div>
      </Card>
    </div>
  </div>
);

const Expenditures = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-700">
    <div className="flex justify-between items-end">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Expenditure Control</h1>
        <p className="text-slate-500 mt-1">Manage budget allocations and payment workflows for the region.</p>
      </div>
      <div className="flex space-x-3">
        <button className="flex items-center space-x-2 px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
          <Download size={18} />
          <span>Export Audit Log</span>
        </button>
        <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-blue-700 shadow-lg shadow-blue-200">
          Create Disbursement
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { title: 'Projected Monthly Expenditure', value: 'ETB 12.5B', color: 'bg-blue-600' },
        { title: 'Actual Expenditure YTD', value: 'ETB 89.2B', color: 'bg-emerald-600' },
        { title: 'Variance (Savings/Overrun)', value: '+ETB 1.2B', color: 'bg-amber-600' },
      ].map((item, i) => (
        <Card key={i} className="p-8 border-none bg-slate-900 text-white overflow-hidden relative">
          <div className={`absolute top-0 right-0 w-32 h-32 ${item.color} opacity-20 blur-3xl -mr-16 -mt-16`}></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">{item.title}</p>
          <h3 className="text-3xl font-black tracking-tight">{item.value}</h3>
          <div className="mt-6 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className={`h-full ${item.color.replace('bg-', 'bg-')}`} style={{ width: '70%' }}></div>
          </div>
        </Card>
      ))}
    </div>

    <Card className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-slate-900">Active Budget Lines</h2>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <select className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100">
            <option>All Departments</option>
            <option>Infrastructure</option>
            <option>Health</option>
            <option>Education</option>
          </select>
        </div>
      </div>
      <div className="space-y-6">
        {[
          { name: 'Regional Infrastructure Fund', total: '24.5B', spent: '18.2B', color: 'bg-blue-500' },
          { name: 'Public Health Initatives', total: '12.0B', spent: '9.5B', color: 'bg-emerald-500' },
          { name: 'Education Grant Pool', total: '15.8B', spent: '12.1B', color: 'bg-indigo-500' },
          { name: 'Woreda Block Grants', total: '45.0B', spent: '32.8B', color: 'bg-amber-500' },
        ].map((line, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-800">{line.name}</span>
              <span className="text-sm font-mono text-slate-500">
                <span className="font-bold text-slate-900">ETB {line.spent}</span> / ETB {line.total}
              </span>
            </div>
            <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(parseFloat(line.spent)/parseFloat(line.total))*100}%` }}
                className={`h-full ${line.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const Woredas = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-left-2 duration-700">
    <div>
      <h1 className="text-3xl font-black text-slate-900">Regional Node Network</h1>
      <p className="text-slate-500 mt-1">Status monitoring for 323 woreda financial integration nodes.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="p-6 bg-emerald-50 border-emerald-100">
        <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Online Nodes</p>
        <p className="text-2xl font-black text-emerald-900">318</p>
      </Card>
      <Card className="p-6 bg-rose-50 border-rose-100">
        <p className="text-xs font-bold text-rose-600 uppercase mb-1">Offline Nodes</p>
        <p className="text-2xl font-black text-rose-900">5</p>
      </Card>
      <Card className="p-6 bg-amber-50 border-amber-100">
        <p className="text-xs font-bold text-amber-600 uppercase mb-1">Sync Latency</p>
        <p className="text-2xl font-black text-amber-900">1.2s</p>
      </Card>
      <Card className="p-6 bg-blue-50 border-blue-100">
        <p className="text-xs font-bold text-blue-600 uppercase mb-1">Daily Transfers</p>
        <p className="text-2xl font-black text-blue-900">14,204</p>
      </Card>
    </div>

    <Card className="p-0">
      <div className="p-8 border-b border-slate-50 flex justify-between items-center">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input type="text" placeholder="Search Woreda..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm" />
        </div>
        <div className="flex items-center space-x-2">
           <AlertTriangle size={16} className="text-amber-500" />
           <span className="text-xs font-bold text-slate-500 underline cursor-pointer">View Connection Errors</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Woreda ID</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Name</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Zone</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Current Budget</th>
              <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Node Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {WOREDAS_DATA.map((w) => (
              <tr key={w.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-8 py-4 text-sm font-mono text-slate-400">#00{w.id}</td>
                <td className="px-8 py-4 font-bold text-slate-900">{w.name}</td>
                <td className="px-8 py-4 text-sm text-slate-600">{w.zone}</td>
                <td className="px-8 py-4 font-mono text-sm font-bold text-slate-900">ETB {w.budget.toLocaleString()}</td>
                <td className="px-8 py-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${w.status === 'Synced' ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'}`}></div>
                    <span className={`text-xs font-bold ${w.status === 'Synced' ? 'text-emerald-600' : 'text-rose-600'}`}>{w.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

const AccountSettings = ({ profile, onUpdate }: { profile: any, onUpdate: (p: any) => void }) => {
  const [formData, setFormData] = useState(profile);
  
  const handleSave = () => {
    onUpdate(formData);
    toast.success('Profile updated successfully');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <Card className="p-10">
        <h2 className="text-2xl font-black text-slate-900 mb-8">Personal Information</h2>
        
        <div className="flex items-center space-x-8 mb-12">
          <div className="relative group">
            <div className="w-28 h-28 rounded-3xl overflow-hidden ring-4 ring-blue-50 shadow-xl">
              <img src={formData.avatar} className="w-full h-full object-cover" alt="Profile" />
            </div>
            <button className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2.5 rounded-2xl shadow-lg border-2 border-white hover:bg-blue-700 transition-all">
              <Plus size={18} />
            </button>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{formData.name}</h3>
            <p className="text-slate-500">{formData.role}</p>
            <div className="flex space-x-2 mt-3">
              <Badge variant="success">Active</Badge>
              <Badge variant="info">Verified</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Full Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-widest">Job Title</label>
            <input 
              type="text" 
              value={formData.role}
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium"
              disabled
            />
          </div>
          <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 uppercase tracking-widest">System Language</label>
            <select className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-medium">
              <option>English (International)</option>
              <option>Afaan Oromoo</option>
              <option>Amharic</option>
            </select>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-50 flex justify-end">
          <button 
            onClick={handleSave}
            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
          >
            Update Profile
          </button>
        </div>
      </Card>

      <Card className="p-10 border-rose-100 bg-rose-50/30">
        <div className="flex items-start space-x-6">
          <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-rose-900">Security & Authentication</h3>
            <p className="text-rose-700 mt-1 mb-6">Your account is protected with enterprise-grade MFA and biometric sync. Manage your security keys here.</p>
            <div className="flex space-x-4">
              <button className="bg-white text-rose-600 px-6 py-2.5 rounded-xl text-sm font-black border border-rose-200 hover:bg-rose-50 transition-colors shadow-sm">
                Reset Password
              </button>
              <button className="bg-rose-600 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200">
                Setup Hardware Key
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

const SettingsPage = () => (
  <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
    <Card className="p-10">
      <h2 className="text-2xl font-black text-slate-900 mb-8">System Configuration</h2>
      
      <div className="space-y-10">
        <section>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <Globe size={18} />
            </div>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Integration (Phase 1)</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Real-time Bank API Ingestion', desc: 'Auto-sync with Sinqee, CBE, and NBE gateways', active: true },
              { label: 'Z-Account Temporary Buffering', desc: 'Hold temporary entries for manual verification', active: false },
              { label: 'Woreda Edge Sync', desc: 'Enable offline-first sync for remote woredas', active: true },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-md transition-all cursor-pointer">
                <div>
                  <p className="font-bold text-slate-900">{s.label}</p>
                  <p className="text-xs text-slate-500">{s.desc}</p>
                </div>
                <div className={`w-14 h-7 rounded-full relative transition-colors ${s.active ? 'bg-blue-600' : 'bg-slate-300'}`}>
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${s.active ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Auditing & Compliance (Phase 2)</h3>
          </div>
          <div className="p-6 bg-slate-900 rounded-2xl text-white">
            <p className="text-sm text-slate-400 mb-4">Payment Approval Thresholds</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span>Standard Expenditure</span>
                <span className="font-mono text-blue-400">Up to ETB 10M</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full">
                <div className="h-full bg-blue-500 w-1/4"></div>
              </div>
              <div className="flex justify-between items-center text-sm mt-4">
                <span>High Value Approval</span>
                <span className="font-mono text-amber-400">Above ETB 50M</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full">
                <div className="h-full bg-amber-500 w-3/4"></div>
              </div>
            </div>
            <button className="mt-8 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-black uppercase tracking-widest transition-colors">
              Configure Workflow Matrix
            </button>
          </div>
        </section>
      </div>
    </Card>
  </div>
);

// --- Main App Layout ---

const App = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Obbo Ahmed Hassan',
    role: 'Regional Financial Director',
    email: 'ahmed.h@oromiafinance.gov.et',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/e33447da-cf18-40e3-8cb8-3655685fdf84/admin-avatar-d8deff64-1771710593143.webp'
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'analytics': return <AnalyticsView />;
      case 'expenditures': return <Expenditures />;
      case 'woredas': return <Woredas />;
      case 'account': return <AccountSettings profile={profile} onUpdate={setProfile} />;
      case 'settings': return <SettingsPage />;
      default: return <div className="flex items-center justify-center h-96 text-slate-400 font-bold">Content Coming Soon in Phase 2 Expansion</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      <Toaster position="top-right" />
      
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-slate-100 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Building2 className="text-white" size={18} />
          </div>
          <span className="font-black text-slate-900 tracking-tighter">ORS FINANCE</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-500">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Navigation */}
      <aside className={`fixed top-0 left-0 bottom-0 w-80 bg-white border-r border-slate-100 z-50 transition-transform duration-500 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-full flex flex-col p-8">
          <div className="flex items-center space-x-4 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
              <Building2 className="text-white" size={28} />
            </div>
            <div>
              <h2 className="font-black text-slate-900 leading-none text-xl tracking-tighter">ORS FINANCE</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Management Portal</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 custom-scrollbar">
            {[
              { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
              { id: 'analytics', label: 'Phase 1 Analytics', icon: BarChart3 },
              { id: 'revenue', label: 'Revenue Streams', icon: ArrowUpRight },
              { id: 'expenditures', label: 'Expenditures (Ph 2)', icon: ArrowDownLeft },
              { id: 'woredas', label: 'Woreda Nodes', icon: Globe },
              { id: 'reports', label: 'Reports & Audits', icon: FileText },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id as TabType); setIsSidebarOpen(false); }}
                className={`w-full flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
                  activeTab === item.id 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} />
                <span className="font-black text-sm">{item.label}</span>
              </button>
            ))}

            <div className="pt-10 pb-4">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.25em] px-5 mb-4">Account</p>
              {[
                { id: 'account', label: 'My Profile', icon: User },
                { id: 'settings', label: 'System Settings', icon: Settings },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id as TabType); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${
                    activeTab === item.id 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} />
                  <span className="font-black text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          <div className="pt-8 border-t border-slate-50">
            <div className="flex items-center space-x-4 mb-6 px-4">
              <img src={profile.avatar} className="w-11 h-11 rounded-2xl object-cover ring-4 ring-slate-50 shadow-sm" alt="Avatar" />
              <div className="overflow-hidden">
                <p className="text-sm font-black text-slate-900 truncate">{profile.name}</p>
                <p className="text-[10px] font-bold text-slate-400 truncate uppercase tracking-widest">{profile.role}</p>
              </div>
            </div>
            <button className="flex items-center space-x-3 text-rose-500 text-sm font-black hover:bg-rose-50 w-full px-5 py-3 rounded-2xl transition-colors">
              <LogOut size={18} />
              <span>Secure Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 lg:ml-80 pt-24 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden lg:flex items-center justify-between px-12 py-8 sticky top-0 bg-[#F8FAFC]/90 backdrop-blur-xl z-30">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Quick search across 323 woredas..." 
              className="w-[450px] pl-12 pr-6 py-3.5 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-400 transition-all shadow-sm"
            />
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3 bg-white px-4 py-2.5 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Gateway: CBE Sync Live</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-3 bg-white border border-slate-100 rounded-2xl text-slate-500 hover:text-blue-600 transition-all hover:shadow-md active:scale-95">
                <Bell size={22} />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="flex items-center space-x-3 cursor-pointer group">
                <div className="w-11 h-11 bg-indigo-100 rounded-2xl overflow-hidden ring-2 ring-white shadow-sm transition-all group-hover:shadow-md">
                   <img src={profile.avatar} className="w-full h-full object-cover" alt="User" />
                </div>
                <div className="hidden xl:block">
                   <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="px-6 lg:px-12 pb-20 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Floating System Status (Phase 2 Detail) */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-slate-900 text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center space-x-4 border border-slate-800"
        >
          <div className="p-2 bg-blue-500/20 rounded-xl">
            <History size={18} className="text-blue-400" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Last System Sync</p>
            <p className="text-sm font-bold">2 Minutes Ago</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default App;