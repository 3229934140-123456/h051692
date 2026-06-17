import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  ArrowUpDown,
  Plus,
  Eye,
  PlayCircle,
  DollarSign,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { formatCurrency, formatNumber } from '@/utils';
import { cn } from '@/lib/utils';
import type { WorkStatus } from '@/types';

type StatusFilter = 'all' | WorkStatus;
type SortOption = 'latest' | 'plays' | 'revenue';

const statusFilterOptions: { label: string; value: StatusFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '已登记', value: 'registered' },
  { label: '待审核', value: 'pending' },
];

const sortOptions: { label: string; value: SortOption }[] = [
  { label: '最新', value: 'latest' },
  { label: '播放量', value: 'plays' },
  { label: '收益', value: 'revenue' },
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

export default function WorksPage() {
  const navigate = useNavigate();
  const { works } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('latest');

  const filteredWorks = useMemo(() => {
    let result = works;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(query) ||
          w.album?.toLowerCase().includes(query) ||
          w.genre.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter((w) => w.status === statusFilter);
    }

    const sorted = [...result];
    switch (sortBy) {
      case 'latest':
        sorted.sort((a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime());
        break;
      case 'plays':
        sorted.sort((a, b) => b.totalPlays - a.totalPlays);
        break;
      case 'revenue':
        sorted.sort((a, b) => b.totalRevenue - a.totalRevenue);
        break;
    }
    return sorted;
  }, [works, searchQuery, statusFilter, sortBy]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="section-title">作品管理</h1>
          <p className="section-subtitle">管理您的音乐作品，查看播放与收益数据</p>
        </div>
        <button
          onClick={() => navigate('/works/upload')}
          className="btn-primary"
        >
          <Plus className="w-5 h-5" />
          上传作品
        </button>
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索作品名、专辑、风格..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background-secondary border border-border text-sm text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-foreground-muted" />
            <div className="flex gap-1 p-1 rounded-xl bg-background-secondary border border-border">
              {statusFilterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setStatusFilter(option.value)}
                  className={cn(
                    'px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                    statusFilter === option.value
                      ? 'bg-primary text-white'
                      : 'text-foreground-muted hover:text-foreground hover:bg-white/5'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-foreground-muted" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2.5 rounded-xl bg-background-secondary border border-border text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all duration-200 cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorks.map((work) => (
          <div
            key={work.id}
            className="glass-card-hover group relative overflow-hidden"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={work.coverUrl}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
              <div className="absolute top-3 right-3">
                <span className={cn('badge', statusBadgeMap[work.status])}>
                  {statusLabelMap[work.status]}
                </span>
              </div>
              <div className="absolute top-3 left-3">
                <span className="badge badge-primary">{work.genre}</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/50 backdrop-blur-sm">
                <button
                  onClick={() => navigate(`/works/${work.id}`)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-background font-semibold hover:bg-white/90 transition-all duration-200"
                >
                  <Eye className="w-4 h-4" />
                  查看详情
                </button>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold truncate">{work.title}</h3>
                  {work.album && (
                    <p className="text-sm text-foreground-muted truncate">{work.album}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-1.5 text-sm text-foreground-muted">
                  <PlayCircle className="w-4 h-4 text-primary" />
                  <span>{formatNumber(work.totalPlays)}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-foreground-muted">
                  <DollarSign className="w-4 h-4 text-accent-success" />
                  <span>{formatCurrency(work.totalRevenue)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex -space-x-2">
                  {work.creators.slice(0, 3).map((creator, idx) => (
                    <div
                      key={`${creator.id}-${idx}`}
                      className="w-8 h-8 rounded-full bg-gradient-primary border-2 border-background-secondary flex items-center justify-center text-xs font-bold text-white"
                      title={creator.name}
                    >
                      {creator.avatar ? (
                        <img
                          src={creator.avatar}
                          alt={creator.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        creator.name.charAt(0)
                      )}
                    </div>
                  ))}
                  {work.creators.length > 3 && (
                    <div className="w-8 h-8 rounded-full bg-background-secondary border-2 border-background flex items-center justify-center text-xs font-medium text-foreground-muted">
                      +{work.creators.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredWorks.length === 0 && (
        <div className="glass-card p-16 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-background-secondary flex items-center justify-center">
            <Search className="w-8 h-8 text-foreground-muted" />
          </div>
          <p className="text-foreground-muted">没有找到符合条件的作品</p>
        </div>
      )}
    </div>
  );
}
