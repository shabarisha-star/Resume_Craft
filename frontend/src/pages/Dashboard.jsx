import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TemplateCard from "../components/TemplateCard";
import {
  getUserRole,
  getUserEmail,
  getUserName,
  getUserInitial,
} from "../services/tokenService";
import { getMyResumes, deleteResume } from "../services/resumeService";

export default function Dashboard() {
  const navigate = useNavigate();

  const role = getUserRole();
  const userName = getUserName();
  const userEmail = getUserEmail();
  const userInitial = getUserInitial();

  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [resumes, setResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const data = await getMyResumes();
      setResumes(data);
    } catch (error) {
      console.log("Failed to fetch resumes", error);
    } finally {
      setLoadingResumes(false);
    }
  };

  const handleDeleteResume = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this resume?"
  );

  if (!confirmDelete) return;

  try {
    await deleteResume(id);
    fetchResumes();
  } catch (error) {
    console.log("Failed to delete resume", error);
    alert("Failed to delete resume");
  }
};

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:flex">
          <h1 className="mb-10 text-2xl font-bold">
            Resume<span className="text-indigo-400">Craft</span>
          </h1>

          <nav className="flex flex-col gap-3 text-sm">
            <button className="rounded-xl bg-indigo-500/20 px-4 py-3 text-left text-indigo-300">
              Dashboard
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              My Resumes
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              Templates
            </button>

            <button className="rounded-xl px-4 py-3 text-left text-slate-300 hover:bg-white/10">
              Analytics
            </button>

            {role === "ADMIN" && (
              <button
                onClick={() => navigate("/admin")}
                className="rounded-xl px-4 py-3 text-left text-yellow-300 hover:bg-yellow-400/10"
              >
                Admin Panel 👑
              </button>
            )}
          </nav>

          <div className="mt-auto rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
            <p className="text-sm text-indigo-200">Current Plan</p>
            <h3 className="mt-1 text-xl font-bold">Free</h3>
            <button className="mt-4 w-full rounded-xl bg-indigo-500 py-2 text-sm font-semibold hover:bg-indigo-600">
              Upgrade Plan
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1">
          {/* TOPBAR */}
          <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-slate-950/60 px-6 py-5 backdrop-blur-xl lg:px-10">
            <div>
              <h2 className="text-xl font-semibold">Dashboard</h2>
              <p className="text-sm text-slate-400">Welcome, {userName}</p>
            </div>

            <div className="relative flex items-center gap-4">
              {/* NOTIFICATION */}
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
                className="relative rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10"
              >
                🔔
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs">
                  3
                </span>
              </button>

              {showNotifications && (
                <div className="absolute right-16 top-14 z-50 w-80 rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl">
                  <h3 className="mb-4 font-bold">Notifications</h3>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">Resume tip available</p>
                      <p className="text-slate-400">
                        Add measurable achievements to improve your resume.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">New template added</p>
                      <p className="text-slate-400">
                        Try the new modern developer template.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/5 p-3">
                      <p className="font-medium">Profile incomplete</p>
                      <p className="text-slate-400">
                        Complete your profile to improve resume quality.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* PROFILE */}
              <button
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 font-bold">
                  {userInitial}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold capitalize">{userName}</p>
                  <p className="text-xs text-slate-400">{role || "USER"}</p>
                </div>
              </button>

              {showProfile && (
                <div className="absolute right-0 top-14 z-50 w-80 rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl">
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500 text-xl font-bold">
                      {userInitial}
                    </div>

                    <div>
                      <h3 className="font-bold capitalize">{userName}</h3>
                      <p className="text-sm text-slate-400">{userEmail}</p>
                      <p className="mt-1 text-xs text-indigo-300">
                        Role: {role || "USER"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      👤 Profile Settings
                    </button>

                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      ⚙️ Account Settings
                    </button>

                    <button className="w-full rounded-xl bg-white/5 px-4 py-3 text-left text-sm hover:bg-white/10">
                      💳 Plan & Billing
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
            {/* HERO */}
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
              <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"></div>

              <p className="mb-3 text-sm text-indigo-300">
                Welcome back, {userName} 🚀
              </p>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight">
                Ready to build your next professional resume?
              </h1>

              <p className="mt-4 max-w-2xl text-slate-300">
                Create ATS-friendly resumes, choose modern templates, preview
                instantly, and download as PDF.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/builder?template=modern")}
                  className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold shadow-lg shadow-indigo-500/30 hover:bg-indigo-600"
                >
                  Create Resume
                </button>

                <button
                  onClick={() => navigate("/#templates")}
                  className="rounded-xl border border-white/20 px-6 py-3 font-semibold hover:bg-white/10"
                >
                  View Templates
                </button>
              </div>
            </section>

            {/* STATS */}
            <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Total Resumes</p>
                <h3 className="mt-3 text-3xl font-bold">{resumes.length}</h3>
                <p className="mt-2 text-sm text-green-400">Saved resumes</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Downloads</p>
                <h3 className="mt-3 text-3xl font-bold">0</h3>
                <p className="mt-2 text-sm text-green-400">PDF exports</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Templates Used</p>
                <h3 className="mt-3 text-3xl font-bold">
                  {new Set(resumes.map((resume) => resume.template)).size || 0}
                </h3>
                <p className="mt-2 text-sm text-indigo-300">Modern styles</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-slate-400">Profile Strength</p>
                <h3 className="mt-3 text-3xl font-bold">82%</h3>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-2 w-[82%] rounded-full bg-indigo-500"></div>
                </div>
              </div>
            </section>

            {/* CONTENT GRID */}
            <section className="mt-8 grid gap-8 xl:grid-cols-3">
              {/* RECENT RESUMES */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 xl:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Recent Resumes</h2>
                  <button className="text-sm text-indigo-300 hover:underline">
                    View all
                  </button>
                </div>

                <div className="space-y-4">
                  {loadingResumes && (
                    <p className="text-sm text-slate-400">
                      Loading resumes...
                    </p>
                  )}

                  {!loadingResumes && resumes.length === 0 && (
                    <p className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-400">
                      No resumes found. Create your first resume.
                    </p>
                  )}

                  {!loadingResumes &&
                    resumes.map((resume) => (
                      <div
                        key={resume.id}
                        className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <h3 className="font-semibold">
                            {resume.fullName || "Untitled Resume"}
                          </h3>
                          <p className="text-sm capitalize text-slate-400">
                            {resume.template || "modern"} template
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                                  navigate(`/builder?id=${resume.id}&template=${resume.template || "modern"}`)
                                }
                            className="rounded-lg bg-white/10 px-4 py-2 text-sm hover:bg-white/20">
                            Edit
                          </button>

                          <button
                              onClick={() => handleDeleteResume(resume.id)}
                              className="rounded-lg bg-red-500 px-4 py-2 text-sm hover:bg-red-600"
                            >
                              Delete
                          </button>

                          <button
                            onClick={() =>
                              navigate(
                                `/builder?template=${
                                  resume.template || "modern"
                                }`
                              )
                            }
                            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm hover:bg-indigo-600"
                          >
                            Preview
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* QUICK ACTIONS */}
             <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="mb-6 text-2xl font-bold">Select Template</h2>

                <div className="space-y-5">
                  {["modern", "professional", "minimal"].map((template) => (
                    <TemplateCard
                      key={template}
                      template={template}
                      selected={selectedTemplate === template}
                      onSelect={() => setSelectedTemplate(template)}
                    />
                  ))}
                </div>

                <button
                  onClick={() => navigate(`/builder?template=${selectedTemplate}`)}
                  className="mt-6 w-full rounded-2xl bg-indigo-500 px-5 py-4 font-semibold hover:bg-indigo-600"
                >
                  Create Resume with {selectedTemplate}
                </button>
              </div>
            </section>

            {/* TIPS */}
            <section className="mt-8 rounded-3xl border border-indigo-400/20 bg-indigo-600/20 p-6">
              <h2 className="text-2xl font-bold">Resume Tip</h2>
              <p className="mt-3 text-slate-300">
                Use measurable achievements like “Improved performance by 30%”
                instead of only writing responsibilities.
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}