import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  return errors;
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.1,
  });

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Let&apos;s Build Something Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <p className="text-base text-muted-foreground leading-relaxed max-w-md">
              I&apos;m currently looking for opportunities to learn, build, and
              collaborate on real-world projects.
            </p>

            {/* Interested in list */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-foreground">
                Interested in:
              </p>
              <ul className="space-y-2">
                {[
                  "AI-powered applications",
                  "Full-stack development",
                  "Problem-solving and system building",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.6 0.22 255)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href="mailto:santhosh.v@example.com"
                data-ocid="contact.email.link"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 hover:border-primary/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground">
                    santhosh.v@example.com
                  </p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.linkedin.link"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 hover:border-primary/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Linkedin size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">LinkedIn</p>
                  <p className="text-sm font-medium text-foreground">
                    linkedin.com/in/santhoshv
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.github.link"
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-muted/20 hover:bg-muted/40 hover:border-primary/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Github size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">GitHub</p>
                  <p className="text-sm font-medium text-foreground">
                    github.com/santhoshv
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="contact.success_state"
                className="panel p-8 rounded-2xl text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} className="text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Message Sent! 🎉
                </h3>
                <p className="text-sm text-muted-foreground">
                  Thanks for reaching out, {formData.name}! I&apos;ll get back
                  to you within 24–48 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", message: "" });
                  }}
                  className="text-xs text-primary hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                data-ocid="contact.modal"
                className="panel p-6 rounded-2xl space-y-5"
                noValidate
              >
                {/* Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    data-ocid="contact.input"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-muted/30 border transition-all outline-none focus:ring-2 focus:ring-primary/30 ${
                      errors.name
                        ? "border-destructive focus:border-destructive"
                        : "border-border focus:border-primary/50"
                    } text-foreground placeholder:text-muted-foreground`}
                  />
                  {errors.name && (
                    <p
                      data-ocid="contact.name_error"
                      className="text-xs text-destructive flex items-center gap-1"
                    >
                      <AlertCircle size={11} /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    data-ocid="contact.input"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-muted/30 border transition-all outline-none focus:ring-2 focus:ring-primary/30 ${
                      errors.email
                        ? "border-destructive focus:border-destructive"
                        : "border-border focus:border-primary/50"
                    } text-foreground placeholder:text-muted-foreground`}
                  />
                  {errors.email && (
                    <p
                      data-ocid="contact.email_error"
                      className="text-xs text-destructive flex items-center gap-1"
                    >
                      <AlertCircle size={11} /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="I'd love to discuss..."
                    data-ocid="contact.textarea"
                    className={`w-full px-4 py-3 rounded-xl text-sm bg-muted/30 border transition-all outline-none focus:ring-2 focus:ring-primary/30 resize-none ${
                      errors.message
                        ? "border-destructive focus:border-destructive"
                        : "border-border focus:border-primary/50"
                    } text-foreground placeholder:text-muted-foreground`}
                  />
                  {errors.message && (
                    <p
                      data-ocid="contact.message_error"
                      className="text-xs text-destructive flex items-center gap-1"
                    >
                      <AlertCircle size={11} /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-ocid="contact.submit_button"
                  className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.6 0.22 255), oklch(0.65 0.2 255))",
                    boxShadow: isSubmitting
                      ? "none"
                      : "0 6px 20px oklch(0.6 0.22 255 / 0.3)",
                  }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        role="img"
                        aria-label="Loading"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          className="opacity-25"
                        />
                        <path
                          d="M4 12a8 8 0 018-8"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          className="opacity-75"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
