import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Bell,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Droplets,
  HeartHandshake,
  MapPin,
  Navigation,
  Search,
  ShieldCheck,
  Siren,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import bloodDropImage from '../assets/blood-drop.svg';

const stats = [
  {
    label: 'Total Donors',
    value: '10,245',
    icon: Users,
    tone: 'bg-red-50 text-red-600',
  },
  {
    label: 'Blood Requests',
    value: '850',
    icon: Droplets,
    tone: 'bg-blue-50 text-blue-600',
  },
  {
    label: 'Emergency Requests',
    value: '245',
    icon: AlertTriangle,
    tone: 'bg-amber-50 text-amber-600',
  },
  {
    label: 'Successful Connections',
    value: '7,820',
    icon: BadgeCheck,
    tone: 'bg-emerald-50 text-emerald-600',
  },
];

const donors = [
  {
    name: 'Rahul Kumar',
    distance: '2.4 km',
    blood: 'A+',
    age: 24,
    gender: 'Male',
    status: 'Available',
    initials: 'RK',
  },
  {
    name: 'Priya Sharma',
    distance: '3.8 km',
    blood: 'A+',
    age: 22,
    gender: 'Female',
    status: 'Available',
    initials: 'PS',
  },
  {
    name: 'Amit Verma',
    distance: '5.1 km',
    blood: 'A+',
    age: 26,
    gender: 'Male',
    status: 'Available',
    initials: 'AV',
  },
  {
    name: 'Neha Singh',
    distance: '6.7 km',
    blood: 'A+',
    age: 23,
    gender: 'Female',
    status: 'Available',
    initials: 'NS',
  },
];

const bloodGroups = [
  { group: 'A+', value: 2350, percentage: 78 },
  { group: 'A-', value: 650, percentage: 22 },
  { group: 'B+', value: 1980, percentage: 66 },
  { group: 'B-', value: 420, percentage: 14 },
  { group: 'AB+', value: 680, percentage: 23 },
  { group: 'AB-', value: 210, percentage: 7 },
  { group: 'O+', value: 2890, percentage: 96 },
  { group: 'O-', value: 155, percentage: 5 },
];

export default function DashboardPage() {
  const user = useSelector((state: RootState) => state.auth.user);

  const firstName = user?.name?.split(' ')[0] || 'User';

  return (
    <div className="space-y-6">

      {/* ========================================================= */}
      {/* WELCOME / HERO */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-6 text-white shadow-[0_25px_70px_rgba(185,28,28,0.18)] sm:p-8 lg:p-10">

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />

        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-red-400/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">

          {/* Text */}
          <div className="max-w-2xl">

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-300" />
              LifeLink Network Active
            </div>

            <p className="text-sm font-medium text-red-100">
              Welcome back, {firstName}
            </p>

            <h1 className="mt-2 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Every drop
              <br />
              can save a life.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-6 text-red-100 sm:text-base">
              Find compatible donors, respond to emergency blood requests,
              track your donations and help your community when it matters
              most.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to="/dashboard/donors"
                className="group inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-red-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-red-50"
              >
                <Search className="h-4 w-4" />
                Find Donors
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <Link
                to="/dashboard/requests"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15"
              >
                <Droplets className="h-4 w-4" />
                Create Request
              </Link>

            </div>

            {/* Trust indicators */}
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs text-red-100">

              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-300" />
                Verified donors
              </span>

              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-green-300" />
                Secure platform
              </span>

              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-yellow-300" />
                Real-time alerts
              </span>

            </div>
          </div>

          {/* Blood visual */}
          <div className="relative flex shrink-0 items-center justify-center lg:w-[390px]">

            <div className="absolute h-64 w-64 rounded-full bg-white/10 blur-3xl" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/10 bg-white/10 backdrop-blur-sm sm:h-72 sm:w-72">

              <div className="flex h-52 w-52 items-center justify-center rounded-full bg-white/10">

                <img
                  src={bloodDropImage}
                  alt="LifeLink blood donation"
                  className="h-40 w-40 object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,0.25)] sm:h-44 sm:w-44"
                />

              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -left-1 top-3 rounded-2xl border border-white/10 bg-white p-3 text-gray-800 shadow-2xl sm:left-0">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <HeartHandshake className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-[10px] font-medium text-gray-400">
                    Active emergency
                  </p>

                  <p className="text-sm font-black">
                    O− Blood Needed
                  </p>
                </div>

              </div>

            </div>

            {/* Location card */}
            <div className="absolute -bottom-2 right-0 rounded-2xl border border-gray-100 bg-white p-3 text-gray-800 shadow-2xl">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <Navigation className="h-4 w-4" />
                </div>

                <div>
                  <p className="text-[10px] text-gray-400">
                    Nearest donor
                  </p>

                  <p className="text-sm font-black">
                    2.4 km away
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* STATS */}
      {/* ========================================================= */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="group rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >

            <div className="flex items-center gap-4">

              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${tone} transition group-hover:scale-105`}
              >
                <Icon className="h-6 w-6" />
              </div>

              <div>
                <div className="text-2xl font-black text-gray-900">
                  {value}
                </div>

                <div className="mt-1 text-xs font-medium text-gray-500">
                  {label}
                </div>
              </div>

            </div>

          </div>
        ))}

      </section>

      {/* ========================================================= */}
      {/* SOS / EMERGENCY QUICK ACTION */}
      {/* ========================================================= */}

      <section className="grid gap-5 lg:grid-cols-[1.5fr_0.5fr]">

        <div className="overflow-hidden rounded-3xl border border-red-100 bg-gradient-to-r from-red-50 to-white p-5 sm:p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-100">
                <Siren className="h-5 w-5" />
              </div>

              <div>

                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />

                  <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                    SOS / Accident Alert
                  </span>
                </div>

                <h2 className="mt-1 text-lg font-black text-gray-900 sm:text-xl">
                  Need immediate help?
                </h2>

                <p className="mt-1 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm">
                  Send your emergency location and alert your saved contacts
                  instantly.
                </p>

              </div>

            </div>

            <Link
              to="/dashboard/emergency"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              <Siren className="h-4 w-4" />
              Open SOS
            </Link>

          </div>

        </div>

        {/* Notification */}
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Bell className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-medium text-gray-400">
                Notifications
              </p>

              <p className="text-lg font-black text-gray-900">
                2 new alerts
              </p>
            </div>

          </div>

          <Link
            to="/dashboard/requests"
            className="mt-4 flex items-center justify-between text-xs font-bold text-red-600"
          >
            View notifications
            <ChevronRight className="h-4 w-4" />
          </Link>

        </div>

      </section>

      {/* ========================================================= */}
      {/* SEARCH + EMERGENCY REQUEST */}
      {/* ========================================================= */}

      <section className="grid gap-5 xl:grid-cols-[1.45fr_0.55fr]">

        {/* Search */}
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Search className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Smart donor search
                </p>

                <h2 className="mt-1 text-xl font-black text-gray-900">
                  Find compatible donors
                </h2>
              </div>

            </div>

          </div>

          <div className="grid gap-3 md:grid-cols-[0.8fr_1.2fr_0.7fr_auto]">

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3 transition focus-within:border-red-300 focus-within:bg-white">

              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Blood Group
              </label>

              <select className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none">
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

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3 transition focus-within:border-red-300 focus-within:bg-white">

              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Location
              </label>

              <div className="flex items-center gap-2">

                <MapPin className="h-4 w-4 shrink-0 text-red-500" />

                <input
                  className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none placeholder:text-gray-400"
                  placeholder="City or area"
                />

              </div>

            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3">

              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Radius
              </label>

              <select className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none">
                <option>10 km</option>
                <option>25 km</option>
                <option>50 km</option>
              </select>

            </div>

            <Link
              to="/dashboard/donors"
              className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              <Search className="h-4 w-4" />
              Search
            </Link>

          </div>

        </div>

        {/* Emergency request */}
        <div className="rounded-3xl border border-red-100 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Emergency
              </p>

              <h2 className="mt-1 text-lg font-black text-gray-900">
                Blood needed now
              </h2>
            </div>

          </div>

          <div className="mt-5 rounded-2xl bg-red-50 p-4">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-lg font-black text-red-600">
                  O− Blood
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  City Hospital, Sonipat
                </p>
              </div>

              <div className="rounded-xl bg-white px-3 py-2 text-center shadow-sm">

                <p className="text-lg font-black text-gray-900">
                  2
                </p>

                <p className="text-[9px] uppercase text-gray-400">
                  Units
                </p>

              </div>

            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-gray-500">
              <Clock3 className="h-3.5 w-3.5" />
              Required today by 5 PM
            </div>

          </div>

          <Link
            to="/dashboard/requests"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            View Emergency Request
            <ArrowRight className="h-4 w-4" />
          </Link>

        </div>

      </section>

      {/* ========================================================= */}
      {/* NEARBY DONORS + BLOOD STATS */}
      {/* ========================================================= */}

      <section className="grid gap-5 xl:grid-cols-[1.45fr_0.55fr]">

        {/* Donors */}
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-5 flex items-end justify-between">

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Available nearby
              </p>

              <h2 className="mt-1 text-2xl font-black text-gray-900">
                Nearby Donors
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Compatible donors currently available.
              </p>
            </div>

            <Link
              to="/dashboard/donors"
              className="hidden items-center gap-1 text-xs font-bold text-red-600 sm:flex"
            >
              View All
              <ChevronRight className="h-4 w-4" />
            </Link>

          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {donors.map((donor) => (
              <div
                key={donor.name}
                className="group rounded-2xl border border-gray-100 bg-gray-50/60 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-red-100 hover:bg-white hover:shadow-lg"
              >

                <div className="flex items-center gap-3">

                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 to-red-100 text-sm font-black text-red-600">

                    {donor.initials}

                    <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />

                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="truncate text-sm font-bold text-gray-900">
                      {donor.name}
                    </h3>

                    <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                      <MapPin className="h-3 w-3" />
                      {donor.distance} away
                    </div>

                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-xs font-black text-red-600">
                    {donor.blood}
                  </div>

                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">

                  <div className="text-xs text-gray-500">
                    {donor.age} yrs • {donor.gender}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-green-600">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Available
                  </div>

                </div>

                <Link
                  to="/dashboard/donors"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-2.5 text-xs font-bold text-gray-600 transition group-hover:border-red-200 group-hover:text-red-600"
                >
                  View Donor
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

              </div>
            ))}

          </div>

          <Link
            to="/dashboard/donors"
            className="mt-4 flex items-center justify-center gap-1 text-xs font-bold text-red-600 sm:hidden"
          >
            View All Donors
            <ChevronRight className="h-4 w-4" />
          </Link>

        </div>

        {/* Blood statistics */}
        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Donor Network
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-900">
                Blood Groups
              </h2>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Droplets className="h-5 w-5 fill-current" />
            </div>

          </div>

          <div className="mt-6 space-y-4">

            {bloodGroups.map(({ group, value, percentage }) => (
              <div
                key={group}
                className="grid grid-cols-[35px_1fr_45px] items-center gap-3"
              >

                <span className="text-xs font-black text-gray-700">
                  {group}
                </span>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-400 transition-all"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>

                <span className="text-right text-[10px] font-semibold text-gray-400">
                  {value.toLocaleString()}
                </span>

              </div>
            ))}

          </div>

          <div className="mt-6 rounded-2xl bg-gray-50 p-4">

            <div className="flex items-start gap-3">

              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />

              <p className="text-[10px] leading-5 text-gray-500">
                Blood group statistics represent the current LifeLink
                donor network and are updated as donor information changes.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* REQUEST TRACKING */}
      {/* ========================================================= */}

      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Request Tracking
            </p>

            <h2 className="mt-1 text-2xl font-black text-gray-900">
              Your latest blood request
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Track your request from creation to completion.
            </p>
          </div>

          <Link
            to="/dashboard/requests"
            className="text-xs font-bold text-red-600"
          >
            View Request History →
          </Link>

        </div>

        <div className="mt-7 overflow-x-auto pb-2">

          <div className="flex min-w-[700px] items-start">

            {[
              {
                label: 'Request Created',
                active: true,
              },
              {
                label: 'Donors Found',
                active: true,
              },
              {
                label: 'Notifications Sent',
                active: true,
              },
              {
                label: 'Donor Accepted',
                active: false,
              },
              {
                label: 'Blood Collected',
                active: false,
              },
              {
                label: 'Completed',
                active: false,
              },
            ].map((step, index, array) => (
              <div
                key={step.label}
                className="relative flex flex-1 flex-col items-center"
              >

                {index < array.length - 1 && (
                  <div
                    className={`absolute left-1/2 top-4 h-0.5 w-full ${
                      index < 2 ? 'bg-red-500' : 'bg-gray-200'
                    }`}
                  />
                )}

                <div
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full ${
                    step.active
                      ? 'bg-red-600 text-white shadow-lg shadow-red-100'
                      : 'border-2 border-gray-200 bg-white text-gray-300'
                  }`}
                >
                  {step.active ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-gray-200" />
                  )}
                </div>

                <span
                  className={`mt-3 text-center text-[10px] font-bold ${
                    step.active ? 'text-red-600' : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

    </div>
  );
}