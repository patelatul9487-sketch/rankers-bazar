import { Link } from "react-router-dom";

const About = () => {
    return (
        <main className="mx-auto w-full max-w-5xl">
            <section className="rounded-3xl bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-800 px-6 py-12 text-white shadow-xl sm:px-10 sm:py-16">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">
                    About Rankers Bazar
                </p>
                <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
                    A simpler way to discover your next favorite thing.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-emerald-50 sm:text-lg">
                    Rankers Bazar is an online shopping project built to make
                    browsing products, checking details, and managing a cart
                    straightforward and convenient.
                </p>
                <Link
                    to="/"
                    className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    Explore products
                </Link>
            </section>

            <section className="py-12 sm:py-16" aria-labelledby="about-experience">
                <div className="max-w-2xl">
                    <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                        Shopping made clear
                    </p>
                    <h2
                        id="about-experience"
                        className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl"
                    >
                        Everything you need, all in one place
                    </h2>
                    <p className="mt-4 leading-7 text-stone-600">
                        Explore the catalog at your own pace, open a product to
                        see more information, and keep track of your selections
                        in one convenient cart.
                    </p>
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        <span className="text-2xl" aria-hidden="true">
                            ◈
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-stone-900">
                            Browse with ease
                        </h3>
                        <p className="mt-2 leading-6 text-stone-600">
                            Scroll through the product catalog and open items
                            for their descriptions and details.
                        </p>
                    </article>
                    <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        <span className="text-2xl" aria-hidden="true">
                            ♡
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-stone-900">
                            Keep your cart organized
                        </h3>
                        <p className="mt-2 leading-6 text-stone-600">
                            Add products, adjust quantities, and review item
                            costs and the total in your cart.
                        </p>
                    </article>
                    <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        <span className="text-2xl" aria-hidden="true">
                            ⚙
                        </span>
                        <h3 className="mt-4 text-lg font-semibold text-stone-900">
                            Manage your account
                        </h3>
                        <p className="mt-2 leading-6 text-stone-600">
                            Update your profile details and manage your
                            account settings in one place.
                        </p>
                    </article>
                </div>
            </section>

            <section className="mb-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-emerald-950">
                    Ready to take a look?
                </h2>
                <p className="mt-2 text-stone-700">
                    Visit the catalog and see what catches your eye.
                </p>
                <Link
                    to="/"
                    className="mt-5 inline-flex font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                >
                    Go to the home page
                </Link>
            </section>
        </main>
    );
};

export default About;