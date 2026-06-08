import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { getUserRole } from "../services/tokenService";

export default function Login() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await loginUser(formData);

    const token = response.token || response.data;

    localStorage.setItem("token", token);

   const role = getUserRole();

    if (role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  } catch (error) {
    console.log(error);
    setMessage("Invalid email or password");
  }
};

  // 🔥 Google Login (redirect to backend later)
  const handleGoogleLogin = () => {
    // This will be your Spring Boot OAuth endpoint later
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">
      
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-6">
        <Link to="/" className="text-2xl font-bold">
          Resume<span className="text-indigo-400">Craft</span>
        </Link>

        <Link
          to="/register"
          className="rounded-lg border border-white/20 px-5 py-2 text-sm hover:bg-white/10"
        >
          Create Account
        </Link>
      </nav>

      {/* MAIN */}
      <div className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur-xl md:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="hidden flex-col justify-center bg-white/5 p-10 md:flex">
            <p className="mb-4 w-fit rounded-full bg-indigo-500/20 px-4 py-2 text-sm text-indigo-200">
              Welcome Back
            </p>

            <h1 className="text-4xl font-bold leading-tight">
              Continue building your professional resume
            </h1>

            <p className="mt-5 text-slate-300">
              Login to access your dashboard, saved resumes, templates and PDF
              download options.
            </p>

            <div className="mt-8 space-y-4 text-sm text-slate-300">
              <p>✓ Save multiple resumes</p>
              <p>✓ Edit anytime</p>
              <p>✓ Download as PDF</p>
              <p>✓ Modern premium templates</p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white p-8 text-slate-900 md:p-10">
            <h2 className="text-3xl font-bold">Sign in</h2>

            <p className="mt-2 text-sm text-slate-500">
              Enter your details to continue to ResumeCraft.
            </p>

            {/* 🔥 GOOGLE LOGIN */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white py-3 font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="google"
                className="h-5 w-5"
              />
              Sign in with Google
            </button>

            {/* DIVIDER */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200"></div>
              <span className="text-xs text-slate-400">OR LOGIN WITH EMAIL</span>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>

            {message && (
            <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {message}
            </p>
            )}

            {/* FORM */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>

              {/* EXTRA OPTIONS */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-500">
                  <input type="checkbox" className="rounded" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="font-medium text-indigo-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700"
              >
                Login
              </button>
            </form>

            {/* FOOTER */}
            <p className="mt-6 text-center text-sm text-slate-500">
              Don’t have an account?{" "}
              <Link to="/register" className="font-semibold text-indigo-600">
                Register now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}