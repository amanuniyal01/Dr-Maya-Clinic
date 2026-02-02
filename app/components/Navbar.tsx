import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 sm:px-6 md:px-16 py-6 text-white">

      <h1 className="md:text-2xl text-xl font-semibold ">
        Maya Reynolds Psychology

      </h1>

      <div className="flex gap-4 md:gap-8  font-bold">
        <Link href="/blog" className="hover:underline font-bold">
          Blog
        </Link>

        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </div>
    </nav>
  );
}
