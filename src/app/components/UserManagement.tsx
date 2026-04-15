import { useMemo, useState } from "react";
import { useAppState } from "../appState";
import { localized, useLanguage } from "../i18n";

export default function UserManagement() {
  const PAGE_SIZE = 5;
  const { users, addUser, updateUser, deleteUser } = useAppState();
  const { pick, t } = useLanguage();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [department, setDepartment] = useState("");
  const [job, setJob] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [role, setRole] = useState<"employee" | "pm">("employee");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredUsers = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) return users;

    return users.filter((user) => {
      return (
        pick(user.name).toLowerCase().includes(normalized) ||
        user.email.toLowerCase().includes(normalized) ||
        pick(user.departmentJob).toLowerCase().includes(normalized) ||
        user.employeeId.toLowerCase().includes(normalized)
      );
    });
  }, [users, query, pick]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const roleLabels = {
    employee: localized("사원", "Employee"),
    pm: localized("PM", "PM"),
  };

  const resetForm = () => {
    setSelectedUserId(null);
    setName("");
    setEmail("");
    setPassword("");
    setDepartment("");
    setJob("");
    setEmployeeId("");
    setRole("employee");
  };

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !department.trim() || !job.trim() || !employeeId.trim()) {
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      job: job.trim(),
      employeeId: employeeId.trim(),
      role,
    };

    if (selectedUserId) {
      updateUser(selectedUserId, payload);
    } else {
      addUser(payload);
    }

    resetForm();
  };

  const handleSelectUser = (id: string) => {
    const selected = users.find((user) => user.id === id);
    if (!selected) return;

    setSelectedUserId(id);
    setName(pick(selected.name));
    setEmail(selected.email);
    setEmployeeId(selected.employeeId);
    setRole(selected.role);

    const [nextDepartment = "", nextJob = ""] = pick(selected.departmentJob).split(",").map((item) => item.trim());
    setDepartment(nextDepartment);
    setJob(nextJob);
  };

  const handleDelete = () => {
    if (!selectedUserId) return;
    deleteUser(selectedUserId);
    resetForm();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">{t("사용자 관리", "User Management")}</h1>
        <p className="text-neutral-600 mt-1">
          {t("관리자는 사원 및 PM 계정을 추가하고 전체 사용자를 확인할 수 있습니다.", "Admins can add employee and PM accounts and review all users.")}
        </p>
      </div>

      <div className="grid grid-cols-[0.9fr_1.7fr] gap-6">
        <div className="space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-neutral-900">
                {selectedUserId ? t("사용자 수정", "Edit User") : t("사용자 추가", "Add User")}
              </h2>
              {selectedUserId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-neutral-300 rounded text-sm hover:bg-neutral-50"
                >
                  {t("새 사용자 추가", "Add New User")}
                </button>
              )}
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t("이름", "Name")}</label>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t("이메일", "Email")}</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t("비밀번호", "Password")}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  placeholder="••••••••"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">{t("부서", "Department")}</label>
                  <input
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                    className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">{t("직무", "Job Title")}</label>
                  <input
                    value={job}
                    onChange={(event) => setJob(event.target.value)}
                    className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  />
                </div>
              </div>
              <div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("사번", "Employee ID")}</label>
                    <input
                      value={employeeId}
                      onChange={(event) => setEmployeeId(event.target.value)}
                      className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">{t("역할", "Role")}</label>
                    <select
                      value={role}
                      onChange={(event) => setRole(event.target.value as "employee" | "pm")}
                      className="w-full px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                    >
                      <option value="employee">{t("사원", "Employee")}</option>
                      <option value="pm">{t("PM", "PM")}</option>
                    </select>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-neutral-900 text-white py-3 rounded font-medium hover:bg-neutral-800"
              >
                {selectedUserId ? t("사용자 정보 저장", "Save User Changes") : t("사용자 추가", "Add User")}
              </button>
              {selectedUserId && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="w-full border border-red-300 text-red-700 py-3 rounded font-medium hover:bg-red-50"
                >
                  {t("선택 사용자 삭제", "Delete Selected User")}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border-2 border-neutral-300 p-6">
            <div className="flex items-end justify-between gap-4 mb-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-neutral-700 mb-2">{t("검색", "Search")}</label>
                <div className="flex gap-2">
                  <input
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder={t("이름, 이메일, 부서/직무, ID 검색", "Search by name, email, department/job, or ID")}
                    className="flex-1 px-4 py-3 border-2 border-neutral-300 rounded bg-white"
                  />
                  <button
                    type="button"
                    className="whitespace-nowrap px-5 py-3 border-2 border-neutral-900 rounded bg-neutral-900 text-sm font-medium text-white hover:bg-neutral-800"
                  >
                    {t("검색", "Search")}
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-neutral-500">{t("전체 사용자", "Total Users")}</p>
                <p className="text-2xl font-bold text-neutral-900">{users.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-neutral-300">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-neutral-300">
                  <th className="text-left p-4 font-medium text-neutral-700">ID</th>
                  <th className="text-left p-4 font-medium text-neutral-700">{t("이름", "Name")}</th>
                  <th className="text-left p-4 font-medium text-neutral-700">{t("이메일", "Email")}</th>
                  <th className="text-left p-4 font-medium text-neutral-700">{t("부서", "Department")}</th>
                  <th className="text-left p-4 font-medium text-neutral-700">{t("직무", "Job Title")}</th>
                  <th className="text-left p-4 font-medium text-neutral-700">{t("역할", "Role")}</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => {
                  const [userDepartment = "", userJob = ""] = pick(user.departmentJob).split(",").map((item) => item.trim());

                  return (
                    <tr
                      key={user.id}
                      onClick={() => handleSelectUser(user.id)}
                      className={`border-b border-neutral-200 hover:bg-neutral-50 cursor-pointer ${
                        selectedUserId === user.id ? "bg-neutral-50" : ""
                      }`}
                    >
                      <td className="p-4 text-sm text-neutral-600">{user.employeeId}</td>
                      <td className="p-4">
                        <p className="font-medium text-neutral-900">{pick(user.name)}</p>
                      </td>
                      <td className="p-4 text-sm text-neutral-600">{user.email}</td>
                      <td className="p-4 text-sm text-neutral-600">{userDepartment}</td>
                      <td className="p-4 text-sm text-neutral-600">{userJob}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2 py-[0.35rem] border border-neutral-300 rounded-full text-[10px] leading-none text-neutral-700 bg-white">
                          {pick(roleLabels[user.role])}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-sm text-neutral-500">
                      {t("조건에 맞는 사용자가 없습니다", "No users match the current search")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filteredUsers.length > PAGE_SIZE && (
            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-9 px-3 py-2 border rounded text-sm ${
                    currentPage === page
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
