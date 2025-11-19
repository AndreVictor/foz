import React from 'react'
import Arrow from '../assets/svg/Arrow'
import { Link } from 'react-router-dom'

export default function CardTextos({ title, author, excerpt, slug, photo }) {
  const linkState = slug ? { slug } : undefined
  const photoUrl = photo?.sourceUrl
  const photoAlt = photo?.altText || `Retrato de ${author || 'autor_s'}`

  return (
    <Link to={`/textos/${slug}`} state={linkState} className="textos__card">
      <div className="textos__card-content">
        <div className="textos__card-line">&nbsp;</div>
        <h3 className="textos__card-titulo">
          {title}
        </h3>
        {(photoUrl || author) && (
          <div className="textos__card-author">
            {photoUrl && (
              <img
                src={photoUrl}
                alt={photoAlt}
                loading="lazy"
                className="textos__card-author-img"
              />
            )}
            {author && (
              <h4 className="textos__card-info">
                {author}
              </h4>
            )}
          </div>
        )}
        <div
          className="textos__card-text"
          dangerouslySetInnerHTML={{ __html: excerpt || '' }}
        />
        <span className="textos__card-btn btn btn--branco btn--small">
          <p>Veja mais</p>
          <Arrow />
        </span>
      </div>
    </Link>
  )
}
