import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { PRACTICE_LOCATIONS, whatsappLink } from "@/lib/site";

export default function ChildAppointments() {
  return (
    <div className="mt-8 max-w-4xl">
      <div className="grid gap-6 md:grid-cols-2">
        {PRACTICE_LOCATIONS.map(({ id, location, schedule }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-current/20 pt-4">
            <h2 id={`${id}-title`} className="title-3">
              {location} · Çocuk psikoloğu randevusu
            </h2>
            <p className="mt-2 text-sm">{schedule}</p>
            <TrackedLink
              className="index-link mt-4"
              href={whatsappLink(`Merhaba, ${location} için çocuk psikoloğu görüşmesi planlamak istiyorum. Uygun saatleri paylaşabilir misiniz?`)}
              aria-label={`${location} için WhatsApp ile uygun saatleri sor`}
              target="_blank"
              rel="noopener noreferrer"
              event="click_whatsapp"
              eventParams={{ cta_location: `child_appointment_${id}` }}
            >
              WhatsApp ile uygun saatleri sor <ArrowUpRight size={16} aria-hidden="true" />
            </TrackedLink>
          </section>
        ))}
      </div>
      <p className="mt-5 text-sm">
        Seanslar genellikle 45–50 dakika sürer. Tam adres randevu onayında paylaşılır.{" "}
        <Link className="underline underline-offset-4" href="/iletisim">İletişim ve randevu formu</Link>
      </p>
    </div>
  );
}
