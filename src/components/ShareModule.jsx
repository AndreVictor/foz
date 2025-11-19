import React, { useEffect, useMemo, useState } from 'react'

const SHARE_PLATFORMS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    shortLabel: 'WA',
    buildUrl: (url, title) =>
      `https://api.whatsapp.com/send?text=${encodeURIComponent(
        [title, url].filter(Boolean).join(' — ')
      )}`,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    shortLabel: 'FB',
    buildUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    shortLabel: 'X',
    buildUrl: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(title || '')}`,
  },
]

const copyToClipboard = async (text) => {
  if (!text) {
    return false
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch (error) {
    console.warn('Clipboard API falhou, tentando fallback.', error)
  }

  try {
    if (typeof document === 'undefined') {
      return false
    }

    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'absolute'
    textarea.style.left = '-9999px'
    document.body.appendChild(textarea)
    textarea.select()
    const successful = document.execCommand('copy')
    document.body.removeChild(textarea)
    return successful
  } catch (error) {
    console.error('Não foi possível copiar o link.', error)
  }

  return false
}

export default function ShareModule({ title = '', className = '' }) {
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href)
    }
  }, [])

  useEffect(() => {
    if (!copied) return

    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const supportsNativeShare = useMemo(
    () => typeof navigator !== 'undefined' && typeof navigator.share === 'function',
    []
  )

  const handleNativeShare = async () => {
    if (!supportsNativeShare || !shareUrl) return

    try {
      await navigator.share({
        title,
        url: shareUrl,
      })
    } catch (error) {
      console.warn('Compartilhamento nativo cancelado ou indisponível.', error)
    }
  }

  const handleCopy = async () => {
    const wasCopied = await copyToClipboard(shareUrl)
    if (wasCopied) {
      setCopied(true)
    }
  }

  return (
    <aside className={`shareModule ${className}`.trim()}>
      <h4 className="shareModule__title">Compartilhar</h4>

      {supportsNativeShare && (
        <button
          type="button"
          className="shareModule__native"
          onClick={handleNativeShare}
          disabled={!shareUrl}
        >
          Compartilhar em apps
        </button>
      )}

      <ul className="shareModule__list">
        {SHARE_PLATFORMS.map((platform) => {
          const href = shareUrl ? platform.buildUrl(shareUrl, title) : '#'
          const isDisabled = !shareUrl

          return (
            <li key={platform.id} className="shareModule__item">
              <a
                className={`shareModule__link shareModule__link--${platform.id}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={isDisabled}
                tabIndex={isDisabled ? -1 : 0}
              >
                <span
                  className={`shareModule__icon shareModule__icon--${platform.id}`}
                  aria-hidden="true"
                >
                  {platform.shortLabel}
                </span>
                <span className="shareModule__label">{platform.label}</span>
              </a>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        className="shareModule__copy"
        onClick={handleCopy}
        disabled={!shareUrl}
      >
        Copiar link
      </button>

      <span
        className={`shareModule__feedback${
          copied ? ' shareModule__feedback--visible' : ''
        }`}
      >
        Link copiado!
      </span>
    </aside>
  )
}
