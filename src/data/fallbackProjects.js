// FALLBACK_DATA
// Dipakai kalau API (/api/projects) tidak jalan. Bentuknya sama dengan
// baris tabel `projects` di server/db.sql, jadi ProjectCard tidak perlu tahu
// data datang dari mana. Pertahankan isi ini tetap sama dengan db.sql.
export const fallbackProjects = [
  {
    id: 1,
    title: "e-Depot",
    description:
      "Container depot management system with JWT auth, reusable component library, and optimized MySQL reporting.",
    thumbnail_url: "/thumbnails/edepot.jpg",
    link_url: "https://example.com",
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
    description: "Enterprise resource planning module with rigorous testing pipeline.",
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
