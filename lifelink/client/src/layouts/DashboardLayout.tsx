import {
  Bell,
  BriefcaseMedical,
  ChevronRight,
  Droplets,
  HeartHandshake,
  Home,
  LogOut,
  MapPin,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Siren,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { logout } from '../store/slices/authSlice';

const navItems = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: Home,
    end: true,
  },
  {
    to: '/dashboard/donors',
    label: 'Find Donors',
    icon: Search,
  },
  {
    to: '/dashboard/requests',
    label: 'Blood Requests',
    icon: Droplets,
  },
  {
    to: '/dashboard/emergency',
    label: 'Emergency',
    icon: BriefcaseMedical,
  },
  {
    to: '/dashboard/profile',
    label: 'My Profile',
    icon: UserRound,
  },
  {
    to: '/dashboard/settings',
    label: 'Settings',
    icon: Settings,
  },
];

export default function DashboardLayout() {
  const dispatch = useDispatch();
  const location = useLocation();

  const [mobileMenu, setMobileMenu] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);

  const firstName = user?.name?.split(' ')[0] || 'User';

  const roleLabel =
    user?.role === 'hospital'
      ? 'Hospital'
      : user?.role === 'blood_bank'
        ? 'Blood Bank'
        : user?.role === 'admin'
          ? 'Administrator'
          : 'Patient';

  const isEmergencyPage = location.pathname.includes('/emergency');

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9]">

      {/* ========================================================= */}
      {/* MOBILE SIDEBAR OVERLAY */}
      {/* ========================================================= */}

      {mobileMenu && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* ========================================================= */}
      {/* MOBILE SIDEBAR */}
      {/* ========================================================= */}

      <aside
        className={`fixed inset-y-0 left-0 z-[70] flex w-[285px] flex-col border-r border-gray-200 bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileMenu ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Droplets className="h-6 w-6 fill-current" />
            </div>

            <div>
              <div className="text-xl font-black tracking-tight text-gray-900">
                Life<span className="text-red-600">Link</span>
              </div>

              <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                Smart Blood Network
              </div>
            </div>

          </div>

          <button
            onClick={closeMobileMenu}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-500"
          >
            <X className="h-5 w-5" />
          </button>

        </div>

        <div className="flex-1 overflow-y-auto p-4">

          <SidebarNavigation onNavigate={closeMobileMenu} />

          <EmergencySidebarCard />

        </div>

        <div className="border-t border-gray-100 p-4">
          <LogoutButton onLogout={() => dispatch(logout())} />
        </div>
      </aside>

      {/* ========================================================= */}
      {/* DESKTOP APPLICATION */}
      {/* ========================================================= */}

      <div className="mx-auto flex min-h-screen max-w-[1600px]">

        {/* ======================================================= */}
        {/* DESKTOP SIDEBAR */}
        {/* ======================================================= */}

        <aside className="sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col border-r border-gray-200 bg-white lg:flex">

          {/* Logo */}
          <div className="border-b border-gray-100 px-6 py-6">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <Droplets className="h-6 w-6 fill-current" />
              </div>

              <div>
                <div className="text-xl font-black tracking-tight text-gray-900">
                  Life<span className="text-red-600">Link</span>
                </div>

                <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-gray-400">
                  Smart Blood Network
                </div>
              </div>

            </div>

          </div>

          {/* User summary */}
          <div className="border-b border-gray-100 p-5">

            <div className="flex items-center gap-3 rounded-2xl bg-gray-50 p-3">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-100 to-red-200 font-black text-red-600">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div className="min-w-0">

                <div className="truncate text-sm font-bold text-gray-900">
                  {user?.name || 'LifeLink User'}
                </div>

                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-gray-500">
                  <ShieldCheck className="h-3 w-3 text-green-500" />
                  Verified {roleLabel}
                </div>

              </div>

            </div>

          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-5">

            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
              Main Menu
            </p>

            <SidebarNavigation />

            {/* Emergency */}
            <div className="mt-7">

              <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">
                Emergency
              </p>

              <NavLink
                to="/dashboard/emergency"
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold transition ${
                    isActive
                      ? 'bg-red-600 text-white shadow-lg shadow-red-100'
                      : 'bg-red-50 text-red-600 hover:bg-red-100'
                  }`
                }
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80">
                  <Siren className="h-4 w-4" />
                </div>

                <div className="flex-1">
                  <div>SOS / Emergency</div>
                  <div className="mt-0.5 text-[10px] font-medium opacity-70">
                    Get help instantly
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 opacity-60 transition group-hover:translate-x-0.5" />
              </NavLink>

            </div>

            {/* Blood group card */}
            <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-red-50 to-white p-5 ring-1 ring-red-100">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Your Blood Group
                  </p>

                  <div className="mt-1 text-3xl font-black text-red-600">
                    {user?.role === 'patient' ? 'A+' : 'A+'}
                  </div>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-red-500 shadow-sm">
                  <Droplets className="h-6 w-6 fill-current" />
                </div>

              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-green-600">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Profile information verified
              </div>

              <NavLink
                to="/dashboard/profile"
                className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-red-100 bg-white py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
              >
                Update Profile
                <ChevronRight className="h-3.5 w-3.5" />
              </NavLink>

            </div>

          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 p-4">
            <LogoutButton onLogout={() => dispatch(logout())} />
          </div>

        </aside>

        {/* ======================================================= */}
        {/* MAIN APPLICATION */}
        {/* ======================================================= */}

        <div className="min-w-0 flex-1">

          {/* ===================================================== */}
          {/* TOP HEADER */}
          {/* ===================================================== */}

          <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl">

            <div className="flex h-[72px] items-center justify-between px-4 sm:px-6 lg:px-8">

              {/* Mobile menu + page identity */}
              <div className="flex items-center gap-3">

                <button
                  onClick={() => setMobileMenu(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-600 lg:hidden"
                >
                  <Menu className="h-5 w-5" />
                </button>

                <div className="lg:hidden">
                  <div className="text-lg font-black text-gray-900">
                    Life<span className="text-red-600">Link</span>
                  </div>
                </div>

                {/* Desktop page status */}
                <div className="hidden lg:block">

                  <div className="text-sm font-bold text-gray-900">
                    {isEmergencyPage
                      ? 'Emergency Center'
                      : `Welcome back, ${firstName}`}
                  </div>

                  <div className="mt-0.5 text-[11px] text-gray-400">
                    {isEmergencyPage
                      ? 'Emergency assistance & SOS management'
                      : 'Your smart blood management dashboard'}
                  </div>

                </div>

              </div>

              {/* Header right */}
              <div className="flex items-center gap-3">

                {/* Location */}
                <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs font-medium text-gray-500 md:flex">
                  <MapPin className="h-3.5 w-3.5 text-red-500" />
                  Your location
                </div>

                {/* Notifications */}
                <button className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-600 transition hover:bg-red-50 hover:text-red-600">

                  <Bell className="h-5 w-5" />

                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-black text-white ring-2 ring-white">
                    2
                  </span>

                </button>

                {/* Profile */}
                <NavLink
                  to="/dashboard/profile"
                  className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white p-1.5 pr-3 transition hover:border-red-100 hover:bg-red-50/40"
                >

                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-red-100 to-red-200 text-sm font-black text-red-600">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>

                  <div className="hidden text-left sm:block">
                    <div className="max-w-[100px] truncate text-xs font-bold text-gray-800">
                      {user?.name || 'LifeLink User'}
                    </div>

                    <div className="text-[9px] text-gray-400">
                      {roleLabel}
                    </div>
                  </div>

                </NavLink>

              </div>

            </div>

          </header>

          {/* ===================================================== */}
          {/* PAGE CONTENT */}
          {/* ===================================================== */}

          <main className="min-h-[calc(100vh-72px)] bg-[#f7f8fa] p-4 sm:p-5 lg:p-7">

            {/* Mobile emergency shortcut */}
            <div className="mb-5 lg:hidden">

              <NavLink
                to="/dashboard/emergency"
                className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 p-4 text-white shadow-lg shadow-red-100"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Siren className="h-5 w-5" />
                </div>

                <div className="flex-1">
                  <div className="text-sm font-black">
                    Emergency / SOS
                  </div>

                  <div className="text-[10px] text-red-100">
                    Need immediate help? Tap here.
                  </div>
                </div>

                <ChevronRight className="h-5 w-5" />

              </NavLink>

            </div>

            <Outlet />

          </main>

        </div>
      </div>
    </div>
  );
}

/* ============================================================= */
/* SIDEBAR NAVIGATION */
/* ============================================================= */

function SidebarNavigation({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-1.5">

      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all ${
              isActive
                ? 'bg-red-600 text-white shadow-lg shadow-red-100'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'bg-gray-50 text-gray-400 group-hover:bg-white group-hover:text-red-600'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <span className="flex-1">{label}</span>

              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              )}
            </>
          )}
        </NavLink>
      ))}

    </nav>
  );
}

/* ============================================================= */
/* EMERGENCY SIDEBAR CARD */
/* ============================================================= */

function EmergencySidebarCard() {
  return (
    <div className="mt-7 rounded-3xl bg-gradient-to-br from-red-600 to-red-700 p-5 text-white">

      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
        <Siren className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-sm font-black">
        Need emergency help?
      </h3>

      <p className="mt-1 text-xs leading-5 text-red-100">
        Send an SOS alert to your emergency contacts and nearby help.
      </p>

      <NavLink
        to="/dashboard/emergency"
        className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-black text-red-600"
      >
        Open Emergency
        <ChevronRight className="h-3.5 w-3.5" />
      </NavLink>

    </div>
  );
}

/* ============================================================= */
/* LOGOUT */
/* ============================================================= */

function LogoutButton({
  onLogout,
}: {
  onLogout: () => void;
}) {
  return (
    <button
      onClick={onLogout}
      className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-gray-500 transition hover:bg-red-50 hover:text-red-600"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50">
        <LogOut className="h-4 w-4" />
      </div>

      Logout
    </button>
  );
}