import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    toast.success("Message sent! We'll get back to you soon 🍔");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="pt-16">
      <section className="bg-gradient-hero py-16 text-primary-foreground text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">Get In Touch</h1>
        <p className="font-body text-primary-foreground/80 max-w-md mx-auto">
          Questions, catering, or just want to say hi? We'd love to hear from you.
        </p>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div>
            <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-muted border border-border font-body focus:outline-none focus:ring-2 focus:ring-primary"
                  maxLength={100}
                />
                {errors.name && <p className="text-destructive text-sm mt-1 font-body">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-muted border border-border font-body focus:outline-none focus:ring-2 focus:ring-primary"
                  maxLength={255}
                />
                {errors.email && <p className="text-destructive text-sm mt-1 font-body">{errors.email}</p>}
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-5 py-3 rounded-xl bg-muted border border-border font-body focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  maxLength={1000}
                />
                {errors.message && <p className="text-destructive text-sm mt-1 font-body">{errors.message}</p>}
              </div>
              <button
                type="submit"
                className="bg-primary text-primary-foreground font-display font-bold px-8 py-3 rounded-full inline-flex items-center gap-2 hover-bounce"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-bold mb-6">Visit Us</h2>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Address", value: "123 Burger Lane, Foodville, CA 90210" },
                { icon: Phone, label: "Phone", value: "(555) 123-BITE" },
                { icon: Mail, label: "Email", value: "hello@bitebox.com" },
                { icon: Clock, label: "Hours", value: "Mon-Sat 10am-12am · Sun 11am-9pm" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="bg-primary/10 text-primary w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm">{label}</p>
                    <p className="text-muted-foreground font-body text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-border h-64">
              <iframe
                title="BiteBox Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7!2d-118.4!3d34.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAzJzAwLjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
