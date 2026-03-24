import { motion } from "framer-motion";
import { useLang } from "../lib/LangContext.jsx";

const gallery = [
  { src: "/about/jpg1.jpeg", title: "Tunga Bhadra River from Maps" },
  { src: "/about/jpg3.jpeg", title: "Poisonous Sewage Water Line" },
  { src: "/about/jpg2.jpeg", title: "Meeting Point" },
  { src: "/about/jpg4.jpeg", title: "Cauveri River" },
  { src: "/about/jpg5.jpeg", title: "Polluted Ganga River" },
  { src: "/about/jpg6.jpeg", title: "Polluted Ganga River" },
  { src: "/about/jpg7.jpeg", title: "Field Installation" },
  { src: "/about/jpg8.jpeg", title: "Field Installation" },
  { src: "/about/jpg9.jpeg", title: "Field Installation" },
];

export default function About() {
  const { t } = useLang();

  return (
    <div className="about-section">
      <div className="about-inner">
        {/* Bio */}
        <motion.section
          className="about-bio-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="about-title">{t("about.title")}</h1>
          <p className="about-bio">{t("about.bio")}</p>
        </motion.section>

        {/* First 6 images */}
        <div className="gallery-grid">
          {gallery.slice(0, 6).map((item, i) => (
            <motion.div
              key={i}
              className="gallery-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="gallery-img-wrapper">
                <img src={item.src} alt={item.title} className="gallery-img" />
              </div>
              <p className="gallery-caption">{item.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Last 3 images with group caption */}
        <div>
          <div className="gallery-grid">
            {gallery.slice(6, 9).map((item, i) => (
              <motion.div
                key={i}
                className="gallery-img-wrapper"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <img src={item.src} alt={item.title} className="gallery-img" />
              </motion.div>
            ))}
          </div>
          <p className="gallery-group-caption">
            Conditions of Rivers in India getting daily Polluted by the Millions of litres of Sewage Water
          </p>
        </div>
      </div>
    </div>
  );
}
