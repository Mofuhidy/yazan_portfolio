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
      titleAr: "بناء الهوية الشخصية",
      description:
        "Your brand deserves more than a logo — I build complete visual systems that make people stop and say 'wow, that's them'.",
      descriptionAr: "مشروعك يستاهل أكثر من مجرد لوغو — أصمم لك هوية بصرية كاملة تخلي الكل يقول 'هذا هو الشغل الصح'.",
      icon: "MdDesignServices",
    },
    {
      title: "Print Design",
      titleAr: "تصميم المطبوعات",
      description: "In a digital world, print still commands attention. I design brochures, posters, and packaging that people actually keep.",
      descriptionAr: "في عصر الشاشات، المطبوعات لسا لها هيبة. أصمم لك بروشورات وتغليف يفتح النفس ويستحق الحفظ.",
      icon: "MdArchitecture",
    },
    {
      title: "Social Media Design",
      titleAr: "تصميم السوشيال ميديا",
      description: "The feed is crowded — I make your content the reason people stop scrolling and start paying attention.",
      descriptionAr: "الساحة مليانة — أنا أجعل محتواك هو السبب اللي يخلي الناس يوقفوا تمرير ويبدون يهتمون بكل كلمة.",
      icon: "MdOutlineBedroomParent",
    },
    {
      title: "Illustration",
      titleAr: "رسم يدوي وتوضيحي",
      description:
        "Stock images are forgettable. Custom illustrations are yours forever — I draw visuals that tell your brand's story in a way no photo ever could.",
      descriptionAr: "الصور الجاهزة تُنسى. الرسوم المخصصة لك للأبد — أرسم لك بصريات تحكي قصة مشروعك بطريقة ما تقدر أي صورة توصفها.",
      icon: "MdRestaurant",
    },
    {
      title: "UI/UX Design",
      titleAr: "تصميم تجربة المستخدم",
      description: "Good design is invisible. Great design is unforgettable. I craft digital experiences users love from the very first click.",
      descriptionAr: "التصميم العادي ما يلفت، بس التصميم الرهيب ما يُنسى. أصمم لك تجارب رقمية يحبها المستخدم من أول ضغطة.",
      icon: "MdOutlineLightMode",
    },
    {
      title: "Typography",
      titleAr: "فن الخط والتايبوغرافي",
      description: "Fonts speak before words do. I create custom lettering and type systems that give your brand a voice before it even says a word.",
      descriptionAr: "الخطوط تتكلم قبل الكلمات. أصمم لك حروف وأنظمة كتابة تعطي هوية لمشروعك قبل ما ينطق بكلمة.",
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
