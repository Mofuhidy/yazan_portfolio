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
      title: "Graphic Design",
      titleAr: "تصميم جرافيكي",
      description:
        "Complete Graphic design solutions from concept to execution.",
      descriptionAr: "حلول تصميم جرافيكي متكاملة من الفكرة إلى التنفيذ.",
      icon: "MdDesignServices",
    },
    {
      title: "Space Planning",
      titleAr: "تخطيط المساحات",
      description: "Optimizing layouts for flow, function, and beauty.",
      descriptionAr: "تحسين التخطيط للانسيابية والوظيفة والجمال.",
      icon: "MdArchitecture",
    },
    {
      title: "Residential Design",
      titleAr: "تصميم سكني",
      description: "Creating dream homes that reflect your personality.",
      descriptionAr: "نبتكر منازل أحلام تعكس شخصيتك.",
      icon: "MdOutlineBedroomParent",
    },
    {
      title: "Commercial Spaces",
      titleAr: "مساحات تجارية",
      description:
        "Professional spaces that boost productivity and impress clients.",
      descriptionAr: "مساحات احترافية تعزز الإنتاجية وتبهج العملاء.",
      icon: "MdRestaurant",
    },
    {
      title: "Lighting Design",
      titleAr: "تصميم الإضاءة",
      description: "Setting the mood and atmosphere with expert lighting.",
      descriptionAr: "نضبط المزاج والأجواء بإضاءة احترافية.",
      icon: "MdOutlineLightMode",
    },
    {
      title: "Color Consultation",
      titleAr: "استشارات الألوان",
      description: "Curating palettes that bring your vision to life.",
      descriptionAr: "نختار ألواناً تُحيل رؤيتك إلى واقع.",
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
