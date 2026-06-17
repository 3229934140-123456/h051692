import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  DollarSign,
  Music,
  PlayCircle,
  FileCheck,
  AlertTriangle,
  AlertCircle,
  Wallet,
  Award,
  Upload,
  RefreshCw,
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import { useAppStore } from '@/store';
import { formatCurrency, formatNumber, formatDate } from '@/utils';
import type { ActivityType } from '@/types';

const activityIconMap: Record<ActivityType, React.ReactNode> = {
  certificate: <Award className="w-4 h-4" />,
  revenue: <Wallet className="w-4 h-4" />,
  license: <FileCheck className="w-4 h-4" />,
  upload: <Upload className="w-4 h-4" />,
};

const activityColorMap: Record<ActivityType, string> = {
  certificate: 'bg-accent-success/15 text-accent-success border-accent-success/30',
  revenue: 'bg-primary/15 text-primary border-primary/30',
  license: 'bg-accent-warning/15 text-accent-warning border-accent-warning/30',
  upload: 'bg-accent-info/15 text-accent-info border-accent-info/30',
};

export default function DashboardPage() {
  const { wallet, works, licenses, activities, revenueTrend, platformRevenue } = useAppStore();

  const totalPlays = works.reduce((sum, w) => sum + w.totalPlays, 0);
  const activeLicenses = licenses.filter((l) => l.status === 'active').length;
  const expiringLicenses = licenses
    .filter((l) => l.status === 'expiring' || l.status === 'expired')
    .sort((a, b) => a.daysRemaining - b.daysRemaining)
    .slice(0, 3);

  const monthRevenue = revenueTrend[revenueTrend.length - 1]?.revenue ?? 0;

  const chartData = revenueTrend.map((item) => ({
    ...item,
    monthLabel: item.month.split('-')[1] + '月',
  }));

  const platformData = platformRevenue.map((p) => ({
    name: p.platformName,
    value: p.revenue,
    color: p.color,
  }));

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="section-title">欢迎回来，创作者</h1>
        <p className="section-subtitle">这是您的音乐版权收益总览</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="本月收益"
          value={monthRevenue}
          change={12.5}
          formatter={formatCurrency}
          iconGradient="from-violet-500/20 to-indigo-500/20"
        />
        <StatCard
          icon={<Music className="w-6 h-6" />}
          label="累计作品"
          value={works.length}
          change={2}
          iconGradient="from-emerald-500/20 to-teal-500/20"
        />
        <StatCard
          icon={<PlayCircle className="w-6 h-6" />}
          label="总播放量"
          value={totalPlays}
          change={8.3}
          formatter={formatNumber}
          iconGradient="from-blue-500/20 to-cyan-500/20"
        />
        <StatCard
          icon={<FileCheck className="w-6 h-6" />}
          label="活跃授权"
          value={activeLicenses}
          change={1}
          iconGradient="from-amber-500/20 to-orange-500/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-lg font-semibold">收益趋势</h3>
                <p className="text-sm text-foreground-muted">最近12个月收益变化</p>
              </div>
              <span className="badge badge-primary">
                <DollarSign className="w-3 h-3" />
                总计 {formatCurrency(wallet.totalEarned)}
              </span>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis
                    dataKey="monthLabel"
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
                    tickFormatter={(v) => `¥${formatNumber(v)}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F1B2E',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                    }}
                    formatter={(value: number) => [formatCurrency(value), '收益']}
                    labelStyle={{ color: '#94A3B8' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-lg font-semibold">平台收益占比</h3>
                <p className="text-sm text-foreground-muted">各流媒体平台贡献占比</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1F1B2E',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      color: '#F8FAFC',
                    }}
                    formatter={(value: number) => [formatCurrency(value), '收益']}
                  />
                  <Legend
                    formatter={(value) => <span className="text-foreground-muted text-sm">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold">授权到期提醒</h3>
                <p className="text-sm text-foreground-muted">需及时处理的授权</p>
              </div>
              <AlertTriangle className="w-5 h-5 text-accent-warning" />
            </div>
            <div className="space-y-3">
              {expiringLicenses.map((license) => {
                const isExpired = license.status === 'expired';
                const isDanger = license.daysRemaining <= 7 && license.daysRemaining >= 0;
                return (
                  <div
                    key={license.id}
                    className="p-4 rounded-xl bg-background-secondary border border-border hover:border-border-hover transition-all duration-200"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${
                          isExpired || isDanger
                            ? 'bg-accent-danger/15 text-accent-danger'
                            : 'bg-accent-warning/15 text-accent-warning'
                        }`}
                      >
                        {isExpired ? (
                          <AlertCircle className="w-5 h-5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{license.workTitle}</p>
                        <p className="text-xs text-foreground-muted mt-0.5">
                          {license.licenseeCompany || license.licenseeName}
                        </p>
                        <div className="flex items-center justify-between mt-3">
                          <span
                            className={`text-xs font-medium ${
                              isExpired || isDanger ? 'text-accent-danger' : 'text-accent-warning'
                            }`}
                          >
                            {isExpired
                              ? `已过期 ${Math.abs(license.daysRemaining)} 天`
                              : `剩余 ${license.daysRemaining} 天`}
                          </span>
                          <button className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-hover transition-colors">
                            <RefreshCw className="w-3 h-3" />
                            续约
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold">最近活动</h3>
                <p className="text-sm text-foreground-muted">平台动态更新</p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />
              <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
                {activities.slice(0, 20).map((activity, index) => (
                  <div key={activity.id} className="relative flex gap-3">
                    <div
                      className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-xl border flex-shrink-0 ${activityColorMap[activity.type]}`}
                    >
                      {activityIconMap[activity.type]}
                    </div>
                    <div className="flex-1 pt-1 pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium">{activity.title}</p>
                        <span className="text-xs text-foreground-muted flex-shrink-0">
                          {formatDate(activity.createdAt, 'MM-DD HH:mm')}
                        </span>
                      </div>
                      <p className="text-xs text-foreground-muted mt-1 line-clamp-2">
                        {activity.description}
                      </p>
                      {activity.amount && (
                        <p className="text-xs font-medium text-primary mt-1">
                          {formatCurrency(activity.amount)}
                        </p>
                      )}
                    </div>
                    {index < activities.length - 1 && index < 19 ? null : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
