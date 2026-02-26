import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white">
      <div className="w-full px-4 md:px-8 h-14 flex items-center justify-between">
        {/* Studio Name */}
        <Link
          href="/"
          className="text-lg font-bold tracking-widest uppercase text-black"
        >
          LSVA
        </Link>

        {/* Navigation */}
        <nav className="flex gap-8 text-sm text-black tracking-wide">
          <Link href="/about-us">About Us</Link>
          <Link href="/developments">Developments</Link>
          <Link href="/vision">Vision</Link>
          <Link href="/join-us">Join Us</Link>
        </nav>
      </div>
    </header>
  );
}
