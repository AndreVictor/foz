import React from 'react'
import Arrow from '../assets/svg/Arrow'
import { Link } from 'react-router-dom'

function formatDate(dateString) {
  if (!dateString) return null

  const parsed = new Date(dateString)

  if (Number.isNaN(parsed.getTime())) {
    return dateString
  }

  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed)
}

export default function CardAcoes({ title, date, type, excerpt, image, slug }) {
  const linkState = slug ? { slug } : undefined
  const linkTo = slug ? `/acoes/${slug}` : '/acoes'
  const cover = image?.sourceUrl
  const alt = image?.altText || title || 'Ação'
  const formattedDate = formatDate(date)
  const infoItems = [type, formattedDate].filter(Boolean)

  return (
    <Link to={linkTo} state={linkState} className="acoes__card">
      {cover && (
        <img src={cover} alt={alt} className="acoes__card-img" />
      )}
      <div className="acoes__card-content">
        <h3 className="acoes__card-titulo">
          {title}
        </h3>
        {infoItems.length > 0 && (
          <h4 className="acoes__card-info">
            {infoItems.join(' • ')}
          </h4>
        )}
        <div
          className="acoes__card-text"
          dangerouslySetInnerHTML={{ __html: excerpt || '' }}
        />
        <span className="acoes__card-btn btn btn--branco btn--small">
          <p>Veja mais</p>
          <Arrow />
        </span>
      </div>
    </Link>
  )
}
