import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import EmergencyNotice from "@/components/EmergencyNotice";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema, buildMetadata, graph, webPageSchema } from "@/lib/seo";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM_URL,
  LAST_REVIEWED,
  LINKEDIN_URL,
  OPENING_HOURS_DISPLAY,
  PRACTICE_LOCATIONS,
  PHONE,
  PHONE_DISPLAY,
  RESPONSE_TIME_DISPLAY,
  whatsappLink,
} from "@/lib/site";

const PATH = "/iletisim";
const TITLE = "İletişim ve Randevu | Klinik Psikolog Rabia Bakıcı";
const DESCRIPTION =
  "Klinik Psikolog Rabia Bakıcı ile randevu için iletişime geçin. Başakşehir ve Eyüpsultan’daki görüşme günlerini ve saatlerini inceleyin.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const BREADCRUMBS = [
  { name: "Ana Sayfa", path: "/" },
  { name: "İletişim", path: PATH },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: PATH,
            title: "İletişim ve Randevu",
            description: DESCRIPTION,
            lastReviewed: LAST_REVIEWED,
            type: "ContactPage",
          }),
          breadcrumbSchema(BREADCRUMBS),
        )}
      />

      <PageIntro
        breadcrumbs={BREADCRUMBS}
        eyebrow="Başakşehir ve Eyüpsultan"
        title="İletişim ve Randevu"
        answer="Randevu talebinizi WhatsApp üzerinden ya da telefonla iletebilirsiniz. Mesajınıza çocuğunuzun yaşını ve kısaca başvuru nedeninizi eklemeniz, uygun bir görüşme planlamayı kolaylaştırır."
      />

      <section className="container mx-auto px-5 lg:px-8 pb-[var(--section-y)]">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <h2 className="display-3 mb-6">İletişim bilgileri</h2>
            <dl className="contact-list">
              <div>
                <dt>Görüşme ilçeleri</dt>
                <dd>
                  <address className="not-italic">
                    {ADDRESS.display}, {ADDRESS.countryName}
                  </address>
                </dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <TrackedLink
                    href={`tel:${PHONE}`}
                    event="click_phone"
                    eventParams={{ cta_location: "contact_page" }}
                  >
                    {PHONE_DISPLAY}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <TrackedLink
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    event="click_whatsapp"
                    eventParams={{ cta_location: "contact_page" }}
                  >
                    Mesaj gönder
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt>E-posta</dt>
                <dd>
                  <TrackedLink
                    href={`mailto:${EMAIL}`}
                    className="break-all"
                    event="click_email"
                    eventParams={{ cta_location: "contact_page" }}
                  >
                    {EMAIL}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt>Görüşme saatleri</dt>
                <dd>
                  {OPENING_HOURS_DISPLAY}
                </dd>
              </div>
              <div>
                <dt>Dönüş süresi</dt>
                <dd>{RESPONSE_TIME_DISPLAY}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 mt-8">
              <TrackedLink
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                event="outbound_click"
                eventParams={{ cta_location: "contact_page", link_url: "instagram" }}
              >
                Instagram
              </TrackedLink>
              <TrackedLink
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                event="outbound_click"
                eventParams={{ cta_location: "contact_page", link_url: "linkedin" }}
              >
                LinkedIn
              </TrackedLink>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>

        <div className="mt-[var(--section-y)] grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="saatler" className="display-3 mb-6 scroll-mt-32">Görüşme günleri</h2>
            <ul className="space-y-6">
              {PRACTICE_LOCATIONS.map(({ id, location, schedule }) => (
                <li key={id}>
                  <Link className="underline underline-offset-4" href={`/hizmetler/cocuk-psikologu#${id}`}>
                    {location} çocuk psikoloğu görüşmeleri
                  </Link>
                  <p className="mt-1">{schedule}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 content-main">
            <section className="prose-block">
              <h2 className="title-3">Randevu öncesinde</h2>
              <p>Görüşmek istediğiniz ilçeyi ve size uygun saatleri iletebilirsiniz. Tam adres yalnızca randevu onayında paylaşılır.</p>
            </section>
            <section className="prose-block">
              <h2 className="title-3">Erişilebilirlik</h2>
              <p>
                Görüşme mekânının fiziksel erişilebilirlik koşulları (asansör,
                rampa, tekerlekli sandalye erişimi) hakkında ayrıntılı bilgiye
                ihtiyacınız varsa, randevu talebinizde belirtmeniz yeterlidir;
                netleştirip size dönüş yapılır. Web sitesinin erişilebilirliği için{" "}
                <Link href="/erisilebilirlik">Erişilebilirlik sayfasına</Link>{" "}
                bakabilirsiniz.
              </p>
            </section>

          </div>
        </div>

        <div className="mt-14 max-w-3xl">
          <EmergencyNotice />
        </div>
      </section>
    </>
  );
}
