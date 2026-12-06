const ContactCopyright = () => (
    <div>
        <section aria-label="Contact details">
            <h2 className="mb-4 text-lg font-semibold text-stone-800">
                Contact Us
            </h2>
            <div className="contact-grid grid gap-3 text-sm">
                <p>
                    <span className="font-medium text-stone-800">Name: </span>
                    Atul Patel
                </p>
                <p>
                    <span className="font-medium text-stone-800">Email: </span>
                    <a
                        className="text-emerald-700 underline-offset-2 hover:underline"
                        href="mailto:patelatul9487@gmail.com"
                    >
                        patelatul9487@gmail.com
                    </a>
                </p>
                <p>
                    <span className="font-medium text-stone-800">
                        Mobile:{" "}
                    </span>
                    <a
                        className="text-emerald-700 underline-offset-2 hover:underline"
                        href="tel:9302979498"
                    >
                        9302979498
                    </a>
                </p>
            </div>
        </section>
        <section
            className="mt-6 flex flex-col gap-2 border-t border-stone-200 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between"
            aria-label="Developer attribution"
        >
            <p>
                <span className="text-stone-600">Developed by </span>
                <a
                    className="font-semibold text-emerald-700 underline-offset-2 hover:underline"
                    href="https://ranker.codes"
                    target="_blank"
                    rel="noreferrer"
                >
                    ranker.codes
                </a>
            </p>
            <a
                className="w-fit font-medium text-emerald-700 underline-offset-2 hover:underline"
                href="https://ranker.codes"
                target="_blank"
                rel="noreferrer"
            >
                Visit website
            </a>
        </section>
        <p className="mt-6 border-t border-stone-200 pt-4 text-center text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Rankers Bazar. All rights
            reserved.
        </p>
    </div>
);

export default ContactCopyright;
