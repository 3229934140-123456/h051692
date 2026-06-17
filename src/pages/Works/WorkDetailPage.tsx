import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  PlayCircle,
  DollarSign,
  Copy,
  QrCode,
  Download,
  FileText,
  TrendingUp,
  Users,
  Wallet,
  Check,
  Music2,
  Disc3,
  CalendarDays,
  Award,
  Hash,
  ShieldCheck,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useAppStore } from '@/store';
import { streamingPlatforms } from '@/data';
import { formatCurrency, formatNumber, formatDate } from '@/utils';
import { cn } from '@/lib/utils';
import type { WorkStatus } from '@/types';

type TabKey = 'certificate' | 'revenue' | 'creators';

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'certificate', label: '版权证书', icon: <Award className="w-4 h-4" /> },
  { key: 'revenue', label: '收益明细', icon: <TrendingUp className="w-4 h-4" /> },
  { key: 'creators', label: '创作者信息', icon: <Users className="w-4 h-4" /> },
];

const statusBadgeMap: Record<WorkStatus, string> = {
  registered: 'badge-success',
  pending: 'badge-warning',
  rejected: 'badge-danger',
};

const statusLabelMap: Record<WorkStatus, string> = {
  registered: '已登记',
  pending: '待审核',
  rejected: '已拒绝',
};

export default function WorkDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { works, settlements, splitRecords } = useAppStore();

  const [activeTab, setActiveTab] = useState<TabKey>('certificate');
  const [copied, setCopied] = useState(false);

  const work = works.find((w) => w.id === id);

  const workSettlements = useMemo(() => {
    if (!work) return [];
    return settlements.filter((s) => s.workId === work.id);
  }, [settlements, work]);

  const workSplitRecords = useMemo(() => {
    if (!work) return [];
    return splitRecords.filter((s) => s.workId === work.id);
  }, [splitRecords, work]);

  const platformRevenueData = useMemo(() => {
    if (!work) return [];
    const platformMap = new Map<string, { platformId: string; platformName: string; color: string; revenue: number; playCount: number }>();

    workSettlements.forEach((s) => {
      const platform = streamingPlatforms.find((p) => p.id === s.platformId);
      if (!platform) return;
      const existing = platformMap.get(s.platformId);
      if (existing) {
        existing.revenue += s.revenue;
        existing.playCount += s.playCount;
      } else {
        platformMap.set(s.platformId, {
          platformId: s.platformId,
          platformName: platform.name,
          color: platform.color,
          revenue: s.revenue,
          playCount: s.playCount,
        });
      }
    });

    return Array.from(platformMap.values());
  }, [workSettlements, streamingPlatforms, work]);

  const handleCopyHash = async () => {
    if (!work) return;
    try {
      await navigator.clipboard.writeText(work.copyrightHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy');
    }
  };

  if (!work) {
    return (
      <div className="glass-card p-16 text-center">
        <FileText className="w-16 h-16 mx-auto mb-4 text-foreground-muted" />
        <h2 className="text-xl font-semibold mb-2">作品未找到</h2>
        <p className="text-foreground-muted mb-6">您访问的作品不存在或已被删除</p>
        <button onClick={() => navigate('/works/list')} className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          返回作品列表
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <button
        onClick={() => navigate('/works/list')}
        className="inline-flex items-center gap-2 text-foreground-muted hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回作品列表
      </button>

      <div className="glass-card overflow-hidden">
        <div className="relative h-64 md:h-80">
          <img
            src={work.coverUrl}
            alt={work.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className={cn('badge', statusBadgeMap[work.status])}>
                    {statusLabelMap[work.status]}
                  </span>
                  <span className="badge badge-primary">
                    <Music2 className="w-3 h-3" />
                    {work.genre}
                  </span>
                  {work.album && (
                    <span className="badge bg-background-secondary text-foreground-muted border border-border">
                      <Disc3 className="w-3 h-3" />
                      {work.album}
                    </span>
                  )}
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {work.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-foreground-muted">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="w-4 h-4" />
                    发行时间：{formatDate(work.releaseDate)}
                  </span>
                  {work.isrc && (
                    <span className="flex items-center gap-1.5">
                      <Hash className="w-4 h-4" />
                      ISRC：{work.isrc}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5 text-sm text-foreground-muted mb-1">
                    <PlayCircle className="w-4 h-4 text-primary" />
                    总播放量
                  </div>
                  <p className="font-display text-2xl font-bold gradient-text">
                    {formatNumber(work.totalPlays)}
                  </p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5 text-sm text-foreground-muted mb-1">
                    <DollarSign className="w-4 h-4 text-accent-success" />
                    总收益
                  </div>
                  <p className="font-display text-2xl font-bold text-accent-success">
                    {formatCurrency(work.totalRevenue)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-1">
        <div className="flex gap-1 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200',
                activeTab === tab.key
                  ? 'bg-primary text-white shadow-glow-primary'
                  : 'text-foreground-muted hover:text-foreground hover:bg-white/5'
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'certificate' && (
        <div className="glass-card p-8 md:p-12">
          <div
            className="relative mx-auto max-w-3xl p-10 md:p-14 rounded-2xl overflow-hidden"
            style={{
              background: `
                linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.02) 100%),
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  rgba(245, 158, 11, 0.015) 10px,
                  rgba(245, 158, 11, 0.015) 20px
                )
              `,
              border: '2px solid transparent',
              backgroundClip: 'padding-box',
              boxShadow: '0 0 40px rgba(245, 158, 11, 0.1), inset 0 0 60px rgba(245, 158, 11, 0.03)',
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                border: '2px solid rgba(245, 158, 11, 0.4)',
                boxShadow: 'inset 0 0 0 4px rgba(245, 158, 11, 0.08), inset 0 0 0 6px rgba(245, 158, 11, 0.04)',
              }}
            />
            <div className="absolute inset-0 certificate-hologram pointer-events-none" />

            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-accent-gold/60" />
            <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-accent-gold/60" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-accent-gold/60" />
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-accent-gold/60" />

            <div className="relative text-center mb-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-gold mb-4 shadow-glow-gold">
                <ShieldCheck className="w-10 h-10 text-background" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold gradient-text-gold mb-2">
                音乐作品版权登记证书
              </h2>
              <p className="text-foreground-muted">MUSIC COPYRIGHT REGISTRATION CERTIFICATE</p>
            </div>

            <div className="relative space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-background-secondary/50 border border-border">
                  <p className="text-xs text-foreground-muted mb-1">证书编号</p>
                  <p className="font-display text-lg font-semibold text-foreground">{work.certificateNo}</p>
                </div>
                <div className="p-4 rounded-xl bg-background-secondary/50 border border-border">
                  <p className="text-xs text-foreground-muted mb-1">登记时间</p>
                  <p className="font-display text-lg font-semibold text-foreground">
                    {formatDate(work.registeredAt)}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background-secondary/50 border border-border">
                <p className="text-xs text-foreground-muted mb-1">作品名称</p>
                <p className="font-display text-xl font-semibold gradient-text">{work.title}</p>
                {work.album && (
                  <p className="text-sm text-foreground-muted mt-1">所属专辑：{work.album}</p>
                )}
              </div>

              <div>
                <p className="text-sm text-foreground-muted mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  创作者名单
                </p>
                <div className="overflow-hidden rounded-xl border border-border">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-background-secondary/50">
                        <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">角色</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">姓名</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-foreground-muted">分成比例</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {work.creators.map((creator, idx) => (
                        <tr key={`${creator.id}-${idx}`} className="hover:bg-white/5 transition-colors">
                          <td className="px-4 py-3">
                            <span className="badge badge-primary">{creator.roleName}</span>
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground">{creator.name}</td>
                          <td className="px-4 py-3 text-right font-display font-semibold text-accent-gold">
                            {creator.splitRatio}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-background-secondary/50 border border-border">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-foreground-muted mb-1 flex items-center gap-1.5">
                      <QrCode className="w-3.5 h-3.5" />
                      区块链存证哈希
                    </p>
                    <p className="font-mono text-sm text-foreground break-all">{work.copyrightHash}</p>
                  </div>
                  <button
                    onClick={handleCopyHash}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex-shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        复制
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="text-center pt-4">
                <button className="btn-gold">
                  <Download className="w-5 h-5" />
                  下载证书PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-lg font-semibold">各平台收益</h3>
                <p className="text-sm text-foreground-muted">该作品在各流媒体平台的收益分布</p>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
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
                  <Bar dataKey="revenue" radius={[8, 8, 0, 0]}>
                    {platformRevenueData.map((entry, index) => (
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
                <h3 className="font-display text-lg font-semibold">平台结算记录</h3>
                <p className="text-sm text-foreground-muted">各平台的月度结算明细</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">平台</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">结算周期</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-foreground-muted">播放量</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-foreground-muted">结算金额</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">结算时间</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {workSettlements.map((settlement) => {
                    const platform = streamingPlatforms.find((p) => p.id === settlement.platformId);
                    return (
                      <tr key={settlement.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{platform?.logo}</span>
                            <span className="font-medium text-foreground">{platform?.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-foreground-muted">{settlement.period}</td>
                        <td className="px-4 py-4 text-right font-medium text-foreground">
                          {formatNumber(settlement.playCount)}
                        </td>
                        <td className="px-4 py-4 text-right font-display font-semibold text-accent-success">
                          {formatCurrency(settlement.revenue)}
                        </td>
                        <td className="px-4 py-4 text-foreground-muted">
                          {formatDate(settlement.settledAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-lg font-semibold">分账流水</h3>
                <p className="text-sm text-foreground-muted">各创作者的收益分账记录</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">创作者</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-foreground-muted">分成比例</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-foreground-muted">分账金额</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">交易哈希</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-foreground-muted">分账时间</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {workSplitRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-medium text-foreground">{record.creatorName}</td>
                      <td className="px-4 py-4 text-right">
                        <span className="badge badge-primary">{record.splitRatio}%</span>
                      </td>
                      <td className="px-4 py-4 text-right font-display font-semibold text-accent-success">
                        {formatCurrency(record.amount)}
                      </td>
                      <td className="px-4 py-4">
                        <code className="font-mono text-xs text-foreground-muted truncate max-w-[200px] inline-block align-middle">
                          {record.txHash}
                        </code>
                      </td>
                      <td className="px-4 py-4 text-foreground-muted">
                        {formatDate(record.settledAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'creators' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {work.creators.map((creator, idx) => (
            <div key={`${creator.id}-${idx}`} className="glass-card p-6">
              <div className="flex items-center gap-4 mb-5">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary p-0.5">
                    <div className="w-full h-full rounded-full bg-background-secondary overflow-hidden">
                      {creator.avatar ? (
                        <img
                          src={creator.avatar}
                          alt={creator.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-foreground">
                          {creator.name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1">
                    <span className="badge badge-primary text-[10px] px-2 py-0.5">
                      {creator.roleName}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-semibold text-foreground truncate">
                    {creator.name}
                  </h3>
                  <p className="text-sm text-foreground-muted mt-0.5">{creator.roleName}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-background-secondary border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-foreground-muted">分成比例</span>
                    <span className="font-display text-lg font-bold gradient-text-gold">
                      {creator.splitRatio}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-background overflow-hidden">
                    <div
                      className="h-full bg-gradient-gold rounded-full transition-all duration-500"
                      style={{ width: `${creator.splitRatio}%` }}
                    />
                  </div>
                </div>

                {creator.walletAddress && (
                  <div className="p-4 rounded-xl bg-background-secondary border border-border">
                    <div className="flex items-center gap-2 text-xs text-foreground-muted mb-1.5">
                      <Wallet className="w-3.5 h-3.5" />
                      钱包地址
                    </div>
                    <code className="font-mono text-xs text-foreground break-all">
                      {creator.walletAddress}
                    </code>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
