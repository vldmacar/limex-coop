import { notFound } from "next/navigation";
import { locales, getDictionary } from "@/lib/dictionaries";

import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Facts from "@/components/Facts";
import Poles from "@/components/Poles";
import Kit from "@/components/Kit";
import Flags from "@/components/Flags";
import Extras from "@/components/Extras";
import Installation from "@/components/Installation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import SiteFooter from "@/components/SiteFooter";
import BottomNav from "@/components/BottomNav";
import ChatAgent from "@/components/ChatAgent";
import ClientPreviewSwitcher from "@/components/ClientPreviewSwitcher";

export default async function HomePage({ params }) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const t = getDictionary(locale);

  return (
    <>
      <SiteHeader t={t} locale={locale} />

      <main>
        <Hero t={t} />
        <Facts t={t} />
        <Poles t={t} />
        <Kit t={t} />
        <Flags t={t} />
        <Extras t={t} />
        <Installation t={t} />
        <About t={t} />
        <Contact t={t} locale={locale} />
      </main>

      <SiteFooter t={t} />

      <BottomNav t={t} locale={locale} />
      <ChatAgent t={t} locale={locale} />

      {/* Temporary — remove once the design is approved. */}
      <ClientPreviewSwitcher t={t} />
    </>
  );
}
