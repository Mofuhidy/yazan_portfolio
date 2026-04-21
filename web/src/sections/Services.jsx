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
        "Your brand deserves more than a logo — I build complete visual systems that make people stop and say 'wow, that's them'.",
      descriptionAr: "علامتك التجارية تستحق أكثر من مجرد شعار — أبني هوية بصرية متكاملة تخلّي الناس يقولوا 'هذا هم'.",
      icon: "MdDesignServices",
    },
    {
      title: "Print Design",
      titleAr: "تصميم مطبوعات",
      description: "In a digital world, print still commands attention. I design brochures, posters, and packaging that people actually keep.",
      descriptionAr: "في عالم رقمي، المطبوعات لا تزال تشدّ الأنظار. أصمّم كتيبات ومنشورات وتغليفاً يستحق الاحتفاظ به.",
      icon: "MdArchitecture",
    },
    {
      title: "Social Media Design",
      titleAr: "تصميم وسائل التواصل",
      description: "The feed is crowded — I make your content the reason people stop scrolling and start paying attention.",
      descriptionAr: "الفيد مكتظ — أجعل محتواك السبب اللي يخلّي الناس يوقفوا التمرير ويبدأوا يهتموا.",
      icon: "MdOutlineBedroomParent",
    },
    {
      title: "Illustration",
      titleAr: "رسم توضيحي",
      description:
        "Stock images are forgettable. Custom illustrations are yours forever — I draw visuals that tell your brand's story in a way no photo ever could.",
      descriptionAr: "الصور العادية تُنسى. الرسوم المخصصة تبقى معك للأبد — أرسم بصريات تحكي قصة علامتك بطريقة لا تقدر عليها أي صورة.",
      icon: "MdRestaurant",
    },
    {
      title: "UI/UX Design",
      titleAr: "تصميم واجهات المستخدم",
      description: "Good design is invisible. Great design is unforgettable. I craft digital experiences users love from the very first click.",
      descriptionAr: "التصميم الجيد لا يُلاحظ. التصميم الرائع لا يُنسى. أصنع تجارب رقمية يحبها المستخدم من أول نقرة.",
      icon: "MdOutlineLightMode",
    },
    {
      title: "Typography",
      titleAr: "فن الخط والطباعة",
      description: "Fonts speak before words do. I create custom lettering and type systems that give your brand a voice before it even says a word.",
      descriptionAr: "الخطوط تتكلم قبل الكلمات. أصمّم أنظمة طباعية مخصصة تعطي علامتك صوتاً حتى قبل أن تنطق بكلمة.",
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
