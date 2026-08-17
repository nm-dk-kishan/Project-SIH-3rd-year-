import {
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Droplets,
  Edit3,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const defaultProfile = {
  name: 'Rahul Kumar',
  email: 'rahul.kumar@example.com',
  phone: '+91 98765 43210',
  bloodGroup: 'A+',
  gender: 'Male',
  age: '24',
  city: 'Sonipat',
  role: 'Patient',
  donationStatus: 'Available to donate',
  lastDonation: '12 Aug 2026',
  address: 'House No. 12, Sector 14, Sonipat, Haryana',
};

const MIN_DONATION_AGE = 18;
const MAX_DONATION_AGE = 65;

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(defaultProfile);
  const [saveError, setSaveError] = useState('');

  const isDonationEligible =
    Number(profile.age || 0) >= MIN_DONATION_AGE &&
    Number(profile.age || 0) <= MAX_DONATION_AGE;

  useEffect(() => {
    const savedProfile = localStorage.getItem('lifelink-profile');

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch {
        setProfile(defaultProfile);
      }
    }
  }, []);

  const handleChange = (field: string, value: string) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaveError('');
  };

  const handleSave = () => {
    const ageValue = Number(profile.age || 0);

    if (ageValue < MIN_DONATION_AGE) {
      setSaveError(
        `Minimum age to donate is ${MIN_DONATION_AGE}. You are not eligible to donate.`,
      );
      return;
    }

    if (ageValue > MAX_DONATION_AGE) {
      setSaveError(
        `Maximum age to donate is ${MAX_DONATION_AGE}. You are not eligible to donate.`,
      );
      return;
    }

    const nextProfile = {
      ...profile,
      donationStatus: 'Available to donate',
    };

    localStorage.setItem(
      'lifelink-profile',
      JSON.stringify(nextProfile),
    );

    setProfile(nextProfile);
    setSaveError('');
    setIsEditing(false);
  };

  const initials = profile.name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('');

  return (
    <div className="space-y-6">

      {/* ========================================================= */}
      {/* PROFILE HERO */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#b91c1c] p-6 text-white shadow-[0_25px_70px_rgba(185,28,28,0.16)] sm:p-8">

        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border-[45px] border-white/5" />

        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/15 text-2xl font-black shadow-inner ring-1 ring-white/10 backdrop-blur-sm">
              {initials}
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-2">

                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  LifeLink Profile
                </span>

                <span className="flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-[10px] font-bold text-green-100">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>

              </div>

              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                {profile.name}
              </h1>

              <p className="mt-1 text-sm text-red-100">
                {profile.role} • {profile.city}
              </p>

            </div>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">

            <p className="text-[10px] font-bold uppercase tracking-wider text-red-100">
              Blood Group
            </p>

            <div className="mt-1 flex items-center gap-2">
              <Droplets className="h-5 w-5 fill-current" />
              <span className="text-3xl font-black">
                {profile.bloodGroup}
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* PROFILE STATUS CARDS */}
      {/* ========================================================= */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatusCard
          icon={Droplets}
          label="Blood Group"
          value={profile.bloodGroup}
          description="Registered blood type"
        />

        <StatusCard
          icon={CalendarDays}
          label="Last Donation"
          value={profile.lastDonation}
          description="Donation history"
        />

        <StatusCard
          icon={BadgeCheck}
          label="Donation Status"
          value={isDonationEligible ? 'Eligible' : 'Not Eligible'}
          description={
            isDonationEligible
              ? 'You can donate'
              : 'Check eligibility'
          }
          positive={isDonationEligible}
        />

        <StatusCard
          icon={Users}
          label="Emergency Contacts"
          value="3"
          description="Trusted contacts saved"
        />

      </section>

      {/* ========================================================= */}
      {/* BASIC DETAILS */}
      {/* ========================================================= */}

      <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <UserRound className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Personal Information
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-900">
                Basic Details
              </h2>
            </div>

          </div>

          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-700"
            >
              <Edit3 className="h-4 w-4" />
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">

              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setSaveError('');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-100 transition hover:bg-red-700"
              >
                <Save className="h-4 w-4" />
                Save
              </button>

            </div>
          )}

        </div>

        <div className="p-5 sm:p-6">

          {saveError && (
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
              {saveError}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

            <ProfileField
              label="Full Name"
              value={profile.name}
              editing={isEditing}
              onChange={(value) => handleChange('name', value)}
            />

            <ProfileField
              label="Email"
              value={profile.email}
              icon={Mail}
              editing={isEditing}
              onChange={(value) => handleChange('email', value)}
            />

            <ProfileField
              label="Phone Number"
              value={profile.phone}
              icon={Phone}
              editing={isEditing}
              onChange={(value) => handleChange('phone', value)}
            />

            <ProfileField
              label="Blood Group"
              value={profile.bloodGroup}
              editing={isEditing}
              onChange={(value) => handleChange('bloodGroup', value)}
              highlight
            />

            <ProfileField
              label="Gender"
              value={profile.gender}
              editing={isEditing}
              onChange={(value) => handleChange('gender', value)}
            />

            <ProfileField
              label="Age"
              value={profile.age}
              editing={isEditing}
              onChange={(value) => handleChange('age', value)}
            />

            <ProfileField
              label="City"
              value={profile.city}
              icon={MapPin}
              editing={isEditing}
              onChange={(value) => handleChange('city', value)}
            />

            <ProfileField
              label="Donation Status"
              value={profile.donationStatus}
              editing={isEditing}
              onChange={(value) => handleChange('donationStatus', value)}
            />

            <ProfileField
              label="Last Donation"
              value={profile.lastDonation}
              icon={CalendarDays}
              editing={isEditing}
              onChange={(value) => handleChange('lastDonation', value)}
            />

          </div>

          {/* Address */}
          <div className="mt-4 rounded-2xl border border-gray-200 bg-gray-50 p-4">

            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-500" />

              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Address
              </p>
            </div>

            {isEditing ? (
              <textarea
                value={profile.address}
                onChange={(e) =>
                  handleChange('address', e.target.value)
                }
                rows={3}
                className="mt-3 w-full resize-none rounded-xl border border-gray-200 bg-white p-3 text-sm font-medium text-gray-800 outline-none transition focus:border-red-300 focus:ring-2 focus:ring-red-50"
              />
            ) : (
              <p className="mt-2 text-sm font-medium leading-6 text-gray-700">
                {profile.address}
              </p>
            )}

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* DONATION ELIGIBILITY */}
      {/* ========================================================= */}

      <section className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">

        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <HeartHandshake className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Donation Eligibility
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-900">
                {isDonationEligible
                  ? 'You are eligible to donate'
                  : 'You are currently not eligible'}
              </h2>
            </div>

          </div>

          <div className="mt-5 rounded-2xl bg-emerald-50 p-4">

            <div className="flex items-start gap-3">

              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />

              <div>

                <p className="text-sm font-bold text-emerald-800">
                  Age eligibility verified
                </p>

                <p className="mt-1 text-xs leading-5 text-emerald-700">
                  LifeLink currently considers donors between{' '}
                  {MIN_DONATION_AGE} and {MAX_DONATION_AGE} years
                  eligible based on your configured rules.
                </p>

              </div>

            </div>

          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-400">
                Current age
              </p>

              <p className="mt-1 text-lg font-black text-gray-900">
                {profile.age} years
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-400">
                Donation status
              </p>

              <p className="mt-1 text-lg font-black text-emerald-600">
                {isDonationEligible
                  ? 'Available'
                  : 'Unavailable'}
              </p>
            </div>

          </div>

        </div>

        {/* Donor Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 to-red-800 p-6 text-white shadow-xl shadow-red-100">

          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full border-[25px] border-white/5" />

          <div className="relative">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-2">
                <Droplets className="h-5 w-5 fill-current" />

                <span className="text-sm font-black">
                  LifeLink Donor Card
                </span>
              </div>

              <BadgeCheck className="h-5 w-5 text-red-200" />
            </div>

            <div className="mt-8 flex items-end justify-between">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-red-200">
                  Blood Group
                </p>

                <p className="mt-1 text-5xl font-black">
                  {profile.bloodGroup}
                </p>

              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-xl font-black text-red-600 shadow-lg">
                {initials}
              </div>

            </div>

            <div className="mt-7 border-t border-white/10 pt-4">

              <p className="text-sm font-bold">
                {profile.name}
              </p>

              <p className="mt-1 text-[10px] text-red-200">
                Verified LifeLink Member
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ========================================================= */}
      {/* EMERGENCY CONTACTS */}
      {/* ========================================================= */}

      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Users className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                SOS System
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-900">
                Emergency Contacts
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Trusted people who can receive your emergency alerts.
              </p>
            </div>

          </div>

          <button className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold text-gray-600 transition hover:border-red-200 hover:text-red-600">
            Manage Contacts
          </button>

        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">

          <EmergencyContact
            name="Priya Kumar"
            relation="Family"
            phone="+91 98765 11111"
          />

          <EmergencyContact
            name="Amit Kumar"
            relation="Brother"
            phone="+91 98765 22222"
          />

          <EmergencyContact
            name="Neha Sharma"
            relation="Friend"
            phone="+91 98765 33333"
          />

        </div>

        <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4">

          <div className="flex items-start gap-3">

            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />

            <p className="text-xs leading-5 text-amber-800">
              When you trigger an SOS, LifeLink can share your emergency
              information and live location with your saved contacts.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}

/* ============================================================= */
/* STATUS CARD */
/* ============================================================= */

function StatusCard({
  icon: Icon,
  label,
  value,
  description,
  positive = false,
}: {
  icon: typeof Droplets;
  label: string;
  value: string;
  description: string;
  positive?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0">

          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            {label}
          </p>

          <p
            className={`mt-1 truncate text-base font-black ${
              positive ? 'text-emerald-600' : 'text-gray-900'
            }`}
          >
            {value}
          </p>

          <p className="mt-0.5 text-[10px] text-gray-400">
            {description}
          </p>

        </div>

      </div>

    </div>
  );
}

/* ============================================================= */
/* PROFILE FIELD */
/* ============================================================= */

function ProfileField({
  label,
  value,
  icon: Icon,
  editing,
  onChange,
  highlight = false,
}: {
  label: string;
  value: string;
  icon?: typeof Mail;
  editing: boolean;
  onChange: (value: string) => void;
  highlight?: boolean;
}) {
  return (
    <label
      className={`rounded-2xl border p-4 transition ${
        highlight
          ? 'border-red-100 bg-red-50/50'
          : 'border-gray-100 bg-gray-50'
      }`}
    >

      <div className="flex items-center gap-2">

        {Icon && (
          <Icon
            className={`h-3.5 w-3.5 ${
              highlight ? 'text-red-500' : 'text-gray-400'
            }`}
          />
        )}

        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          {label}
        </span>

      </div>

      {editing ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-gray-800 outline-none transition focus:border-red-300 focus:ring-2 focus:ring-red-50"
        />
      ) : (
        <p
          className={`mt-2 text-sm font-bold ${
            highlight ? 'text-red-600' : 'text-gray-800'
          }`}
        >
          {value}
        </p>
      )}

    </label>
  );
}

/* ============================================================= */
/* EMERGENCY CONTACT */
/* ============================================================= */

function EmergencyContact({
  name,
  relation,
  phone,
}: {
  name: string;
  relation: string;
  phone: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4">

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white font-black text-red-600 shadow-sm">
        {name
          .split(' ')
          .map((word) => word[0])
          .slice(0, 2)
          .join('')}
      </div>

      <div className="min-w-0">

        <p className="truncate text-sm font-bold text-gray-900">
          {name}
        </p>

        <p className="mt-0.5 text-[10px] font-semibold text-gray-400">
          {relation}
        </p>

        <p className="mt-1 flex items-center gap-1 text-[10px] text-gray-500">
          <Phone className="h-3 w-3" />
          {phone}
        </p>

      </div>

    </div>
  );
}