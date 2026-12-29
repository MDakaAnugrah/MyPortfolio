import { useScroll } from "framer-motion";

// Progress 0 -> 1 saat elemen target bergerak dari atas viewport sampai keluar layar.
// Dipakai Hero untuk menggerakkan object 3D.
export default function useScrollProgress(targetRef) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });
  return scrollYProgress;
}
