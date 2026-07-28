import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  FileText,
  BarChart3,
  Layers,
  History,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import ResumeToasterLogo from "./ResumeToasterLogo";

const NAV = [
  { to: "/dashboard", icon: LayoutGrid, label: "Dashboard" },
  { to: "/resumes", icon: FileText, label: "Resumes" },
  { to: "/insights", icon: BarChart3, label: "Insights" },
  { to: "/versions", icon: Layers, label: "Versions" },
  { to: "/history", icon: History, label: "History" },
];

function SidebarItem({ to, icon: Icon, avatar, label, onClick }) {
  const inner = (isActive) => (
    <div
      className={cn(
        "flex items-center h-11 w-[200px] rounded-2xl transition-all duration-200 shrink-0",
        isActive
          ? "bg-[var(--accent-soft)] text-[var(--accent-strong)] font-semibold shadow-sm"
          : "text-[var(--ink-muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
      )}
    >
      <div className="h-11 w-10 flex items-center justify-center shrink-0">
        {Icon && <Icon size={19} />}
        {avatar}
      </div>
      <span className="font-display text-sm whitespace-nowrap opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 ease-out group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 ml-1">
        {label}
      </span>
    </div>
  );

  if (to) {
    return (
      <NavLink to={to} title={label} className="block shrink-0 w-full">
        {({ isActive }) => inner(isActive)}
      </NavLink>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} title={label} className="block shrink-0 w-full text-left">
        {inner(false)}
      </button>
    );
  }

  return inner(false);
}

export function Sidebar() {
  const { user, logout } = useAuth();
  const displayName = user?.name || "Account";
  const displayEmail = user?.email || "";

  return (
    <aside
      className={cn(
        "group/sidebar hidden md:flex shrink-0 h-[calc(100vh-32px)] sticky top-4 ml-4",
        "flex-col justify-between py-5 px-3 rounded-3xl",
        "bg-[var(--surface)] border border-[var(--border)] shadow-card overflow-hidden",
        "w-[88px] hover:w-[248px]",
        "transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
      )}
    >
      {/* Top Logo + Main Navigation */}
      <div className="flex flex-col gap-6 w-full">
        {/* Brand Logo Row */}
        <div className="flex items-center h-11 w-[200px] shrink-0">
          <div className="h-11 w-10 flex items-center justify-center shrink-0">
            <ResumeToasterLogo size={24} />
          </div>
          <span className="font-display text-base font-semibold text-[var(--ink)] whitespace-nowrap opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 ease-out group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 ml-1">
            ResumeToaster
          </span>
        </div>

        {/* Nav Items */}
        <nav className="flex flex-col gap-1.5 w-full">
          {NAV.map((item) => (
            <SidebarItem key={item.to} {...item} />
          ))}
        </nav>
      </div>

      {/* Bottom Actions + Profile */}
      <div className="flex flex-col gap-1.5 w-full">
        <SidebarItem icon={Settings} label="Settings" to="/settings" />
        <SidebarItem icon={LogOut} label="Log out" onClick={logout} />

        {/* User Profile Avatar Row */}
        <div className="flex items-center h-11 w-[200px] shrink-0">
          <div className="h-11 w-10 flex items-center justify-center shrink-0">
            <div className="h-9 w-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] font-semibold flex items-center justify-center text-sm ring-2 ring-[var(--surface)]">
              {user?.name?.[0]?.toUpperCase() || "R"}
            </div>
          </div>
          <div className="min-w-0 flex-1 opacity-0 -translate-x-1 transition-[opacity,transform] duration-200 ease-out group-hover/sidebar:opacity-100 group-hover/sidebar:translate-x-0 ml-1">
            <div className="text-sm font-semibold text-[var(--ink)] truncate">
              {displayName}
            </div>
            {displayEmail && (
              <div className="text-[11px] text-[var(--ink-muted)] truncate">
                {displayEmail}
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
