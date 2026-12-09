import {
    ShoppingBag,
    Target,
    Eye,
    ShieldCheck,
    HeartHandshake,
    ArrowRight,
    CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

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

const highlights = [
    "Easy product discovery",
    "Convenient ordering process",
    "Order management",
];

function About() {
    return (
        <div className="space-y-16 pb-8 sm:space-y-20">
            {/* Hero */}
            <section className="overflow-hidden rounded-3xl bg-slate-100">
                <div className="grid grid-cols-1 items-center gap-10 px-4 py-10 sm:gap-12 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-20">
                    <div className="min-w-0">
                        <h1 className="max-w-xl break-words text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1] lg:text-6xl">
                            Shopping made simple and enjoyable.
                        </h1>

                        <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
                            Welcome to ShopSphere — a modern online shopping destination
                            designed to make discovering and ordering products easier, more
                            convenient, and more enjoyable.
                        </p>

                        <Link
                            to="/products"
                            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:mt-9 sm:w-auto sm:px-7 sm:py-4"
                        >
                            Explore products
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    {/* Highlight card */}
                    <div className="relative mx-auto w-full min-w-0 max-w-sm sm:max-w-md">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 rotate-2 rounded-3xl bg-blue-600 sm:rotate-3"
                        />

                        <div className="relative rounded-3xl bg-white p-6 shadow-xl sm:p-8">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                <ShoppingBag size={28} />
                            </div>

                            <h2 className="mt-6 text-xl font-bold text-slate-950 sm:text-2xl">
                                Everything in one place.
                            </h2>

                            <p className="mt-3 leading-7 text-slate-600">
                                Discover products, explore categories, manage your cart, and
                                keep track of your orders through one convenient platform.
                            </p>

                            <ul className="mt-6 space-y-3">
                                {highlights.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <CheckCircle2
                                            size={20}
                                            className="shrink-0 text-blue-600"
                                        />
                                        <span className="text-sm font-medium text-slate-700">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>



            {/* Mission and Vision */}
            <section className="mt-24 bg-gray-50 px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-6xl">

                    <div className="mx-auto max-w-2xl text-center">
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


            {/* Closing call to action */}
            <section className="overflow-hidden rounded-3xl bg-slate-950">
                <div className="flex flex-col gap-8 px-6 py-12 sm:px-12 md:flex-row md:items-center md:justify-between lg:px-16 lg:py-16">
                    <div>
                        <h2 className="max-w-md text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                            Ready to explore ShopSphere?
                        </h2>

                        <p className="mt-4 max-w-md leading-7 text-slate-400">
                            Discover our products and enjoy a convenient online shopping
                            experience.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 md:w-auto md:shrink-0"
                    >
                        Start Shopping
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default About;