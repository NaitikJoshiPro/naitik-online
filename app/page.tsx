import { Contact } from "@/components/Contact";
import { ExplodedSystem } from "@/components/ExplodedSystem";
import { Hero } from "@/components/Hero";
import { Hud } from "@/components/Hud";
import { Impact } from "@/components/Impact";
import { Now } from "@/components/Now";
import { ScrollProvider } from "@/components/ScrollProvider";
import { StackGrid } from "@/components/StackGrid";
import { Trajectory } from "@/components/Trajectory";
import { Work } from "@/components/Work";
import { profile } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: "https://naitik.online",
  email: `mailto:${profile.email}`,
  jobTitle: "Full-Stack Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedin],
};

export default function Page() {
  return (
    <ScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hud />
      <main>
        <Hero />
        <Now />
        <ExplodedSystem />
        <Impact />
        <Work />
        <Trajectory />
        <StackGrid />
        <Contact />
      </main>
    </ScrollProvider>
  );
}
