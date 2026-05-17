import Image from "next/image";
import { CalendarDays, MapPin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";

export const metadata = { title: "Beauty Services" };

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Book in realtime</p>
          <h1 className="font-display text-4xl font-semibold">Beauty pros near you</h1>
        </div>
        <Button><MapPin size={18} /> Use location</Button>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.id} className="glass overflow-hidden rounded-[28px]">
            <div className="relative aspect-[4/3]">
              <Image src={service.image} alt={service.title} fill className="object-cover" />
            </div>
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-rosewood dark:text-blush">{service.provider}</span>
                <span>{service.rating} stars</span>
              </div>
              <h2 className="font-display text-2xl font-semibold">{service.title}</h2>
              <p className="mt-2 text-sm text-ink/60 dark:text-petal/60">{service.mode} · {service.duration}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xl font-bold">${service.price}</span>
                <Button><CalendarDays size={17} /> Book</Button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 glass rounded-[28px] p-6">
        <div className="flex items-center gap-3">
          <Video className="text-champagne" />
          <div>
            <h2 className="font-display text-2xl font-semibold">Video consultations</h2>
            <p className="text-sm text-ink/60 dark:text-petal/60">Service APIs support virtual bookings, reminders, provider availability, and dynamic pricing.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
