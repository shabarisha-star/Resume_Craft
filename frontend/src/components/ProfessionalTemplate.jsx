export default function ProfessionalTemplate({ data }) {
  return (
    <div className="min-h-262.5 w-full max-w-195 bg-white p-10 text-slate-900 shadow-2xl">
      <header className="border-b-2 border-slate-900 pb-5 text-center">
        <h1 className="text-4xl font-bold uppercase tracking-wide">
          {data.fullName || "Your Name"}
        </h1>

        <p className="mt-3 text-sm text-slate-600">
          {data.email || "email@example.com"} | {data.phone || "+91 98765 43210"} |{" "}
          {data.location || "Location"}
        </p>
      </header>

      <section className="mt-7">
        <h2 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-widest text-slate-900">
          Professional Summary
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-700">
          {data.summary || "Write a clear professional summary highlighting your skills, experience, and career objective."}
        </p>
      </section>

      <section className="mt-7">
        <h2 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-widest text-slate-900">
          Work Experience
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.experience || "Company / Role\nDescribe your responsibilities, achievements, and impact."}
        </p>
      </section>

      <section className="mt-7">
        <h2 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-widest text-slate-900">
          Education
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.education || "Degree / Institution / Year"}
        </p>
      </section>

      <section className="mt-7">
        <h2 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-widest text-slate-900">
          Projects
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.projects || "Project Name\nDescribe your project, technologies used, and result."}
        </p>
      </section>

      <section className="mt-7">
        <h2 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-widest text-slate-900">
          Skills
        </h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
          {data.skills || "Java, Spring Boot, React, MySQL, Tailwind CSS"}
        </p>
      </section>
    </div>
  );
}