import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { client } from '../sanityClient'
import useScrollAnimation from '../lib/useScrollAnimation'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { FaInstagram, FaBehance, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import './Contact.css'

export default function Contact() {
  const { t, i18n } = useTranslation()
  const { ref, animationProps } = useScrollAnimation()
  const [contact, setContact] = useState(null)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const lang = i18n.language

  const EMAIL = 'Yazanyemani.design@gmail.com'
  const WHATSAPP = '967775664851'

  useEffect(() => {
    client.fetch(`*[_type == "contactInfo"][0]`).then(setContact).catch(() => {})
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(formState),
    })
      .then(() => setStatus('success'))
      .catch(() => setStatus('idle'))
    setTimeout(() => setStatus('idle'), 4000)
  }

  const whatsappUrl = contact?.whatsapp
    ? `https://wa.me/${contact.whatsapp}`
    : `https://wa.me/${WHATSAPP}`

  const socialLinks = [
    { icon: FaWhatsapp, url: whatsappUrl, label: 'WhatsApp' },
    ...(contact?.instagram ? [{ icon: FaInstagram, url: contact.instagram, label: 'Instagram' }] : []),
    ...(contact?.behance ? [{ icon: FaBehance, url: contact.behance, label: 'Behance' }] : []),
    ...(contact?.linkedin ? [{ icon: FaLinkedinIn, url: contact.linkedin, label: 'LinkedIn' }] : []),
  ]

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">
        <motion.h2 className="section-title" {...animationProps(0)}>
          {t('contact.title')}
        </motion.h2>
        <motion.p className="section-subtitle" {...animationProps(0.1)}>
          {t('contact.subtitle')}
        </motion.p>

        <div className="contact__grid">
          <motion.div className="contact__info" {...animationProps(0.2)}>
            <div className="contact__info-item">
              <MdEmail className="contact__info-icon" />
              <a href={`mailto:${EMAIL}`} className="contact__info-link">{EMAIL}</a>
            </div>
            <div className="contact__info-item">
              <FaWhatsapp className="contact__info-icon" />
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact__info-link">+967 775 664 851</a>
            </div>
            {contact?.phone && (
              <div className="contact__info-item">
                <MdPhone className="contact__info-icon" />
                <span>{contact.phone}</span>
              </div>
            )}
            {(contact?.address || contact?.addressAr) && (
              <div className="contact__info-item">
                <MdLocationOn className="contact__info-icon" />
                <span>{contact[lang === 'ar' ? 'addressAr' : 'address']}</span>
              </div>
            )}

            <div className="contact__socials">
              {socialLinks.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form className="contact__form" onSubmit={handleSubmit} {...animationProps(0.3)}>
            <input
              type="text"
              placeholder={t('contact.formName')}
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              required
              className="contact__input"
            />
            <input
              type="email"
              placeholder={t('contact.formEmail')}
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              required
              className="contact__input"
            />
            <textarea
              placeholder={t('contact.formMessage')}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              required
              rows={5}
              className="contact__textarea"
            />
            <button
              type="submit"
              className="contact__submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? t('contact.formSending') : t('contact.formSend')}
            </button>
            {status === 'success' && (
              <p className="contact__success">{t('contact.formSuccess')}</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}