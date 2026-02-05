import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Github, Send, ExternalLink } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "himanshushekharon@gmail.com",
    href: "mailto:himanshushekharon@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-7250213466",
    href: "tel:+917250213466",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/himanshushekharon",
    href: "https://linkedin.com/in/himanshushekharon",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/himanshushekharon",
    href: "https://github.com/himanshushekharon",
  },
];

const codingProfiles = [
  { name: "LeetCode", url: "https://leetcode.com/u/Himanshu_Shekhar001/" },
  { name: "HackerRank", url: "https://www.hackerrank.com/profile/kumarshekharon11" },
  { name: "CodeChef", url: "https://www.codechef.com/users/slow_sand_05" },
  { name: "Codeforces", url: "https://codeforces.com/profile/kumarshekharon123" },
];

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const nameRef = useRef<HTMLInputElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [isSending, setIsSending] = useState(false);

  // EmailJS configuration — prefer Vite env variables, fall back to hardcoded values
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "Himanshu_service9630";
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "template_9ryvukj";
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "651ZI10Ki_c-o6XE6";

  useEffect(() => {
    // Initialize EmailJS with public key
    try {
      emailjs.init("651ZI10Ki_c-o6XE6");
    } catch (err) {
      // ignore init errors (older SDKs may not require explicit init)
      // but log so we can debug if something goes wrong
      // eslint-disable-next-line no-console
      console.warn("EmailJS init warning:", err);
    }

    const focusIfContact = () => {
      if (window.location.hash === "#contact") {
        setTimeout(() => nameRef.current?.focus(), 1000);
      }
    };
    focusIfContact();
    window.addEventListener("hashchange", focusIfContact);
    return () => window.removeEventListener("hashchange", focusIfContact);
  }, []);

  const validateEmail = (email: string) => {
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    // basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({ title: "Missing fields", description: "Please fill in all fields before sending." });
      return;
    }

    if (!validateEmail(formData.email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email address." });
      return;
    }

    setIsSending(true);

    try {
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      // success
      setFormData({ name: "", email: "", message: "" });
      toast({ title: "Message sent", description: "Thanks — I\'ll get back to you soon." });
      // debug log
      // eslint-disable-next-line no-console
      console.log("EmailJS success:", result);
    } catch (error: any) {
      // show more informative error if available
      // eslint-disable-next-line no-console
      console.error("EmailJS error:", error);
      const statusInfo = error?.status ? ` (status ${error.status})` : "";
      const msg = (error && (error.text || error.message || error.statusText)) || "Please try again later.";
      toast({ title: "Send failed", description: `${msg}${statusInfo}` });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-muted/20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Currently seeking 2025 Graduate Software Engineering roles, internships, and freelance opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300 hover-glow"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Coding Profiles */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Coding Profiles</h3>
              <div className="flex flex-wrap gap-3">
                {codingProfiles.map((profile) => (
                  <a
                    key={profile.name}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 border border-border rounded-full text-sm hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {profile.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-6">Send a Message</h3>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  name="from_name"
                  ref={nameRef}
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-muted/50 border-border focus:border-primary"
                />
              </div>
              <div>
                <Input
                  name="from_email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-muted/50 border-border focus:border-primary"
                />
              </div>
              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-muted/50 border-border focus:border-primary resize-none"
                />
              </div>
              <Button type="submit" className="w-full glow-cyan hover-glow" disabled={isSending}>
                {isSending ? (
                  "Sending..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
