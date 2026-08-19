import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BellRing,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Clock3,
  Database,
  Droplets,
  Heart,
  HeartHandshake,
  Hospital,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  Siren,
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
    description: 'Verified active donors',
  },
  {
    value: '850+',
    label: 'Blood Requests',
    icon: Droplets,
    description: 'Requests processed',
  },
  {
    value: '245',
    label: 'Emergency Requests',
    icon: HeartHandshake,
    description: 'Critical cases handled',
  },
  {
    value: '7,820+',
    label: 'Lives Connected',
    icon: ShieldCheck,
    description: 'Successful connections',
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
    response: '~8 min',
  },
  {
    name: 'Priya Sharma',
    distance: '3.8 km',
    bloodGroup: 'A+',
    age: 22,
    gender: 'Female',
    initials: 'PS',
    response: '~11 min',
  },
  {
    name: 'Amit Verma',
    distance: '5.1 km',
    bloodGroup: 'A+',
    age: 26,
    gender: 'Male',
    initials: 'AV',
    response: '~14 min',
  },
  {
    name: 'Neha Singh',
    distance: '6.7 km',
    bloodGroup: 'A+',
    age: 23,
    gender: 'Female',
    initials: 'NS',
    response: '~17 min',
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
    icon: Search,
    title: 'Find compatible help',
    description:
      'Search compatible donors, hospitals and blood inventory using location-aware matching.',
  },
  {
    number: '03',
    icon: BellRing,
    title: 'Send instant alerts',
    description:
      'Emergency requests notify the right people quickly instead of depending on manual phone calls.',
  },
  {
    number: '04',
    icon: HeartHandshake,
    title: 'Connect & save lives',
    description:
      'Track requests from creation to donor confirmation and successful blood connection.',
  },
];

const features = [
  {
    icon: Search,
    title: 'Smart Donor Matching',
    description:
      'Find compatible donors based on blood group, distance, availability and donor status.',
  },
  {
    icon: Siren,
    title: 'SOS Accident Alert',
    description:
      'Trigger an emergency alert with location and configured emergency-contact information.',
  },
  {
    icon: BellRing,
    title: 'Real-time Notifications',
    description:
      'Notify matching donors, hospitals, blood banks and emergency contacts without delay.',
  },
  {
    icon: Database,
    title: 'Blood Bank Inventory',
    description:
      'Track blood groups, available units, incoming donations and critical stock levels.',
  },
  {
    icon: Activity,
    title: 'Transparent Tracking',
    description:
      'Follow the complete request lifecycle from pending to matched, accepted and completed.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Profiles',
    description:
      'Keep role-based information, medical details and emergency contacts protected.',
  },
];

const compatibility = [
  { group: 'O−', gives: 'All blood groups', receives: 'O− only', tone: 'Universal donor' },
  { group: 'O+', gives: 'O+, A+, B+, AB+', receives: 'O−, O+', tone: 'Most common' },
  { group: 'A+', gives: 'A+, AB+', receives: 'A+, A−, O+, O−', tone: 'Compatible' },
  { group: 'B+', gives: 'B+, AB+', receives: 'B+, B−, O+, O−', tone: 'Compatible' },
];

const sosStatuses: Array<{ label: string; status: string; icon: typeof MapPin }> = [
  { label: 'Location', status: 'GPS location ready', icon: MapPin },
  { label: 'Contacts', status: '3 emergency contacts prepared', icon: Users },
  { label: 'Hospitals', status: 'Searching nearby assistance', icon: Hospital },
  { label: 'Blood', status: 'Emergency blood matching ready', icon: Droplets },
];

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSOS, setShowSOS] = useState(false);
  const [sosActivated, setSosActivated] = useState(false);

  const handleSOS = () => {
    setSosActivated(true);
  };

  const closeSOS = () => {
    setShowSOS(false);
    setSosActivated(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafafa] text-gray-900">
      {/* ========================================================= */}
      {/* NAVBAR */}
      {/* ========================================================= */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100/80 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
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

          <nav className="hidden items-center gap-7 lg:flex">
            <a href="#home" className="text-sm font-semibold text-red-600">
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
              href="#features"
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 transition hover:text-red-600"
            >
              <Activity className="h-4 w-4" />
              Features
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

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-700 lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-gray-100 bg-white px-5 py-5 lg:hidden">
            <div className="space-y-2">
              {[
                ['#home', 'Home'],
                ['#donors', 'Find Donors'],
                ['#requests', 'Requests'],
                ['#features', 'Features'],
                ['#how-it-works', 'How It Works'],
                ['#about', 'About'],
              ].map(([href, label], index) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenu(false)}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                    index === 0
                      ? 'bg-red-50 font-semibold text-red-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {label}
                </a>
              ))}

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

      <main className="pt-[76px]">
        {/* ========================================================= */}
        {/* HERO */}
        {/* ========================================================= */}
        <section id="home" className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-red-50 blur-3xl" />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-red-50/70 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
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
                <span className="block text-red-600">save a life.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
                LifeLink connects patients, blood donors, hospitals and blood banks
                through one smart emergency response network.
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

                <button
                  onClick={() => setShowSOS(true)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-6 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                >
                  <Siren className="h-4 w-4" />
                  SOS Demo
                </button>
              </div>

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

            <div className="relative flex min-h-[440px] items-center justify-center">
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

              <div className="absolute left-0 top-8 rounded-2xl border border-red-100 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:left-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-400">Emergency Request</div>
                    <div className="mt-1 text-sm font-bold text-gray-800">O− Blood Needed</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  8 donors nearby
                </div>
              </div>

              <div className="absolute bottom-5 right-0 rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.1)] sm:right-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Navigation className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Nearest donor</div>
                    <div className="text-sm font-bold text-gray-800">2.4 km away</div>
                  </div>
                </div>
              </div>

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
            {statCards.map(({ value, label, icon: Icon, description }) => (
              <div
                key={label}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_10px_35px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-gray-900">{value}</div>
                    <div className="mt-0.5 text-xs font-medium text-gray-500">{label}</div>
                    <div className="mt-1 text-[10px] text-gray-400">{description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* FEATURE GRID */}
        {/* ========================================================= */}
        <section id="features" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              One connected platform
            </div>
            <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              Everything needed for faster emergency response
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              LifeLink combines donor discovery, emergency communication, blood inventory
              and transparent request management in one system.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-black text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
                <div className="mt-5 flex items-center gap-1 text-xs font-bold text-red-600">
                  Learn more <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* DONORS */}
        {/* ========================================================= */}
        <section id="donors" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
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

            <Link to="/login" className="group flex items-center gap-1 text-sm font-bold text-red-600">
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
                  <h3 className="font-bold text-gray-900">{donor.name}</h3>
                  <div className="mt-1 text-xs text-gray-500">
                    {donor.age} years • {donor.gender}
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-green-600">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      Available
                    </span>
                    <span className="text-gray-400">{donor.response}</span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin className="h-3 w-3" />
                    {donor.distance}
                  </div>
                </div>

                <Link
                  to="/donors"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-50 py-2.5 text-xs font-bold text-gray-600 transition hover:bg-red-600 hover:text-white"
                >
                  View Profile
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SOS FEATURE */}
        {/* ========================================================= */}
        <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <div className="overflow-hidden rounded-[32px] border border-red-100 bg-gradient-to-br from-red-50 via-white to-red-50 p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1.5 text-xs font-black text-red-600">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  LIFE-SAVING SOS SYSTEM
                </div>

                <h2 className="max-w-2xl text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                  Accident happens? Help should not depend on a phone call.
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                  LifeLink SOS can share the user's emergency location and configured
                  emergency information with trusted contacts and nearby help.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    'One-tap emergency activation',
                    'Live location sharing',
                    'Emergency contact alerts',
                    'Nearby hospital discovery',
                    'Blood requirement escalation',
                    'Emergency status tracking',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setShowSOS(true)}
                  className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-red-600 px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-red-200 transition hover:-translate-y-1 hover:bg-red-700"
                >
                  <Siren className="h-4 w-4" />
                  Test SOS Flow
                </button>
              </div>

              <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
                <div className="absolute h-72 w-72 animate-pulse rounded-full bg-red-100" />
                <div className="relative flex h-60 w-60 flex-col items-center justify-center rounded-full border-8 border-white bg-gradient-to-br from-red-600 to-red-800 text-white shadow-[0_30px_80px_rgba(185,28,28,0.3)]">
                  <Siren className="h-12 w-12" />
                  <div className="mt-3 text-5xl font-black">SOS</div>
                  <div className="mt-2 text-xs font-bold text-red-100">EMERGENCY READY</div>
                </div>

                <div className="absolute left-0 top-4 rounded-2xl bg-white p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400">Location</div>
                      <div className="text-xs font-black text-gray-800">GPS Ready</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-0 rounded-2xl bg-white p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400">Contacts</div>
                      <div className="text-xs font-black text-gray-800">3 Ready</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* EMERGENCY REQUEST */}
        {/* ========================================================= */}
        <section id="requests" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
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
                  Help connect a patient with compatible donors before time runs out.
                  Your single donation can make a critical difference.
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
        {/* BLOOD COMPATIBILITY */}
        {/* ========================================================= */}
        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Smart matching
              </div>
              <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                Blood compatibility at a glance
              </h2>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                LifeLink can use blood-group compatibility as one part of donor matching,
                together with availability and location.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <Stethoscope className="h-5 w-5 text-blue-600" />
                <p className="text-xs leading-5 text-blue-700">
                  Blood compatibility shown here is for platform education. Actual
                  transfusion decisions must be verified by qualified medical staff.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="grid grid-cols-[80px_1fr_1fr] border-b border-gray-100 bg-gray-50 px-5 py-4 text-xs font-black text-gray-500">
                <div>Group</div>
                <div>Can give to</div>
                <div>Can receive from</div>
              </div>

              {compatibility.map((item) => (
                <div
                  key={item.group}
                  className="grid grid-cols-[80px_1fr_1fr] items-center border-b border-gray-100 px-5 py-5 last:border-0"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-red-600">
                      {item.group}
                    </div>
                    <div className="mt-1 text-[9px] text-gray-400">{item.tone}</div>
                  </div>
                  <div className="text-xs font-semibold text-gray-700">{item.gives}</div>
                  <div className="text-xs font-semibold text-gray-700">{item.receives}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* HOW IT WORKS */}
        {/* ========================================================= */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Simple. Fast. Connected.
            </div>
            <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              How LifeLink works
            </h2>
            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              From finding a compatible donor to making a successful connection,
              LifeLink keeps the entire process simple.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <div
                key={number}
                className="relative rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-4xl font-black text-gray-100">{number}</span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* PLATFORM TRUST */}
        {/* ========================================================= */}
        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-gray-100 bg-white p-6">
              <Clock3 className="h-6 w-6 text-red-600" />
              <h3 className="mt-4 font-black">Built for urgency</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Emergency workflows put critical information and actions first.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-6">
              <Hospital className="h-6 w-6 text-red-600" />
              <h3 className="mt-4 font-black">Connect hospitals</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Hospitals and blood banks can coordinate requests and inventory from one platform.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-100 bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-red-600" />
              <h3 className="mt-4 font-black">Trust & transparency</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Role-based workflows and request status tracking make the process easier to understand.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* FINAL CTA */}
        {/* ========================================================= */}
        <section id="about" className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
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
                Join the LifeLink network today and help make emergency blood access
                faster, smarter and more reliable.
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
      {/* FLOATING SOS */}
      {/* ========================================================= */}
      <button
        onClick={() => setShowSOS(true)}
        aria-label="Open emergency SOS"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-2xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-red-200 transition hover:-translate-y-1 hover:bg-red-700 sm:bottom-7 sm:right-7"
      >
        <Siren className="h-4 w-4" />
        <span className="hidden sm:inline">Emergency SOS</span>
      </button>

      {/* ========================================================= */}
      {/* SOS MODAL */}
      {/* ========================================================= */}
      {showSOS && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-[28px] bg-white shadow-2xl">
            {!sosActivated ? (
              <>
                <div className="bg-gradient-to-br from-red-600 to-red-800 p-7 text-white">
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                      <Siren className="h-6 w-6" />
                    </div>
                    <button
                      onClick={closeSOS}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10"
                      aria-label="Close SOS dialog"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <h2 className="mt-6 text-2xl font-black">Emergency SOS</h2>
                  <p className="mt-2 text-sm leading-6 text-red-100">
                    Activate a simulated LifeLink emergency alert to demonstrate the
                    emergency response flow.
                  </p>
                </div>

                <div className="p-7">
                  <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
                    <div className="flex gap-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <div>
                        <div className="text-sm font-black text-gray-900">
                          What will happen?
                        </div>
                        <ul className="mt-2 space-y-2 text-xs leading-5 text-gray-600">
                          <li>• Current location will be prepared for sharing.</li>
                          <li>• Emergency contacts will be marked for notification.</li>
                          <li>• Nearby emergency assistance can be searched.</li>
                          <li>• Blood requirement can be escalated if needed.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <button
                      onClick={closeSOS}
                      className="rounded-2xl border border-gray-200 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSOS}
                      className="rounded-2xl bg-red-600 py-3.5 text-sm font-black text-white shadow-lg shadow-red-200 hover:bg-red-700"
                    >
                      Activate SOS
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="p-7 text-center">
                  <div className="mx-auto flex h-20 w-20 animate-pulse items-center justify-center rounded-full bg-red-100 text-red-600">
                    <Siren className="h-9 w-9" />
                  </div>

                  <h2 className="mt-6 text-2xl font-black text-gray-900">
                    SOS Alert Activated
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    This is a frontend demonstration. Connect this action to your
                    backend SOS API for real emergency functionality.
                  </p>

                  <div className="mt-6 space-y-3 text-left">
                    {sosStatuses.map(({ label, status, icon: Icon }) => (
                      <div
                        key={label}
                        className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-black text-gray-800">{label}</div>
                          <div className="text-[10px] text-gray-500">{status}</div>
                        </div>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={closeSOS}
                    className="mt-6 w-full rounded-2xl bg-gray-900 py-3.5 text-sm font-bold text-white hover:bg-gray-800"
                  >
                    Close Demo
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* FOOTER */}
      {/* ========================================================= */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-red-600" />
            <span className="font-bold text-gray-900">LifeLink</span>
          </div>

          <p className="text-xs text-gray-400">Connecting people. Saving lives.</p>
          <p className="text-xs text-gray-400">© 2026 LifeLink</p>
        </div>
      </footer>
    </div>
  );
}