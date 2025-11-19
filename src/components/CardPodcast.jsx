import React from 'react'
import { Link } from 'react-router-dom'
import Arrow from '../assets/svg/Arrow'

export default function CardPodcast({ title, summary, slug, image }) {
  const linkState = slug ? { slug } : undefined
  const linkTo = slug ? `/podcast/${slug}` : '/podcast'
  const cover = image?.sourceUrl
  const alt = image?.altText || title || 'Podcast'

  return (
    <Link to={linkTo} state={linkState} className="podcast__card">
      {cover && (
        <div className="podcast__card-cover">
          <img src={cover} alt={alt} loading="lazy" />
        </div>
      )}
      <div className="podcast__card-body">
        <h3 className="podcast__card-title">
          {title}
        </h3>
        {summary && (
          <div
            className="podcast__card-text"
            dangerouslySetInnerHTML={{ __html: summary }}
          />
        )}
        <span className="podcast__card-btn btn btn--amarelo btn--small">
          <p>Ouça o episódio</p>
          <Arrow />
        </span>
      </div>
    </Link>
  )
}
