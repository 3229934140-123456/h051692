import { useState, useMemo } from 'react';
import {
  Music,
  Headphones,
  Apple,
  Play,
  DollarSign,
  Filter,
  ChevronDown,
  Radio,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { streamingPlatforms } from '@/data';
import { formatCurrency, formatNumber, formatDate } from '@/utils';
import { cn } from '@/lib/utils';

const platformIcons: Record<string, typeof Music> = {
  'platform-1': Music,
  'platform-2': Radio,
  'platform-3': Headphones,
  'platform-4': Apple,
};

export default function RevenuePlatformsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const platformRevenue = useAppStore((s) => s.platformRevenue);
  const settlements = useAppStore((s) => s.settlements);

  const filteredSettlements = useMemo(() => {
    if (selectedPlatform === 'all') return settlements;
    return settlements.filter((s) => s.platformId === selectedPlatform);
  }, [settlements, selectedPlatform]);

  const getPlatformInfo = (platformId: string) => {
    return streamingPlatforms.find((p) => p.id === platformId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">平台收益明细</h1>
        <p className="text-foreground-muted mt-1">查看各流媒体平台的版税结算记录</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {platformRevenue.map((platform) => {
          const Icon = platformIcons[platform.platformId] || Music;
          return (
            <div
              key={platform.platformId}
              className="glass-card p-5 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="absolute -right-10 -top-10 w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: platform.color }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${platform.color}25` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: platform.color }} />
                  </div>
                  <span className="text-2xl">
                    {getPlatformInfo(platform.platformId)?.logo}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-3">
                  {platform.platformName}
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-foreground-muted text-sm">
                      <DollarSign className="w-4 h-4" />
                      <span>总收益</span>
                    </div>
                    <span
                      className="font-semibold"
                      style={{ color: platform.color }}
                    >
                      {formatCurrency(platform.revenue)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-foreground-muted text-sm">
                      <Play className="w-4 h-4" />
                      <span>总播放</span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {formatNumber(platform.playCount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="section-title">结算记录</h3>
            <p className="section-subtitle">
              共 {filteredSettlements.length} 条结算记录
            </p>
          </div>
          <div className="relative">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background-secondary border border-border text-foreground-muted hover:text-foreground hover:border-border-hover transition-all"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">
                {selectedPlatform === 'all'
                  ? '全部平台'
                  : getPlatformInfo(selectedPlatform)?.name}
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 transition-transform',
                  filterOpen && 'rotate-180'
                )}
              />
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 py-2 rounded-xl bg-glass border border-border backdrop-blur-xl shadow-glow-card z-10">
                <button
                  onClick={() => {
                    setSelectedPlatform('all');
                    setFilterOpen(false);
                  }}
                  className={cn(
                    'w-full text-left px-4 py-2 text-sm transition-colors',
                    selectedPlatform === 'all'
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground-muted hover:text-foreground hover:bg-white/5'
                  )}
                >
                  全部平台
                </button>
                {streamingPlatforms.map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => {
                      setSelectedPlatform(platform.id);
                      setFilterOpen(false);
                    }}
                    className={cn(
                      'w-full text-left px-4 py-2 text-sm transition-colors flex items-center gap-2',
                      selectedPlatform === platform.id
                        ? 'text-primary bg-primary/10'
                        : 'text-foreground-muted hover:text-foreground hover:bg-white/5'
                    )}
                  >
                    <span>{platform.logo}</span>
                    {platform.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  平台
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  作品
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  结算周期
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-foreground-muted">
                  播放量
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-foreground-muted">
                  版税金额
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-foreground-muted">
                  到账时间
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredSettlements.map((settlement) => {
                const platform = getPlatformInfo(settlement.platformId);
                const Icon = platformIcons[settlement.platformId] || Music;
                return (
                  <tr
                    key={settlement.id}
                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${platform?.color}25` }}
                        >
                          <Icon
                            className="w-4 h-4"
                            style={{ color: platform?.color }}
                          />
                        </div>
                        <span className="font-medium text-foreground">
                          {platform?.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-foreground font-medium">
                      {settlement.workTitle}
                    </td>
                    <td className="py-4 px-4 text-foreground-muted">
                      {settlement.period}
                    </td>
                    <td className="py-4 px-4 text-right text-foreground font-medium">
                      {formatNumber(settlement.playCount)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span
                        className="font-semibold"
                        style={{ color: platform?.color }}
                      >
                        {formatCurrency(settlement.revenue)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-foreground-muted">
                      {formatDate(settlement.settledAt, 'YYYY-MM-DD')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredSettlements.length === 0 && (
          <div className="text-center py-12 text-foreground-muted">
            暂无该平台的结算记录
          </div>
        )}
      </div>
    </div>
  );
}
