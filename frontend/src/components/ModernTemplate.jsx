export default function ModernTemplate({ data }) {
  return (
    <div className="flex min-h-262.5 w-full max-w-195 bg-white text-slate-900 shadow-2xl">
      <aside className="w-[32%] bg-slate-900 p-7 text-white">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-500 text-3xl font-bold">
          {data.fullName ? data.fullName.charAt(0).toUpperCase() : "R"}
        </div>

        <h1 className="wrap-break-word text-2xl font-bold leading-tight">
          {data.fullName || "Your Name"}
        </h1>

        <p className="mt-2 text-sm text-indigo-200">
          Professional Resume
        </p>

        <div className="mt-8">
          <h2 className="mb-3 border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-widest">
            Contact
          </h2>
          <p className="text-sm text-slate-300">{data.email || "email@example.com"}</p>
          <p className="mt-2 text-sm text-slate-300">{data.phone || "+91 98765 43210"}</p>
          <p className="mt-2 text-sm text-slate-300">{data.location || "Location"}</p>
        </div>

        <div className="mt-8">
          <h2 className="mb-3 border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-widest">
            Skills
          </h2>
          <p className="whitespace-pre-line text-sm leading-6 text-slate-300">
            {data.skills || "React\nSpring Boot\nMySQL\nTailwind CSS"}
          </p>
        </div>
      </aside>

      <main className="w-[68%] p-8">
        <section className="mb-7">
          <h2 className="mb-3 text-lg font-bold uppercase tracking-wide text-indigo-700">
            Professional Summary
          </h2>
          <p className="text-sm leading-7 text-slate-700">
            {data.summary || "Write a short professional summary about your experience, skills, and career goals."}
          </p>
        </section>

        <section className="mb-7">
          <h2 className="mb-3 text-lg font-bold uppercase tracking-wide text-indigo-700">
            Experience
          </h2>
          <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
            {data.experience || "Company / Role\nDescribe your responsibilities and achievements."}
          </p>
        </section>

        <section className="mb-7">
          <h2 className="mb-3 text-lg font-bold uppercase tracking-wide text-indigo-700">
            Projects
          </h2>
          <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
            {data.projects || "Project Name\nDescribe your project, technologies used, and outcome."}
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-bold uppercase tracking-wide text-indigo-700">
            Education
          </h2>
          <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
            {data.education || "Degree / College / Year"}
          </p>
        </section>
      </main>
    </div>
  );
}