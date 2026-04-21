import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import useScrollAnimation from "../lib/useScrollAnimation";
import { client, urlFor } from "../sanityClient";
import { useEffect, useState } from "react";
import "./About.css";

export default function About() {
  const { t, i18n } = useTranslation();
  const { ref, animationProps } = useScrollAnimation();
  const [about, setAbout] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "about"][0]`)
      .then(setAbout)
      .catch(() => {});
  }, []);

  const lang = i18n.language;

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.h2 className="section-title" {...animationProps(0)}>
          {t("about.title")}
        </motion.h2>
        <motion.p className="section-subtitle" {...animationProps(0.1)}>
          {t("about.subtitle")}
        </motion.p>

        <div className="about__grid">
          <motion.div className="about__image-wrapper" {...animationProps(0.2)}>
            {about?.profileImage && (
              <img
                src={urlFor(about.profileImage).width(500).height(600).url()}
                alt={about[lang === "ar" ? "nameAr" : "name"] || "Profile"}
                className="about__image"
              />
            )}
            <div className="about__image-accent" />
          </motion.div>

          <div className="about__text">
            <motion.div className="about__bio" {...animationProps(0.3)}>
              {about ? (
                <p>
                  {
                    about[lang === "ar" ? "bioAr" : "bio"]?.[0]?.children?.[0]
                      ?.text
                  }
                </p>
              ) : (
                <p className="about__placeholder">
                  I'm a graphic designer who genuinely loves what I do. I believe every brand has a story worth telling beautifully — and I'm here to help you tell it. From bold identities to scroll-stopping social content, I pour real thought and care into every single project.
                </p>
              )}
            </motion.div>

            <div className="about__stats">
              {[
                {
                  value: about?.yearsExperience || "1+",
                  label: t("about.statsYears"),
                  delay: 0.4,
                },
                {
                  value: about?.projectsCompleted || "20+",
                  label: t("about.statsProjects"),
                  delay: 0.5,
                },
                {
                  value: about?.clients || "5+",
                  label: t("about.statsClients"),
                  delay: 0.6,
                },
              ].map(stat => (
                <motion.div
                  key={stat.label}
                  className="about__stat"
                  {...animationProps(stat.delay)}>
                  <span className="about__stat-value">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
