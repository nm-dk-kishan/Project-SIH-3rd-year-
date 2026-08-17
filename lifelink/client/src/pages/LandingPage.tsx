import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Droplets,
  Heart,
  HeartHandshake,
  MapPin,
  Menu,
  Navigation,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import bloodDropImage from '../assets/blood-drop.svg';

const statCards = [
  {
    value: '10,245+',
    label: 'Registered Donors',
    icon: Users,
  },
  {
    value: '850+',
    label: 'Blood Requests',
    icon: Droplets,
  },
  {
    value: '245',
    label: 'Emergency Requests',
    icon: HeartHandshake,
  },
  {
    value: '7,820+',
    label: 'Lives Connected',
    icon: ShieldCheck,
  },
];

const donors = [
  {
    name: 'Rahul Kumar',
    distance: '2.4 km',
    bloodGroup: 'A+',
    age: 24,
    gender: 'Male',
    initials: 'RK',
  },
  {
    name: 'Priya Sharma',
    distance: '3.8 km',
    bloodGroup: 'A+',
    age: 22,
    gender: 'Female',
    initials: 'PS',
  },
  {
    name: 'Amit Verma',
    distance: '5.1 km',
    bloodGroup: 'A+',
    age: 26,
    gender: 'Male',
    initials: 'AV',
  },
  {
    name: 'Neha Singh',
    distance: '6.7 km',
    bloodGroup: 'A+',
    age: 23,
    gender: 'Female',
    initials: 'NS',
  },
];

const steps = [
  {
    number: '01',
    icon: UserRound,
    title: 'Create your profile',
    description:
      'Register as a donor, patient, hospital or blood bank and securely manage your information.',
  },
  {
    number: '02',
    icon: MapPin,
    title: 'Find nearby donors',
    description:
      'Discover compatible blood donors near your location using our smart matching network.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Connect & save lives',
    description:
      'Send requests, receive emergency notifications and connect with the right people quickly.',
  },
];

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafafa] text-gray-900">

      {/* ========================================================= */}
      {/* NAVBAR */}
      {/* ========================================================= */}

      <header className="sticky top-0 z-50 border-b border-gray-100/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600 shadow-sm">
              <Droplets className="h-6 w-6 fill-current" />
            </div>

            <div>
              <div className="text-xl font-black tracking-tight text-gray-900">
                Life<span className="text-red-600">Link</span>
              </div>

              <div className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                Smart Blood Network
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            <a
              href="#home"
              className="text-sm font-semibold text-red-600"
            >
              Home
            </a>

            <a
              href="#donors"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-red-600"
            >
              <Users className="h-4 w-4" />
              Find Donors
            </a>

            <a
              href="#requests"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-red-600"
            >
              <CalendarCheck2 className="h-4 w-4" />
              Requests
            </a>

            <a
              href="#how-it-works"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-red-600"
            >
              <Heart className="h-4 w-4" />
              How It Works
            </a>

            <a
              href="#about"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-red-600"
            >
              <CircleDashed className="h-4 w-4" />
              About
            </a>
          </nav>

          {/* Desktop buttons */}
          <div className="hidden items-center gap-3 sm:flex">
            <Link
              to="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-xl"
            >
              Join LifeLink
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-700 lg:hidden"
          >
            {mobileMenu ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileMenu && (
          <div className="border-t border-gray-100 bg-white px-5 py-5 lg:hidden">
            <div className="space-y-2">

              <a
                href="#home"
                onClick={() => setMobileMenu(false)}
                className="block rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
              >
                Home
              </a>

              <a
                href="#donors"
                onClick={() => setMobileMenu(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Find Donors
              </a>

              <a
                href="#requests"
                onClick={() => setMobileMenu(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Requests
              </a>

              <a
                href="#how-it-works"
                onClick={() => setMobileMenu(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                How It Works
              </a>

              <div className="grid grid-cols-2 gap-3 pt-3">
                <Link
                  to="/login"
                  className="rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rounded-xl bg-red-600 py-3 text-center text-sm font-bold text-white"
                >
                  Join Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>

        {/* ========================================================= */}
        {/* HERO */}
        {/* ========================================================= */}

        <section id="home" className="relative overflow-hidden bg-white">

          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-red-50 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-red-50/70 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">

            {/* Hero text */}
            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold text-red-600">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
                </span>

                Emergency blood network is active
              </div>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.02] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
                Every drop can
                <span className="block text-red-600">
                  save a life.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
                LifeLink connects patients, blood donors, hospitals and
                blood banks through one smart emergency response network.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-red-200 transition hover:-translate-y-1 hover:bg-red-700"
                >
                  Find a Blood Donor

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Droplets className="h-4 w-4" />
                  Become a Donor
                </Link>

              </div>

              {/* Trust */}
              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-gray-500">

                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Verified Donors
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  Secure Platform
                </div>

                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-red-500" />
                  Emergency Alerts
                </div>

              </div>
            </div>

            {/* Hero visual */}
            <div className="relative flex min-h-[440px] items-center justify-center">

              {/* Main circle */}
              <div className="relative flex h-[310px] w-[310px] items-center justify-center rounded-full bg-gradient-to-br from-red-50 to-red-100 shadow-[0_30px_100px_rgba(220,38,38,0.15)] sm:h-[380px] sm:w-[380px]">

                <div className="absolute h-[260px] w-[260px] rounded-full border border-red-200 bg-white/60 sm:h-[320px] sm:w-[320px]" />

                <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 shadow-[0_25px_60px_rgba(185,28,28,0.3)] sm:h-64 sm:w-64">

                  <img
                    src={bloodDropImage}
                    alt="LifeLink blood donation"
                    className="h-44 w-44 object-contain drop-shadow-2xl sm:h-52 sm:w-52"
                  />

                </div>
              </div>

              {/* Floating emergency card */}
              <div className="absolute left-0 top-8 rounded-2xl border border-red-100 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:left-2">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <HeartHandshake className="h-5 w-5" />
                  </div>

                  <div>
                    <div className="text-xs font-medium text-gray-400">
                      Emergency Request
                    </div>
                    <div className="mt-1 text-sm font-bold text-gray-800">
                      O− Blood Needed
                    </div>
                  </div>

                </div>

                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  8 donors nearby
                </div>

              </div>

              {/* Floating location card */}
              <div className="absolute bottom-5 right-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:right-2">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Navigation className="h-5 w-5" />
                  </div>

                  <div>
                    <div className="text-xs text-gray-400">
                      Nearest donor
                    </div>
                    <div className="text-sm font-bold text-gray-800">
                      2.4 km away
                    </div>
                  </div>

                </div>

              </div>

              {/* Small heart */}
              <div className="absolute right-8 top-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-red-500 shadow-xl">
                <Heart className="h-5 w-5 fill-current" />
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* STATS */}
        {/* ========================================================= */}

        <section className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">

          <div className="-mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {statCards.map(({ value, label, icon: Icon }) => (
              <div
                key={label}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)]"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <div className="text-2xl font-black text-gray-900">
                      {value}
                    </div>

                    <div className="mt-0.5 text-xs font-medium text-gray-500">
                      {label}
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* ========================================================= */}
        {/* DONORS */}
        {/* ========================================================= */}

        <section
          id="donors"
          className="mx-auto max-w-7xl px-5 py-20 lg:px-8"
        >

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Find help nearby
              </div>

              <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                Nearby blood donors
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Compatible donors who are currently available in your area.
              </p>
            </div>

            <Link
              to="/donors"
              className="group flex items-center gap-1 text-sm font-bold text-red-600"
            >
              View all donors
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {donors.map((donor) => (
              <div
                key={donor.name}
                className="group rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
              >

                <div className="flex items-start justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 to-red-100 text-sm font-black text-red-600">
                    {donor.initials}
                  </div>

                  <div className="rounded-xl bg-red-50 px-3 py-2 text-sm font-black text-red-600">
                    {donor.bloodGroup}
                  </div>

                </div>

                <div className="mt-5">

                  <h3 className="font-bold text-gray-900">
                    {donor.name}
                  </h3>

                  <div className="mt-1 text-xs text-gray-500">
                    {donor.age} years • {donor.gender}
                  </div>

                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Available
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                      <MapPin className="h-3 w-3" />
                      {donor.distance}
                    </div>
                  </div>

                  <Link
                    to="/donors"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-500 transition group-hover:bg-red-600 group-hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                </div>

              </div>
            ))}

          </div>
        </section>

        {/* ========================================================= */}
        {/* EMERGENCY REQUEST */}
        {/* ========================================================= */}

        <section
          id="requests"
          className="mx-auto max-w-7xl px-5 lg:px-8"
        >

          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-6 text-white shadow-[0_25px_70px_rgba(185,28,28,0.2)] sm:p-8 lg:p-10">

            <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">

              <div>

                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  LIVE EMERGENCY REQUEST
                </div>

                <h2 className="text-3xl font-black sm:text-4xl">
                  Someone needs blood right now.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-red-100 sm:text-base">
                  Help connect a patient with compatible donors before time
                  runs out. Your single donation can make a critical
                  difference.
                </p>

              </div>

              <Link
                to="/requests"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-red-600 shadow-xl transition hover:-translate-y-1 hover:bg-red-50"
              >
                View Emergency Requests
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs text-red-200">Blood Group</div>
                <div className="mt-1 text-xl font-black">O−</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs text-red-200">Location</div>
                <div className="mt-1 text-xl font-black">Sonipat</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                <div className="text-xs text-red-200">Units Required</div>
                <div className="mt-1 text-xl font-black">2 Units</div>
              </div>

            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* HOW IT WORKS */}
        {/* ========================================================= */}

        <section
          id="how-it-works"
          className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
        >

          <div className="mx-auto max-w-2xl text-center">

            <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Simple. Fast. Connected.
            </div>

            <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              How LifeLink works
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              From finding a compatible donor to making a successful
              connection, LifeLink keeps the entire process simple.
            </p>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {steps.map(({ number, icon: Icon, title, description }) => (
              <div
                key={number}
                className="relative rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-4xl font-black text-gray-100">
                    {number}
                  </span>

                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {description}
                </p>

              </div>
            ))}

          </div>
        </section>

        {/* ========================================================= */}
        {/* FINAL CTA */}
        {/* ========================================================= */}

        <section
          id="about"
          className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"
        >

          <div className="relative overflow-hidden rounded-[32px] bg-gray-950 px-6 py-12 text-center sm:px-12 sm:py-16">

            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />

            <div className="relative z-10">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-900/40">
                <Droplets className="h-6 w-6 fill-current" />
              </div>

              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-black text-white sm:text-4xl">
                Be someone's reason to hope.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                Join the LifeLink network today and help make emergency
                blood access faster, smarter and more reliable.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Join LifeLink
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/login"
                  className="inline-flex items-center rounded-2xl border border-gray-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/5"
                >
                  Login
                </Link>

              </div>

            </div>
          </div>
        </section>

      </main>

      {/* ========================================================= */}
      {/* FOOTER */}
      {/* ========================================================= */}

      <footer className="border-t border-gray-100 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <div className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-red-600" />
            <span className="font-bold text-gray-900">
              LifeLink
            </span>
          </div>

          <p className="text-xs text-gray-400">
            Connecting people. Saving lives.
          </p>

          <p className="text-xs text-gray-400">
            © 2026 LifeLink
          </p>

        </div>

      </footer>

    </div>
  );
}