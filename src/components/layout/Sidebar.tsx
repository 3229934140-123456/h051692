import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Music4,
  Wallet,
  FileCheck,
  User,
  Music2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubMenuItem {
  label: string;
  path: string;
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  subItems?: SubMenuItem[];
}

const navItems: NavItem[] = [
  {
    label: '仪表盘',
    path: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    label: '作品管理',
    path: '/works',
    icon: <Music4 className="w-5 h-5" />,
    subItems: [
      { label: '作品列表', path: '/works/list' },
      { label: '上传作品', path: '/works/upload' },
    ],
  },
  {
    label: '收益管理',
    path: '/revenue',
    icon: <Wallet className="w-5 h-5" />,
    subItems: [
      { label: '收益总览', path: '/revenue/overview' },
      { label: '平台明细', path: '/revenue/platforms' },
      { label: '分账记录', path: '/revenue/split' },
    ],
  },
  {
    label: '授权管理',
    path: '/licenses',
    icon: <FileCheck className="w-5 h-5" />,
    subItems: [
      { label: '授权列表', path: '/licenses/list' },
      { label: '新建授权', path: '/licenses/create' },
    ],
  },
  {
    label: '创作者中心',
    path: '/creator',
    icon: <User className="w-5 h-5" />,
  },
];

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <aside className="w-64 h-screen flex flex-col bg-glass backdrop-blur-xl border-r border-border">
      <div className="px-6 py-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-primary shadow-glow-primary">
            <Music2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold gradient-text">链音</h1>
            <p className="text-xs text-foreground-muted">ChainSound</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    isActive ? 'nav-item-active' : 'nav-item',
                    'group'
                  )
                }
              >
                <span className={cn(
                  isActive(item.path) ? 'text-primary' : 'text-foreground-muted group-hover:text-primary'
                )}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </NavLink>
              {item.subItems && isActive(item.path) && (
                <ul className="mt-1 ml-8 space-y-1 border-l border-border pl-3">
                  {item.subItems.map((subItem) => (
                    <li key={subItem.path}>
                      <NavLink
                        to={subItem.path}
                        className={({ isActive }) =>
                          cn(
                            'block px-3 py-2 rounded-lg text-sm transition-all duration-200',
                            isActive
                              ? 'text-primary bg-primary/10 font-medium'
                              : 'text-foreground-muted hover:text-foreground hover:bg-white/5'
                          )
                        }
                      >
                        {subItem.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="glass-card p-4 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold">
              音
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">音乐诗人</p>
              <p className="text-xs text-foreground-muted truncate">artist@chainsound.io</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
