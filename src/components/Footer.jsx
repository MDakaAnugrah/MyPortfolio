export default function Footer() {
  return (
    <footer className="border-t border-line bg-black">
      <div className="shell flex flex-col gap-2 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Muhammad Daka Anugrah</p>
        <p>Built with React, Three.js &amp; Tailwind</p>
      </div>
    </footer>
  );
}
