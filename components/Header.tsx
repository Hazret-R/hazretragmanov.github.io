import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center relative">
        <div className="absolute left-4 text-2xl font-bold gradient-pulse">
          Hazret Ragmanov
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <Link href="#hazret" className="text-white opacity-50 hover:opacity-100 border-b-2 border-transparent hover:border-cyan-500 transition-all">About Me</Link>
          <Link href="#opleiding" className="text-white opacity-50 hover:opacity-100 border-b-2 border-transparent hover:border-cyan-500 transition-all">Opleiding</Link>
          <Link href="#werkervaring" className="text-white opacity-50 hover:opacity-100 border-b-2 border-transparent hover:border-cyan-500 transition-all">Werkervaring</Link>
          <Link href="#projecten" className="text-white opacity-50 hover:opacity-100 border-b-2 border-transparent hover:border-cyan-500 transition-all">Projecten</Link>
          <Link href="#vaardigheden" className="text-white opacity-50 hover:opacity-100 border-b-2 border-transparent hover:border-cyan-500 transition-all">Vaardigheden</Link>
        </nav>
      </div>
    </header>
  );
}