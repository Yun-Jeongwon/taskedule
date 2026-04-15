import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import LanguageToggle from "./LanguageToggle";
import LogoWordmark from "./LogoWordmark";
import { localized, useLanguage } from "../i18n";

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<"employee" | "pm" | "admin">("employee");
  const { pick, t } = useLanguage();

  useEffect(() => {
    const role = localStorage.getItem("userRole") as "employee" | "pm" | "admin" | null;
    if (role) {
      setUserRole(role);
    }
  }, []);

  const roleLabels = {
    employee: localized("사원", "Employee"),
    pm: localized("PM", "PM"),
    admin: localized("관리자", "Admin"),
  };

  const roleProfiles = {
    employee: {
      name: localized("나사원", "Na Sa-won"),
      email: "saone@company.com",
      departmentJob: localized("AI서비스 1팀, Frontend 개발자", "AI Service Team 1, Frontend Engineer"),
      employeeId: "260124",
    },
    pm: {
      name: localized("제갈대장", "Jegal Dae-jang"),
      email: "daejang@company.com",
      departmentJob: localized("AI서비스 1팀, 팀장", "AI Service Team 1, Team Lead"),
      employeeId: "160124",
    },
    admin: {
      name: localized("김관리", "Kim Gwan-ri"),
      email: "googoo@company.com",
      departmentJob: localized("Admin", "Admin"),
      employeeId: "110123",
    },
  };
  const activeProfile = roleProfiles[userRole];

  const navItems = [
    { path: "/", label: localized("대시보드", "Dashboard"), icon: "□", roles: ["employee", "pm", "admin"] },
    { path: "/projects", label: localized("전체 프로젝트", "All Projects"), icon: "□", roles: ["employee", "pm", "admin"] },
    { path: "/requests", label: localized("보낸 요청", "Sent Requests"), icon: "□", roles: ["employee", "pm"] },
    { path: "/received", label: localized("받은 요청", "Received Requests"), icon: "□", roles: ["employee", "pm"] },
    { path: "/calendar", label: localized("일정", "Calendar"), icon: "□", roles: ["employee", "pm"] },
    { path: "/history", label: localized("히스토리", "History"), icon: "□", roles: ["employee", "pm", "admin"] },
    { path: "/users", label: localized("사용자 관리", "User Management"), icon: "□", roles: ["admin"] },
  ];

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  const isActivePath = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path === "/requests") {
      return (
        location.pathname === "/requests" ||
        location.pathname === "/requests/new" ||
        (/^\/requests\/[^/]+$/.test(location.pathname))
      );
    }

    if (path === "/received") {
      return location.pathname === "/received" || /^\/received\/[^/]+$/.test(location.pathname);
    }

    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="flex h-screen bg-neutral-50">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-neutral-300 flex flex-col">
        <div className="p-6 border-b border-neutral-300">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-neutral-900">
                <LogoWordmark />
              </h1>
              <p className="text-sm text-neutral-500 mt-1 whitespace-nowrap">
                {t("기업 협업 플랫폼", "Enterprise Collaboration Platform")}
              </p>
            </div>
            <LanguageToggle />
          </div>
        </div>

        <nav className="flex-1 p-4">
          {navItems
            .filter((item) => item.roles.includes(userRole))
            .map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 mb-1 rounded ${
                  isActivePath(item.path)
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium">{pick(item.label)}</div>
                </div>
              </Link>
            ))}
        </nav>

        <div className="p-4 border-t border-neutral-300">
          <div className="px-4 py-3 bg-neutral-50 border border-neutral-300 rounded mb-3">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-neutral-300 rounded-full flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <p className="text-sm font-bold text-neutral-900 truncate">
                    {pick(activeProfile.name)}
                  </p>
                  <span className="inline-flex items-center px-2 py-[0.35rem] border border-neutral-300 rounded-full text-[10px] leading-none text-neutral-700 bg-white">
                    {pick(roleLabels[userRole])}
                  </span>
                </div>
                <p className="text-xs text-neutral-700 truncate mt-1">{activeProfile.email}</p>
                <p className="text-xs text-neutral-600 truncate mt-1">
                  {pick(activeProfile.departmentJob)}
                </p>
                <p className="text-[11px] text-neutral-400 truncate mt-1">ID: {activeProfile.employeeId}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm border border-neutral-300 rounded hover:bg-neutral-50"
          >
            {t("로그아웃", "Log Out")}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet context={{ userRole }} />
      </div>
    </div>
  );
}
