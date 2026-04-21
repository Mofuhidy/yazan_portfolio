import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { client } from "../sanityClient";
import useScrollAnimation from "../lib/useScrollAnimation";
import {
  MdDesignServices,
  MdArchitecture,
  MdOutlineBedroomParent,
  MdRestaurant,
  MdOutlineLightMode,
  MdPalette,
} from "react-icons/md";
import "./Services.css";

const iconMap = {
  MdDesignServices,
  MdArchitecture,
  MdOutlineBedroomParent,
  MdRestaurant,
  MdOutlineLightMode,
  MdPalette,
};

export default function Services() {
  const { t, i18n } = useTranslation();
  const { ref, animationProps } = useScrollAnimation();
  const [services, setServices] = useState([]);
  const lang = i18n.language;

  useEffect(() => {
    client
      .fetch(`*[_type == "service"] | order(order asc)`)
      .then(setServices)
      .catch(() => {});
  }, []);

  const fallback = [
    {
      title: "Brand Identity",
      titleAr: "هوية بصرية",
      description:
        "Complete brand identity design from logo to full visual systems.",
      descriptionAr: "تصميم هوية بصرية متكاملة من الشعار إلى النظام البصري الكامل.",
      icon: "MdDesignServices",
    },
    {
      title: "Print Design",
      titleAr: "تصميم مطبوعات",
      description: "Stunning brochures, posters, and packaging that stand out.",
      descriptionAr: "كتيبات ومنشورات وتغليف مذهلة تلفت الأنظار.",
      icon: "MdArchitecture",
    },
    {
      title: "Social Media Design",
      titleAr: "تصميم وسائل التواصل",
      description: "Scroll-stopping visuals for all social platforms.",
      descriptionAr: "تصاميم لافتة لجميع منصات التواصل الاجتماعي.",
      icon: "MdOutlineBedroomParent",
    },
    {
      title: "Illustration",
      titleAr: "رسم توضيحي",
      description:
        "Custom illustrations that bring your brand story to life.",
      descriptionAr: "رسوم توضيحية مخصصة تُحيي قصة علامتك التجارية.",
      icon: "MdRestaurant",
    },
    {
      title: "UI/UX Design",
      titleAr: "تصميم واجهات المستخدم",
      description: "Intuitive digital experiences that delight users.",
      descriptionAr: "تجارب رقمية بديهية تسعد المستخدمين.",
      icon: "MdOutlineLightMode",
    },
    {
      title: "Typography",
      titleAr: "فن الخط والطباعة",
      description: "Custom typefaces and lettering that define your brand voice.",
      descriptionAr: "خطوط مخصصة تحدد صوت علامتك التجارية.",
      icon: "MdPalette",
    },
  ];

  const display = services.length > 0 ? services : fallback;

  return (
    <section className="services section" id="services" ref={ref}>
      <div className="container">
        <motion.h2 className="section-title" {...animationProps(0)}>
          {t("services.title")}
        </motion.h2>
        <motion.p className="section-subtitle" {...animationProps(0.1)}>
          {t("services.subtitle")}
        </motion.p>

        <div className="services__grid">
          {display.map((service, i) => {
            const Icon = iconMap[service.icon] || MdDesignServices;
            return (
              <motion.div
                key={i}
                className="services__card"
                {...animationProps(0.15 + i * 0.1)}>
                <div className="services__icon">
                  <Icon />
                </div>
                <h3 className="services__card-title">
                  {service[lang === "ar" ? "titleAr" : "title"]}
                </h3>
                <p className="services__card-desc">
                  {service[lang === "ar" ? "descriptionAr" : "description"]}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
