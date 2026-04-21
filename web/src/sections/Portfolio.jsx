import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { client, urlFor } from '../sanityClient'
import useScrollAnimation from '../lib/useScrollAnimation'
import './Portfolio.css'

const CATEGORY_LABELS = {
  'brand-identity': { en: 'Brand Identity', ar: 'هوية بصرية' },
  'logo-design': { en: 'Logo Design', ar: 'تصميم شعارات' },
  'print-design': { en: 'Print Design', ar: 'تصميم مطبوعات' },
  'social-media': { en: 'Social Media', ar: 'وسائل التواصل' },
  'packaging': { en: 'Packaging', ar: 'تصميم تغليف' },
  'illustration': { en: 'Illustration', ar: 'رسم توضيحي' },
  'ui-ux-design': { en: 'UI/UX Design', ar: 'تصميم واجهات' },
  'typography': { en: 'Typography', ar: 'فن الخط والطباعة' },
  'motion-graphics': { en: 'Motion Graphics', ar: 'رسوم متحركة' },
  'photography': { en: 'Photography', ar: 'تصوير فوتوغرافي' },
}

export default function Portfolio() {
  const { t, i18n } = useTranslation()
  const { ref, animationProps } = useScrollAnimation()
  const [projects, setProjects] = useState([])
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const lang = i18n.language

  useEffect(() => {
    client
      .fetch(`*[_type == "project"] | order(order asc)`)
      .then(setProjects)
      .catch(() => {})
  }, [])

  const categories = useMemo(() => {
    const cats = [...new Set(projects.map((p) => p.category))]
    return ['all', ...cats]
  }, [projects])

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return projects
    return projects.filter((p) => p.category === activeFilter)
  }, [projects, activeFilter])

  const catLabel = (value) => {
    if (value === 'all') return t('portfolio.filterAll')
    return CATEGORY_LABELS[value]?.[lang] || value
  }

  const slides = useMemo(
    () =>
      filtered
        .filter((p) => p.mainImage)
        .map((p) => ({
          src: urlFor(p.mainImage).width(1200).url(),
          alt: p[lang === 'ar' ? 'titleAr' : 'title'],
        })),
    [filtered, lang]
  )

  return (
    <section className="portfolio section" id="portfolio" ref={ref}>
      <div className="container">
        <motion.h2 className="section-title" {...animationProps(0)}>
          {t('portfolio.title')}
        </motion.h2>
        <motion.p className="section-subtitle" {...animationProps(0.1)}>
          {t('portfolio.subtitle')}
        </motion.p>

        <motion.div className="portfolio__filters" {...animationProps(0.2)}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`portfolio__filter ${activeFilter === cat ? 'portfolio__filter--active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {catLabel(cat)}
            </button>
          ))}
        </motion.div>

        <div className="portfolio__masonry">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project._id}
                className="portfolio__card"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => {
                  if (project.mainImage) {
                    const slideIndex = slides.findIndex(
                      (s) => s.alt === project[lang === 'ar' ? 'titleAr' : 'title']
                    )
                    setLightboxIndex(slideIndex >= 0 ? slideIndex : 0)
                    setLightboxOpen(true)
                  }
                }}
              >
                {project.mainImage && (
                  <img
                    src={urlFor(project.mainImage).width(600).height(450).url()}
                    alt={project[lang === 'ar' ? 'titleAr' : 'title']}
                    className="portfolio__card-image"
                    loading="lazy"
                  />
                )}
                <div className="portfolio__card-overlay">
                  <span className="portfolio__card-category">
                    {catLabel(project.category)}
                  </span>
                  <h3 className="portfolio__card-title">
                    {project[lang === 'ar' ? 'titleAr' : 'title']}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        on={{ view: ({ index }) => setLightboxIndex(index) }}
      />
    </section>
  )
}