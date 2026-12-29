import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";

const Lanyard3D = lazy(() => import("./Lanyard3D.jsx"));

const EMAIL = "dakaanugrah16@gmail.com";
const PHONE_LABEL = "(+62) 8965-4732-962";
const WHATSAPP_URL = "https://wa.me/6289654732962";
const LINKEDIN_URL = "https://www.linkedin.com/in/dakaanugrah/";

const LINKS = [
  { label: "LinkedIn", value: "in/dakaanugrah", href: LINKEDIN_URL, Icon: ArrowUpRight, external: true },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: "WhatsApp", value: PHONE_LABEL, href: WHATSAPP_URL, Icon: MessageCircle, external: true },
];

export default function Contact() {
  const stageRef = useRef(null);

  // 1) preload: mulai load chunk 3D sebelum section terlihat
  const preload = useInView(stageRef, { once: true, margin: "600px" });
  // 2) visible: render loop hanya jalan saat stage di layar
  const visible = useInView(stageRef);
  // 3) play: lanyard dijatuhkan sekali, saat section benar-benar masuk
  const entered = useInView(stageRef, { amount: 0.35 });
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (entered) setPlay(true);
  }, [entered]);

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden border-t border-line bg-black"
    >
      <div className="shell grid items-center lg:min-h-screen lg:grid-cols-2">
        <Reveal className="relative z-10 pb-6 pt-24 lg:py-0">
          <p className="label text-muted">05 / Contact</p>
          <h2 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">
            Let&apos;s Work
            <br />
            Together
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-8 inline-block break-all font-mono text-base underline underline-offset-8 sm:text-lg"
          >
            {EMAIL}
          </a>

          <ul className="mt-12 max-w-md border-t border-line">
            {LINKS.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center justify-between gap-4 border-b border-line px-1 py-4 transition-colors hover:bg-white hover:text-black"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} aria-hidden="true" />
                    <span className="font-semibold">{label}</span>
                  </span>
                  <span className="font-mono text-xs opacity-70">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Kolom kosong penjaga grid di desktop (stage diposisikan absolute di bawah) */}
        <div className="hidden lg:block" aria-hidden="true" />
      </div>

      {/* Stage lanyard. Di desktop menempel ke tepi kanan layar supaya kartu tidak terpotong.
          pointer-events harus aktif supaya kartu bisa di-drag.
          touch-action pan-y: di layar sentuh geser vertikal tetap scroll halaman,
          geser horizontal dipakai untuk drag kartu. */}
      <div
        ref={stageRef}
        className="pointer-events-auto relative h-[75vh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2"
        style={{ touchAction: "pan-y" }}
      >
        {preload && (
          <Suspense fallback={null}>
            <Lanyard3D visible={visible} play={play} />
          </Suspense>
        )}
        <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center font-mono text-xs text-muted">
          Drag the card. Spin it to see the stack.
        </p>
      </div>
    </section>
  );
}
