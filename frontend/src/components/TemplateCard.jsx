export default function TemplateCard({ template, selected, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer rounded-3xl border p-5 transition hover:-translate-y-2 ${
        selected
          ? "border-indigo-400 bg-indigo-500/20"
          : "border-white/10 bg-white/5 hover:bg-white/10"
      }`}
    >
      <div className="mb-5 h-80 overflow-hidden rounded-2xl bg-white p-4 text-black shadow-xl">
        {template === "modern" && (
          <div className="flex h-full text-[10px]">
            <div className="w-1/3 bg-indigo-600 p-3 text-white">
              <h3 className="mb-3 text-sm font-bold">Aarav</h3>
              <p>Email</p>
              <p>Phone</p>

              <h4 className="mt-6 font-bold">Skills</h4>
              <p>React</p>
              <p>Spring Boot</p>
              <p>MySQL</p>
            </div>

            <div className="w-2/3 p-3">
              <h4 className="font-bold text-indigo-600">Summary</h4>
              <p className="mt-2 text-gray-600">
                Creative developer building modern web apps.
              </p>

              <h4 className="mt-5 font-bold text-indigo-600">Experience</h4>
              <p className="mt-2 text-gray-600">
                Built dashboards and resume builder systems.
              </p>
            </div>
          </div>
        )}

        {template === "professional" && (
          <div className="h-full text-[10px]">
            <h3 className="text-center text-lg font-bold">Aarav Sharma</h3>
            <p className="text-center text-gray-500">
              email@gmail.com | +91 9876543210
            </p>

            <hr className="my-4" />

            <h4 className="font-bold uppercase">Summary</h4>
            <p className="mt-2 text-gray-600">
              Detail-oriented developer with full-stack knowledge.
            </p>

            <h4 className="mt-5 font-bold uppercase">Experience</h4>
            <p className="mt-2 text-gray-600">
              Created secure APIs and React frontend pages.
            </p>

            <h4 className="mt-5 font-bold uppercase">Education</h4>
            <p className="mt-2 text-gray-600">BCA / Computer Applications</p>
          </div>
        )}

        {template === "minimal" && (
          <div className="h-full text-[10px]">
            <h3 className="text-lg font-semibold">Aarav Sharma</h3>
            <p className="mb-6 text-gray-500">
              Frontend Developer · India
            </p>

            <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Profile
            </h4>
            <p className="text-gray-600">
              Clean and simple resume design focused on readability.
            </p>

            <h4 className="mt-6 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Experience
            </h4>
            <p className="text-gray-600">
              Built premium dashboards and resume pages.
            </p>

            <h4 className="mt-6 mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Skills
            </h4>
            <p className="text-gray-600">
              React · Java · Spring Boot · MySQL
            </p>
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold capitalize text-indigo-300">
        {template}
      </h3>

      <p className="mt-2 text-sm text-slate-300">
        {template === "modern" &&
          "Stylish two-column resume with sidebar."}
        {template === "professional" &&
          "Corporate clean layout for job applications."}
        {template === "minimal" &&
          "Simple, elegant, and distraction-free design."}
      </p>

      <button className="mt-5 w-full rounded-xl bg-indigo-500 py-3 text-sm font-semibold hover:bg-indigo-600">
        {selected ? "Selected" : "Select Template"}
      </button>
    </div>
  );
}