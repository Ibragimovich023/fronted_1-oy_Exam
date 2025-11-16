import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.svg";
import { SearchIcon } from "../assets/icons/search-icon";
import { BascetIcon } from "../assets/icons/bascet-icon";

const NAV_LINKS = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/shop", label: "Shop" },
    { path: "/projects", label: "Projects" },
    { path: "/news", label: "News" },
];

export const Header = () => {
    const location = useLocation();

    return (
        <header className="container mx-auto">
            <div className="flex justify-between items-center py-[65px] px-[150px]">
                {/* Logo and Navigation */}
                <div className="flex items-center gap-[120px]">
                    <Link to="/">
                        <img className="h-[53px]" src={logo} alt="Logo" />
                    </Link>

                    <nav>
                        <ul className="flex items-center gap-10">
                            {NAV_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className={`
                                            font-bold text-[20px] px-3 py-2 rounded-lg
                                            transition-all duration-300
                                            ${
                                                location.pathname === link.path
                                                    ? "text-green bg-green/10"
                                                    : "text-primary hover:text-green hover:bg-green/5"
                                            }
                                        `}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="flex items-center gap-5">
                    <div className="flex items-center bg-[#fafafa] rounded-[36px] w-[376px] px-5 py-2 gap-2">
                        <input
                            type="text"
                            placeholder="Search"
                            className="bg-transparent flex-1 outline-none text-[16px] placeholder:text-gray-400"
                        />
                        <button 
                            className="w-14 h-14 bg-green rounded-full flex items-center justify-center hover:bg-green/90 transition-colors duration-300"
                            aria-label="Search"
                        >
                            <SearchIcon />
                        </button>
                    </div>

                    <Link to="/cart">
                        <div className="flex items-center gap-3 border-2 border-gray-200 rounded-[36px] pl-1.5 py-[5px] pr-4 hover:border-green transition-colors duration-300 cursor-pointer">
                            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                                <BascetIcon />
                            </div>
                            <p className="text-primary font-semibold text-[15px]">
                                Cart (0)
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
};