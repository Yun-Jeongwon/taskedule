import { useState } from "react";
import { useNavigate } from "react-router";
import LanguageToggle from "./LanguageToggle";
import LogoWordmark from "./LogoWordmark";
import { localized, useLanguage } from "../i18n";

export default function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<"employee" | "pm" | "admin">("employee");
  const [rememberLogin, setRememberLogin] = useState(true);
  const { pick, t } = useLanguage();

  const roleOptions = [
    { value: "employee" as const, label: localized("사원", "Employee") },
    { value: "pm" as const, label: localized("PM", "PM") },
    { value: "admin" as const, label: localized("관리자", "Admin") },
  ];

  const handleLogin = () => {
    // Store role in localStorage for demo purposes
    localStorage.setItem("userRole", selectedRole);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white border-2 border-neutral-300 rounded-lg p-8">
          <div className="mb-6 flex justify-end">
            <LanguageToggle />
          </div>

          {/* Logo/Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">
              <LogoWordmark />
            </h1>
            <p className="text-neutral-600 whitespace-nowrap">
              {t("기업 협업 플랫폼", "Enterprise Collaboration Platform")}
            </p>
          </div>

          {/* Login Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                {t("회사 이메일 / 사원번호", "Company Email / Employee ID")}
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                placeholder={t("이메일 또는 사원번호를 입력하세요", "Enter your email or employee ID")}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                {t("비밀번호", "Password")}
              </label>
              <input
                type="password"
                className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                placeholder="••••••••"
              />
            </div>

            {/* Demo Role Selection */}
            <div className="bg-neutral-50 border border-neutral-300 p-4 rounded">
              <label className="block text-xs font-medium text-neutral-600 mb-2">
                {t("구분", "Type")}
              </label>
              <div className="space-y-2">
                {roleOptions.map((role) => (
                  <label key={role.value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      checked={selectedRole === role.value}
                      onChange={() => setSelectedRole(role.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{pick(role.label)}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                checked={rememberLogin}
                onChange={(event) => setRememberLogin(event.target.checked)}
                className="w-4 h-4"
              />
              <span>{t("로그인 유지", "Keep me signed in")}</span>
            </label>

            <button
              onClick={handleLogin}
              className="w-full bg-neutral-900 text-white py-3 rounded font-medium hover:bg-neutral-800"
            >
              {t("로그인", "Log In")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
