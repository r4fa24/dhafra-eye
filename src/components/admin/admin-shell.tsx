import { Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BarChart3, FilePenLine, LogOut, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { LanguageSwitcher, t, useLang } from "../dhafra/i18n";
import { adminSignOut } from "@/lib/admin.functions";
import logo from "../../assets/dhafra-eye-complete-logo.png";

export function AdminShell({ name, children }: { name: string; children: ReactNode }) {
  useLang();
  const signOut = useServerFn(adminSignOut);
  const navigate = useNavigate();
  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img src={logo} alt="" width="64" height="34" />
          <span>
            <strong>{t("DHAFRA EYE")}</strong>
            <small>{t("Government & Administration")}</small>
          </span>
        </div>
        <nav aria-label={t("Administration navigation")}>
          <Link to="/admin" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
            <BarChart3 size={17} />
            {t("Dashboard")}
          </Link>
          <Link to="/admin/content" activeProps={{ className: "active" }}>
            <FilePenLine size={17} />
            {t("Content management")}
          </Link>
        </nav>
        <div className="admin-sidebar-foot">
          <span className="admin-user">
            <ShieldCheck size={16} />
            {name}
            <small>{t("Administrator")}</small>
          </span>
          <LanguageSwitcher />
          <button
            className="admin-signout"
            onClick={async () => {
              await signOut();
              await navigate({ to: "/admin-login" });
            }}
          >
            <LogOut size={15} />
            {t("Sign out")}
          </button>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
