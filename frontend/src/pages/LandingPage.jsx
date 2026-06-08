import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-10 py-5 backdrop-blur-md">
        <h1 className="text-2xl font-bold">
          Resume<span className="text-indigo-400">Craft</span>
        </h1>

        <div className="flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-indigo-300">
            Features
          </a>

          <a href="#templates" className="hover:text-indigo-300">
            Templates
          </a>

          <a href="#pricing" className="hover:text-indigo-300">
            Pricing
          </a>

          <Link to="/login" className="hover:text-indigo-300">
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-indigo-500 px-5 py-2 font-medium shadow-lg shadow-indigo-500/30 hover:bg-indigo-600"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 text-center">
        {/* Animated background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-10 top-24 h-3 w-3 animate-ping rounded-full bg-indigo-400"></div>
          <div className="absolute right-24 top-44 h-2 w-2 animate-pulse rounded-full bg-white"></div>
          <div className="absolute bottom-24 left-1/3 h-2 w-2 animate-bounce rounded-full bg-indigo-300"></div>
        </div>

        {/* Glow effects */}
        <div className="absolute top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 h-60 w-60 rounded-full bg-purple-500/10 blur-3xl"></div>

        <p className="relative mb-4 rounded-full bg-white/10 px-5 py-2 text-sm text-indigo-200">
          🚀 Modern Resume Builder
        </p>

        <h2 className="relative max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
          Build a professional resume in minutes
        </h2>

        <p className="relative mt-6 max-w-2xl text-lg text-slate-300">
          Create, edit, preview, and download beautiful resumes with modern
          templates — no design skills required.
        </p>

        <div className="relative mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="rounded-xl bg-indigo-500 px-8 py-3 font-semibold shadow-lg shadow-indigo-500/30 hover:bg-indigo-600"
          >
            Get Started Free
          </Link>

          <Link
            to="/login"
            className="rounded-xl border border-white/30 px-8 py-3 font-semibold hover:bg-white/10"
          >
            Login
          </Link>
        </div>

        {/* Resume Preview Mock */}
        <div className="relative mt-16 w-full max-w-4xl rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
            <span className="h-3 w-3 rounded-full bg-green-400"></span>
          </div>

          <div className="grid gap-6 rounded-2xl bg-white p-6 text-left text-slate-900 md:grid-cols-3">
            <div className="rounded-xl bg-slate-900 p-5 text-white">
              <div className="mb-4 h-16 w-16 rounded-full bg-indigo-400"></div>
              <div className="mb-3 h-4 w-3/4 rounded bg-white/70"></div>
              <div className="mb-2 h-3 w-full rounded bg-white/30"></div>
              <div className="mb-2 h-3 w-5/6 rounded bg-white/30"></div>
              <div className="mt-6 h-3 w-1/2 rounded bg-indigo-300"></div>
              <div className="mt-3 h-2 w-full rounded bg-white/30"></div>
              <div className="mt-2 h-2 w-4/5 rounded bg-white/30"></div>
            </div>

            <div className="space-y-4 md:col-span-2">
              <div>
                <div className="mb-3 h-5 w-1/2 rounded bg-indigo-300"></div>
                <div className="mb-2 h-3 w-full rounded bg-slate-200"></div>
                <div className="h-3 w-5/6 rounded bg-slate-200"></div>
              </div>

              <div>
                <div className="mb-3 h-4 w-1/3 rounded bg-slate-300"></div>
                <div className="mb-2 h-3 w-full rounded bg-slate-200"></div>
                <div className="mb-2 h-3 w-4/5 rounded bg-slate-200"></div>
                <div className="h-3 w-3/5 rounded bg-slate-200"></div>
              </div>

              <div>
                <div className="mb-3 h-4 w-1/3 rounded bg-slate-300"></div>
                <div className="flex flex-wrap gap-2">
                  <span className="h-7 w-20 rounded-full bg-indigo-100"></span>
                  <span className="h-7 w-24 rounded-full bg-indigo-100"></span>
                  <span className="h-7 w-16 rounded-full bg-indigo-100"></span>
                  <span className="h-7 w-28 rounded-full bg-indigo-100"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="px-10 py-20">
        <h3 className="mb-4 text-center text-4xl font-bold">
          Powerful Features
        </h3>
        <p className="mx-auto mb-12 max-w-2xl text-center text-slate-300">
          Everything you need to create a polished resume quickly.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition hover:scale-105">
            <h4 className="mb-3 text-xl font-semibold text-indigo-400">
              Live Preview
            </h4>
            <p className="text-slate-300">
              See your resume update instantly while typing your details.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition hover:scale-105">
            <h4 className="mb-3 text-xl font-semibold text-indigo-400">
              Modern Templates
            </h4>
            <p className="text-slate-300">
              Choose from clean and professional resume designs.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg transition hover:scale-105">
            <h4 className="mb-3 text-xl font-semibold text-indigo-400">
              Download PDF
            </h4>
            <p className="text-slate-300">
              Export your resume as a high-quality PDF instantly.
            </p>
          </div>
        </div>
      </section>

      {/* TEMPLATES */}
<section id="templates" className="px-10 py-20">
  <h3 className="mb-4 text-center text-4xl font-bold">
    Choose Your Resume Template
  </h3>

  <p className="mx-auto mb-12 max-w-2xl text-center text-slate-300">
    Select a clean, modern, or professional resume design and start building instantly.
  </p>

  <div className="grid gap-8 md:grid-cols-3">
    {[
      {
        name: "Modern",
        type: "two-column",
        desc: "Stylish sidebar layout for developers and creatives.",
      },
      {
        name: "Professional",
        type: "classic",
        desc: "Corporate layout for job applications and interviews.",
      },
      {
        name: "Minimal",
        type: "minimal",
        desc: "Simple, elegant, and distraction-free resume style.",
      },
    ].map((template) => (
      <div
        key={template.name}
        className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:-translate-y-2 hover:bg-white/10"
      >
        <div className="mb-5 h-96 overflow-hidden rounded-2xl bg-white p-5 text-black shadow-2xl">
          {template.type === "two-column" && (
            <div className="flex h-full text-[10px]">
              <div className="w-1/3 bg-indigo-700 p-4 text-white">
                <div className="mb-4 h-12 w-12 rounded-full bg-white/70"></div>
                <h4 className="text-sm font-bold">Aarav Sharma</h4>
                <p className="mb-4 text-[9px] text-indigo-100">Frontend Developer</p>

                <p className="mt-4 font-bold">Contact</p>
                <p className="text-indigo-100">aarav@email.com</p>
                <p className="text-indigo-100">+91 98765 43210</p>

                <p className="mt-5 font-bold">Skills</p>
                <p className="mt-1 text-indigo-100">React</p>
                <p className="text-indigo-100">Spring Boot</p>
                <p className="text-indigo-100">MySQL</p>
                <p className="text-indigo-100">Tailwind CSS</p>
              </div>

              <div className="w-2/3 p-4">
                <h4 className="mb-1 text-sm font-bold text-indigo-700">
                  Professional Summary
                </h4>
                <p className="mb-4 text-gray-600">
                  Passionate developer skilled in creating responsive web applications
                  using React, Java, and modern UI tools.
                </p>

                <h4 className="mb-1 text-sm font-bold text-indigo-700">
                  Experience
                </h4>
                <p className="font-semibold">Web Developer Intern</p>
                <p className="mb-3 text-gray-600">
                  Built dashboard pages, REST API integrations, and reusable UI components.
                </p>

                <h4 className="mb-1 text-sm font-bold text-indigo-700">
                  Projects
                </h4>
                <p className="font-semibold">ResumeCraft</p>
                <p className="text-gray-600">
                  A resume builder with authentication, templates, admin panel, and PDF export.
                </p>
              </div>
            </div>
          )}

          {template.type === "classic" && (
            <div className="h-full text-[10px]">
              <div className="border-b border-gray-300 pb-4 text-center">
                <h4 className="text-lg font-bold tracking-wide">Aarav Sharma</h4>
                <p className="text-gray-600">
                  aarav@email.com | +91 98765 43210 | Mysuru, India
                </p>
              </div>

              <section className="mt-4">
                <h5 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase">
                  Summary
                </h5>
                <p className="mt-2 text-gray-600">
                  Detail-oriented software developer with knowledge of full-stack web
                  development, REST APIs, authentication, and database management.
                </p>
              </section>

              <section className="mt-4">
                <h5 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase">
                  Experience
                </h5>
                <p className="mt-2 font-semibold">Java Full Stack Developer</p>
                <p className="text-gray-600">
                  Created secure backend APIs using Spring Boot and integrated them
                  with React frontend pages.
                </p>
              </section>

              <section className="mt-4">
                <h5 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase">
                  Education
                </h5>
                <p className="mt-2 font-semibold">BCA / Computer Applications</p>
                <p className="text-gray-600">University of Mysore</p>
              </section>

              <section className="mt-4">
                <h5 className="border-b border-gray-300 pb-1 text-xs font-bold uppercase">
                  Skills
                </h5>
                <p className="mt-2 text-gray-600">
                  Java, Spring Boot, React, MySQL, JWT, Tailwind CSS
                </p>
              </section>
            </div>
          )}

          {template.type === "minimal" && (
            <div className="h-full text-[10px]">
              <h4 className="text-lg font-semibold">Aarav Sharma</h4>
              <p className="mb-6 text-gray-500">
                Frontend Developer · aarav@email.com · Mysuru
              </p>

              <section className="mb-5">
                <h5 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Profile
                </h5>
                <p className="text-gray-600">
                  Creative and focused developer who enjoys building clean,
                  user-friendly applications with modern frontend and backend tools.
                </p>
              </section>

              <section className="mb-5">
                <h5 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Experience
                </h5>
                <p className="font-semibold">React Developer</p>
                <p className="text-gray-600">
                  Designed premium dashboards, login systems, role-based admin pages,
                  and responsive layouts.
                </p>
              </section>

              <section className="mb-5">
                <h5 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Projects
                </h5>
                <p className="font-semibold">ResumeCraft</p>
                <p className="text-gray-600">
                  Resume builder web app with live preview and template selection.
                </p>
              </section>

              <section>
                <h5 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Skills
                </h5>
                <p className="text-gray-600">
                  React · Java · Spring Boot · MySQL · Tailwind
                </p>
              </section>
            </div>
          )}
        </div>

        <h4 className="text-xl font-bold text-indigo-300">{template.name}</h4>
        <p className="mt-2 text-sm text-slate-300">{template.desc}</p>

        <Link
          to={`/builder?template=${template.name.toLowerCase()}`}
          className="mt-5 block rounded-xl bg-indigo-500 px-5 py-3 text-center text-sm font-semibold hover:bg-indigo-600"
        >
          Use Template
        </Link>
      </div>
    ))}
  </div>
</section>


      {/* TESTIMONIALS */}
      <section className="px-10 py-20">
        <h3 className="mb-12 text-center text-4xl font-bold">
          What Users Say
        </h3>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-300">
              “This app made my resume look professional in minutes!”
            </p>
            <h4 className="mt-4 font-semibold text-indigo-400">— Ayush</h4>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-300">
              “Super easy to use and the templates are amazing.”
            </p>
            <h4 className="mt-4 font-semibold text-indigo-400">— Rahul</h4>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-300">
              “Best resume builder I’ve used so far.”
            </p>
            <h4 className="mt-4 font-semibold text-indigo-400">— Sneha</h4>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="px-10 pb-20">
        <h3 className="mb-12 text-center text-4xl font-bold">Pricing</h3>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
            <h4 className="mb-2 text-xl font-semibold">Free</h4>
            <p className="mb-4 text-3xl font-bold">₹0</p>
            <p className="mb-6 text-slate-300">
              Basic resume builder features.
            </p>
            <Link
              to="/register"
              className="block w-full rounded-lg bg-indigo-500 py-2 hover:bg-indigo-600"
            >
              Get Started
            </Link>
          </div>

          <div className="rounded-2xl border border-indigo-400 bg-indigo-500/10 p-8 text-center shadow-xl shadow-indigo-500/10">
            <h4 className="mb-2 text-xl font-semibold text-indigo-300">Pro</h4>
            <p className="mb-4 text-3xl font-bold">₹199</p>
            <p className="mb-6 text-slate-300">
              Premium templates, saved resumes, and PDF export.
            </p>
            <Link
              to="/register"
              className="block w-full rounded-lg bg-indigo-600 py-2 hover:bg-indigo-700"
            >
              Upgrade
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 pb-20 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-indigo-400/20 bg-indigo-600/20 p-10 backdrop-blur-xl">
          <h3 className="mb-4 text-3xl font-bold">
            Start building your resume today
          </h3>

          <p className="mb-6 text-slate-300">
            Create a professional resume and download it when you are ready.
          </p>

          <Link
            to="/register"
            className="rounded-xl bg-indigo-500 px-8 py-3 font-semibold hover:bg-indigo-600"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-10 py-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} ResumeCraft. All rights reserved.
      </footer>
    </div>
  );
}