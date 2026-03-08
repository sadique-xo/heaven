import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { CAFE } from "@/data/cafe-data";

export function Location() {
  return (
    <section
      id="location"
      className="py-24 px-6 max-w-[1000px] mx-auto"
    >
      <div className="text-center mb-14">
        <p className="text-violet-500 text-[13px] font-semibold tracking-[0.3em] uppercase mb-3">
          Find Us
        </p>
        <h2 className="font-outfit font-extrabold text-[clamp(28px,5vw,42px)] tracking-[-0.02em]">
          Visit Us
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden min-h-[300px] bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
          <iframe
            src={CAFE.mapsEmbed}
            width="100%"
            height="100%"
            className="h-[300px] min-h-[300px] border-0 invert-[90%] hue-rotate-180"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Heaven Lounge & Bar Location"
          />
        </div>

        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-9 flex flex-col gap-6">
          <div className="flex gap-3.5 items-start">
            <span className="text-violet-500 mt-0.5">
              <MapPin className="w-[18px] h-[18px]" />
            </span>
            <div>
              <div className="font-semibold mb-1">Address</div>
              <div className="text-zinc-400 text-sm leading-relaxed">
                {CAFE.address}
              </div>
            </div>
          </div>

          <div className="flex gap-3.5 items-start">
            <span className="text-violet-500 mt-0.5">
              <Clock className="w-[18px] h-[18px]" />
            </span>
            <div>
              <div className="font-semibold mb-1">Hours</div>
              <div className="text-zinc-400 text-sm">
                {CAFE.hours.days}: {CAFE.hours.all}
              </div>
              <div className="text-zinc-500 text-[13px]">Open every day</div>
            </div>
          </div>

          <div className="flex gap-3.5 items-start">
            <span className="text-violet-500 mt-0.5">
              <Phone className="w-[18px] h-[18px]" />
            </span>
            <div>
              <div className="font-semibold mb-1">Contact</div>
              <div className="text-zinc-400 text-sm">{CAFE.phone}</div>
              <div className="text-zinc-500 text-[13px]">{CAFE.email}</div>
            </div>
          </div>

          <div className="flex gap-3 mt-2 flex-wrap">
            <a
              href={CAFE.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-indigo-500 text-white py-2.5 px-6 rounded-full font-semibold text-[13px] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(124,58,237,0.4)]"
            >
              <MapPin className="w-4 h-4" />
              Directions
            </a>
            <a
              href={CAFE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent text-violet-200 border border-violet-500/40 py-2.5 px-6 rounded-full font-semibold text-[13px] transition-all hover:bg-violet-500/10 hover:border-violet-500 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${CAFE.phone}`}
              className="inline-flex items-center gap-2 bg-transparent text-violet-200 border border-violet-500/40 py-2.5 px-6 rounded-full font-semibold text-[13px] transition-all hover:bg-violet-500/10 hover:border-violet-500 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Call
            </a>
          </div>

          <div className="mt-2">
            <a
              href={CAFE.zomato}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-red-500 font-semibold hover:underline"
            >
              Order on Zomato →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
