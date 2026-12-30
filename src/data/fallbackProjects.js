// FALLBACK_DATA
// Dipakai kalau API (/api/projects) tidak jalan. Bentuknya sama dengan
// baris tabel `projects` di server/db.sql, jadi ProjectCard tidak perlu tahu
// data datang dari mana. Pertahankan isi ini tetap sama dengan db.sql.
export const fallbackProjects = [
  {
    id: 1,
    title: "e-Depo System V2.0",
    description:
      "Container depot demo with role-based access, from truck check-in and survey to yard stacking, billing, and gate out.",
    thumbnail_url: "/thumbnails/edepot.jpg",
    link_url: "https://edepo-system.vercel.app",
    tech_tags: "React, Express, MySQL, Tailwind",
  },
  {
    id: 2,
    title: "e-Purchasing",
    description:
      "Internal purchasing system with Purchase Invoice module and vendor bank management.",
    thumbnail_url: "/thumbnails/epurchasing.jpg",
    link_url: "https://example.com",
    tech_tags: "PHP, jQuery, MySQL",
  },
  {
    id: 3,
    title: "OneBox ERP",
    description:
      "Enterprise resource planning module with rigorous testing pipeline.",
    thumbnail_url: "/thumbnails/onebox.jpg",
    link_url: "https://example.com",
    tech_tags: "JavaScript, ERP",
  },
  {
    id: 4,
    title: "E-Learning Bakrie",
    description:
      "Moodle-based e-learning platform for employee onboarding and knowledge testing.",
    thumbnail_url: "/thumbnails/elearning.jpg",
    link_url: "https://example.com",
    tech_tags: "Moodle, PHP",
  },
];
