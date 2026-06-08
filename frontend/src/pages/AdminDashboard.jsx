import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllUsers,
  updateUserRole,
  deleteUser,
} from "../services/adminService";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const usersPerPage = 5;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

  const fetchUsers = async (pageNumber = 1) => {
    try {
      setLoading(true);

      const data = await getAllUsers(pageNumber - 1, usersPerPage);

      setUsers(data.content || []);
      setTotalPages(data.totalPages || 1);
      setTotalUsers(data.totalElements || 0);
    } catch (error) {
      console.log("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await updateUserRole(id, newRole);
      fetchUsers(currentPage);
    } catch (error) {
      console.log("Failed to update role", error);
    }
  };

  const handleDeleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);
      fetchUsers(currentPage);
    } catch (error) {
      console.log("Failed to delete user", error);
    }
  };

  const filteredUsers = users.filter((user) => {
    const name = user.name || "";
    const email = user.email || "";

    const matchesSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "ALL" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:flex">
          <h1 className="mb-10 text-2xl font-bold">
            Resume<span className="text-indigo-400">Craft</span>
          </h1>

          <nav className="flex flex-col gap-3 text-sm">
            <button className="rounded-xl bg-yellow-400/10 px-4 py-3 text-left text-yellow-300">
              Admin Dashboard 👑
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              Manage Users
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              All Resumes
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              Templates
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="rounded-xl px-4 py-3 text-left text-indigo-300 hover:bg-indigo-500/10"
            >
              User Dashboard
            </button>
          </nav>
        </aside>

        <main className="flex-1">
          <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-slate-950/60 px-6 py-5 backdrop-blur-xl lg:px-10">
            <div>
              <h2 className="text-xl font-semibold">Admin Panel</h2>
              <p className="text-sm text-slate-400">
                Manage users, resumes, templates and platform activity
              </p>
            </div>

            <div className="relative flex items-center gap-4">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
                className="relative rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10"
              >
                🔔
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs">
                  4
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-16 top-14 z-50 w-80 rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl">
                  <h3 className="mb-4 font-bold">Admin Notifications</h3>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">User data loaded</p>
                      <p className="text-slate-400">
                        Admin user table is connected to backend.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">Template update needed</p>
                      <p className="text-slate-400">
                        Review premium template settings.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">Platform activity</p>
                      <p className="text-slate-400">
                        Resume reports will be connected later.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-bold text-slate-950">
                  A
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold">Admin</p>
                  <p className="text-xs text-yellow-300">ADMIN</p>
                </div>
              </button>

              {showProfile && (
                <div className="absolute right-0 top-14 z-50 w-80 rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl">
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500 text-xl font-bold text-slate-950">
                      A
                    </div>

                    <div>
                      <h3 className="font-bold">Admin Profile</h3>
                      <p className="text-sm text-slate-400">Role: ADMIN</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      👤 Admin Profile Settings
                    </button>

                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      ⚙️ Platform Settings
                    </button>

                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      📊 Admin Reports
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full rounded-xl bg-red-500 px-4 py-3 text-left text-sm font-semibold hover:bg-red-600"
                    >
                      🚪 Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="p-6 lg:p-10">
            <section className="relative overflow-hidden rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-8 shadow-2xl backdrop-blur-xl">
              <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-yellow-400/20 blur-3xl"></div>

              <p className="mb-3 text-sm text-yellow-300">
                Admin Control Center
              </p>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight">
                Welcome Admin 👑
              </h1>

              <p className="mt-4 max-w-2xl text-slate-300">
                Monitor users, manage resumes, review templates and control the
                ResumeCraft platform.
              </p>
            </section>

            <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Total Users</p>
                <h3 className="mt-3 text-3xl font-bold">{totalUsers}</h3>
                <p className="mt-2 text-sm text-green-400">
                  Live from database
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Users On This Page</p>
                <h3 className="mt-3 text-3xl font-bold">{users.length}</h3>
                <p className="mt-2 text-sm text-indigo-300">
                  Current page result
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Current Page</p>
                <h3 className="mt-3 text-3xl font-bold">{currentPage}</h3>
                <p className="mt-2 text-sm text-yellow-300">
                  Of {totalPages} pages
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Active Templates</p>
                <h3 className="mt-3 text-3xl font-bold">8</h3>
                <p className="mt-2 text-sm text-yellow-300">Premium designs</p>
              </div>
            </section>

            <section className="mt-8 grid gap-8 xl:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 xl:col-span-2">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className="text-2xl font-bold">User Management</h2>

                  <button className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-600">
                    Add User
                  </button>
                </div>

                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="text"
                    placeholder="Search current page users..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none focus:border-indigo-500 sm:w-64"
                  />

                  <select
                    value={roleFilter}
                    onChange={(e) => {
                      setRoleFilter(e.target.value);
                    }}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none"
                  >
                    <option value="ALL">All</option>
                    <option value="ADMIN">Admin</option>
                    <option value="USER">User</option>
                  </select>
                </div>

                {loading && (
                  <p className="mb-4 text-sm text-slate-400">
                    Loading users...
                  </p>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-3">ID</th>
                        <th className="py-3">Name</th>
                        <th className="py-3">Email</th>
                        <th className="py-3">Role</th>
                        <th className="py-3">Status</th>
                        <th className="py-3">Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {!loading && filteredUsers.length === 0 && (
                        <tr>
                          <td
                            colSpan="6"
                            className="py-6 text-center text-slate-400"
                          >
                            No users found
                          </td>
                        </tr>
                      )}

                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b border-white/5">
                          <td className="py-4 text-slate-400">{user.id}</td>
                          <td className="py-4 font-medium">{user.name}</td>
                          <td className="py-4 text-slate-400">{user.email}</td>
                          <td className="py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs ${
                                user.role === "ADMIN"
                                  ? "bg-yellow-400/10 text-yellow-300"
                                  : "bg-indigo-500/10 text-indigo-300"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="py-4">
                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                              Active
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex flex-wrap gap-2">
                              {user.role === "USER" ? (
                                <button
                                  onClick={() =>
                                    handleRoleChange(user.id, "ADMIN")
                                  }
                                  className="rounded-lg bg-yellow-500 px-3 py-2 text-xs font-semibold hover:bg-yellow-600"
                                >
                                  Make Admin
                                </button>
                              ) : (
                                <button
                                  onClick={() =>
                                    handleRoleChange(user.id, "USER")
                                  }
                                  className="rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold hover:bg-indigo-600"
                                >
                                  Make User
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteUser(user.id)}
                                className="rounded-lg bg-red-500 px-3 py-2 text-xs font-semibold hover:bg-red-600"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="rounded-lg bg-white/10 px-4 py-2 text-sm disabled:opacity-50"
                    >
                      Prev
                    </button>

                    {[...Array(totalPages)].map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`rounded-lg px-3 py-2 text-sm ${
                          currentPage === index + 1
                            ? "bg-indigo-500"
                            : "bg-white/10 hover:bg-white/20"
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}

                    <button
                      onClick={() =>
                        setCurrentPage((prev) =>
                          Math.min(prev + 1, totalPages)
                        )
                      }
                      disabled={currentPage === totalPages}
                      className="rounded-lg bg-white/10 px-4 py-2 text-sm disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="mb-6 text-2xl font-bold">Admin Actions</h2>

                <div className="space-y-4">
                  <button className="w-full rounded-2xl bg-indigo-500 px-5 py-4 text-left font-semibold hover:bg-indigo-600">
                    Manage Templates
                  </button>

                  <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left hover:bg-white/10">
                    View All Resumes
                  </button>

                  <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left hover:bg-white/10">
                    Platform Reports
                  </button>

                  <button className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left hover:bg-white/10">
                    System Settings
                  </button>
                </div>
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="mb-6 text-2xl font-bold">
                Recent Platform Activity
              </h2>

              <div className="space-y-4 text-sm">
                <div className="rounded-2xl bg-slate-950/40 p-4">
                  Admin connected to real user database.
                </div>

                <div className="rounded-2xl bg-slate-950/40 p-4">
                  Total users loaded:{" "}
                  <span className="text-indigo-300">{totalUsers}</span>
                </div>

                <div className="rounded-2xl bg-slate-950/40 p-4">
                  Next task:{" "}
                  <span className="text-yellow-300">
                    Resume Builder backend
                  </span>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}