import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ModernTemplate from "../components/ModernTemplate";
import ProfessionalTemplate from "../components/ProfessionalTemplate";
import MinimalTemplate from "../components/MinimalTemplate";
import { getResumeById, saveResume } from "../services/resumeService";
import { useRef } from "react";
import html2pdf from "html2pdf.js";

export default function Builder() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const id = params.get("id");
  const selectedTemplate = params.get("template") || "modern";

  const resumeRef = useRef();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
  });

  useEffect(() => {
    if (id) {
      loadResume();
    }
  }, [id]);

  const loadResume = async () => {
    try {
      const data = await getResumeById(id);
      setFormData({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        summary: data.summary || "",
        education: data.education || "",
        skills: data.skills || "",
        experience: data.experience || "",
        projects: data.projects || "",
      });
    } catch (error) {
      console.log("Failed to load resume", error);
      alert("Failed to load resume");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSaveResume = async () => {
    try {
      await saveResume({
        id: id ? Number(id) : null,
        ...formData,
        template: selectedTemplate,
      });

      alert(id ? "✅ Resume Updated Successfully" : "✅ Resume Saved Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("❌ Failed to save resume");
    }
  };

  const renderTemplate = () => {
    if (selectedTemplate === "professional") {
      return <ProfessionalTemplate data={formData} />;
    }

    if (selectedTemplate === "minimal") {
      return <MinimalTemplate data={formData} />;
    }

    return <ModernTemplate data={formData} />;
  };

 const handleDownloadPDF = () => {
  const element = resumeRef.current;

  const opt = {
    margin: 0,
    filename: "resume.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
    },
    jsPDF: {
      unit: "px",
      format: [800, 1100],
      orientation: "portrait",
    },
  };

  html2pdf().set(opt).from(element).save();
};

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <h1 className="text-2xl font-bold">
          Resume<span className="text-indigo-400">Craft</span>
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/10"
        >
          Back to Dashboard
        </button>
      </nav>

      <div className="grid gap-8 p-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mb-2 text-2xl font-bold">
            {id ? "Edit Resume" : "Create Resume"}
          </h2>

          <p className="mb-6 text-sm text-slate-400">
            Fill your information and preview will update instantly.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
              />
            </div>

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <textarea
              name="summary"
              placeholder="Professional Summary"
              value={formData.summary}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <textarea
              name="education"
              placeholder="Education"
              value={formData.education}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <textarea
              name="skills"
              placeholder="Skills"
              value={formData.skills}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <textarea
              name="experience"
              placeholder="Experience"
              value={formData.experience}
              onChange={handleChange}
              rows="4"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <textarea
              name="projects"
              placeholder="Projects"
              value={formData.projects}
              onChange={handleChange}
              rows="4"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />

            <button
              type="button"
              onClick={handleSaveResume}
              className="w-full rounded-xl bg-indigo-500 py-3 font-semibold hover:bg-indigo-600"
            >
              {id ? "Update Resume" : "Save Resume"}
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Live Preview</h2>
              <p className="text-sm capitalize text-slate-400">
                Template: {selectedTemplate}
              </p>
            </div>

            <button
            onClick={handleDownloadPDF}
            className="rounded-xl bg-indigo-500 px-4 py-2 text-sm hover:bg-indigo-600"
            >
            Download PDF
            </button>
          </div>

          <div className="flex justify-center overflow-auto rounded-2xl bg-white p-6">
            <div id="resume-pdf" ref={resumeRef}>
                {renderTemplate()}
            </div>
            </div>
        </div>
      </div>
    </div>
  );
}