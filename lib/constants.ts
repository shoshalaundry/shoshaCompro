export const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const CONTACT_CONFIG = {
  WA_CS: "628138120071",
  WA_ADMIN: "6281287047463",
  INSTAGRAM_URL: "https://www.instagram.com/shoshalaundryofficial",
  FACEBOOK_URL: "https://www.facebook.com/profile.php?id=100087515256650",
  LINKTREE_URL: "https://linktr.ee/Sho_Sha_Laundry",
} as const;

export function buildWaUrl(phone: string, text?: string): string {
  const clean = phone.replace(/[^\d]/g, "");
  if (text) {
    return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
  }
  return `https://wa.me/${clean}`;
}

export interface OutletData {
  name: string;
  slug: string;
  path: string;
  hasCustomPage: boolean;
  address: string;
  staff_hours?: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  coordinates: [number, number];
  maps_link: string;
  image_hero: string;
  icon: string;
  gallery: string[];
  description: string;
  profile_description: string;
}

export const OUTLETS = [
  "Petukangan",
  "Radio Dalam",
  "Radio Dalam Salim",
  "Radio Dalam Lama",
  "Kp. Bali",
  "Kebon Mangga",
  "KPBD",
  "Cipete Utara",
  "Cijantung",
  "Assirot",
];

export const CUSTOM_PAGE_BRANCHES = ["Petukangan"];

const CUSTOM_BRANCH_DETAILS: Record<
  string,
  Omit<OutletData, "name" | "slug" | "path" | "hasCustomPage">
> = {
  Petukangan: {
    address:
      "Jl. H. Muchtar Raya No.37-1, RT.8/RW.1, Petukangan Utara, Kec. Pesanggrahan, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12260",
    staff_hours: "Setiap Hari, 07:00 - 21:00 WIB",
    whatsapp: "6285221026128",
    instagram: "https://www.instagram.com/shoshal24jpetukangan/",
    tiktok: "https://www.tiktok.com/@shoshal24jpetukangan",
    coordinates: [-6.228829829380161, 106.74682872340125],
    maps_link: "https://maps.app.goo.gl/V9dgPviSEzP2StwD9?g_st=awb",
    image_hero: "/outlets/ptk.jpg",
    icon: "/outlets/ptk.jpg",
    gallery: [
      "/outlets/ptk.jpg",
      "/mesin/mesin_ptk.webp",
      "/outlets/ptk2.jpg",
    ],
    description:
      "Outlet SHO-SHA Laundry 24 Jam Petukangan melayani cuci mandiri (Self-Service 24 Jam), Drop-Off, hingga cuci satuan dengan fasilitas mesin komersial modern.",
    profile_description:
      "Cabang **Petukangan** yang terletak di Jl. H. Muchtar Raya, Petukangan Utara ini melayani berbagai kebutuhan laundry mulai dari Self-Service Buka 24 Jam, Drop-Off (cuci, kering, setrika, lipat rapi), hingga cuci satuan dengan penanganan cepat, rapi, dan profesional. Fasilitas lengkap dan kenyamanan menjadi prioritas utama kami untuk memastikan pelanggan mendapatkan pengalaman terbaik.",
  },
};

const BRANCH_MAPS_AND_ICONS: Record<
  string,
  { address: string; icon: string; maps_link: string }
> = {
  "Radio Dalam": {
    address: "Jl. Ps. Inpres No.80a, RT.4/RW.14, Gandaria Utara, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12140",
    icon: "/outlets/rd24j.jpg",
    maps_link: "https://maps.app.goo.gl/fDA3hfjwNS1k5KsM8",
  },
  "Radio Dalam Salim": {
    address: "Jl. H. Salim 1 No.11 a, RT.3/RW.14, Gandaria Utara, Kec. Kby. Baru, Jakarta, Daerah Khusus Ibukota Jakarta 12140",
    icon: "/outlets/rd24j2.jpg",
    maps_link: "https://maps.app.goo.gl/9PzLxbMYphGpBe8BA?g_st=aw",
  },
  "Radio Dalam Lama": {
    address:
      "Jl. Ps. Inpres No.65, RT.4/RW.14, Gandaria Utara, Kec. Kby. Baru, Jakarta, Daerah Khusus Ibukota Jakarta 12420",
    icon: "/outlets/rd_lama.jpg",
    maps_link: "https://maps.app.goo.gl/8smyDtskMz9UxJFLA",
  },
  "Kp. Bali": {
    address: "Jl. Kp. Bali XI No.34 A, RT.5/RW.9, Kp. Bali, Kecamatan Tanah Abang, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10250",
    icon: "/mesin/mesin_rdlama2.webp",
    maps_link: "https://maps.app.goo.gl/jfyci6g59VEqDQLNA?g_st=aw",
  },
  "Kebon Mangga": {
    address:
      "Jl. Kb. Mangga I No.33b, RT.5/RW.7, Cipulir, Kec. Kebayoran Lama, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12230",
    icon: "/mesin/mesin_rdlama2.webp",
    maps_link: "https://maps.app.goo.gl/aYgW8ZBsNt7PrgmZA",
  },
  KPBD: {
    address:
      "Jl. Raya Kby. Lama Jl. Kpbd No.6, RT.10/RW.1, Sukabumi Sel., Kec. Kb. Jeruk, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11560",
    icon: "/outlets/kpbd.jpg",
    maps_link: "https://maps.app.goo.gl/XU4ctiM7J49c9MKj7",
  },
  "Cipete Utara": {
    address:
      "Jl. Damai Raya No.9A, RT.1/RW.2, Cipete Utara, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12150",
    icon: "/outlets/cipete.jpg",
    maps_link: "https://maps.app.goo.gl/pXoAY3BbZsoZjhRg8",
  },
  Cijantung: {
    address: "Jl. Pertengahan No.48, RT.3/RW.7, Cijantung, Kec. Ps. Rebo, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13770",
    icon: "/mesin/mesin_rdlama1.webp",
    maps_link: "https://maps.app.goo.gl/Sk2JBQYaSrjYMuYL6",
  },
  Assirot: {
    address:
      "Jl. Assirot no 8 B, RT.2/RW.3, Grogol Sel., Kec. Kb. Jeruk, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 11560",
    icon: "/outlets/assirot.jpg",
    maps_link: "https://maps.app.goo.gl/y5UkMTV8Z3uzNveu7",
  },
};

export const OUTLETS_DATA: OutletData[] = OUTLETS.map((name) => {
  const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^\w\-]+/g, "");
  const path = `/outlets/${slug}`;
  const hasCustomPage = CUSTOM_PAGE_BRANCHES.includes(name);
  const customDetail = CUSTOM_BRANCH_DETAILS[name];

  if (hasCustomPage && customDetail) {
    return {
      name,
      slug,
      path,
      hasCustomPage: true,
      ...customDetail,
    };
  }

  const branchInfo = BRANCH_MAPS_AND_ICONS[name];

  return {
    name,
    slug,
    path,
    hasCustomPage: false,
    address: branchInfo?.address || "Jakarta, Indonesia",
    staff_hours: "",
    whatsapp: "",
    instagram: "",
    tiktok: "",
    coordinates: [-6.175084295532089, 106.82708913811462] as [number, number],
    maps_link: branchInfo?.maps_link || "#",
    image_hero: "/mesin/mesin_rdlama1.webp",
    icon: branchInfo?.icon || "/mesin/mesin_rdlama2.webp",
    gallery: ["/mesin/mesin_rdlama1.webp"],
    description: `Outlet SHO-SHA Laundry Cabang ${name}.`,
    profile_description: `Outlet SHO-SHA Laundry Cabang ${name}.`,
  };
});

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}
