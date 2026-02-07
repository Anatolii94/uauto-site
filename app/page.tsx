"use client";

import { useState } from "react";
import {
  SparklesIcon,
  WrenchIcon,
  AdjustmentsVerticalIcon,
  CameraIcon,
} from "@heroicons/react/24/outline";

export default function Home() {
  const [formState, setFormState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              U
            </div>
            <span className="font-semibold text-lg tracking-tight" style={{color: "#0000ee"}}>
              UAuto
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-blue-600">
              Services
            </a>
            <a href="#process" className="hover:text-blue-600">
              How it works
            </a>
            <a href="#pricing" className="hover:text-blue-600">
              Pricing
            </a>
            <a href="#contact" className="hover:text-blue-600">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/30 hover:bg-blue-700 transition"
          >
            Sell my car
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="w-full border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-slate-50"
      >
        <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-medium text-blue-700 mb-4">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              Car preparation & full-service selling in Charleston, SC
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-4">
              Sell your car without stress.
              <br />
              <span className="text-blue-600">
                We prepare it, list it and handle buyers for you.
              </span>
            </h1>
            <p className="text-slate-600 text-sm md:text-base mb-6 max-w-xl">
              Many people feel uncomfortable selling a car: they don&apos;t like
              talking to strangers, don&apos;t know how to prepare the car or
              are afraid of being tricked. UAuto takes care of everything:
              preparation, photos, listings, calls, viewings, negotiations and
              safe final sale. You save time and avoid stress.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/30 hover:bg-blue-700 transition"
              >
                I want to sell my car
              </a>
              <a
                href="#services"
                className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-800"
              >
                See what we do
                <span className="ml-1.5 text-base">↓</span>
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              You stay the owner and make the final decision · We handle the
              work.
            </p>
          </div>

          {/* Example card */}
          <div className="flex-1 w-full">
            <div className="relative rounded-3xl bg-white shadow-xl shadow-slate-200 border border-slate-100 p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Example full-service sale
                  </p>
                  <p className="text-lg font-semibold text-slate-900">
                    2020 Dodge Charger
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  Full Sale Service
                </span>
              </div>
              <div className="h-32 md:h-40 mb-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center">
                <div className="w-11/12 h-2/3 rounded-3xl border border-white/40 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-white text-xs md:text-sm font-medium text-center px-4">
                    Prepared, photographed, listed and sold — owner only came to
                    sign and receive money.
                  </span>
                </div>
              </div>
              <ul className="text-xs text-slate-600 space-y-1 mb-4">
                <li>• Light cosmetic prep & interior refresh</li>
                <li>• Professional photos & listing on marketplaces</li>
                <li>• We handled calls, messages, viewings and negotiations</li>
              </ul>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Owner&apos;s time spent: ~1 hour total</span>
                <span>Better price · Less stress</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                What we can do for you
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-xl">
                You choose how much you want to do yourself. We can only prepare
                the car — or fully take over the whole sale process, from
                cleaning to final signature.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-5">
            <ServiceCard
              title="Full Sale Service"
              description="We prepare your car, create the listing, answer buyers, schedule viewings and support negotiations until the sale."
              icon={<CameraIcon className="h-6 w-6 text-blue-700" />}
            />
            <ServiceCard
              title="Light Cosmetic Prep"
              description="Headlight polishing, small paint chip touch-ups and trim refresh to make the car look much better in photos."
              icon={<SparklesIcon className="h-6 w-6 text-blue-700" />}
            />
            <ServiceCard
              title="Interior Refresh"
              description="Deep interior cleaning, ozone treatment and odor reduction so the car feels fresh for test drives."
              icon={<WrenchIcon className="h-6 w-6 text-blue-700" />}
            />
            <ServiceCard
              title="Diagnostics"
              description="OBD scan, basic electrical diagnostics and a clear list of what is important for buyers and what is not urgent."
              icon={<AdjustmentsVerticalIcon className="h-6 w-6 text-blue-700" />}
            />
          </div>
        </div>
      </section>

      {/* PROCESS / WE HANDLE EVERYTHING */}
      <section
        id="process"
        className="py-16 md:py-20 bg-gradient-to-r from-blue-50 via-white to-blue-50 border-y border-slate-100"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
            We handle everything for you
          </h2>
          <p className="text-sm text-slate-700 mb-8 max-w-2xl">
            Selling a car can be awkward and time-consuming: calls, messages,
            strangers, negotiations, doubts about price. With UAuto you don&apos;t
            have to deal with this. We do the work, you stay in control and
            simply approve the final deal.
          </p>

          <div className="grid md:grid-cols-4 gap-5">
            <HandleCard
              title="1 · Preparation"
              text="We inspect the car, do light cosmetic work, refresh the interior and run diagnostics to know the real condition."
            />
            <HandleCard
              title="2 · Photos & listing"
              text="We take clean, honest photos and write a clear description that answers buyer questions before they even ask."
            />
            <HandleCard
              title="3 · Buyers & viewings"
              text="We answer messages and calls, filter out time-wasters, schedule safe viewings and test drives."
            />
            <HandleCard
              title="4 · Deal & documents"
              text="We help you negotiate, protect you from bad offers and guide you through a safe payment and bill of sale."
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="py-16 md:py-20 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
              Built for people who don&apos;t like selling cars.
            </h2>
            <p className="text-sm text-slate-700 mb-4">
              UAuto is a small, mechanic-run service for people who want to sell
              a car but don&apos;t want to deal with all the hassle. We understand
              how uncomfortable it can be: talking to strangers, negotiating
              price, worrying about being lowballed or tricked.
            </p>
            <p className="text-sm text-slate-700 mb-4">
              We work with used cars every day — diagnostics, electronics,
              auction cars, repairs and sales. We know what buyers notice, what
              scares them and what really doesn&apos;t matter.
            </p>
            <p className="text-sm text-slate-700 mb-4">
              Our goal is simple: help you sell your car safely, confidently and
              with minimal time from your side.
            </p>
            <ul className="text-sm text-slate-700 space-y-2">
              <li>• You don&apos;t have to meet every buyer yourself</li>
              <li>• You don&apos;t need sales skills or car knowledge</li>
              <li>• You don&apos;t waste evenings and weekends on viewings</li>
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-3xl bg-white shadow-xl shadow-slate-200 border border-slate-100 p-6 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Why people use UAuto instead of selling alone
              </h3>
              <BenefitRow
                label="Not comfortable with buyers"
                value="We handle the communication and protect you from pressure."
              />
              <BenefitRow
                label="Afraid to be tricked"
                value="We know typical tricks and warn you about risky offers."
              />
              <BenefitRow
                label="No time for the process"
                value="We do the heavy lifting; you only approve the final deal."
              />
              <p className="text-xs text-slate-500">
                You stay the owner at every step. We just make the whole process
                easier, safer and faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                Simple, clear pricing
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-xl">
                Exact numbers depend on your car and situation. These packages
                show how we typically work. You always know what you pay for and
                why.
              </p>
            </div>
            <p className="text-xs text-slate-500">
              No hidden fees · Final price after a quick check of your car.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <PriceCard
              name="Full Sale Service"
              price="from $199 + 2%"
              items={[
                "Preparation and interior refresh",
                "Professional photos & listing",
                "Communication with buyers & viewings",
                "Negotiation support and safe sale guidance",
              ]}
              note="Best option if you don't want to deal with selling at all."
              highlighted
            />
            <PriceCard
              name="Full Prep"
              price="from $149"
              items={[
                "Exterior wash & light cosmetic touch-ups",
                "Interior refresh & ozone treatment",
                "Photo-ready finish for self-selling",
              ]}
              note="Perfect if you want to sell the car yourself but need it to look right."
            />
            <PriceCard
              name="Diagnostics"
              price="$49"
              items={[
                "Full OBD scan",
                "Explanation of codes in simple language",
                "Priority list: what buyers will care about most",
              ]}
              note="Helps you decide what to fix and what to just explain honestly."
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 md:py-20 bg-blue-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-6">
            Why people choose UAuto
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <WhyCard
              title="We save your time"
              text="No need to answer dozens of messages, pick up calls at work or spend weekends on test drives. We handle it."
            />
            <WhyCard
              title="We protect you from bad deals"
              text="We see used car deals every day and know typical tricks. We help you avoid lowball offers and unsafe situations."
            />
            <WhyCard
              title="Mechanic-level experience"
              text="We combine real diagnostics and repair experience with understanding of how buyers think and what they want to see."
            />
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact"
        className="py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white"
      >
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
              Want to sell your car without stress?
            </h2>
            <p className="text-sm text-slate-700 mb-4">
              Send a short request and we&apos;ll contact you to discuss your car,
              options and next steps. You decide how much you want us to handle.
            </p>
            <ul className="text-sm text-slate-700 space-y-2 mb-6">
              <li>• You can give us the car and relax — we handle the process</li>
              <li>• Or we only prepare the car and you sell it yourself</li>
              <li>• Clear explanations in simple language at every step</li>
            </ul>
            <div className="text-sm text-slate-700 space-y-1">
              <p>
                <span className="font-semibold">Phone:</span> +1 (843) 297-7298
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:uautobusiness@gmail.com"
                  className="text-blue-700 hover:text-blue-800"
                >
                  uautobusiness@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Area:</span> Charleston, SC
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setFormState("sending");

                const form = e.currentTarget;
                const formData = new FormData(form);

                const payload = {
                  name: formData.get("name"),
                  phone: formData.get("phone"),
                  car: formData.get("car"),
                  message: formData.get("message"),
                };

                try {
                  const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                  });

                  if (!res.ok) throw new Error("Request failed");

                  setFormState("sent");
                  form.reset();
                } catch (err) {
                  console.error(err);
                  setFormState("error");
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Your name"
                  style={{color: "initial"}}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="+1 (___) ___-____"
                  style={{color: "initial"}}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Car (make / model / year)
                  </label>
                  <input
                    type="text"
                    name="car"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="e.g. 2018 Dodge Durango"
                  style={{color: "initial"}}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  What do you want us to help with?
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                  placeholder="Shortly describe your car and if you want full sale service or only preparation."
                  style={{color: "initial"}}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/30 hover:bg-blue-700 transition disabled:opacity-60"
                disabled={formState === "sending"}
              >
                {formState === "sending"
                  ? "Sending..."
                  : formState === "sent"
                  ? "Request sent"
                  : "Send request"}
              </button>

              {formState === "sent" && (
                <p className="text-[11px] text-green-600 mt-1">
                  Thank you! We received your request and will contact you soon.
                </p>
              )}

              {formState === "error" && (
                <p className="text-[11px] text-red-600 mt-1">
                  Something went wrong. Please try again later or contact us by
                  phone.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
              U
            </div>
            <span>
              © {new Date().getFullYear()} UAuto. Full-service car selling &
              preparation in Charleston, SC.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#top" className="hover:text-blue-700">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

type ServiceCardProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4 flex flex-col">
      <div className="mb-2 h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{title}</h3>
      <p className="text-xs text-slate-600 flex-1">{description}</p>
    </div>
  );
}

type PriceCardProps = {
  name: string;
  price: string;
  items: string[];
  note?: string;
  highlighted?: boolean;
};

function PriceCard({
  name,
  price,
  items,
  note,
  highlighted,
}: PriceCardProps) {
  return (
    <div
      className={`rounded-2xl border bg-white p-5 flex flex-col ${
        highlighted
          ? "border-blue-500 shadow-lg shadow-blue-500/20"
          : "border-slate-200 shadow-sm"
      }`}
    >
      <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{name}</h3>
      <p className="text-2xl font-semibold text-blue-600 mb-3">{price}</p>
      <ul className="text-xs text-slate-700 space-y-1 mb-3">
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
      {note && <p className="text-[11px] text-slate-500 mb-2">{note}</p>}
      <div className="mt-auto pt-2">
        <p className="text-[11px] text-slate-400">
          Final price after a quick look at the car.
        </p>
      </div>
    </div>
  );
}

function BenefitRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-xs">
      <span className="font-semibold text-slate-800">{label}</span>
      <span className="text-slate-600 text-right">{value}</span>
    </div>
  );
}

function WhyCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl bg-blue-800/60 border border-blue-600/60 p-5">
      <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
      <p className="text-xs text-blue-100">{text}</p>
    </div>
  );
}

function HandleCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <h3 className="text-sm font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-xs text-slate-700">{text}</p>
    </div>
  );
}
