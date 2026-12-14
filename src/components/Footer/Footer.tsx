import { useState } from 'react'
import type { FormEvent } from 'react'
import PhoneIcon from '../../assets/icons/Phone.svg?react'
import MailIcon from '../../assets/icons/Mail.svg?react'
import SkypeIcon from '../../assets/icons/Skype.svg?react'
import PointIcon from '../../assets/icons/Point.svg?react'
import CircleChevronIcon from '../../assets/icons/CircleChevron.svg?react'
import { subscribe } from '../../services/api'
import { Button } from '../Button/Button'
import { SocialLinks } from '../SocialLinks/SocialLinks'
import styles from './Footer.module.css'

const contacts = [
  { Icon: PhoneIcon, text: '8 (800) 000 00 00' },
  { Icon: MailIcon, text: 'inbox@mail.ru' },
  { Icon: SkypeIcon, text: 'tu.train.tickets' },
  { Icon: PointIcon, text: 'г. Москва ул. Московская 27-35 555 555' },
]

type SubscribeStatus = 'idle' | 'sending' | 'success' | 'error'

export function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<SubscribeStatus>('idle')

  function handleSubscribe(event: FormEvent) {
    event.preventDefault()
    if (!/.+@.+\..+/.test(email)) {
      setStatus('error')
      return
    }

    setStatus('sending')
    subscribe(email)
      .then(() => {
        setStatus('success')
        setEmail('')
      })
      .catch(() => setStatus('error'))
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer} id="contacts">
      <div className={`container ${styles.content}`}>
        <div className={styles.contacts}>
          <h3 className={styles.title}>Свяжитесь с нами</h3>
          <ul className={styles.contactList}>
            {contacts.map(({ Icon, text }) => (
              <li key={text} className={styles.contactItem}>
                <Icon className={styles.contactIcon} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.subscription}>
          <h3 className={styles.title}>Подписка</h3>
          <p className={styles.subscriptionText}>Будьте в курсе событий</p>
          <form className={styles.subscribeForm} onSubmit={handleSubscribe}>
            <input
              type="email"
              className={styles.emailInput}
              placeholder="e-mail"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setStatus('idle')
              }}
            />
            <Button
            className={styles.emailSubmit}
              type="submit"
              variant="outline-dark"
              uppercase
              disabled={status === 'sending'}
            >
              Отправить
            </Button>
          </form>
          {status === 'success' && (
            <p className={styles.successMessage}>Спасибо! Вы подписаны.</p>
          )}
          {status === 'error' && (
            <p className={styles.errorMessage}>
              Не удалось оформить подписку. Проверьте e-mail.
            </p>
          )}

          <h3 className={styles.title}>Подписывайтесь на нас</h3>
          <SocialLinks
            links={{
              youtube: 'https://youtube.com',
              linkedin: 'https://linkedin.com',
              googleplus: 'https://plus.google.com',
              facebook: 'https://facebook.com',
              twitter: 'https://twitter.com',
            }}
          />
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <span className={styles.logo}>Лого</span>
          <button
            type="button"
            className={styles.toTop}
            onClick={scrollToTop}
            aria-label="Наверх"
          >
            <CircleChevronIcon className={styles.toTopIcon} />
          </button>
          <span className={styles.copyright}>2018 WEB</span>
        </div>
      </div>
    </footer>
  )
}
