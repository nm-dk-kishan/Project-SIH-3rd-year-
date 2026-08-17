import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Droplets,
  Hospital,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';

type RequestStatus =
  | 'Matched'
  | 'In Progress'
  | 'Completed'
  | 'Pending';

type Request = {
  id: number;
  title: string;
  hospital: string;
  location: string;
  blood: string;
  units: number;
  status: RequestStatus;
  urgency: 'Critical' | 'Urgent' | 'Normal';
  requested: string;
  distance: string;
  donors: number;
  accepted: number;
};

const requests: Request[] = [
  {
    id: 1,
    title: 'Urgent O- Blood Request',
    hospital: 'City Hospital',
    location: 'Sonipat, Haryana',
    blood: 'O-',
    units: 2,
    status: 'Matched',
    urgency: 'Critical',
    requested: 'Today, 5:00 PM',
    distance: '2.4 km',
    donors: 8,
    accepted: 3,
  },
  {
    id: 2,
    title: 'AB+ Blood Support',
    hospital: 'LifeCare Center',
    location: 'Sector 14, Sonipat',
    blood: 'AB+',
    units: 3,
    status: 'In Progress',
    urgency: 'Urgent',
    requested: 'Today, 7:30 PM',
    distance: '4.1 km',
    donors: 12,
    accepted: 5,
  },
  {
    id: 3,
    title: 'Emergency Donation',
    hospital: 'Sunrise Clinic',
    location: 'Model Town, Sonipat',
    blood: 'A+',
    units: 1,
    status: 'Completed',
    urgency: 'Urgent',
    requested: 'Yesterday, 4:00 PM',
    distance: '5.8 km',
    donors: 6,
    accepted: 2,
  },
  {
    id: 4,
    title: 'B+ Blood Required',
    hospital: 'MM Hospital',
    location: 'Mullana, Haryana',
    blood: 'B+',
    units: 2,
    status: 'Pending',
    urgency: 'Normal',
    requested: 'Tomorrow, 10:00 AM',
    distance: '8.2 km',
    donors: 0,
    accepted: 0,
  },
];

const workflow = [
  'Request Created',
  'Donors Found',
  'Notifications Sent',
  'Donor Accepted',
  'Blood Collected',
  'Blood Ready',
  'Completed',
];

export default function RequestsPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | RequestStatus>(
    'All',
  );
  const [search, setSearch] = useState('');

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesFilter =
        activeFilter === 'All' || request.status === activeFilter;

      const query = search.toLowerCase();

      const matchesSearch =
        request.title.toLowerCase().includes(query) ||
        request.hospital.toLowerCase().includes(query) ||
        request.blood.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <div className="space-y-6">

      {/* ========================================================= */}
      {/* PAGE HEADER */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-6 text-white shadow-[0_20px_60px_rgba(185,28,28,0.15)] sm:p-8">

        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[45px] border-white/5" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur">

              <Droplets className="h-3.5 w-3.5 fill-current" />

              LifeLink Emergency Network

            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Blood Requests
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-red-100">
              Track blood requests, monitor donor responses and help hospitals
              get the blood they need faster.
            </p>

          </div>

          {/* Quick stats */}

          <div className="grid grid-cols-3 gap-2 sm:gap-3">

            <MiniStat
              value="4"
              label="Requests"
            />

            <MiniStat
              value="26"
              label="Donors Found"
            />

            <MiniStat
              value="10"
              label="Accepted"
            />

          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* SEARCH + FILTER */}
      {/* ========================================================= */}

      <section className="rounded-3xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          {/* Search */}

          <div className="relative w-full lg:max-w-md">

            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search request, hospital or blood group..."
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-red-300 focus:bg-white focus:ring-4 focus:ring-red-50"
            />

          </div>

          {/* Filters */}

          <div className="flex flex-wrap gap-2">

            {(['All', 'Pending', 'Matched', 'In Progress', 'Completed'] as const).map(
              (filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                    activeFilter === filter
                      ? 'bg-red-600 text-white shadow-md shadow-red-100'
                      : 'bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  {filter}
                </button>
              ),
            )}

          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* ACTIVE EMERGENCY */}
      {/* ========================================================= */}

      {requests.some((request) => request.status === 'Matched') && (
        <section className="overflow-hidden rounded-3xl border border-red-100 bg-red-50">

          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-200">
                <AlertCircle className="h-6 w-6" />
              </div>

              <div>

                <div className="flex flex-wrap items-center gap-2">

                  <span className="rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                    Critical
                  </span>

                  <span className="text-xs font-semibold text-red-600">
                    Active Emergency
                  </span>

                </div>

                <h2 className="mt-2 text-xl font-black text-gray-900">
                  O- Blood needed urgently
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                  City Hospital • 2 units required • Needed by 5:00 PM
                </p>

              </div>

            </div>

            <button className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700">
              Respond Now
            </button>

          </div>

        </section>
      )}

      {/* ========================================================= */}
      {/* REQUEST LIST */}
      {/* ========================================================= */}

      <section>

        <div className="mb-4 flex items-center justify-between">

          <div>

            <h2 className="text-xl font-black text-gray-900">
              All Blood Requests
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredRequests.length} requests found
            </p>

          </div>

        </div>

        <div className="space-y-4">

          {filteredRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
            />
          ))}

        </div>

        {filteredRequests.length === 0 && (
          <div className="rounded-3xl border border-dashed border-gray-200 bg-white p-12 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
              <Search className="h-6 w-6" />
            </div>

            <h3 className="mt-4 text-lg font-black text-gray-800">
              No requests found
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or filter.
            </p>

          </div>
        )}

      </section>

      {/* ========================================================= */}
      {/* WORKFLOW */}
      {/* ========================================================= */}

      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex items-start gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <div>

            <p className="text-xs font-bold uppercase tracking-wider text-red-600">
              Transparent Tracking
            </p>

            <h2 className="mt-1 text-xl font-black text-gray-900">
              LifeLink Request Workflow
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Families can track the request without seeing private donor
              information.
            </p>

          </div>

        </div>

        <div className="mt-6 overflow-x-auto pb-2">

          <div className="flex min-w-[800px] items-start">

            {workflow.map((step, index) => {

              const completed = index < 4;
              const current = index === 3;

              return (
                <div
                  key={step}
                  className="relative flex flex-1 flex-col items-center"
                >

                  {index !== workflow.length - 1 && (
                    <div
                      className={`absolute left-1/2 top-4 h-0.5 w-full ${
                        index < 3
                          ? 'bg-red-500'
                          : 'bg-gray-200'
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white ${
                      current
                        ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                        : completed
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <span className="text-[10px] font-black">
                        {index + 1}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3 text-center text-[10px] font-bold ${
                      completed
                        ? 'text-gray-800'
                        : 'text-gray-400'
                    }`}
                  >
                    {step}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

    </div>
  );
}

/* ============================================================= */
/* REQUEST CARD */
/* ============================================================= */

function RequestCard({
  request,
}: {
  request: Request;
}) {
  const isCritical = request.urgency === 'Critical';
  const isCompleted = request.status === 'Completed';

  return (
    <article
      className={`rounded-3xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${
        isCritical
          ? 'border-red-200'
          : 'border-gray-100'
      }`}
    >

      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

        {/* Main information */}

        <div className="flex gap-4">

          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
              isCritical
                ? 'bg-red-100 text-red-600'
                : 'bg-red-50 text-red-500'
            }`}
          >
            <Droplets className="h-7 w-7 fill-current" />
          </div>

          <div className="min-w-0">

            <div className="flex flex-wrap items-center gap-2">

              <h3 className="text-lg font-black text-gray-900">
                {request.title}
              </h3>

              <UrgencyBadge urgency={request.urgency} />

            </div>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">

              <span className="flex items-center gap-1.5">
                <Hospital className="h-3.5 w-3.5" />
                {request.hospital}
              </span>

              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {request.location}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                {request.requested}
              </span>

            </div>

          </div>

        </div>

        {/* Blood info */}

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-red-50 px-5 py-3 text-center">

            <p className="text-[9px] font-bold uppercase tracking-wider text-red-400">
              Blood
            </p>

            <p className="mt-0.5 text-2xl font-black text-red-600">
              {request.blood}
            </p>

          </div>

          <div className="rounded-2xl bg-gray-50 px-5 py-3 text-center">

            <p className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
              Units
            </p>

            <p className="mt-0.5 text-2xl font-black text-gray-800">
              {request.units}
            </p>

          </div>

        </div>

        {/* Status */}

        <div className="min-w-[180px]">

          <div className="mb-2 flex items-center justify-between">

            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Donor Response
            </span>

            <span className="text-xs font-black text-gray-700">
              {request.accepted}/{request.donors}
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100">

            <div
              className={`h-full rounded-full ${
                isCompleted
                  ? 'bg-emerald-500'
                  : 'bg-red-500'
              }`}
              style={{
                width: `${
                  request.donors
                    ? Math.min(
                        100,
                        (request.accepted / request.donors) * 100,
                      )
                    : 0
                }%`,
              }}
            />

          </div>

          <div className="mt-2 flex items-center justify-between">

            <StatusBadge status={request.status} />

            <span className="text-[10px] font-semibold text-gray-400">
              {request.distance}
            </span>

          </div>

        </div>

        {/* Action */}

        <div className="flex gap-2 xl:flex-col">

          {!isCompleted && (
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-red-100 transition hover:bg-red-700">

              <CheckCircle2 className="h-4 w-4" />

              Respond

            </button>
          )}

          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-bold text-gray-600 transition hover:border-red-200 hover:text-red-600">

            <MessageCircle className="h-4 w-4" />

            Details

          </button>

        </div>

      </div>

    </article>
  );
}

/* ============================================================= */
/* MINI STAT */
/* ============================================================= */

function MiniStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-center backdrop-blur-sm">

      <p className="text-xl font-black">
        {value}
      </p>

      <p className="mt-0.5 text-[9px] font-semibold text-red-100">
        {label}
      </p>

    </div>
  );
}

/* ============================================================= */
/* STATUS BADGE */
/* ============================================================= */

function StatusBadge({
  status,
}: {
  status: RequestStatus;
}) {
  const styles: Record<RequestStatus, string> = {
    Matched: 'bg-blue-50 text-blue-600',
    'In Progress': 'bg-amber-50 text-amber-600',
    Completed: 'bg-emerald-50 text-emerald-600',
    Pending: 'bg-gray-100 text-gray-600',
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

/* ============================================================= */
/* URGENCY BADGE */
/* ============================================================= */

function UrgencyBadge({
  urgency,
}: {
  urgency: Request['urgency'];
}) {
  const styles = {
    Critical: 'bg-red-100 text-red-600',
    Urgent: 'bg-orange-50 text-orange-600',
    Normal: 'bg-gray-100 text-gray-500',
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wider ${styles[urgency]}`}
    >
      {urgency}
    </span>
  );
}