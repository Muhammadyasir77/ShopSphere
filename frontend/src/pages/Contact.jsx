import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

// 16px text on inputs also stops iPhones from zooming in when a field is focused
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "support@shopsphere.com",
    href: "mailto:support@shopsphere.com",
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

  return (
    <div className="space-y-12 pb-8 sm:space-y-16">
      {/* Header */}
      <section className="rounded-3xl bg-slate-100 px-4 py-10 sm:px-8 sm:py-14 lg:px-16 lg:py-16">
        <h1 className="max-w-2xl wrap-break-word text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1]">
          We'd love to hear from you.
        </h1>

        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
          Have a question, suggestion, or need assistance? Send us a message
          and we'll be happy to help.
        </p>
      </section>

      <section className="grid px-3 grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-16">
        {/* Contact details */}
        <div className="min-w-0 sm:px-6 lg:col-span-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Other ways to reach us
          </h2>

          <ul className="mt-8 space-y-7">
            {contactInfo.map(
              ({ icon: Icon, title, value, href, description }) => (
                <li key={title} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-950">{title}</h3>

                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block wrap-break-word font-medium text-blue-700 transition hover:text-blue-900 hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 wrap-break-word font-medium text-blue-700">
                        {value}
                      </p>
                    )}

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {description}
                    </p>
                  </div>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Form */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-3">
          <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            Send us a message
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Questions about products and availability, help with orders and
            purchases, or feedback and suggestions — all are welcome.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  className={`${inputClass} h-12`}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  autoComplete="email"
                  className={`${inputClass} h-12`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                maxLength={120}
                className={`${inputClass} h-12`}
              />
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                maxLength={2000}
                className={`${inputClass} resize-y py-3`}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;