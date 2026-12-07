import {
    ShoppingBag,
    Target,
    Eye,
    ShieldCheck,
    HeartHandshake,
    Sparkles,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

function About() {
    const features = [
        {
            icon: ShoppingBag,
            title: "Simple Shopping",
            description:
                "Explore products, discover what you need, and place orders through a smooth and easy shopping experience.",
        },
        {
            icon: ShieldCheck,
            title: "Reliable Experience",
            description:
                "Enjoy a straightforward shopping journey with clear product information and convenient order management.",
        },
        {
            icon: HeartHandshake,
            title: "Customer Focused",
            description:
                "We believe shopping should be simple, accessible, and designed around the needs of our customers.",
        },
    ];

    return (
        <div className="overflow-hidden pb-16">

            {/* Hero Section */}
            <section className="relative isolate overflow-hidden rounded-3xl bg-gray-950 px-4 py-10 text-center text-white sm:px-12 sm:py-28">

                <div className="absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />
                <div className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />

                <div className="mx-auto max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
                        <Sparkles size={16} />
                        Get to know us
                    </span>

                    <h1 className="mt-7 text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight">
                        Shopping made
                        <span className="block text-blue-400">
                            simple and enjoyable.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 text-md sm:text-lg">
                        Welcome to ShopSphere — a modern online shopping
                        destination designed to make discovering and ordering
                        products easier, more convenient, and more enjoyable.
                    </p>

                    <Link
                        to="/products"
                        className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
                    >
                        Explore Products
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Introduction */}
            <section className="mx-auto mt-20 grid max-w-6xl items-center gap-12 px-2 md:grid-cols-2">

                <div>
                    <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                        Who We Are
                    </span>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        A better way to shop online.
                    </h2>

                    <p className="mt-6 leading-8 text-gray-600">
                        ShopSphere is an online shopping platform built to
                        bring products and customers together in one convenient
                        place. We focus on creating a clean, accessible, and
                        user-friendly shopping experience.
                    </p>

                    <p className="mt-4 leading-8 text-gray-600">
                        From browsing product categories to placing orders
                        and managing purchases, our goal is to make every
                        step straightforward.
                    </p>
                </div>

                <div className="relative">
                    <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 blur-xl" />

                    <div className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-xl sm:p-10">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <ShoppingBag size={32} />
                        </div>

                        <h3 className="mt-7 text-2xl font-bold text-gray-900">
                            Everything in one place.
                        </h3>

                        <p className="mt-3 leading-7 text-gray-600">
                            Discover products, explore categories, manage your
                            cart, and keep track of your orders through one
                            convenient platform.
                        </p>

                        <div className="mt-7 space-y-4">
                            {[
                                "Easy product discovery",
                                "Convenient ordering process",
                                "Order management",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3">
                                    <CheckCircle2 className="shrink-0 text-blue-600" size={20} />
                                    <span className="text-sm font-medium text-gray-700">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </section>

            {/* Mission and Vision */}
            <section className="mt-24 bg-gray-50 px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-6xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            What drives us
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                            Our Mission & Vision
                        </h2>

                        <p className="mt-4 leading-7 text-gray-600">
                            The principles behind the shopping experience
                            we're building.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-7 md:grid-cols-2">

                        <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                <Target size={28} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-gray-900">
                                Our Mission
                            </h3>

                            <p className="mt-3 leading-8 text-gray-600">
                                To provide a simple and convenient online shopping
                                platform where customers can easily discover
                                products, make purchases, and manage their orders.
                            </p>
                        </div>

                        <div className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                <Eye size={28} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-gray-900">
                                Our Vision
                            </h3>

                            <p className="mt-3 leading-8 text-gray-600">
                                To build a dependable online shopping destination
                                that continuously improves the way people discover
                                and purchase products.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="mx-auto mt-24 max-w-6xl px-2">

                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                        The ShopSphere difference
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
                        Why shop with us?
                    </h2>

                    <p className="mt-4 leading-7 text-gray-600">
                        We focus on the essentials that make online shopping
                        a better experience.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {features.map(({ icon: Icon, title, description }) => (
                        <div
                            key={title}
                            className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                <Icon size={27} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-gray-900">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="mx-2 mt-24 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-14 text-center text-white sm:px-12">
                <h2 className="text-3xl font-bold sm:text-4xl">
                    Ready to explore ShopSphere?
                </h2>

                <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
                    Discover our products and enjoy a convenient online
                    shopping experience.
                </p>

                <Link
                    to="/products"
                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-blue-700 transition hover:-translate-y-1 hover:bg-gray-100"
                >
                    Start Shopping
                    <ArrowRight size={18} />
                </Link>
            </section>

        </div>
    );
}

export default About;
