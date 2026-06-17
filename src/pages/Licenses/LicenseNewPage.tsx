import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Music2,
  User,
  Building2,
  Tag,
  DollarSign,
  Calendar,
  ShieldCheck,
  Film,
  Megaphone,
  Gamepad2,
  MoreHorizontal,
  Check,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { generateId, formatDate, calculateDaysRemaining, getLicenseStatus } from '@/utils';
import { cn } from '@/lib/utils';
import type { LicenseType } from '@/types';

const licenseTypes: { key: LicenseType; label: string; icon: typeof ShieldCheck }[] = [
  { key: 'commercial', label: '商用', icon: Building2 },
  { key: 'film', label: '影视', icon: Film },
  { key: 'advertisement', label: '广告', icon: Megaphone },
  { key: 'game', label: '游戏', icon: Gamepad2 },
  { key: 'other', label: '其他', icon: MoreHorizontal },
];

const typeNames: Record<LicenseType, string> = {
  commercial: '商业使用',
  film: '影视配乐',
  advertisement: '广告授权',
  game: '游戏配乐',
  other: '其他授权',
};

export default function LicenseNewPage() {
  const navigate = useNavigate();
  const works = useAppStore((s) => s.works);
  const addLicense = useAppStore((s) => s.addLicense);

  const [form, setForm] = useState({
    workId: '',
    licenseeName: '',
    licenseeCompany: '',
    type: 'commercial' as LicenseType,
    fee: '',
    startDate: formatDate(new Date().toISOString(), 'YYYY-MM-DD'),
    endDate: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.workId || !form.licenseeName || !form.fee || !form.startDate || !form.endDate) {
      return;
    }

    setSubmitting(true);
    const selectedWork = works.find((w) => w.id === form.workId);
    const daysRemaining = calculateDaysRemaining(form.endDate);
    const status = getLicenseStatus(daysRemaining);

    const newLicense = {
      id: generateId(),
      workId: form.workId,
      workTitle: selectedWork?.title || '',
      workCoverUrl: selectedWork?.coverUrl || '',
      licenseeName: form.licenseeName,
      licenseeCompany: form.licenseeCompany || undefined,
      type: form.type,
      typeName: typeNames[form.type],
      fee: Number(form.fee),
      startDate: form.startDate,
      endDate: form.endDate,
      daysRemaining,
      status,
      createdAt: new Date().toISOString(),
    };

    addLicense(newLicense);
    setTimeout(() => {
      navigate('/licenses');
    }, 500);
  };

  const isFormValid =
    form.workId && form.licenseeName && form.fee && form.startDate && form.endDate;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/licenses')}
          className="w-10 h-10 rounded-xl bg-glass border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/40 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">新建授权</h1>
          <p className="text-foreground-muted mt-1">创建新的作品版权授权合同</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-6">
            <div>
              <label className="label-base">
                <Music2 className="w-4 h-4 inline mr-2" />
                选择作品 <span className="text-accent-danger">*</span>
              </label>
              <select
                value={form.workId}
                onChange={(e) => handleChange('workId', e.target.value)}
                className="input-base appearance-none cursor-pointer"
              >
                <option value="">请选择要授权的作品</option>
                {works.map((work) => (
                  <option key={work.id} value={work.id}>
                    {work.title} ({work.album || '单曲'})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="label-base">
                  <User className="w-4 h-4 inline mr-2" />
                  被授权方姓名 <span className="text-accent-danger">*</span>
                </label>
                <input
                  type="text"
                  value={form.licenseeName}
                  onChange={(e) => handleChange('licenseeName', e.target.value)}
                  placeholder="请输入被授权方姓名"
                  className="input-base"
                />
              </div>
              <div>
                <label className="label-base">
                  <Building2 className="w-4 h-4 inline mr-2" />
                  公司名称
                </label>
                <input
                  type="text"
                  value={form.licenseeCompany}
                  onChange={(e) => handleChange('licenseeCompany', e.target.value)}
                  placeholder="请输入公司名称（可选）"
                  className="input-base"
                />
              </div>
            </div>

            <div>
              <label className="label-base">
                <Tag className="w-4 h-4 inline mr-2" />
                授权类型 <span className="text-accent-danger">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {licenseTypes.map((lt) => {
                  const Icon = lt.icon;
                  const isActive = form.type === lt.key;
                  return (
                    <button
                      key={lt.key}
                      type="button"
                      onClick={() => handleChange('type', lt.key)}
                      className={cn(
                        'flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all duration-200',
                        isActive
                          ? 'bg-gradient-gold/10 border-accent-gold/50 shadow-glow-gold'
                          : 'bg-background-secondary border-border hover:border-border-hover'
                      )}
                    >
                      <Icon
                        className={cn(
                          'w-6 h-6',
                          isActive ? 'text-accent-gold' : 'text-foreground-muted'
                        )}
                      />
                      <span
                        className={cn(
                          'text-sm font-medium',
                          isActive ? 'text-accent-gold' : 'text-foreground'
                        )}
                      >
                        {lt.label}
                      </span>
                      {isActive && <Check className="w-4 h-4 text-accent-gold" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="label-base">
                <DollarSign className="w-4 h-4 inline mr-2" />
                授权费用（元） <span className="text-accent-danger">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted">
                  ¥
                </span>
                <input
                  type="number"
                  value={form.fee}
                  onChange={(e) => handleChange('fee', e.target.value)}
                  placeholder="请输入授权费用"
                  className="input-base pl-8"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="label-base">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  开始日期 <span className="text-accent-danger">*</span>
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => handleChange('startDate', e.target.value)}
                  className="input-base"
                />
              </div>
              <div>
                <label className="label-base">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  结束日期 <span className="text-accent-danger">*</span>
                </label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => handleChange('endDate', e.target.value)}
                  className="input-base"
                  min={form.startDate}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4">
            <button
              onClick={() => navigate('/licenses')}
              className="btn-secondary"
            >
              取消
            </button>
            <button
              onClick={handleSubmit}
              disabled={!isFormValid || submitting}
              className={cn(
                'btn-gold',
                (!isFormValid || submitting) && 'opacity-50 cursor-not-allowed active:scale-100'
              )}
            >
              {submitting ? '创建中...' : '创建授权'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-0">
            <h3 className="font-display text-lg font-bold text-foreground mb-4">授权预览</h3>
            <div className="space-y-4">
              {form.workId && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-background-secondary border border-border">
                  <img
                    src={works.find((w) => w.id === form.workId)?.coverUrl}
                    alt=""
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      {works.find((w) => w.id === form.workId)?.title}
                    </p>
                    <p className="text-xs text-foreground-muted">
                      {works.find((w) => w.id === form.workId)?.album || '单曲'}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground-muted">被授权方</span>
                  <span className="text-foreground font-medium">
                    {form.licenseeName || '—'}
                  </span>
                </div>
                {form.licenseeCompany && (
                  <div className="flex justify-between">
                    <span className="text-foreground-muted">公司</span>
                    <span className="text-foreground font-medium">
                      {form.licenseeCompany}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-foreground-muted">授权类型</span>
                  <span className="text-foreground font-medium">
                    {typeNames[form.type]}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground-muted">有效期</span>
                  <span className="text-foreground font-medium">
                    {form.startDate || '—'} ~ {form.endDate || '—'}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-foreground-muted mb-1">授权费用</p>
                <p className="font-display text-3xl font-bold bg-gradient-gold bg-clip-text text-transparent">
                  {form.fee ? `¥${Number(form.fee).toLocaleString()}` : '¥0'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
