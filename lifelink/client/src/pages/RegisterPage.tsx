import {
  CheckCircle2,
  ChevronRight,
  Droplets,
  HeartHandshake,
  LockKeyhole,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../store/slices/authSlice';

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  role: string;
  phone: string;
  bloodGroup: string;
  city: string;
};

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterForm>({
    name: '', email: '', password: '', role: 'patient', phone: '', bloodGroup: '', city: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof RegisterForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!agreed) {
      setError('Please agree to the LifeLink terms to continue.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, bloodGroup: undefined }),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || 'Unable to create your account.');
      dispatch(setCredentials(result.data));
      navigate('/dashboard');
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to create your account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6f8]">

      {/* ========================================================= */}
      {/* MAIN */}
      {/* ========================================================= */}

      <div className="mx-auto flex min-h-screen max-w-[1500px] items-center justify-center p-4 sm:p-6 lg:p-8">

        <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] bg-white shadow-[0_30px_100px_rgba(15,23,42,0.12)] lg:grid-cols-[0.9fr_1.1fr]">

          {/* ===================================================== */}
          {/* LEFT BRAND PANEL */}
          {/* ===================================================== */}

          <section className="relative hidden overflow-hidden bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-10 text-white lg:flex lg:flex-col lg:justify-between">

            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[55px] border-white/5" />

            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-red-400/10 blur-3xl" />

            <div className="relative z-10">

              {/* Logo */}
              <div className="flex items-center gap-3">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur">
                  <Droplets className="h-6 w-6 fill-current" />
                </div>

                <div>
                  <div className="text-2xl font-black tracking-tight">
                    LifeLink
                  </div>

                  <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-red-100">
                    Smart Blood Network
                  </div>
                </div>

              </div>

              {/* Hero */}
              <div className="mt-20 max-w-md">

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-green-300" />
                  Join the LifeLink Network
                </div>

                <h1 className="text-5xl font-black leading-[1.05] tracking-tight">
                  Be there when
                  <br />
                  someone needs
                  <br />
                  <span className="text-red-100">you most.</span>
                </h1>

                <p className="mt-6 text-sm leading-6 text-red-100">
                  Create your LifeLink account and connect with donors,
                  hospitals, blood banks and emergency support through one
                  intelligent platform.
                </p>

              </div>

              {/* Features */}
              <div className="relative mt-12 space-y-3">

                <Feature
                  icon={HeartHandshake}
                  title="Connect & Save Lives"
                  text="Find compatible blood donors quickly."
                />

                <Feature
                  icon={ShieldCheck}
                  title="Verified Network"
                  text="Trusted users and secure information."
                />

                <Feature
                  icon={Phone}
                  title="Emergency SOS"
                  text="Alert your emergency contacts instantly."
                />

              </div>

            </div>

            {/* Bottom */}
            <div className="relative z-10 mt-10 border-t border-white/10 pt-5 text-xs text-red-100">
              LifeLink • Smart Blood Donation & Emergency Management System
            </div>

          </section>

          {/* ===================================================== */}
          {/* REGISTER FORM */}
          {/* ===================================================== */}

          <section className="p-5 sm:p-8 lg:p-10">

            {/* Mobile logo */}
            <div className="mb-8 flex items-center justify-center lg:hidden">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <Droplets className="h-6 w-6 fill-current" />
                </div>

                <div>
                  <div className="text-xl font-black text-gray-900">
                    Life<span className="text-red-600">Link</span>
                  </div>

                  <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    Smart Blood Network
                  </div>
                </div>

              </div>

            </div>

            {/* Heading */}
            <div className="mb-7">

              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <UserRound className="h-5 w-5" />
              </div>

              <h2 className="text-3xl font-black tracking-tight text-gray-900">
                Create your account
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Join LifeLink and become part of a life-saving network.
              </p>

            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>

              {/* Name + Role */}
              <div className="grid gap-4 sm:grid-cols-2">

                <FormField
                  label="Full Name"
                  placeholder="Rahul Kumar"
                  icon={UserRound}
                  value={form.name}
                  onChange={(value) => updateField('name', value)}
                />

                <div>

                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Account Type
                  </label>

                  <select value={form.role} onChange={(event) => updateField('role', event.target.value)} className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-medium text-gray-700 outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50">
                    <option value="patient">Patient / Family</option>
                    <option value="donor">Blood Donor</option>
                    <option value="hospital">Hospital</option>
                    <option value="blood_bank">Blood Bank</option>
                  </select>

                </div>

              </div>

              {/* Email */}
              <FormField
                label="Email Address"
                placeholder="you@example.com"
                type="email"
                value={form.email}
                onChange={(value) => updateField('email', value)}
              />

              {/* Phone */}
              <FormField
                label="Mobile Number"
                placeholder="+91 98765 43210"
                type="tel"
                icon={Phone}
                value={form.phone}
                onChange={(value) => updateField('phone', value)}
              />

              {/* Blood + City */}
              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Blood Group
                  </label>

                  <div className="relative">

                    <Droplets className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-red-500" />

                    <select value={form.bloodGroup} onChange={(event) => updateField('bloodGroup', event.target.value)} className="w-full appearance-none rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm font-bold text-gray-700 outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50">
                      <option value="">Select blood group</option>
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                      <option>O+</option>
                      <option>O-</option>
                    </select>

                  </div>

                </div>

                <FormField
                  label="City"
                  placeholder="Sonipat"
                  icon={MapPin}
                  value={form.city}
                  onChange={(value) => updateField('city', value)}
                />

              </div>

              {/* Password */}
              <FormField
                label="Password"
                placeholder="Create a strong password"
                type="password"
                icon={LockKeyhole}
                value={form.password}
                onChange={(value) => updateField('password', value)}
              />

              {/* Terms */}
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4">

                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-red-600"
                />

                <span className="text-xs leading-5 text-gray-500">
                  I agree to the LifeLink terms and understand that my
                  information may be used to provide blood donation and
                  emergency services.
                </span>

              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                {isSubmitting ? 'Creating account...' : 'Create LifeLink Account'}

                <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>

              {error && <p className="text-center text-sm font-medium text-red-600">{error}</p>}

            </form>

            {/* Trust */}
            <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-gray-400">

              <ShieldCheck className="h-4 w-4 text-green-500" />

              Your information is protected by LifeLink

            </div>

            {/* Login */}
            <div className="mt-6 border-t border-gray-100 pt-6 text-center text-sm text-gray-500">

              Already have an account?

              <Link
                to="/login"
                className="ml-1 font-bold text-red-600 transition hover:text-red-700"
              >
                Login
              </Link>

            </div>

          </section>

        </div>

      </div>
    </div>
  );
}

/* ============================================================= */
/* FORM FIELD */
/* ============================================================= */

function FormField({
  label,
  placeholder,
  type = 'text',
  icon: Icon,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  type?: string;
  icon?: typeof UserRound;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>

      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
        {label}
      </label>

      <div className="relative">

        {Icon && (
          <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        )}

        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 text-sm font-medium text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50 ${
            Icon ? 'pl-11 pr-4' : 'px-4'
          }`}
        />

      </div>

    </div>
  );
}

/* ============================================================= */
/* FEATURE */
/* ============================================================= */

function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: typeof HeartHandshake;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
        <Icon className="h-4 w-4" />
      </div>

      <div>
        <p className="text-xs font-bold">
          {title}
        </p>

        <p className="mt-0.5 text-[10px] text-red-100">
          {text}
        </p>
      </div>

      <CheckCircle2 className="ml-auto h-4 w-4 text-green-300" />

    </div>
  );
}