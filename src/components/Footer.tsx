import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-gray-200 p-4 text-center flex justify-center gap-6">
            <Link to="/about">About</Link>
            <Link to="/contact">Contact Us</Link>
        </footer>
    );
}
