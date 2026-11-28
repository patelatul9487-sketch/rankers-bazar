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
        <p className="mt-6 border-t border-stone-200 pt-4 text-center text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Rankers Bazar. All rights
            reserved.
        </p>
    </div>
);

export default ContactCopyright;
