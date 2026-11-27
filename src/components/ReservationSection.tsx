import { useState, type FormEvent } from 'react';
import { Check, Info } from 'lucide-react';

interface FormErrors {
  date?: string;
  time?: string;
  guests?: string;
  name?: string;
  email?: string;
}

const TIME_SLOTS = ['18:30', '19:00', '19:45', '20:30', '21:15'];
const GUEST_OPTIONS = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8 Guests (Private Salon)'];

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().split('T')[0];
}

export function ReservationSection() {
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('19:45');
  const [guests, setGuests] = useState('2 Guests');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!date) next.date = 'Please select a preferred evening.';
    if (!time) next.time = 'Please choose a seating time.';
    if (!guests) next.guests = 'Please indicate party size.';
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
  };

  return (
    <section
      id="reservations"
      className="bg-[#F6F3EC] text-[#141413] py-24 lg:py-32 border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#7C6032] mb-3">
                07 · Table Reservations
              </p>
              <h2 className="font-editorial text-[clamp(2.2rem,3.8vw,3.35rem)] leading-[1.08] font-normal text-balance">
                Reserve an Evening at NOIRÉ
              </h2>
              <p className="mt-5 text-sm lg:text-base text-[#57534E] leading-relaxed max-w-md">
                Dinner service is offered Wednesday through Saturday with a single seasonal tasting menu and curated à la carte pairings.
              </p>
            </div>

            <div className="mt-10 border border-[#141413]/15 bg-[#EFEAE0] p-5 text-xs text-[#3E3A35] leading-relaxed flex items-start gap-3">
              <Info className="w-4 h-4 text-[#7C6032] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="font-medium text-[#141413]">
                  Interactive Demonstration Flow:
                </strong>{' '}
                NOIRÉ is a fictional restaurant concept. Submitting this form previews the confirmation experience locally in your browser without transmitting data or creating a live booking.
              </p>
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#141413]/15 bg-white p-8 sm:p-10"
              >
                <div className="flex items-center gap-3 text-[#7C6032] text-xs tracking-[0.16em] uppercase mb-4">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Demonstration Request Recorded Locally</span>
                </div>

                <h3 className="font-editorial text-3xl text-[#141413]">
                  We look forward to welcoming you, {name.trim()}.
                </h3>
                <p className="mt-2 text-sm text-[#57534E]">
                  This is a fictional preview summary. No real reservation has been transmitted.
                </p>

                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 py-6 border-y border-[#141413]/12 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                      Date &amp; Seating
                    </dt>
                    <dd className="mt-1 font-medium tabular-figures text-[#141413]">
                      {date} at {time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                      Party Size
                    </dt>
                    <dd className="mt-1 font-medium text-[#141413]">{guests}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                      Contact Email
                    </dt>
                    <dd className="mt-1 font-medium text-[#141413]">{email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
                      Dietary &amp; Notes
                    </dt>
                    <dd className="mt-1 font-medium text-[#141413]">
                      {requests.trim() || 'None specified'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 bg-[#141413] text-[#F6F3EC] text-xs tracking-[0.14em] uppercase hover:bg-[#7C6032] transition-colors min-h-[44px]"
                  >
                    Modify Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#141413]/15 bg-white p-7 sm:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] tabular-figures min-h-[44px]"
                    />
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-[#991B1B]" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                    >
                      Seating Time
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] tabular-figures min-h-[44px]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p className="mt-1.5 text-xs text-[#991B1B]" role="alert">
                        {errors.time}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] min-h-[44px]"
                    >
                      {GUEST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="mt-1.5 text-xs text-[#991B1B]" role="alert">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      placeholder="Claire Laurent"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] placeholder:text-[#8A8378] min-h-[44px]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#991B1B]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="guest@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] placeholder:text-[#8A8378] min-h-[44px]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#991B1B]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2"
                  >
                    Special Requests &amp; Allergies (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    placeholder="Allergies, wine pairing preference, or celebration note..."
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#141413]/20 bg-[#FAF8F4] text-sm text-[#141413] placeholder:text-[#8A8378]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-[#57534E]">
                    Demo flow · No live booking is created
                  </span>
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#141413] text-[#F6F3EC] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#7C6032] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    Preview Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
