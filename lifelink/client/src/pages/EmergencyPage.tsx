import { Activity, AlertTriangle, Ambulance, Bell, BriefcaseMedical, CalendarClock, CheckCircle2, ChevronRight, CircleDashed, Clock3, Crosshair, Droplets, HeartPulse, Hospital, LocateFixed, MapPin, Navigation, PhoneCall, ShieldCheck, Siren, Stethoscope, UserRound, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const emergencyContacts = [
  { name: 'Rohit Kumar', relation: 'Father', phone: '+91 98*** **120', image: 'RK', status: 'Calling' },
  { name: 'Meena Kumar', relation: 'Mother', phone: '+91 98*** **356', image: 'MK', status: 'Ready' },
  { name: 'Aman Kumar', relation: 'Brother', phone: '+91 98*** **458', image: 'AK', status: 'Ready' },
  { name: 'Priya Sharma', relation: 'Relative', phone: '+91 98*** **781', image: 'PS', status: 'Ready' },
];

const hospitalServices = [
  { name: 'City Hospital', distance: '2.4 km away', emergency: 'Available', bloodBank: 'Available', eta: '4 min' },
  { name: 'Apollo Care', distance: '3.8 km away', emergency: 'Available', bloodBank: 'Limited', eta: '6 min' },
  { name: 'LifeCare Trauma Centre', distance: '5.1 km away', emergency: 'Available', bloodBank: 'Available', eta: '8 min' },
];

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function EmergencyPage() {
  const [showModal, setShowModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [activeEmergency, setActiveEmergency] = useState(false);
  const [isPressingSos, setIsPressingSos] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const startSosHold = () => {
    if (activeEmergency) return;
    setIsPressingSos(true);
    timerRef.current = window.setTimeout(() => {
      setShowModal(true);
      setIsPressingSos(false);
    }, 3000);
  };

  const cancelSosHold = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setIsPressingSos(false);
  };

  const handleConfirmSos = () => {
    setActiveEmergency(true);
    setShowModal(false);
    setIsPressingSos(false);
  };

  const handleCancelEmergency = () => {
    setShowCancelModal(true);
  };

  const confirmCancelEmergency = () => {
    setActiveEmergency(false);
    setShowCancelModal(false);
  };

  const statuses = [
    { label: 'SOS Activated', time: '2:14 PM', state: activeEmergency ? 'success' : 'pending' },
    { label: 'Location Shared', time: '2:14 PM', state: activeEmergency ? 'success' : 'pending' },
    { label: 'Hospital Alert', time: '2:15 PM', state: activeEmergency ? 'warning' : 'pending' },
    { label: 'Emergency Contacts', time: 'Waiting', state: activeEmergency ? 'warning' : 'pending' },
    { label: 'Blood Donor Matching', time: 'Waiting', state: activeEmergency ? 'neutral' : 'pending' },
  ];

  return (
    <div className="space-y-6 pb-8">
      {activeEmergency ? (
        <div className="rounded-[28px] border border-red-200 bg-red-600 px-5 py-4 text-white shadow-[0_22px_50px_rgba(215,25,32,0.22)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                <Siren className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-red-100">Emergency Alert Active</div>
                <div className="text-xl font-extrabold">Help is being notified</div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCancelEmergency}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/15"
            >
              Cancel Emergency
            </button>
          </div>
        </div>
      ) : null}

      <main className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          <section className="rounded-[30px] border border-gray-200 bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-500">Emergency Response</p>
                <h1 className="mt-2 text-3xl font-extrabold text-gray-900 md:text-4xl">Emergency SOS</h1>
              </div>
              <div className="rounded-full bg-red-50 px-3 py-1.5 text-sm font-semibold text-brand-500">Live</div>
            </div>

            <p className="max-w-xl text-base text-gray-600">
              Need immediate help? Send an emergency alert with your current location.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center">
              <button
                type="button"
                onPointerDown={startSosHold}
                onPointerUp={cancelSosHold}
                onPointerLeave={cancelSosHold}
                onPointerCancel={cancelSosHold}
                className={`relative flex h-52 w-52 items-center justify-center rounded-full border-[14px] border-red-200 bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-5xl font-black text-white shadow-[0_0_0_18px_rgba(239,68,68,0.09),0_28px_60px_rgba(203,13,20,0.38)] transition-all duration-300 ${isPressingSos ? 'scale-105 ring-8 ring-red-200/70' : 'animate-pulse'} hover:scale-[1.02]`}
              >
                <span className="absolute inset-4 rounded-full border border-white/30" />
                <span className="absolute inset-8 rounded-full border border-white/25" />
                <span className="relative">SOS</span>
              </button>

              <div className="mt-5 text-center">
                <p className="text-sm font-medium text-gray-600">{isPressingSos ? 'Holding for activation...' : 'Press and hold for 3 seconds to activate'}</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-brand-500">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Emergency services notified automatically
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-brand-500">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-800">Current Location</div>
                  <div className="text-sm text-gray-500">Location detected</div>
                </div>
              </div>
              <button className="btn-secondary px-4 py-2 text-sm">Update Location</button>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4 rounded-[22px] bg-[#f7f7f9] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-gray-500">Current city / area</div>
                    <div className="mt-1 text-lg font-bold text-gray-800">Sonipat, Haryana</div>
                  </div>
                  <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">Location sharing: ON</div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white p-3">
                    <div className="text-xs uppercase tracking-[0.12em] text-gray-500">GPS accuracy</div>
                    <div className="mt-2 text-lg font-bold text-gray-800">± 8 meters</div>
                  </div>
                  <div className="rounded-2xl bg-white p-3">
                    <div className="text-xs uppercase tracking-[0.12em] text-gray-500">Last update</div>
                    <div className="mt-2 text-lg font-bold text-gray-800">2:14 PM</div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[22px] border border-gray-200 bg-gradient-to-br from-[#f8f9ff] to-[#eef2ff] p-3">
                <div className="relative h-32 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_center,_rgba(229,231,255,0.95),_rgba(255,255,255,1)_45%),linear-gradient(135deg,#e7eaf7,#f8fafc)]">
                  <div className="absolute left-6 top-4 h-14 w-14 rounded-full border-2 border-dashed border-red-200" />
                  <div className="absolute right-8 top-8 h-16 w-16 rounded-full border-2 border-dashed border-red-200" />
                  <div className="absolute bottom-8 left-10 h-12 w-12 rounded-full bg-red-100" />
                  <div className="absolute bottom-5 right-12 h-14 w-20 rounded-full bg-red-100" />
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg">
                    <LocateFixed className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-brand-500">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-800">Emergency Contacts</div>
                  <div className="text-sm text-gray-500">3 contacts will be alerted automatically.</div>
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {emergencyContacts.map((contact) => (
                <div key={contact.name} className="flex items-center justify-between rounded-[20px] border border-gray-200 bg-[#fafafd] p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-100 to-pink-100 text-sm font-bold text-brand-500">
                      {contact.image}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{contact.name}</div>
                      <div className="text-xs text-gray-500">{contact.relation}</div>
                      <div className="mt-1 text-xs text-gray-600">{contact.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-600">
                      {contact.status}
                    </span>
                    <button className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-brand-500 hover:bg-red-100">
                      <PhoneCall className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-3 text-xl font-bold text-gray-800">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-brand-500">
                <Clock3 className="h-4 w-4" />
              </div>
              Emergency Alert Status
            </div>

            <div className="space-y-4">
              {statuses.map(({ label, time, state }, index) => (
                <div key={label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`flex h-6 w-6 items-center justify-center rounded-full ${state === 'success' ? 'bg-emerald-500 text-white' : state === 'warning' ? 'bg-amber-400 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      {state === 'success' ? <CheckCircle2 className="h-3.5 w-3.5" /> : state === 'warning' ? <AlertTriangle className="h-3.5 w-3.5" /> : <CircleDashed className="h-3.5 w-3.5" />}
                    </div>
                    {index !== statuses.length - 1 && <div className="mt-1 h-10 w-px bg-gray-200" />}
                  </div>

                  <div className="flex-1 rounded-2xl bg-[#fafafb] p-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold text-gray-800">{label}</div>
                      <span className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${state === 'success' ? 'bg-emerald-50 text-emerald-600' : state === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-500'}`}>
                        {state === 'success' ? 'Done' : state === 'warning' ? 'Processing' : 'Waiting'}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-gray-500">{time}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-3 text-xl font-bold text-gray-800">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-brand-500">
                <Hospital className="h-4 w-4" />
              </div>
              Nearby Emergency Services
            </div>

            <div className="space-y-3">
              {hospitalServices.map((service) => (
                <div key={service.name} className="rounded-[22px] border border-gray-200 bg-[#fafafb] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-lg font-bold text-gray-800">{service.name}</div>
                      <div className="mt-1 text-sm text-gray-500">{service.distance}</div>
                    </div>
                    <div className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-600">
                      Open
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm text-gray-600">
                    <div className="flex items-center justify-between"><span>Emergency Dept</span><span className="font-semibold text-emerald-600">{service.emergency}</span></div>
                    <div className="flex items-center justify-between"><span>Blood Bank</span><span className="font-semibold text-gray-800">{service.bloodBank}</span></div>
                    <div className="flex items-center justify-between"><span>Response</span><span className="font-semibold text-gray-800">{service.eta}</span></div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-brand-500 hover:bg-red-100">Call Hospital</button>
                    <button className="flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Navigate</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-xl font-bold text-gray-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-brand-500">
              <Droplets className="h-4 w-4" />
            </div>
            Do you need blood?
          </div>

          <div className="space-y-4">
            <div className="rounded-[20px] border border-gray-200 bg-[#fafafb] p-3">
              <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-gray-500">Blood Group</label>
              <select className="w-full bg-transparent text-base font-semibold text-gray-800 outline-none">
                {bloodGroups.map((group) => <option key={group}>{group}</option>)}
              </select>
            </div>

            <div className="rounded-[20px] border border-gray-200 bg-[#fafafb] p-3">
              <label className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-gray-500">Units required</label>
              <select className="w-full bg-transparent text-base font-semibold text-gray-800 outline-none">
                <option>1 Unit</option>
                <option>2 Units</option>
                <option>3 Units</option>
                <option>4+ Units</option>
              </select>
            </div>

            <button className="btn-primary w-full">Request Emergency Blood</button>
          </div>
        </section>

        <section className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-xl font-bold text-gray-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-brand-500">
              <UserRound className="h-4 w-4" />
            </div>
            Emergency Information
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Patient Name</span><div className="mt-2 text-base font-semibold text-gray-800">Rahul Kumar</div></div>
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Blood Group</span><div className="mt-2 text-base font-semibold text-gray-800">A+</div></div>
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Age</span><div className="mt-2 text-base font-semibold text-gray-800">24</div></div>
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Medical Conditions</span><div className="mt-2 text-base font-semibold text-gray-800">None</div></div>
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Allergies</span><div className="mt-2 text-base font-semibold text-gray-800">Penicillin</div></div>
            <div className="rounded-[20px] bg-[#fafafb] p-3"><span className="text-xs uppercase tracking-[0.12em] text-gray-500">Current Location</span><div className="mt-2 text-base font-semibold text-gray-800">Sonipat</div></div>
          </div>
        </section>
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.2)]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-brand-500">
                <Siren className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-gray-900">Activate Emergency SOS?</div>
                <div className="mt-1 text-sm text-gray-500">Your location and emergency information will be shared with your emergency contacts and nearby emergency services.</div>
              </div>
            </div>

            <div className="mt-6 rounded-[20px] bg-red-50 p-4 text-sm text-gray-700">
              <div className="flex items-center gap-2 font-semibold text-brand-500"><ShieldCheck className="h-4 w-4" /> Privacy notice</div>
              <p className="mt-2">This alert will notify emergency services, contacts, and matching donors in your area.</p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className="btn-secondary px-5 py-2.5" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button type="button" className="btn-primary px-5 py-2.5" onClick={handleConfirmSos}>
                Activate SOS
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {showCancelModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.2)]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-brand-500">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-gray-900">Cancel Emergency?</div>
                <div className="mt-1 text-sm text-gray-500">This will stop the active emergency alert and notify the system that help is no longer needed.</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className="btn-secondary px-5 py-2.5" onClick={() => setShowCancelModal(false)}>
                Keep Active
              </button>
              <button type="button" className="btn-primary px-5 py-2.5" onClick={confirmCancelEmergency}>
                Cancel Emergency
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
