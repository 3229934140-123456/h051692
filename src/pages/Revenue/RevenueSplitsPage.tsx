import { useMemo, useState } from 'react';
import {
  Receipt,
  Users,
  Copy,
  Check,
  Music2,
  UserCircle,
  Percent,
  Clock,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { formatCurrency, formatDate } from '@/utils';

const colorPalette = [
  '#8B5CF6',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#3B82F6',
  '#EC4899',
  '#06B6D4',
  '#F97316',
];

export default function RevenueSplitsPage() {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const splitRecords = useAppStore((s) => s.splitRecords);

  const stats = useMemo(() => {
    const totalAmount = splitRecords.reduce((sum, r) => sum + r.amount, 0);
    return {
      totalCount: splitRecords.length,
      totalAmount,
    };
  }, [splitRecords]);

  const getColorByIndex = (index: number) =>
    colorPalette[index % colorPalette.length];

  const handleCopy = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">分账记录</h1>
        <p className="text-foreground-muted mt-1">查看所有创作者的版税分账明细</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/15 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500/25 to-indigo-500/25 flex items-center justify-center">
                <Receipt className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">总分账笔数</h3>
                <p className="text-sm text-foreground-muted">所有分账交易</p>
              </div>
            </div>
            <p className="font-display text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {stats.totalCount}
            </p>
          </div>
        </div>

        <div className="glass-card p-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent-gold/15 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/25 to-orange-500/25 flex items-center justify-center">
                <Users className="w-6 h-6 text-accent-gold" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">总分账金额</h3>
                <p className="text-sm text-foreground-muted">已发放给创作者</p>
              </div>
            </div>
            <p className="font-display text-4xl font-bold bg-gradient-gold bg-clip-text text-transparent">
              {formatCurrency(stats.totalAmount)}
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="mb-6">
          <h3 className="section-title">分账流水</h3>
          <p className="section-subtitle">区块链可验证的透明分账记录</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted w-8" />
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  作品
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  创作者
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  分成比例
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-foreground-muted">
                  到账金额
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-foreground-muted">
                  交易哈希
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-foreground-muted">
                  时间
                </th>
              </tr>
            </thead>
            <tbody>
              {splitRecords.map((record, index) => {
                const color = getColorByIndex(index);
                return (
                  <tr
                    key={record.id}
                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${color}25` }}
                        >
                          <Music2 className="w-4 h-4" style={{ color }} />
                        </div>
                        <span className="font-medium text-foreground">
                          {record.workTitle}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-background-tertiary flex items-center justify-center">
                          <UserCircle className="w-4 h-4 text-foreground-muted" />
                        </div>
                        <span className="text-foreground font-medium">
                          {record.creatorName}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Percent className="w-4 h-4 text-foreground-muted" />
                        <span
                          className="font-semibold"
                          style={{ color }}
                        >
                          {record.splitRatio}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span
                        className="font-semibold text-lg"
                        style={{ color }}
                      >
                        {formatCurrency(record.amount)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => record.txHash && handleCopy(record.txHash)}
                        className="flex items-center gap-2 group"
                      >
                        <code className="text-xs font-mono text-foreground-muted bg-background-secondary px-2 py-1 rounded-lg group-hover:text-primary transition-colors max-w-[180px] truncate">
                          {record.txHash?.slice(0, 16)}...
                        </code>
                        {copiedHash === record.txHash ? (
                          <Check className="w-4 h-4 text-accent-success" />
                        ) : (
                          <Copy className="w-4 h-4 text-foreground-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2 text-foreground-muted text-sm">
                        <Clock className="w-4 h-4" />
                        {formatDate(record.settledAt, 'YYYY-MM-DD HH:mm')}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {splitRecords.length === 0 && (
          <div className="text-center py-12 text-foreground-muted">
            暂无分账记录
          </div>
        )}
      </div>
    </div>
  );
}
