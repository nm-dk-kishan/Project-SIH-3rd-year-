import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setCredentials } from '../store/slices/authSlice';
import bloodDropImage from '../assets/blood-drop.svg';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: 'patient@lifelink.dev',
    password: 'Patient@123',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    dispatch(
      setCredentials({
        user: {
          id: 'demo-user',
          name: 'Rahul Kumar',
          email: form.email,
          role: 'patient',
        },
        token: 'demo-token',
      }),
    );

    navigate('/dashboard');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fff7f7]">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-red-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full bg-red-100/60 blur-3xl" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-red-100 bg-white shadow-[0_25px_80px_rgba(185,28,28,0.12)] lg:grid-cols-2">

          {/* ===================================================== */}
          {/* LEFT SIDE - BRAND / HERO */}
          {/* ===================================================== */}

          <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#b91c1c] via-[#dc2626] to-[#991b1b] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">

            {/* Decorative circles */}
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full border-[60px] border-white/5" />

            {/* Logo */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-lg">
                <span className="text-2xl">🩸</span>
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  LifeLink
                </h2>
                <p className="text-xs text-red-100">
                  Smart Emergency Network
                </p>
              </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 py-12">

              <div className="mb-8 flex justify-center">
                <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">

                  {/* Glow */}
                  <div className="absolute h-52 w-52 rounded-full bg-white/10 blur-2xl" />

                  <img
                    src={bloodDropImage}
                    alt="LifeLink Blood Donation"
                    className="relative z-10 h-48 w-48 object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.25)]"
                  />
                </div>
              </div>

              <div className="text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-red-100">
                  Every Drop Matters
                </p>

                <h1 className="text-4xl font-black leading-tight xl:text-5xl">
                  Give Blood.
                  <br />
                  <span className="text-red-100">Give Hope.</span>
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-red-100 xl:text-base">
                  Connect with blood donors, hospitals and emergency
                  services when every second matters.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="relative z-10 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-xl">🚨</div>
                <p className="mt-2 text-xs font-medium text-red-50">
                  Emergency
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-xl">🩸</div>
                <p className="mt-2 text-xs font-medium text-red-50">
                  Blood Network
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur-sm">
                <div className="text-xl">❤️</div>
                <p className="mt-2 text-xs font-medium text-red-50">
                  Save Lives
                </p>
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* RIGHT SIDE - LOGIN */}
          {/* ===================================================== */}

          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

            <div className="w-full max-w-md">

              {/* Mobile logo */}
              <div className="mb-8 flex items-center gap-3 lg:hidden">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-200">
                  <span className="text-2xl">🩸</span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    LifeLink
                  </h2>
                  <p className="text-xs text-gray-500">
                    Smart Emergency Network
                  </p>
                </div>
              </div>

              {/* Heading */}
              <div className="mb-8">

                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">
                  <span className="text-xl">👋</span>
                </div>

                <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                  Welcome back
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Sign in to access your LifeLink emergency dashboard.
                </p>
              </div>

              {/* Demo account */}
              <div className="mb-6 rounded-2xl border border-red-100 bg-red-50/70 p-4">
                <div className="flex gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100">
                    <span>💡</span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-red-800">
                      Demo account
                    </p>

                    <p className="mt-1 text-xs leading-5 text-red-600">
                      A demo patient account is already filled in.
                      You can login directly.
                    </p>
                  </div>

                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email address
                  </label>

                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      ✉
                    </span>

                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          email: e.target.value,
                        })
                      }
                      className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="block text-sm font-semibold text-gray-700">
                      Password
                    </label>

                    <button
                      type="button"
                      className="text-xs font-semibold text-red-600 hover:text-red-700"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      🔒
                    </span>

                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          password: e.target.value,
                        })
                      }
                      className="h-14 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-12 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                      placeholder="Enter your password"
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>

                {/* Remember */}
                <div className="flex items-center gap-2">
                  <input
                    id="remember"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />

                  <label
                    htmlFor="remember"
                    className="text-sm text-gray-500"
                  >
                    Remember me
                  </label>
                </div>

                {/* Login */}
                <button
                  type="submit"
                  className="group relative flex h-14 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-red-700 text-sm font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-200 active:translate-y-0"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Login to LifeLink
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </button>

              </form>

              {/* Register */}
              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">
                  OR
                </span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <p className="text-center text-sm text-gray-500">
                New to LifeLink?{' '}
                <Link
                  to="/register"
                  className="font-bold text-red-600 transition hover:text-red-700"
                >
                  Create an account
                </Link>
              </p>

              {/* Footer */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
                <span>🔒</span>
                <span>Your information is securely protected</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}