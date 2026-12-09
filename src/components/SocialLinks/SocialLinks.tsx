import YouTubeIcon from '../../assets/icons/YouTube.svg?react'
import LinkedInIcon from '../../assets/icons/LinkedIn.svg?react'
import GooglePlusIcon from '../../assets/icons/Googleplus.svg?react'
import FaceBookIcon from '../../assets/icons/FaceBook.svg?react'
import TwitterIcon from '../../assets/icons/Twitter.svg?react'
import styles from './SocialLinks.module.css'

const socialIcons = {
  youtube: { Icon: YouTubeIcon, label: 'YouTube' },
  linkedin: { Icon: LinkedInIcon, label: 'LinkedIn' },
  googleplus: { Icon: GooglePlusIcon, label: 'Google+' },
  facebook: { Icon: FaceBookIcon, label: 'Facebook' },
  twitter: { Icon: TwitterIcon, label: 'Twitter' },
} as const

export type SocialName = keyof typeof socialIcons

interface SocialLinksProps {
  links: Partial<Record<SocialName, string>>
  className?: string
}

export function SocialLinks({ links, className }: SocialLinksProps) {
  const entries = Object.entries(links) as [SocialName, string][]

  return (
    <ul className={[styles.socialLinks, className].filter(Boolean).join(' ')}>
      {entries.map(([name, href]) => {
        const { Icon, label } = socialIcons[name]
        return (
          <li key={name}>
            <a
              className={styles.link}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon className={styles.icon} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
