import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <div className="hero__gradient" />
        <div className="hero__grid-pattern" />
      </div>

      <div className="container hero__content">
        <motion.p
          className="hero__greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}>
          {t("hero.greeting")}
        </motion.p>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}>
          Yazan
        </motion.h1>

        <motion.h2
          className="hero__role"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}>
          {t("hero.role")}
        </motion.h2>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}>
          {t("hero.tagline")}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}>
          <a href="#portfolio" className="hero__btn hero__btn--primary">
            {t("hero.cta")}
          </a>
          <a href="#contact" className="hero__btn hero__btn--outline">
            {t("nav.contact")}
          </a>
        </motion.div>

        <motion.div
          className="hero__scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}>
          <div className="hero__scroll-line" />
        </motion.div>
      </div>
    </section>
  );
}
