import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { useLang } from "../lib/LangContext.jsx";

export default function Home() {
  const { t } = useLang();

  return (
    <div className="home-section">
      <div className="container">
        <div className="home-grid">
          {/* Text */}
          <motion.div
            className="home-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="home-greeting">{t("hero.greeting")}</p>
            <h1 className="home-name">
              Ismail Zabiulla
              <span className="home-role">{t("hero.role")}</span>
            </h1>
            <p className="home-description">{t("hero.description")}</p>

            <div className="home-cta">
              <Link to="/contact" className="btn btn-primary">
                {t("hero.cta_contact")} <ArrowRight size={16} />
              </Link>
              <a href="/Issu Bhai Ka Resume.pdf" download className="btn btn-outline">
                {t("hero.cta_resume")} <Download size={16} />
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="home-image"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="profile-wrapper">
              <div className="profile-glow" />
              <img
                src="/IssuBhai.png"
                alt="Ismail Zabiulla"
                className="profile-img"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
