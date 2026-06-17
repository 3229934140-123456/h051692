import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import {
  Wallet,
  ArrowDownToLine,
  Lock,
  TrendingUp,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { formatCurrency, formatDate } from '@/utils';
import { cn } from '@/lib/utils';

type TimeRange = 'day' | 'week' | 'month';

const statusMap: Record<string, { label: string; className: string }> = {
  pending: { label: '待处理', className: 'badge-warning' },
  processing: { label: '处理中', className: 'badge-primary' },
  completed: { label: '已完成', className: 'badge-success' },
  failed: { label: '失败', className: 'badge-danger' },
};

export default function RevenuePage() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState<TimeRange>('month');
  const wallet = useAppStore((s) => s.wallet);
  const revenueTrend = useAppStore((s) => s.revenueTrend);
  const platformRevenue = useAppStore((s) => s.platformRevenue);

  const gradientId = 'revenueGradient';
  const timeRanges: { key: TimeRange; label: string }[] = [
    { key: 'day', label: '日' },
    { key: 'week', label: '周' },
    { key: 'month', label: '月' },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/30 to-indigo-500/30 flex items-center justify-center">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">我的钱包</h2>
                <p className="text-sm text-foreground-muted">可随时提现至绑定账户</p>
              </div>
            </div>
            <div className="mb-6">
              <p className="text-sm text-foreground-muted mb-2">当前余额</p>
              <p className="font-display text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent text-shadow-glow">
                {formatCurrency(wallet.balance)}
              </p>
            </div>
            <div className="flex items-center gap-8">
              <div>
                <div className="flex items-center gap-2 text-foreground-muted text-sm mb-1">
                  <Lock className="w-4 h-4" />
                  <span>冻结金额</span>
                </div>
                <p className="text-xl font-semibold text-foreground">
                  {formatCurrency(wallet.frozen)}
                </p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="flex items-center gap-2 text-foreground-muted text-sm mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>累计收益</span>
                </div>
                <p className="text-xl font-semibold text-foreground">
                  {formatCurrency(wallet.totalEarned)}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <button className="btn-primary">
              <ArrowDownToLine className="w-5 h-5" />
              提现
            </button>
            <button
              onClick={() => navigate('/revenue/splits')}
              className="flex items-center gap-1 text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              查看分账记录
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="section-title">收益趋势</h3>
            <p className="section-subtitle">查看您的收益变化情况</p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-background-secondary border border-border">
            {timeRanges.map((range) => (
              <button
                key={range.key}
                onClick={() => setTimeRange(range.key)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  timeRange === range.key
                    ? 'bg-gradient-primary text-white shadow-glow-primary'
                    : 'text-foreground-muted hover:text-foreground'
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="month"
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#64748B"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `¥${(v / 10000).toFixed(0)}万`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(31, 27, 46, 0.95)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  color: '#F8FAFC',
                  backdropFilter: 'blur(10px)',
                }}
                formatter={(value: number) => [formatCurrency(value), '收益']}
                labelFormatter={(label) => `${label}`}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#8B5CF6"
                strokeWidth={3}
                fill={`url(#${gradientId})`}
                dot={{ r: 4, fill: '#8B5CF6', stroke: '#0A0A0F', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#A78BFA', stroke: '#0A0A0F', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="section-title">平台收益对比</h3>
          <p className="section-subtitle">各流媒体平台版税收入</p>
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformRevenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="platformName"
                  stroke="#64748B"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#64748B"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `¥${(v / 10000).toFixed(0)}万`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(31, 27, 46, 0.95)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#F8FAFC',
                    backdropFilter: 'blur(10px)',
                  }}
                  formatter={(value: number) => [formatCurrency(value), '收益']}
                />
                <Bar dataKey="revenue" radius={[8, 8, 0, 0]} barSize={40}>
                  {platformRevenue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="section-title">提现记录</h3>
              <p className="section-subtitle">最近的提现申请</p>
            </div>
            <Calendar className="w-5 h-5 text-foreground-muted" />
          </div>
          <div className="space-y-3">
            {wallet.withdrawRecords.slice(0, 5).map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-4 rounded-xl bg-background-secondary border border-border hover:border-border-hover transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center">
                    <ArrowDownToLine className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {formatCurrency(record.amount)}
                    </p>
                    <p className="text-sm text-foreground-muted">
                      {formatDate(record.createdAt, 'YYYY-MM-DD HH:mm')}
                    </p>
                  </div>
                </div>
                <span className={cn('badge', statusMap[record.status]?.className)}>
                  {statusMap[record.status]?.label}
                </span>
              </div>
            ))}
            {wallet.withdrawRecords.length === 0 && (
              <div className="text-center py-8 text-foreground-muted">
                暂无提现记录
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
