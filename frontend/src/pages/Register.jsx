import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    setMessage("Passwords do not match");
    return;
  }

  try {
    const userData = {
      name: formData.username,   // IMPORTANT
      email: formData.email,
      password: formData.password,
    };

    const response = await registerUser(userData);

    setMessage(response || "Registration successful");

    setTimeout(() => {
      navigate("/login");
    }, 800);
  } catch (error) {
    console.log(error);
    setMessage(error.response?.data || "Registration failed");
  }
};

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      <nav className="flex items-center justify-between px-10 py-6">
        <Link to="/" className="text-2xl font-bold">
          Resume<span className="text-indigo-400">Craft</span>
        </Link>

        <Link
          to="/login"
          className="rounded-lg border border-white/20 px-5 py-2 text-sm hover:bg-white/10"
        >
          Login
        </Link>
      </nav>

      <div className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="hidden flex-col justify-center bg-white/5 p-10 md:flex">
            <p className="mb-4 w-fit rounded-full bg-indigo-500/20 px-4 py-2 text-sm text-indigo-200">
              Join ResumeCraft
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Start building your resume today
            </h1>

            <p className="mt-5 text-slate-300">
              Create your account and get access to modern resume templates,
              live preview and PDF download.
            </p>

            <div className="mt-8 space-y-4 text-sm text-slate-300">
              <p>✓ Free to start</p>
              <p>✓ No design skills needed</p>
              <p>✓ ATS friendly templates</p>
              <p>✓ Fast and easy builder</p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white p-8 text-slate-900 md:p-10">
            <h2 className="text-3xl font-bold">Create Account</h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign up to start building your resume.
            </p>

            {message && (
                <p className="mt-4 mb-4 rounded-lg bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
                {message}
                </p>
            )}

            {/* FORM */}
            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <input
                type="text"
                name="username"
                placeholder="Enter username"
                value={formData.username}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                required
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700"
              >
                Register
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-indigo-600">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}