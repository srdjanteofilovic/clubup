import Link from "next/link";

function Navigation() {
  return (
    <nav className="z-10 text-xl ">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/dashboard"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Club overview
          </Link>
        </li>
        <li>
          <Link
            href="/clubs"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Clubs
          </Link>
        </li>
        <li>
          <Link
            href="/groups"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Groups
          </Link>
        </li>
        <li>
          <Link
            href="/account"
            className="hover:text-gray-300 transition-colors duration-300"
          >
            Your account
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
