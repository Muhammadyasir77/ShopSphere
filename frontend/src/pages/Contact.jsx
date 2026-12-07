
import { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageCircle,
    CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setLoading(true);

        // Frontend-only demonstration
        setTimeout(() => {
            toast.success("Your message has been submitted!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

            setLoading(false);
        }, 700);
    };

    const contactInfo = [
        {
            icon: Mail,
            title: "Email Us",
            value: "support@shopsphere.com",
            description: "Send us your questions anytime.",
        },
        {
            icon: Phone,
            title: "Call Us",
            value: "+92 123456789",
            description: "Phone support information will be available soon.",
        },
        {
            icon: MapPin,
            title: "Our Location",
            value: "Pakistan",
            description: "Serving customers online.",
        },
    ];

    return (
        <div className="pb-16">

            {/* Hero Section */}
            <section className="relative isolate overflow-hidden rounded-3xl bg-gray-950 px-6 py-16 text-center text-white sm:py-20">

                <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />
                <div className="absolute -bottom-24 -left-20 -z-10 h-64 w-64 rounded-full bg-indigo-600/20 blur-3xl" />

                <div className="mx-auto max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
                        <MessageCircle size={16} />
                        Get in touch
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">
                        We'd love to hear
                        <span className="block text-blue-400">
                            from you.
                        </span>
                    </h1>

                    <p className="mt-5 leading-8 text-gray-300">
                        Have a question, suggestion, or need assistance?
                        Send us a message and we'll be happy to help.
                    </p>
                </div>
            </section>

            {/* Contact Information */}
            <section className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">

                {contactInfo.map(({ icon: Icon, title, value, description }) => (
                    <div
                        key={title}
                        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Icon size={24} />
                        </div>

                        <h3 className="mt-5 font-bold text-gray-900">
                            {title}
                        </h3>

                        <p className="mt-2 break-words font-semibold text-blue-700">
                            {value}
                        </p>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            {description}
                        </p>
                    </div>
                ))}

            </section>

            {/* Contact Form */}
            <section className="mx-auto mt-16 grid max-w-6xl gap-10 lg:grid-cols-5">

                {/* Left Side */}
                <div className="lg:col-span-2">
                    <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                        Contact support
                    </span>

                    <h2 className="mt-3 text-3xl font-bold text-gray-900">
                        Let's start a conversation.
                    </h2>

                    <p className="mt-5 leading-8 text-gray-600">
                        Whether you have questions about products, orders,
                        or your shopping experience, we're here to help.
                    </p>

                    <div className="mt-8 space-y-5">

                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={20} />
                            <p className="text-gray-600">
                                Questions about products and availability
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={20} />
                            <p className="text-gray-600">
                                Help with orders and purchases
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={20} />
                            <p className="text-gray-600">
                                Feedback and suggestions
                            </p>
                        </div>

                    </div>

                    <div className="mt-9 flex items-center gap-3 rounded-xl bg-blue-50 p-5">
                        <Clock className="shrink-0 text-blue-600" size={24} />
                        <div>
                            <p className="font-semibold text-gray-900">
                                We're here to help
                            </p>
                            <p className="mt-1 text-sm text-gray-600">
                                Send us your message through the form.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side Form */}
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8 lg:col-span-3">

                    <h3 className="text-2xl font-bold text-gray-900">
                        Send us a message
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Fill out the form below.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                maxLength={80}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                required
                                maxLength={254}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What is this about?"
                                required
                                maxLength={120}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Your Message
                            </label>

                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here..."
                                rows={5}
                                required
                                maxLength={2000}
                                className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Sending..." : "Send Message"}
                            {!loading && <Send size={18} />}
                        </button>

                    </form>
                </div>

            </section>

        </div>
    );
}

export default Contact;
