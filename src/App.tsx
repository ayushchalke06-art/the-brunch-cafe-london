import { useEffect, useState } from 'react';
import {
  Clock,
  CookingPot,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { menuCategories, reviews } from '@/data/menu';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#boxes', label: 'Brunch Boxes' },
  { href: '#zones', label: 'Delivery Zones' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#order', label: 'Order' },
];

const HERO_IMG =
  'https://images.pexels.com/photos/8480748/pexels-photo-8480748.jpeg?auto=compress&cs=tinysrgb&w=1600';

const HERO_SIDE_IMG =
  'https://images.pexels.com/photos/38644429/pexels-photo-38644429.jpeg?auto=compress&cs=tinysrgb&h=900&w=700';

const CAFE_IMG =
  'https://images.pexels.com/photos/31170512/pexels-photo-31170512.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const DELIVERY_ZONES = ['SW9', 'SW2', 'SW4', 'SW8', 'SE5', 'SE11', 'SE17'];

const formatPrice = (value: number) => `£${value.toFixed(2)}`;

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-4 w-4 ${n <= count ? 'fill-gold text-gold' : 'text-espresso/20'}`}
        />
      ))}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-cream'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
          The Brunch <span className="text-terracotta">Cafe</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso-soft transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-terracotta-dark"
          >
            Order a Brunch Box
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="rounded-full p-2 text-espresso transition-colors hover:bg-cream-dark md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-espresso/10 bg-cream px-4 pb-6 pt-2 md:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 font-medium text-espresso transition-colors hover:bg-cream-dark"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#order"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-terracotta px-5 py-3 text-center font-semibold text-cream"
            >
              Order a Brunch Box
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-cream pt-24 sm:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 sm:px-6 md:grid-cols-2 md:gap-12 md:pb-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-terracotta-light px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta-dark">
            <MapPin className="h-3.5 w-3.5" />
            Brixton, South London SW9
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Freshly Packed Brunch Boxes Delivered Across South London
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso-soft sm:text-lg">
            Slow mornings, big flavours. Our signature brunch boxes are packed with
            seasonal ingredients and Brixton attitude — collected from the cafe or
            delivered warm to your door across seven local postcodes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#order"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 font-semibold text-cream shadow-md transition-colors hover:bg-terracotta-dark"
            >
              <ShoppingBag className="h-5 w-5" />
              Order a Brunch Box
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full border border-espresso/20 px-7 py-3.5 font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Explore the Menu
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <Stars count={5} />
            <span className="text-sm font-medium text-espresso-soft">
              4.9 stars from local brunch lovers
            </span>
          </div>
        </div>

        <div className="relative">
          <img
            src={HERO_IMG}
            alt="Hands preparing a hearty full English brunch box"
            loading="eager"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg md:aspect-[5/4]"
          />
          <img
            src={HERO_SIDE_IMG}
            alt="Golden waffles served in a cardboard brunch box"
            loading="lazy"
            className="absolute -bottom-6 -left-4 hidden h-36 w-32 rounded-2xl border-4 border-cream object-cover shadow-lg sm:block md:h-44 md:w-40"
          />
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [active, setActive] = useState(menuCategories[0].id);
  const category = menuCategories.find((c) => c.id === active) ?? menuCategories[0];

  return (
    <section id="menu" className="scroll-mt-20 bg-espresso py-16 text-cream sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div id="boxes" className="scroll-mt-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-terracotta-light">
            Our Kitchen
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Signature Brunch Boxes &amp; Menu
          </h2>
          <p className="mt-3 max-w-xl text-espresso-soft/90">
            Everything is cooked fresh each morning and packed snug for travel — boxes,
            plates and proper coffee.
          </p>
        </div>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active === cat.id
                  ? 'bg-terracotta text-cream'
                  : 'bg-cream/10 text-cream/80 hover:bg-cream/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl bg-cream text-espresso shadow-md transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                {item.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-cream shadow">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex h-[calc(100%-0px)] flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold leading-snug">{item.name}</h3>
                  <span className="whitespace-nowrap font-display text-lg font-bold text-terracotta">
                    {formatPrice(item.price)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-espresso-soft">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-espresso-soft/80">
          Menu changes with the seasons. Allergies? Tell us in your order notes and the
          kitchen will take care of you.
        </p>
      </div>
    </section>
  );
}

function DeliveryZones() {
  return (
    <section id="zones" className="scroll-mt-20 bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Collection &amp; Delivery
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Local Delivery Zones &amp; Collection
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <article className="rounded-2xl border border-espresso/10 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-light">
              <CookingPot className="h-6 w-6 text-terracotta" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">Collection in Brixton</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-soft">
              Pop by the cafe on Coldharbour Lane (SW9) and grab your boxes hot from the
              kitchen. Order ahead and we will have them packed and waiting.
            </p>
          </article>

          <article className="rounded-2xl border border-espresso/10 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-light">
              <Truck className="h-6 w-6 text-terracotta" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">Local Delivery</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-soft">
              We deliver fresh across seven nearby postcodes, every day. Delivery is free
              on orders over £25.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DELIVERY_ZONES.map((zone) => (
                <span
                  key={zone}
                  className="rounded-full bg-cream-dark px-3 py-1 text-xs font-semibold text-espresso"
                >
                  {zone}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-espresso/10 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-light">
              <Clock className="h-6 w-6 text-terracotta" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">Opening Hours</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso-soft">
              Every day, all week long.
            </p>
            <p className="mt-3 font-display text-lg font-semibold text-terracotta">
              Daily · 8:00 AM – 4:00 PM
            </p>
          </article>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl">
          <img
            src={CAFE_IMG}
            alt="Inside The Brunch Cafe in Brixton"
            loading="lazy"
            className="aspect-[21/9] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

type FormState = {
  name: string;
  phone: string;
  postcode: string;
  quantity: string;
  date: string;
  notes: string;
};

const EMPTY_FORM: FormState = {
  name: '',
  phone: '',
  postcode: '',
  quantity: '2',
  date: '',
  notes: '',
};

function OrderForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const update =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setError(null);
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.postcode.trim()) {
      setError('Please fill in your name, phone or WhatsApp, and postcode.');
      return;
    }
    setSubmitted(form);
  };

  const inputClass =
    'w-full rounded-xl border border-espresso/15 bg-white px-4 py-3 text-espresso placeholder:text-espresso/40 outline-none transition-colors focus:border-terracotta focus:ring-2 focus:ring-terracotta/30';

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-md sm:p-12">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-light">
          <ShoppingBag className="h-8 w-8 text-terracotta" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
          Thank you, {submitted.name.split(' ')[0]}!
        </h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-espresso-soft">
          Your inquiry for <strong>{submitted.quantity}</strong>{' '}
          {submitted.quantity === '1' ? 'brunch box' : 'brunch boxes'}
          {submitted.date ? ` on ${submitted.date}` : ''} has been received. We will
          confirm details and delivery to <strong>{submitted.postcode.toUpperCase()}</strong>{' '}
          by phone or WhatsApp shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(EMPTY_FORM);
          }}
          className="mt-7 rounded-full bg-terracotta px-7 py-3 font-semibold text-cream transition-colors hover:bg-terracotta-dark"
        >
          Make Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-md sm:p-8"
      noValidate={false}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Name</span>
          <input
            type="text"
            value={form.name}
            onChange={update('name')}
            placeholder="Your full name"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Phone / WhatsApp</span>
          <input
            type="tel"
            value={form.phone}
            onChange={update('phone')}
            placeholder="07123 456789"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Postcode</span>
          <input
            type="text"
            value={form.postcode}
            onChange={update('postcode')}
            placeholder="SW9 8AA"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Box Quantity</span>
          <select value={form.quantity} onChange={update('quantity')} className={inputClass}>
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? 'box' : 'boxes'}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold">Event Date (optional)</span>
          <input
            type="date"
            value={form.date}
            onChange={update('date')}
            className={inputClass}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold">Notes (optional)</span>
          <textarea
            value={form.notes}
            onChange={update('notes')}
            rows={3}
            placeholder="Allergies, delivery time, anything else we should know..."
            className={inputClass}
          />
        </label>
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-terracotta px-7 py-4 font-semibold text-cream shadow-md transition-colors hover:bg-terracotta-dark"
      >
        Send Inquiry
      </button>
      <p className="mt-3 text-center text-xs text-espresso-soft">
        No payment needed now — we confirm every group order personally by phone or
        WhatsApp.
      </p>
    </form>
  );
}

function OrderSection() {
  return (
    <section id="order" className="scroll-mt-20 bg-cream-dark py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 md:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
            Group &amp; Events
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Group &amp; Event Brunch Box Inquiry
          </h2>
          <p className="mt-4 leading-relaxed text-espresso-soft">
            Baby showers, office treats, birthdays by the windmill or a hungover Sunday
            with the whole flat — tell us what you need and we will sort the rest. Boxes
            can be mixed across the menu, and we handle dietary needs happily.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'Minimum 4 boxes for group orders, please give a day’s notice where you can',
              'Free local delivery on group orders within our seven postcodes',
              'Vegan, vegetarian and gluten-free options for every box',
            ].map((line) => (
              <li key={line} className="flex items-start gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 fill-gold text-gold" />
                <span className="text-sm text-espresso-soft">{line}</span>
              </li>
            ))}
          </ul>
        </div>
        <OrderForm />
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              Reviews
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              4.9 Stars From South London
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Stars count={5} />
            <span className="text-sm font-semibold text-espresso-soft">
              4.9 / 5 average
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-6 shadow-sm"
            >
              <Stars count={review.stars} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-espresso-soft">
                “{review.text}”
              </p>
              <div className="mt-5">
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-espresso-soft">{review.area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-espresso py-12 text-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-display text-2xl font-semibold">
              The Brunch <span className="text-terracotta">Cafe</span>
            </p>
            <p className="mt-2 text-sm text-espresso-soft/90">
              Coldharbour Lane, Brixton, London SW9
            </p>
            <p className="text-sm text-espresso-soft/90">Daily · 8:00 AM – 4:00 PM</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-espresso-soft transition-colors hover:text-terracotta"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="https://www.instagram.com/thebrunchcafelondon"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <Instagram className="h-4 w-4" />
            @thebrunchcafelondon
          </a>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 text-center text-xs text-espresso-soft/70">
          © {new Date().getFullYear()} The Brunch Cafe, Brixton, South London. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <DeliveryZones />
        <OrderSection />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
