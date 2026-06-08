export default function MinimalTemplate({ data }) {
  return (
    <div className="min-h-262.5 w-full max-w-195 bg-white p-12 text-slate-900 shadow-2xl">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">
          {data.fullName || "Your Name"}
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          {data.email || "email@example.com"} • {data.phone || "+91 98765 43210"} •{" "}
          {data.location || "Location"}
        </p>
      </header>

      <section className="mt-10">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Summary
        </h2>
        <p className="text-sm leading-7 text-slate-700">
          {data.summary || "Write a short and clean summary about your professional background."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Experience
        </h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.experience || "Company / Role\nDescribe your work experience and achievements."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Education
        </h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.education || "Degree / College / Year"}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Projects
        </h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.projects || "Project Name\nDescribe your project and technologies used."}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Skills
        </h2>
        <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.skills || "React, Spring Boot, MySQL, Tailwind CSS"}
        </p>
      </section>
    </div>
  );
}