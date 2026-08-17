import {
  Bell,
  ChevronRight,
  Clock3,
  LockKeyhole,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Phone,
  Save,
  ShieldCheck,
  Siren,
  Smartphone,
  Sun,
  UserRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [sosConfirmation, setSosConfirmation] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem('lifelink-theme') === 'dark' ? 'dark' : 'light';
  });

  const [saved, setSaved] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.toggle('theme-dark', isDark);
    document.body.classList.toggle('theme-light', !isDark);
    localStorage.setItem('lifelink-theme', theme);
  }, [theme, isDark]);

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div className={isDark ? 'space-y-6 bg-slate-950 text-slate-50' : 'space-y-6 bg-[#f8f9fb] text-gray-900'}>

      {/* ========================================================= */}
      {/* HEADER */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-6 text-white shadow-[0_20px_60px_rgba(185,28,28,0.15)] sm:p-8">

        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border-[45px] border-white/5" />

        <div className="relative z-10 flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10 backdrop-blur">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-100">
              LifeLink Account
            </p>

            <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              Settings
            </h1>

            <p className="mt-2 text-sm text-red-100">
              Manage notifications, emergency alerts, privacy and account
              preferences.
            </p>
          </div>

        </div>

      </section>

      

      {/* ========================================================= */}
      {/* SAVE MESSAGE */}
      {/* ========================================================= */}

      {saved && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-bold text-emerald-700">

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
            <Save className="h-4 w-4" />
          </div>

          Your LifeLink settings have been saved successfully.

        </div>
      )}

      {/* ========================================================= */}
      {/* NOTIFICATIONS */}
      {/* ========================================================= */}

      <SettingsSection
        dark={isDark}
        icon={Bell}
        eyebrow="Notifications"
        title="Notification Preferences"
        description="Choose how LifeLink keeps you informed about blood requests and important updates."
      >

        <SettingRow
          icon={theme === 'dark' ? Moon : Sun}
          title="App Theme"
          description="Switch between the light and dark interface themes."
          enabled={isDark}
          onToggle={() => setTheme(isDark ? 'light' : 'dark')}
          dark={isDark}
        />

        <SettingRow
          icon={Mail}
          title="Email Notifications"
          description="Receive account updates and blood request information by email."
          enabled={emailNotifications}
          onToggle={() => setEmailNotifications(!emailNotifications)}
          dark={isDark}
        />

        <SettingRow
          icon={MessageSquare}
          title="SMS Alerts"
          description="Receive important blood and emergency alerts through SMS."
          enabled={smsAlerts}
          onToggle={() => setSmsAlerts(!smsAlerts)}
          dark={isDark}
        />

        <SettingRow
          icon={Smartphone}
          title="Push Notifications"
          description="Get instant notifications when a donor or hospital responds."
          enabled={pushNotifications}
          onToggle={() => setPushNotifications(!pushNotifications)}
          dark={isDark}
        />

        <SettingRow
          icon={Siren}
          title="Emergency Blood Alerts"
          description="Receive nearby urgent blood requests that match your blood group."
          enabled={emergencyAlerts}
          onToggle={() => setEmergencyAlerts(!emergencyAlerts)}
          important
          dark={isDark}
        />

      </SettingsSection>

      {/* ========================================================= */}
      {/* SOS SETTINGS */}
      {/* ========================================================= */}

      <SettingsSection
        dark={isDark}
        icon={Siren}
        eyebrow="SOS / Accident Alert"
        title="Emergency Safety Settings"
        description="Control how LifeLink handles your accident and SOS emergency alerts."
      >

        <SettingRow
          icon={MapPin}
          title="Live Location Sharing"
          description="Allow your location to be shared with emergency contacts during an active SOS."
          enabled={locationSharing}
          onToggle={() => setLocationSharing(!locationSharing)}
          important
          dark={isDark}
        />

        <SettingRow
          icon={Clock3}
          title="SOS Confirmation Window"
          description="Show a short cancellation window before an SOS alert is sent."
          enabled={sosConfirmation}
          onToggle={() => setSosConfirmation(!sosConfirmation)}
          dark={isDark}
        />

        <div className="mt-4 rounded-2xl border border-red-100 bg-red-50 p-4">

          <div className="flex items-start gap-3">

            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <div>

              <p className="text-sm font-bold text-red-800">
                Emergency contacts are protected
              </p>

              <p className="mt-1 text-xs leading-5 text-red-700">
                When SOS is triggered, LifeLink can share your name, emergency
                information, accident time and live location with your saved
                emergency contacts.
              </p>

            </div>

          </div>

        </div>

        <button className="mt-4 flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 p-4 text-left transition hover:border-red-200 hover:bg-red-50">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
              <Phone className="h-4 w-4" />
            </div>

            <div>

              <p className="text-sm font-bold text-gray-800">
                Manage Emergency Contacts
              </p>

              <p className="mt-0.5 text-xs text-gray-500">
                You currently have 3 trusted contacts
              </p>

            </div>

          </div>

          <ChevronRight className="h-5 w-5 text-gray-400" />

        </button>

      </SettingsSection>

      {/* ========================================================= */}
      {/* PRIVACY & SECURITY */}
      {/* ========================================================= */}

      <SettingsSection
        dark={isDark}
        icon={LockKeyhole}
        eyebrow="Security"
        title="Privacy & Security"
        description="Control your personal information and account security."
      >

        <ActionRow
          dark={isDark}
          icon={UserRound}
          title="Profile Information"
          description="Update your personal and blood donation information."
          action="Manage"
        />

        <ActionRow
          dark={isDark}
          icon={LockKeyhole}
          title="Change Password"
          description="Update your LifeLink account password."
          action="Change"
        />

        <ActionRow
          dark={isDark}
          icon={ShieldCheck}
          title="Privacy Preferences"
          description="Control which information can be shared during emergency requests."
          action="Manage"
        />

      </SettingsSection>

      {/* ========================================================= */}
      {/* ACCOUNT */}
      {/* ========================================================= */}

      <SettingsSection
        dark={isDark}
        icon={UserRound}
        eyebrow="Account"
        title="Account Preferences"
        description="Manage your LifeLink account information."
      >

        <div className="grid gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                <Mail className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Email
                </p>

                <p className="mt-1 text-sm font-bold text-gray-800">
                  rahul.kumar@example.com
                </p>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-600 shadow-sm">
                <Phone className="h-4 w-4" />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Mobile
                </p>

                <p className="mt-1 text-sm font-bold text-gray-800">
                  +91 98765 43210
                </p>
              </div>

            </div>

          </div>

        </div>

      </SettingsSection>

      {/* ========================================================= */}
      {/* SAVE */}
      {/* ========================================================= */}

      <div className={isDark ? 'flex flex-col gap-3 rounded-3xl border border-slate-700 bg-slate-800 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6' : 'flex flex-col gap-3 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6'}>

        <div>

          <h3 className={isDark ? 'text-sm font-black text-slate-50' : 'text-sm font-black text-gray-900'}>
            Save your preferences
          </h3>

          <p className={isDark ? 'mt-1 text-xs text-slate-300' : 'mt-1 text-xs text-gray-500'}>
            Your notification and emergency settings will be applied to your
            LifeLink account.
          </p>

        </div>

        <button
          type="button"
          onClick={handleSave}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:-translate-y-0.5 hover:bg-red-700"
        >
          <Save className="h-4 w-4" />
          Save Changes
        </button>

      </div>

      {/* ========================================================= */}
      {/* SAFETY FOOTER */}
      {/* ========================================================= */}

      <div className="flex items-center justify-center gap-2 pb-2 text-xs text-gray-400">

        <ShieldCheck className="h-4 w-4 text-green-500" />

        LifeLink keeps your emergency and personal information secure.

      </div>

    </div>
  );
}

/* ============================================================= */
/* SETTINGS SECTION */
/* ============================================================= */

function SettingsSection({
  dark,
  icon: Icon,
  eyebrow,
  title,
  description,
  children,
}: {
  dark: boolean;
  icon: typeof Bell;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className={dark ? 'rounded-3xl border border-slate-700 bg-slate-800 p-5 shadow-sm sm:p-6' : 'rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6'}>

      <div className="flex items-start gap-3">

        <div className={dark ? 'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-500/15 text-red-400' : 'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600'}>
          <Icon className="h-5 w-5" />
        </div>

        <div>
          <p className={dark ? 'text-xs font-bold uppercase tracking-wider text-red-400' : 'text-xs font-bold uppercase tracking-wider text-red-600'}>
            {eyebrow}
          </p>

          <h2 className={dark ? 'mt-1 text-xl font-black text-slate-50' : 'mt-1 text-xl font-black text-gray-900'}>
            {title}
          </h2>

          <p className={dark ? 'mt-1 text-xs leading-5 text-slate-300' : 'mt-1 text-xs leading-5 text-gray-500'}>
            {description}
          </p>
        </div>

      </div>

      <div className={dark ? 'mt-5 divide-y divide-slate-700' : 'mt-5 divide-y divide-gray-100'}>
        {children}
      </div>

    </section>
  );
}

/* ============================================================= */
/* TOGGLE ROW */
/* ============================================================= */

function SettingRow({
  dark,
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
  important = false,
}: {
  dark: boolean;
  icon: typeof Bell;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  important?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">

      <div className="flex min-w-0 items-center gap-3">

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            important
              ? dark
                ? 'bg-red-500/10 text-red-400'
                : 'bg-red-50 text-red-600'
              : dark
                ? 'bg-slate-700 text-slate-200'
                : 'bg-gray-50 text-gray-500'
          }`}
        >
          <Icon className="h-4 w-4" />
        </div>

        <div className="min-w-0">

          <p className={dark ? 'text-sm font-bold text-slate-50' : 'text-sm font-bold text-gray-800'}>
            {title}
          </p>

          <p className={dark ? 'mt-0.5 max-w-xl text-xs leading-5 text-slate-300' : 'mt-0.5 max-w-xl text-xs leading-5 text-gray-500'}>
            {description}
          </p>

        </div>

      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-label={`${title}: ${enabled ? 'enabled' : 'disabled'}`}
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          enabled ? 'bg-red-600' : dark ? 'bg-slate-700' : 'bg-gray-200'
        }`}
      >

        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
            enabled ? 'left-6' : 'left-1'
          }`}
        />

      </button>

    </div>
  );
}

/* ============================================================= */
/* ACTION ROW */
/* ============================================================= */

function ActionRow({
  dark,
  icon: Icon,
  title,
  description,
  action,
}: {
  dark: boolean;
  icon: typeof UserRound;
  title: string;
  description: string;
  action: string;
}) {
  return (
    <button
      type="button"
      className={dark ? 'flex w-full items-center justify-between gap-4 py-4 text-left' : 'flex w-full items-center justify-between gap-4 py-4 text-left'}
    >

      <div className="flex min-w-0 items-center gap-3">

        <div className={dark ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-700 text-slate-200' : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500'}>
          <Icon className="h-4 w-4" />
        </div>

        <div className="min-w-0">

          <p className={dark ? 'text-sm font-bold text-slate-50' : 'text-sm font-bold text-gray-800'}>
            {title}
          </p>

          <p className={dark ? 'mt-0.5 text-xs leading-5 text-slate-300' : 'mt-0.5 text-xs leading-5 text-gray-500'}>
            {description}
          </p>

        </div>

      </div>

      <div className="flex shrink-0 items-center gap-1 text-xs font-bold text-red-600">
        {action}
        <ChevronRight className="h-4 w-4" />
      </div>

    </button>
  );
}