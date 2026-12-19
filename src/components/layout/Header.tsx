import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-100/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Navbar />
    </header>
  );
}
