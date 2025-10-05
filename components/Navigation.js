
import Link from 'next/link';

const Navigation = () => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <ul className="flex items-center justify-center gap-8 px-8 py-3 bg-white/30 backdrop-blur-md rounded-full shadow-lg">
        <li>
          <Link href="#home" className="text-gray-800 hover:text-orange-500 transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link href="#about" className="text-gray-800 hover:text-orange-500 transition-colors">
            About
          </Link>
        </li>
        {/* <li>
          <Link href="/planning" className="text-gray-800 hover:text-orange-500 transition-colors">
            Planning
          </Link>
        </li> */}
        <li>
          <Link href="#services" className="text-gray-800 hover:text-orange-500 transition-colors">
            Services
          </Link>
        </li>
        <li>
          <Link href="#faqs" className="text-gray-800 hover:text-orange-500 transition-colors">
            FAQs
          </Link>
        </li>
        <li>
          <Link href="#contact" className="text-gray-800 hover:text-orange-500 transition-colors">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
