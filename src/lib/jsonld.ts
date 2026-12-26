import { APW } from "@/data/apw";
import { DATA } from "@/data/portfolio";
import { SITE_URL } from "./config";

const personId = `${SITE_URL}/#person`;
const orgId = `${APW.site}/#organization`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: DATA.name,
      url: `${SITE_URL}/`,
      jobTitle: DATA.role,
      email: `mailto:${DATA.email}`,
      worksFor: { "@id": orgId },
      sameAs: DATA.socials.filter((s) => s.name !== "APW Labs").map((s) => s.url),
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: APW.name,
      url: APW.site,
      description: APW.description,
      founder: { "@id": personId },
      sameAs: [APW.github, APW.linkedin, APW.telegram],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: DATA.name,
      description: DATA.description,
      publisher: { "@id": personId },
      inLanguage: "en",
    },
  ],
};
