import type { ArtKind, CategorySlug, Localized } from "@/lib/types"

export interface Article {
  slug: string
  category: CategorySlug
  art: ArtKind
  color: string
  publishedAt: string
  readMinutes: number
  title: Localized
  excerpt: Localized
  body: Record<"en" | "id", string[]>
}

export const ARTICLES: Article[] = [
  {
    slug: "choose-padel-racket",
    category: "padel",
    art: "padel",
    color: "#a3e635",
    publishedAt: "2026-12-20",
    readMinutes: 4,
    title: { en: "How to Choose the Right Padel Racket", id: "Cara Memilih Raket Padel yang Tepat" },
    excerpt: {
      en: "A short guide to shape, material, weight and playing style.",
      id: "Panduan singkat soal bentuk, material, bobot, dan gaya main.",
    },
    body: {
      en: [
        "Start with shape. Round rackets favour control, teardrop rackets sit in the middle, and diamond rackets favour power.",
        "Then check weight. A lighter racket is easier to handle while you are still learning your technique.",
        "Finally, match the face material to your level. Softer faces are usually more forgiving than stiff carbon.",
        "If your arm or elbow hurts when you play, stop and ask a medical professional.",
      ],
      id: [
        "Mulai dari bentuk. Raket bulat unggul di kontrol, teardrop berada di tengah, dan diamond unggul di power.",
        "Lalu cek bobot. Raket yang lebih ringan lebih mudah dikendalikan saat teknikmu masih berkembang.",
        "Terakhir, sesuaikan material dengan level. Permukaan lunak biasanya lebih ramah daripada karbon yang kaku.",
        "Jika lengan atau siku sakit saat bermain, berhenti dan konsultasikan ke tenaga medis.",
      ],
    },
  },
  {
    slug: "string-tension",
    category: "tennis",
    art: "tennis",
    color: "#65a30d",
    publishedAt: "2026-12-18",
    readMinutes: 3,
    title: { en: "String Tension: Power or Control", id: "Tegangan Senar: Power atau Kontrol" },
    excerpt: {
      en: "What changes when you string tighter or looser.",
      id: "Apa yang berubah saat senar lebih kencang atau kendur.",
    },
    body: {
      en: [
        "Lower tension generally gives more power. Higher tension generally gives more control.",
        "Stay within the range printed on your racket and change in small steps.",
      ],
      id: [
        "Tegangan rendah umumnya memberi lebih banyak power. Tegangan tinggi umumnya memberi lebih banyak kontrol.",
        "Tetap dalam rentang yang tertulis di raket dan ubah sedikit demi sedikit.",
      ],
    },
  },
  {
    slug: "pickleball-paddles",
    category: "pickleball",
    art: "paddle",
    color: "#84cc16",
    publishedAt: "2026-12-16",
    readMinutes: 3,
    title: { en: "Picking a Pickleball Paddle", id: "Memilih Paddle Pickleball" },
    excerpt: {
      en: "Core, surface and weight in plain words.",
      id: "Inti, permukaan, dan bobot dengan bahasa sederhana.",
    },
    body: {
      en: ["A thicker core feels softer and steadier.", "A textured surface helps you add spin."],
      id: ["Inti yang tebal terasa lebih lunak dan stabil.", "Permukaan bertekstur membantu memberi spin."],
    },
  },
  {
    slug: "pilates-at-home",
    category: "pilates",
    art: "mat",
    color: "#f472b6",
    publishedAt: "2026-12-14",
    readMinutes: 3,
    title: { en: "Pilates Basics for Home Practice", id: "Perlengkapan Dasar Pilates di Rumah" },
    excerpt: { en: "What you need first, and what can wait.", id: "Apa yang perlu dulu, dan apa yang bisa menyusul." },
    body: {
      en: ["A stable mat comes first.", "Add grip socks or a resistance ring once you practise regularly."],
      id: ["Matras yang stabil adalah yang pertama.", "Tambahkan kaus kaki grip atau resistance ring setelah rutin."],
    },
  },
]
