import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const Nav = () => {
    const { user } = useSelector((state) => state.userReducer);
    const [isVisible, setIsVisible] = useState(true);
    const previousScrollY = useRef(0);
    const cartItemCount = (user?.cart ?? []).reduce(
        (count, item) => count + Number(item.quantity),
        0,
    );

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY <= 0) {
                setIsVisible(true);
            } else if (currentScrollY !== previousScrollY.current) {
                setIsVisible(currentScrollY < previousScrollY.current);
            }

            previousScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`app-nav sticky top-2 z-50 mx-auto mb-7 w-[95%] max-w-5xl justify-evenly bg-[rgba(11,19,43,0.2)] px-3 py-2 font-[poppins] font-medium backdrop-blur-xl ${
                isVisible ? "" : "app-nav-hidden"
            }`}
            aria-label="Main navigation"
        >
            <div className="app-nav-brand flex shrink-0 flex-col items-center justify-center px-2 py-1 text-[0.65rem] leading-tight text-white/90">
                <img
                    src="/rankers-bazar.svg"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                />
                <span className="font-bold tracking-wide">
                    <span className="text-[#28734a]">Rankers</span>{" "}
                    <span className="text-white">Bazar</span>
                </span>
            </div>

            <NavLink
                className={({ isActive }) => (isActive ? "text-white" : "")}
                to="/"
            >
                Home
            </NavLink>

            {user ? (
                <>
                    <NavLink
                        className={({ isActive }) =>
                            isActive ? "text-red-400" : ""
                        }
                        to="/settings"
                    >
                        User Settings
                    </NavLink>
                    {user?.isAdmin && (
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "text-red-400" : ""
                            }
                            to="/create-product"
                        >
                            Create Product
                        </NavLink>
                    )}
                </>
            ) : (
                <>
                    <NavLink
                        className={({ isActive }) =>
                            isActive ? "text-red-400" : ""
                        }
                        to="/signin"
                    >
                        Signin
                    </NavLink>
                </>
            )}

            <NavLink
                className={({ isActive }) => (isActive ? "text-red-400" : "")}
                to="/about"
            >
                About
            </NavLink>

            {user && (
                <NavLink
                    className={({ isActive }) =>
                        `relative ${isActive ? "text-red-400" : ""}`
                    }
                    to="/cart"
                    aria-label={`Cart, ${cartItemCount} ${
                        cartItemCount === 1 ? "item" : "items"
                    }`}
                >
                    <svg
                        aria-hidden="true"
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M3 3h2l2.4 12.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <circle cx="10" cy="20" r="1" fill="currentColor" />
                        <circle cx="18" cy="20" r="1" fill="currentColor" />
                    </svg>
                    {cartItemCount > 0 && (
                        <span
                            aria-hidden="true"
                            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs leading-none text-white"
                        >
                            {cartItemCount}
                        </span>
                    )}
                </NavLink>
            )}
        </nav>
    );
};

export default Nav;