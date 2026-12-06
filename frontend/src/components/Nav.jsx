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
        <header
            className={`app-header sticky top-2 z-50 mx-auto mb-7 w-[95%] max-w-5xl ${
                isVisible ? "" : "app-header-hidden"
            }`}
        >
            <NavLink className="app-brand" to="/" aria-label="Rankers Bazar home">
                <img
                    src="/rankers-bazar.svg"
                    alt="Rankers Bazar"
                    className="app-brand-logo"
                />
                <span className="app-brand-copy">
                    <span className="app-brand-name">
                        <span>Rankers</span> <strong>Bazar</strong>
                    </span>
                    <span className="app-brand-tagline">Shop smarter</span>
                </span>
            </NavLink>

            <nav className="app-nav" aria-label="Main navigation">
                <NavLink to="/">
                    Home
                </NavLink>

                {user ? (
                    <>
                        <NavLink to="/settings">
                            User Settings
                        </NavLink>
                        {user?.isAdmin && (
                            <NavLink to="/create-product">
                                Create Product
                            </NavLink>
                        )}
                    </>
                ) : (
                    <NavLink to="/signin">
                        Signin
                    </NavLink>
                )}

                <NavLink to="/about">
                    About
                </NavLink>

                {user && (
                    <NavLink
                        className="relative"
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
        </header>
    );
};

export default Nav;