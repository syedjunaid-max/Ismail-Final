import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "../lib/LangContext.jsx";

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email address";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSending(true);
    // Simulate form submission
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      setToast("Message sent successfully!");
      setTimeout(() => setToast(null), 3000);
    }, 1500);
  };

  return (
    <div className="contact-section">
      <div className="contact-grid">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="contact-title">{t("contact.title")}</h1>
          <p className="contact-subtitle">{t("contact.subtitle")}</p>

          <div className="contact-info-items">
            <div className="contact-info-item">
              <div className="contact-icon-wrap">
                <Mail size={24} style={{ color: "var(--primary)" }} />
              </div>
              <div>
                <p className="contact-info-label">Email</p>
                <p className="contact-info-value">zabiullaismail980@gmail.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrap">
                <Phone size={24} style={{ color: "var(--primary)" }} />
              </div>
              <div>
                <p className="contact-info-label">Phone</p>
                <p className="contact-info-value">+91 8123416724</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-wrap">
                <MapPin size={24} style={{ color: "var(--primary)" }} />
              </div>
              <div>
                <p className="contact-info-label">Location</p>
                <p className="contact-info-value">Davangere, Karnataka, India</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="contact-form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">{t("contact.name")}</label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">{t("contact.email")}</label>
                <input
                  className="form-input"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">{t("contact.message")}</label>
                <textarea
                  className="form-textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" disabled={sending} className="btn-submit">
                {sending ? t("contact.sending") : t("contact.send")}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
