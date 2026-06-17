import { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  AtSign,
  Info,
  CreditCard,
  Shield,
  Save,
  Edit3,
  MessageCircle,
  Instagram,
  Music2,
  CheckCircle,
  Building2,
  Smartphone,
  Globe,
  Lock,
  Smartphone as SmartphoneIcon,
  Monitor,
  ChevronRight,
  AlertCircle,
  Share2,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';

type TabKey = 'account' | 'payout' | 'security';

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'account', label: '账户信息', icon: <User className="w-4 h-4" /> },
  { key: 'payout', label: '收款账户', icon: <CreditCard className="w-4 h-4" /> },
  { key: 'security', label: '安全设置', icon: <Shield className="w-4 h-4" /> },
];

const socialIconMap = {
  weibo: <Share2 className="w-5 h-5" />,
  wechat: <MessageCircle className="w-5 h-5" />,
  instagram: <Instagram className="w-5 h-5" />,
  tiktok: <Music2 className="w-5 h-5" />,
};

const payoutTypeMap = {
  bank: { label: '银行卡', icon: <Building2 className="w-6 h-6" />, color: 'text-blue-400' },
  alipay: { label: '支付宝', icon: <Smartphone className="w-6 h-6" />, color: 'text-cyan-400' },
  paypal: { label: 'PayPal', icon: <Globe className="w-6 h-6" />, color: 'text-indigo-400' },
};

export default function ProfilePage() {
  const { userProfile } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabKey>('account');

  const [formData, setFormData] = useState({
    name: userProfile.name,
    artistName: userProfile.artistName,
    email: userProfile.email,
    phone: userProfile.phone || '',
    bio: userProfile.bio || '',
  });

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const payoutInfo = payoutTypeMap[userProfile.payoutMethod.type];

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="section-title">创作者中心</h1>
        <p className="section-subtitle">管理您的个人资料、收款账户和安全设置</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-0">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <div className="w-28 h-28 rounded-full bg-gradient-primary p-1 animate-glow">
                  <div className="w-full h-full rounded-full bg-background-secondary overflow-hidden">
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {userProfile.verified && (
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent-success flex items-center justify-center border-4 border-background">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <h2 className="font-display text-2xl font-bold text-foreground mb-1">
                {userProfile.artistName}
              </h2>
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="text-sm text-foreground-muted">{userProfile.name}</span>
                {userProfile.verified && (
                  <span className="badge badge-success">
                    <CheckCircle className="w-3 h-3" />
                    已实名
                  </span>
                )}
              </div>

              {userProfile.bio && (
                <p className="text-sm text-foreground-muted leading-relaxed mb-5">
                  {userProfile.bio}
                </p>
              )}

              <div className="flex items-center justify-center gap-3 mb-5">
                {Object.entries(userProfile.socialLinks).map(([key, url]) => {
                  if (!url) return null;
                  const icon = socialIconMap[key as keyof typeof socialIconMap];
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-background-secondary border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/40 transition-all duration-200"
                    >
                      {icon}
                    </a>
                  );
                })}
              </div>

              <div className="divider" />

              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-foreground-muted flex-shrink-0" />
                  <span className="text-foreground-muted truncate">{userProfile.email}</span>
                </div>
                {userProfile.phone && (
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-foreground-muted flex-shrink-0" />
                    <span className="text-foreground-muted">{userProfile.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-1">
            <div className="flex flex-wrap gap-1 p-1">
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

          {activeTab === 'account' && (
            <div className="glass-card p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-display text-lg font-semibold">基本信息</h3>
                  <p className="text-sm text-foreground-muted">修改您的个人资料信息</p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="label-base">
                      <User className="w-3.5 h-3.5 inline mr-1.5" />
                      真实姓名
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="input-base"
                      placeholder="请输入真实姓名"
                    />
                  </div>
                  <div>
                    <label className="label-base">
                      <AtSign className="w-3.5 h-3.5 inline mr-1.5" />
                      艺名
                    </label>
                    <input
                      type="text"
                      value={formData.artistName}
                      onChange={(e) => handleInputChange('artistName', e.target.value)}
                      className="input-base"
                      placeholder="请输入艺名"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="label-base">
                      <Mail className="w-3.5 h-3.5 inline mr-1.5" />
                      邮箱
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="input-base"
                      placeholder="请输入邮箱地址"
                    />
                  </div>
                  <div>
                    <label className="label-base">
                      <Phone className="w-3.5 h-3.5 inline mr-1.5" />
                      手机号
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="input-base"
                      placeholder="请输入手机号"
                    />
                  </div>
                </div>

                <div>
                  <label className="label-base">
                    <Info className="w-3.5 h-3.5 inline mr-1.5" />
                    个人简介
                  </label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={4}
                    className="input-base resize-none"
                    placeholder="介绍一下自己吧..."
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button className="btn-primary">
                    <Save className="w-4 h-4" />
                    保存修改
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payout' && (
            <div className="space-y-6">
              <div className="glass-card p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold">当前收款方式</h3>
                    <p className="text-sm text-foreground-muted">您的收益将发放至以下账户</p>
                  </div>
                  <button className="btn-secondary text-sm px-4 py-2">
                    <Edit3 className="w-4 h-4" />
                    修改
                  </button>
                </div>

                <div className="p-6 rounded-2xl bg-background-secondary border border-border">
                  <div className="flex items-center gap-4">
                    <div className={cn('w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center', payoutInfo.color)}>
                      {payoutInfo.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-foreground">{payoutInfo.label}</p>
                        {userProfile.payoutMethod.bankName && (
                          <span className="badge badge-primary">
                            {userProfile.payoutMethod.bankName}
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-foreground-muted">
                        {userProfile.payoutMethod.account}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 md:p-8">
                <div className="mb-6">
                  <h3 className="font-display text-lg font-semibold">支持的收款方式</h3>
                  <p className="text-sm text-foreground-muted">选择适合您的收款方式</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(payoutTypeMap).map(([key, info]) => {
                    const isActive = userProfile.payoutMethod.type === key;
                    return (
                      <div
                        key={key}
                        className={cn(
                          'relative p-5 rounded-2xl border cursor-pointer transition-all duration-200',
                          isActive
                            ? 'bg-primary/10 border-primary/50'
                            : 'bg-background-secondary border-border hover:border-border-hover'
                        )}
                      >
                        {isActive && (
                          <div className="absolute top-3 right-3">
                            <CheckCircle className="w-5 h-5 text-primary" />
                          </div>
                        )}
                        <div className={cn('w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center mb-4', info.color)}>
                          {info.icon}
                        </div>
                        <h4 className="font-semibold text-foreground mb-1">{info.label}</h4>
                        <p className="text-xs text-foreground-muted">
                          {key === 'bank' && '支持国内各大银行储蓄卡'}
                          {key === 'alipay' && '快捷到账，实时可用'}
                          {key === 'paypal' && '支持国际收款'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="glass-card p-6 md:p-8">
              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold">安全设置</h3>
                <p className="text-sm text-foreground-muted">保护您的账户安全</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-5 rounded-2xl bg-background-secondary border border-border hover:border-border-hover transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">修改密码</h4>
                      <p className="text-sm text-foreground-muted">定期更换密码以保护账户安全</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                    修改
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-5 rounded-2xl bg-background-secondary border border-border hover:border-border-hover transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-success/10 text-accent-success flex items-center justify-center">
                      <SmartphoneIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground">两步验证</h4>
                        <span className="badge badge-success">
                          <CheckCircle className="w-3 h-3" />
                          已开启
                        </span>
                      </div>
                      <p className="text-sm text-foreground-muted">登录时需要手机验证码，增强账户安全性</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                    管理
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-5 rounded-2xl bg-background-secondary border border-border hover:border-border-hover transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-warning/10 text-accent-warning flex items-center justify-center">
                      <Monitor className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">登录设备管理</h4>
                      <p className="text-sm text-foreground-muted">查看和管理您的登录设备，移除异常设备</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover transition-colors">
                    查看
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-accent-danger/10 border border-accent-danger/30">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-accent-danger flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-accent-danger mb-1">账户安全提醒</p>
                      <p className="text-sm text-foreground-muted">
                        请妥善保管您的账户密码，不要向他人透露验证码。如发现异常登录，请立即修改密码并联系客服。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
