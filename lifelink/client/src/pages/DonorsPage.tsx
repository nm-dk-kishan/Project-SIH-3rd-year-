import {
  CheckCircle2,
  Droplets,
  HeartHandshake,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Donor = {
  id: number;
  name: string;
  blood: string;
  distance: number;
  status: 'Available' | 'Busy';
  age: number;
  gender: string;
  lastDonation: string;
  eligible: boolean;
  verified: boolean;
  initials: string;
};

const donors: Donor[] = [
  {
    id: 1,
    name: 'Rahul Kumar',
    blood: 'A+',
    distance: 2.4,
    status: 'Available',
    age: 24,
    gender: 'Male',
    lastDonation: '3 months ago',
    eligible: true,
    verified: true,
    initials: 'RK',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    blood: 'O-',
    distance: 3.8,
    status: 'Available',
    age: 22,
    gender: 'Female',
    lastDonation: '4 months ago',
    eligible: true,
    verified: true,
    initials: 'PS',
  },
  {
    id: 3,
    name: 'Amit Verma',
    blood: 'B+',
    distance: 5.1,
    status: 'Busy',
    age: 26,
    gender: 'Male',
    lastDonation: '1 month ago',
    eligible: false,
    verified: true,
    initials: 'AV',
  },
  {
    id: 4,
    name: 'Neha Singh',
    blood: 'A+',
    distance: 6.7,
    status: 'Available',
    age: 23,
    gender: 'Female',
    lastDonation: '5 months ago',
    eligible: true,
    verified: true,
    initials: 'NS',
  },
  {
    id: 5,
    name: 'Arjun Mehta',
    blood: 'O+',
    distance: 7.2,
    status: 'Available',
    age: 28,
    gender: 'Male',
    lastDonation: '4 months ago',
    eligible: true,
    verified: true,
    initials: 'AM',
  },
  {
    id: 6,
    name: 'Simran Kaur',
    blood: 'B-',
    distance: 8.5,
    status: 'Available',
    age: 25,
    gender: 'Female',
    lastDonation: '6 months ago',
    eligible: true,
    verified: true,
    initials: 'SK',
  },
];

const bloodGroups = [
  'All Groups',
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
];

export default function DonorsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [bloodGroup, setBloodGroup] = useState('All Groups');
  const [availability, setAvailability] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredDonors = useMemo(() => {
    return donors.filter((donor) => {
      const matchesSearch = donor.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesBlood =
        bloodGroup === 'All Groups' || donor.blood === bloodGroup;

      const matchesAvailability =
        availability === 'All' || donor.status === availability;

      return matchesSearch && matchesBlood && matchesAvailability;
    });
  }, [search, bloodGroup, availability]);

  return (
    <div className="min-h-screen bg-[#f8f9fb]">

      {/* ===================================================== */}
      {/* PAGE HEADER */}
      {/* ===================================================== */}

      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-7 lg:px-8">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-red-600">
                <Droplets className="h-4 w-4" />
                LifeLink Donor Network
              </div>

              <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                Find Blood Donors
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                Find compatible, verified and eligible donors near your
                location during an emergency.
              </p>
            </div>

            <div className="flex items-center gap-3">

              <div className="hidden rounded-2xl border border-green-100 bg-green-50 px-4 py-3 sm:block">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" />
                  <span className="text-sm font-bold text-green-700">
                    Network Active
                  </span>
                </div>

                <p className="mt-1 text-xs text-green-600">
                  Donors are responding
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-5 py-6 lg:px-8">

        {/* ===================================================== */}
        {/* EMERGENCY BANNER */}
        {/* ===================================================== */}

        <div className="mb-6 overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-red-700 p-5 text-white shadow-[0_15px_40px_rgba(220,38,38,0.15)] sm:p-6">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                <Zap className="h-6 w-6 fill-current" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                  <span className="text-xs font-bold uppercase tracking-wider text-red-100">
                    Emergency mode
                  </span>
                </div>

                <h2 className="mt-1 text-xl font-black">
                  Need blood urgently?
                </h2>

                <p className="mt-1 max-w-xl text-sm text-red-100">
                  Create an emergency request and LifeLink will notify
                  compatible donors near you.
                </p>
              </div>

            </div>

            <button
              onClick={() => navigate('/dashboard/emergency')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-red-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-red-50"
            >
              <HeartHandshake className="h-4 w-4" />
              Create Emergency Request
            </button>

          </div>
        </div>

        {/* ===================================================== */}
        {/* SEARCH & FILTERS */}
        {/* ===================================================== */}

        <div className="mb-6 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

            {/* Search */}
            <div className="relative flex-1">

              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search donor by name..."
                className="h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-4 text-sm outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-50"
              />

            </div>

            {/* Blood group */}
            <div className="relative">

              <Droplets className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-red-500" />

              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="h-12 min-w-[170px] appearance-none rounded-2xl border border-gray-200 bg-gray-50 pl-11 pr-10 text-sm font-medium text-gray-700 outline-none transition focus:border-red-400 focus:bg-white"
              >
                {bloodGroups.map((group) => (
                  <option key={group}>{group}</option>
                ))}
              </select>

            </div>

            {/* Filter button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 text-sm font-bold transition ${
                showFilters
                  ? 'border-red-200 bg-red-50 text-red-600'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

          </div>

          {/* Advanced filters */}
          {showFilters && (
            <div className="mt-5 border-t border-gray-100 pt-5">

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-500">
                    Availability
                  </label>

                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm outline-none"
                  >
                    <option value="All">All Donors</option>
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-500">
                    Location
                  </label>

                  <button className="flex h-11 w-full items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 text-left text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-red-500" />
                    Near my location
                  </button>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-500">
                    Eligibility
                  </label>

                  <button className="flex h-11 w-full items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 text-left text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Eligible donors
                  </button>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-gray-500">
                    Verification
                  </label>

                  <button className="flex h-11 w-full items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 text-left text-sm text-gray-600">
                    <ShieldCheck className="h-4 w-4 text-blue-500" />
                    Verified donors
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* ===================================================== */}
        {/* RESULT SUMMARY */}
        {/* ===================================================== */}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-xl font-black text-gray-900">
              Available Donors
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredDonors.length} compatible donors found near you
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <MapPin className="h-3.5 w-3.5" />
            Sorted by distance
          </div>

        </div>

        {/* ===================================================== */}
        {/* DONOR CARDS */}
        {/* ===================================================== */}

        {filteredDonors.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

            {filteredDonors.map((donor) => (
              <div
                key={donor.id}
                className="group rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
              >

                {/* Top */}
                <div className="flex items-start justify-between">

                  <div className="flex items-center gap-4">

                    <div className="relative">

                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 to-red-100 text-sm font-black text-red-600">
                        {donor.initials}
                      </div>

                      {donor.verified && (
                        <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-blue-500 text-white">
                          <CheckCircle2 className="h-3 w-3" />
                        </div>
                      )}

                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {donor.name}
                      </h3>

                      <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-400">
                        <MapPin className="h-3 w-3" />
                        {donor.distance} km away
                      </div>
                    </div>

                  </div>

                  {/* Blood group */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-sm font-black text-red-600">
                    {donor.blood}
                  </div>

                </div>

                {/* Status */}
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-gray-50 px-4 py-3">

                  <div className="flex items-center gap-2">

                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        donor.status === 'Available'
                          ? 'bg-green-500'
                          : 'bg-amber-500'
                      }`}
                    />

                    <span
                      className={`text-xs font-bold ${
                        donor.status === 'Available'
                          ? 'text-green-600'
                          : 'text-amber-600'
                      }`}
                    >
                      {donor.status}
                    </span>

                  </div>

                  <span className="text-xs text-gray-400">
                    {donor.eligible ? 'Eligible to donate' : 'Temporarily unavailable'}
                  </span>

                </div>

                {/* Details */}
                <div className="mt-5 grid grid-cols-2 gap-3">

                  <div className="rounded-xl border border-gray-100 p-3">
                    <div className="text-[11px] font-medium text-gray-400">
                      Age / Gender
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                      <UserRound className="h-3.5 w-3.5 text-gray-400" />
                      {donor.age} / {donor.gender}
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-100 p-3">
                    <div className="text-[11px] font-medium text-gray-400">
                      Last Donation
                    </div>

                    <div className="mt-1 text-sm font-semibold text-gray-700">
                      {donor.lastDonation}
                    </div>
                  </div>

                </div>

                {/* Verification */}
                <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">

                  <ShieldCheck className="h-4 w-4 text-blue-500" />

                  <span>
                    Verified LifeLink donor
                  </span>

                </div>

                {/* Action */}
                <button
                  disabled={donor.status !== 'Available' || !donor.eligible}
                  className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition ${
                    donor.status === 'Available' && donor.eligible
                      ? 'bg-red-600 text-white shadow-lg shadow-red-100 hover:-translate-y-0.5 hover:bg-red-700'
                      : 'cursor-not-allowed bg-gray-100 text-gray-400'
                  }`}
                >
                  <HeartHandshake className="h-4 w-4" />

                  {donor.status === 'Available' && donor.eligible
                    ? 'Send Blood Request'
                    : 'Currently Unavailable'}
                </button>

              </div>
            ))}

          </div>
        ) : (
          /* Empty state */
          <div className="rounded-3xl border border-dashed border-gray-200 bg-white px-6 py-16 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <Search className="h-7 w-7" />
            </div>

            <h3 className="mt-5 text-xl font-black text-gray-900">
              No donors found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              Try changing the blood group, availability or search
              criteria to find more compatible donors.
            </p>

            <button
              onClick={() => {
                setSearch('');
                setBloodGroup('All Groups');
                setAvailability('All');
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white"
            >
              <X className="h-4 w-4" />
              Clear Filters
            </button>

          </div>
        )}

        {/* ===================================================== */}
        {/* SAFETY INFORMATION */}
        {/* ===================================================== */}

        <div className="mt-8 rounded-3xl border border-blue-100 bg-blue-50/70 p-5">

          <div className="flex items-start gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>

              <h3 className="text-sm font-bold text-blue-900">
                Donor privacy & safety
              </h3>

              <p className="mt-1 max-w-3xl text-xs leading-5 text-blue-700">
                LifeLink only shares the information required to coordinate
                a blood request. Donor contact details and sensitive
                information remain protected until a request is accepted.
              </p>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}