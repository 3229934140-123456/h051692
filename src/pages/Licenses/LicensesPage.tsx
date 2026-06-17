import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Eye,
  RefreshCw,
  Building2,
  CalendarDays,
  ShieldCheck,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { formatCurrency, formatDate } from '@/utils';
import { cn } from '@/lib/utils';
import type { LicenseStatus } from '@/types';

const statusConfig: Record<LicenseStatus, { label: string; className: string }> = {
  active: { label: '生效中', className: 'badge-success' },
  expiring: { label: '即将到期', className: 'badge-warning' },
  expired: { label: '已过期', className: 'badge bg-foreground-subtle/15 text-foreground-muted border border-foreground-subtle/30' },
  pending: { label: '待审核', className: 'badge-primary' },
};

const typeMap: Record<string, { label: string; icon: typeof ShieldCheck }> = {
  commercial: { label: '商用', icon: Building2 },
  film: { label: '影视', icon: ShieldCheck },
  advertisement: { label: '广告', icon: ShieldCheck },
  game: { label: '游戏', icon: ShieldCheck },
  other: { label: '其他', icon: ShieldCheck },
};

type FilterStatus = 'all' | LicenseStatus;

const filters: { key: FilterStatus; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '生效中' },
  { key: 'expiring', label: '即将到期' },
  { key: 'expired', label: '已过期' },
];

export default function LicensesPage() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const licenses = useAppStore((s) => s.licenses);

  const filteredLicenses = useMemo(() => {
    return licenses.filter((license) => {
      const matchStatus = statusFilter === 'all' || license.status === statusFilter;
      const matchSearch =
        searchQuery === '' ||
        license.workTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        license.licenseeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (license.licenseeCompany || '').toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [licenses, statusFilter, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">授权管理</h1>
          <p className="text-foreground-muted mt-1">管理您的作品版权授权</p>
        </div>
        <button
          onClick={() => navigate('/licenses/new')}
          className="btn-gold"
        >
          <Plus className="w-5 h-5" />
          新建授权
        </button>
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-background-secondary">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setStatusFilter(filter.key)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  statusFilter === filter.key
                    ? 'bg-gradient-gold text-background shadow-glow-gold'
                    : 'text-foreground-muted hover:text-foreground'
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" />
            <input
              type="text"
              placeholder="搜索作品、被授权方..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background-secondary border border-border text-sm text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>
      </div>

      {filteredLicenses.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredLicenses.map((license) => {
            const statusInfo = statusConfig[license.status];
            const TypeIcon = typeMap[license.type]?.icon || ShieldCheck;
            return (
              <div
                key={license.id}
                className="glass-card overflow-hidden group hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={cn(
                    'h-1.5',
                    license.status === 'active' && 'bg-accent-success',
                    license.status === 'expiring' && 'bg-accent-warning',
                    license.status === 'expired' && 'bg-foreground-subtle'
                  )}
                />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <span className={cn('badge', statusInfo.className)}>
                      {statusInfo.label}
                    </span>
                    <div
                      className={cn(
                        'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold',
                        license.status === 'expiring'
                          ? 'bg-accent-danger/15 text-accent-danger border border-accent-danger/30'
                          : license.status === 'expired'
                          ? 'bg-foreground-subtle/10 text-foreground-muted'
                          : 'bg-primary/10 text-primary'
                      )}
                    >
                      <CalendarDays className="w-3 h-3" />
                      {license.daysRemaining > 0
                        ? `剩余 ${license.daysRemaining} 天`
                        : `已过期 ${Math.abs(license.daysRemaining)} 天`}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
                    <img
                      src={license.workCoverUrl}
                      alt={license.workTitle}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">
                        {license.workTitle}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Building2 className="w-4 h-4 text-foreground-muted" />
                        <span className="text-sm text-foreground-muted truncate">
                          {license.licenseeCompany || license.licenseeName}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <TypeIcon className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground-muted">授权类型</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-foreground">
                        {license.typeName}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground-muted">有效期</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-foreground">
                        {formatDate(license.startDate, 'MM-DD')} ~ {formatDate(license.endDate, 'MM-DD')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between mb-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-foreground-muted mb-1">授权费用</p>
                      <p className="font-display text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                        {formatCurrency(license.fee)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-foreground-muted bg-background-secondary border border-border hover:text-primary hover:border-primary/40 transition-all">
                        <Eye className="w-4 h-4" />
                        详情
                      </button>
                      {license.status === 'expiring' && (
                        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-background bg-gradient-gold shadow-glow-gold hover:brightness-110 active:scale-95 transition-all">
                          <RefreshCw className="w-4 h-4" />
                          续约
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <ShieldCheck className="w-16 h-16 text-foreground-muted mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-foreground mb-2">暂无授权记录</h3>
          <p className="text-foreground-muted mb-6">
            {searchQuery || statusFilter !== 'all'
              ? '没有找到匹配的授权，请调整筛选条件'
              : '点击右上角"新建授权"开始您的第一笔授权'}
          </p>
          {!searchQuery && statusFilter === 'all' && (
            <button
              onClick={() => navigate('/licenses/new')}
              className="btn-gold"
            >
              <Plus className="w-5 h-5" />
              新建授权
            </button>
          )}
        </div>
      )}
    </div>
  );
}
