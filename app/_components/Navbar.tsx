
export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <ul className="flex space-x-4">
                <li>
                    <a href="/home" className="hover:text-gray-400">
                        Home
                    </a>
                </li>
                <li>
                    <a href="/about" className="hover:text-gray-400">
                        About
                    </a>
                </li>
                <li>
                    <a href="/contact" className="hover:text-gray-400">
                        Contact
                    </a>
                </li>
                <li>
                    <a href="/(auth)/login" className="hover:text-gray-400">
                        Login
                    </a>
                </li>
            </ul>
        </nav>
    );
}