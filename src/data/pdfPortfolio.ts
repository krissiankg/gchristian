import type { PortfolioItem } from "@/data/portfolioTypes";

/**
 * Content of the PDF portfolio (portfolio_gchristian_2025.pdf) that was not on the site yet.
 * Each image is a page of the PDF, cleaned of its page header and trimmed, under public/portfolio/pdf/.
 */

const BASE = "/portfolio/pdf";

const pages = (folder: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${BASE}/${folder}/p${String(from + i).padStart(3, "0")}.webp`);

const page = (folder: string, n: number) => `${BASE}/${folder}/p${String(n).padStart(3, "0")}.webp`;

const shot = (url: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=720`;

type GraphicInput = Pick<PortfolioItem, "id" | "title" | "category" | "description" | "images" | "tags" | "year"> &
  Partial<Pick<PortfolioItem, "summary" | "objectifs">>;

const graphic = (item: GraphicInput): PortfolioItem => ({
  kind: "graphic",
  summary: item.summary ?? item.description,
  objectifs: item.objectifs ?? "",
  image: item.images[0],
  features: [],
  live: "",
  featured: true,
  ...item,
});

export const pdfGraphic: PortfolioItem[] = [
  graphic({
    id: "pdf-menu-maestro",
    title: "Menu restaurant — Maestro Bar",
    category: "Design éditorial / Menu",
    description:
      "Menu complet du Maestro Bar (« Le palais de l'igname pilée ») : couverture dorée sur fond texturé, pages intérieures avec la carte des plats et des boissons.",
    images: [page("editorial", 40), page("editorial", 41)],
    tags: ["Illustrator", "Photoshop", "Print"],
    year: "2025",
  }),
  graphic({
    id: "pdf-menu-jp-palace",
    title: "Menu restaurant — JP Palace Club",
    category: "Design éditorial / Menu",
    description: "Menu du JP Palace Club : couverture, carte intérieure et mises en situation imprimées.",
    images: [page("editorial", 43), page("editorial", 42)],
    tags: ["Illustrator", "Photoshop", "Print"],
    year: "2024",
  }),
  graphic({
    id: "pdf-brochure-cimedic",
    title: "Brochure médicale — CIMEDIC",
    category: "Design éditorial / Brochure",
    description:
      "Brochure et visuels de la clinique CIMEDIC : nouvelles formules de bilans de santé et campagne « La rentrée entamée ».",
    images: [page("editorial", 44), page("editorial", 45)],
    tags: ["InDesign", "Photoshop", "Santé"],
    year: "2024",
  }),
  graphic({
    id: "pdf-livret-recettes",
    title: "Livret de recettes alimentaires — Alliance Bioversity-CIAT",
    category: "Design éditorial / Livret",
    description:
      "Livret de recettes pour une meilleure alimentation, nutrition et santé des nourrissons, des jeunes enfants et des femmes en âge de procréer dans le Nord-Bénin.",
    images: [page("editorial", 35), page("editorial", 34)],
    tags: ["InDesign", "Mise en page", "Nutrition"],
    year: "2021",
  }),
  graphic({
    id: "pdf-cahier-activites",
    title: "Cahier d'activités — Bodjrenoun",
    category: "Design éditorial / Cahier",
    description: "Cahier d'activités illustré pour enfants : couverture, pages d'exercices et coloriages.",
    images: [page("editorial", 36), page("editorial", 37)],
    tags: ["InDesign", "Illustrator", "Jeunesse"],
    year: "2022",
  }),
  graphic({
    id: "pdf-carte-especes",
    title: "Carte d'information des espèces — Alliance Bioversity-CIAT",
    category: "Design éditorial / Fiche",
    description:
      "Fiches d'information sur des espèces végétales locales (description, usages, valeur nutritionnelle), déclinées en dépliant.",
    images: [page("editorial", 39), page("editorial", 38)],
    tags: ["InDesign", "Mise en page", "Biodiversité"],
    year: "2021",
  }),
  graphic({
    id: "pdf-logos",
    title: "Logos & identités visuelles",
    category: "Logo design",
    description:
      "Logos créés pour GUELICHWEB, Top Escargot et une quinzaine de clients : Institut Lilama, Batilec-Pro, Carton TV, Charming Store, Sabatier, Idéal Décor, Décors enchantés et d'autres.",
    images: pages("logos", 27, 33),
    tags: ["Illustrator", "Photoshop", "Figma", "Canva"],
    year: "2025",
  }),
  graphic({
    id: "pdf-affiches-1",
    title: "Affiches, flyers & print — Vol. 1",
    category: "Posters / Flyers / Print",
    description:
      "Affiches événementielles, flyers promotionnels, cartes d'invitation, bannières réseaux sociaux et supports imprimés.",
    images: pages("affiches", 47, 60),
    tags: ["Photoshop", "Illustrator", "Print", "Social media"],
    year: "2025",
  }),
  graphic({
    id: "pdf-affiches-2",
    title: "Affiches, flyers & print — Vol. 2",
    category: "Posters / Flyers / Print",
    description: "Campagnes pour des services, des formations et des événements : affiches, visuels réseaux sociaux et flyers.",
    images: pages("affiches", 61, 73),
    tags: ["Photoshop", "Illustrator", "Print", "Social media"],
    year: "2025",
  }),
  graphic({
    id: "pdf-affiches-3",
    title: "Affiches, flyers & print — Vol. 3",
    category: "Posters / Flyers / Print",
    description: "Visuels publicitaires, affiches d'inauguration, grilles tarifaires et supports pour commerces et associations.",
    images: pages("affiches", 74, 86),
    tags: ["Photoshop", "Illustrator", "Print", "Social media"],
    year: "2025",
  }),
  graphic({
    id: "pdf-affiches-4",
    title: "Affiches, flyers & print — Vol. 4",
    category: "Posters / Flyers / Print",
    description: "Bannières, billets d'entrée, enseignes et visuels de marque pour restaurants, boutiques et agences.",
    images: pages("affiches", 87, 99),
    tags: ["Photoshop", "Illustrator", "Print", "Social media"],
    year: "2025",
  }),
  graphic({
    id: "pdf-mockups",
    title: "Design mockups — textile & objets",
    category: "Mockup",
    description:
      "Mises en situation de marques sur t-shirts, sweats, débardeurs, mugs et packagings (GUELICHWEB, Idéal Décor, « Support your business »).",
    images: pages("mockups", 119, 129),
    tags: ["Photoshop", "Mockup", "Branding"],
    year: "2025",
  }),
  graphic({
    id: "pdf-illustration-3d",
    title: "Illustration & projets 3D",
    category: "Illustration / 3D",
    description:
      "Illustrations, personnages et rendus 3D de mobilier et d'objets réalisés avec Blender, Photoshop, Illustrator, Figma et l'IA générative.",
    images: pages("illustration", 131, 147),
    tags: ["Blender", "Photoshop", "Illustrator", "IA"],
    year: "2025",
  }),
  graphic({
    id: "pdf-couvertures-livres",
    title: "Couvertures de livres",
    category: "Book cover design",
    description:
      "Couvertures d'e-books et de guides : L'Ultime Guide de la rédaction web, Social Media Marketing Tools, TKL-LFA.",
    images: pages("livres", 149, 151),
    tags: ["Photoshop", "Illustrator", "Édition"],
    year: "2025",
  }),
];

type WebInput = Pick<PortfolioItem, "id" | "title" | "category" | "description" | "images" | "tags" | "live" | "year">;

const web = (item: WebInput): PortfolioItem => ({
  kind: "web",
  summary: item.description,
  objectifs: "",
  image: item.images[0],
  features: [],
  featured: false,
  ...item,
});

/** Web projects of the PDF that the site did not list. */
export const pdfWeb: PortfolioItem[] = [
  web({
    id: "pdf-interieur-inspire",
    title: "Intérieur Inspiré — Blog déco",
    category: "Site web pour blog",
    description: "Blog de décoration intérieure réalisé pour Avelina C. : articles, inspirations et mise en page éditoriale.",
    images: [page("web", 108), page("web", 109), shot("https://www.interieurinspire.online/")],
    tags: ["WordPress", "Blog", "UX/UI"],
    live: "https://www.interieurinspire.online/",
    year: "2023",
  }),
  web({
    id: "pdf-lebecasso",
    title: "Le Becasso — Site web pour ONG",
    category: "Site web pour ONG",
    description: "Site institutionnel d'ONG réalisé pour Dr Computer : présentation des actions, des projets et des contacts.",
    images: [page("web", 110), page("web", 111), shot("https://www.lebecasso.org/")],
    tags: ["WordPress", "ONG", "Responsive"],
    live: "https://www.lebecasso.org/",
    year: "2024",
  }),
  web({
    id: "pdf-adeniyi-solutions",
    title: "Adeniyi Solutions — Boutique e-commerce",
    category: "Site web e-commerce",
    description: "Boutique en ligne réalisée pour Adeniyi Solutions : catalogue produits, panier et commande.",
    images: [page("web", 114), page("web", 115), shot("https://adeniyisolutions.site/")],
    tags: ["WordPress", "WooCommerce", "E-commerce"],
    live: "https://adeniyisolutions.site/",
    year: "2024",
  }),
  web({
    id: "pdf-holovent",
    title: "Holovent — Boutique e-commerce",
    category: "Site web e-commerce",
    description: "Second site e-commerce réalisé pour Adeniyi Solutions, dédié à la marque Holovent.",
    images: [page("web", 117), shot("https://holovent.site/")],
    tags: ["WordPress", "WooCommerce", "E-commerce"],
    live: "https://holovent.site/",
    year: "2024",
  }),
];

type VideoInput = {
  key: string;
  title: string;
  description: string;
  url: string;
  embed: string;
  platform: string;
  year: string;
  /** Titles the same video carries in Supabase, to avoid showing it twice. */
  aliases?: string[];
};

const vimeo = (id: string) => ({
  key: id,
  url: `https://vimeo.com/${id}`,
  embed: `https://player.vimeo.com/video/${id}`,
  platform: "vimeo",
});

const video = (item: VideoInput): PortfolioItem & { matchKeys: string[]; aliases: string[] } => ({
  id: `pdf-video-${item.key}`,
  kind: "video",
  title: item.title,
  category: "Montage vidéo",
  description: item.description,
  summary: item.description,
  objectifs: "",
  image: `${BASE}/video/${item.key}.webp`,
  images: [`${BASE}/video/${item.key}.webp`],
  tags: ["Montage", item.platform],
  features: [],
  live: item.url,
  year: item.year,
  featured: false,
  videoUrl: item.embed,
  videoPlatform: item.platform,
  matchKeys: [item.key.replace(/^[a-z]+-/, "")],
  aliases: item.aliases ?? [],
});

/** Videos linked from the PDF (Vimeo, TikTok, Facebook, LinkedIn). Mega ones are already in Supabase. */
export const pdfVideo = [
  video({ ...vimeo("723383058"), title: "Invitation de mariage", description: "Faire-part vidéo de mariage animé.", year: "2022", aliases: ["invitation"] }),
  video({ ...vimeo("771647518"), title: "Power Photographer — Teaser", description: "Teaser de l'événement Power Photographer du 26 novembre 2022.", year: "2022", aliases: ["power photographer"] }),
  video({ ...vimeo("723387633"), title: "Album photo de mariage — Stéphie & Maurice", description: "Diaporama animé d'album photo de mariage.", year: "2022", aliases: ["mariage album"] }),
  video({ ...vimeo("760340665"), title: "Invitation — Amos & Craidi", description: "Invitation vidéo élégante aux tons noir et or.", year: "2022" }),
  video({ ...vimeo("760342146"), title: "Hommage — En mémoire de notre cher et regretté", description: "Vidéo d'hommage funéraire.", year: "2022" }),
  video({ ...vimeo("760342880"), title: "Hommage — Souvenez-vous de lui dans vos prières", description: "Vidéo souvenir avec mur de photos animé.", year: "2022" }),
  video({ ...vimeo("759723035"), title: "Idéal Décor — Spot vertical", description: "Spot court au format vertical pour la marque Idéal Décor.", year: "2022" }),
  video({ ...vimeo("760342428"), title: "GUELICHWEB — Pub textile", description: "Publicité verticale présentant les t-shirts GUELICHWEB.", year: "2022", aliases: ["pub2"] }),
  video({ ...vimeo("760342091"), title: "Animation de logo — Horizontal 4K", description: "Animation de logo en 4K.", year: "2022", aliases: ["gw_horizontal export 4k", "horizontal export 4k"] }),
  video({ ...vimeo("792205785"), title: "Reportage événementiel — Fête des enfants", description: "Montage de reportage d'un événement scolaire.", year: "2023" }),
  video({ ...vimeo("771260315"), title: "Noël aux enfants orphelins", description: "Vidéo de campagne pour une collecte de Noël au profit d'enfants orphelins.", year: "2022" }),
  video({ ...vimeo("760342648"), title: "Bonnes Affaires — Présentation d'application", description: "Présentation animée d'une application mobile de petites annonces.", year: "2022" }),
  video({ ...vimeo("769380234"), title: "CV design — Présentation", description: "Vidéo de présentation d'un CV web.", year: "2022", aliases: ["cvweb"] }),
  video({ ...vimeo("688212425"), title: "Intro de marque — Logo couronne", description: "Révélation de logo doré sur fond sombre.", year: "2022" }),
  video({ ...vimeo("760341785"), title: "GUELICHWEB — Marques", description: "Clip promotionnel « Marques » pour GUELICHWEB.", year: "2022", aliases: ["face_cover", "face"] }),
  video({ ...vimeo("896972087"), title: "GUELICHWEB — Contenu Instagram", description: "Vidéo verticale pour les réseaux sociaux de GUELICHWEB.", year: "2023" }),
  video({
    key: "linkedin-7143614107911421953",
    title: "Menu JP Palace — Présentation vidéo",
    description: "Vidéo de présentation du menu du JP Palace Club, publiée sur LinkedIn.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7143614107911421953",
    embed: "https://www.linkedin.com/embed/feed/update/urn:li:activity:7143614107911421953",
    platform: "linkedin",
    year: "2023",
  }),
  video({
    key: "facebook-1410425826274068",
    title: "Des vidéos impactantes — Reel GUELICHWEB",
    description: "Reel Facebook présentant l'offre de montage vidéo de GUELICHWEB.",
    url: "https://www.facebook.com/reel/1410425826274068",
    embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent("https://www.facebook.com/reel/1410425826274068")}&show_text=false`,
    platform: "facebook",
    year: "2024",
  }),
  video({
    key: "tiktok-7350832208069790981",
    title: "GUELICHWEB — TikTok textile",
    description: "Vidéo TikTok de la marque GUELICHWEB.",
    url: "https://www.tiktok.com/@guelichweb/video/7350832208069790981",
    embed: "https://www.tiktok.com/embed/v2/7350832208069790981",
    platform: "tiktok",
    year: "2024",
  }),
  video({
    key: "tiktok-7358784842806430982",
    title: "GUELICHWEB — TikTok marque",
    description: "Vidéo TikTok de la marque GUELICHWEB.",
    url: "https://www.tiktok.com/@guelichweb/video/7358784842806430982",
    embed: "https://www.tiktok.com/embed/v2/7358784842806430982",
    platform: "tiktok",
    year: "2024",
  }),
];

const norm = (s: string) => s.toLowerCase().trim();

/** Add the PDF videos that the other sources don't already show (same video id or same title). */
export function withPdfVideos(existing: PortfolioItem[]): PortfolioItem[] {
  const haystack = existing.map((v) => [v.videoUrl, v.videoEmbed, v.live].filter(Boolean).join(" "));
  const titles = new Set(existing.map((v) => norm(v.title)));
  const missing = pdfVideo
    .filter((v) => !v.matchKeys.some((key) => haystack.some((h) => h.includes(key))))
    .filter((v) => !v.aliases.some((a) => titles.has(norm(a))))
    .map(({ matchKeys: _m, aliases: _a, ...item }) => item);
  return [...existing, ...missing];
}

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** Add the PDF websites that are not listed yet (matched by domain). */
export function withPdfWeb(existing: PortfolioItem[]): PortfolioItem[] {
  const hosts = new Set(existing.map((p) => hostOf(p.live)).filter(Boolean));
  return [...existing, ...pdfWeb.filter((p) => !hosts.has(hostOf(p.live)))];
}

/** Supabase graphic rows now covered by a full PDF project (older single-image versions). */
export const pdfGraphicReplaces = ["design de menu", "design de livret"];
