import React, { useMemo, useState, useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { gql, useQuery } from '@apollo/client'
import Loading from '../components/Loading'
import Error from '../components/Error'
import textosImg1 from '../assets/imgs/textos-1.png'

const GET_SINGLE_ACAO = gql`
  query Acao($slug: ID!) {
    acoes(id: $slug, idType: SLUG) {
      title
      content
      featuredImage {
        node {
          sourceUrl
          altText
        }
      }
      informacoesAcoes {
        data
        tipoDeAcao
        parceiros {
          sourceUrl
          altText
        }
        imagens {
          sourceUrl
          altText
        }
      }
    }
  }
`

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

const ArrowIcon = ({ direction = 'right' }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    className={`singleAcoes__gallery-icon singleAcoes__gallery-icon--${direction}`}
  >
    <path
      d="M9.4 18.6 8 17.2l5.2-5.2L8 6.8 9.4 5.4l6.6 6.6-6.6 6.6z"
      fill="currentColor"
    />
  </svg>
)

export default function SingleAcoes() {
  const { state } = useLocation()
  const { acoes: slugParam } = useParams()
  const slug = state?.slug || slugParam

  const { loading, error, data } = useQuery(GET_SINGLE_ACAO, {
    variables: { slug },
    skip: !slug,
  })

  const [currentSlide, setCurrentSlide] = useState(0)

  const acao = data?.acoes
  const informacoesAcoes = acao?.informacoesAcoes ?? {}
  const parceiros = informacoesAcoes?.parceiros
  const imagens = informacoesAcoes?.imagens
  const type = informacoesAcoes?.tipoDeAcao

  const parceirosList = Array.isArray(parceiros)
    ? parceiros
    : parceiros
    ? [parceiros]
    : []

  const gallery = Array.isArray(imagens) ? imagens : []
  const cover = acao?.featuredImage?.node

  const formattedDate = useMemo(
    () => formatDate(informacoesAcoes?.data),
    [informacoesAcoes?.data]
  )

  useEffect(() => {
    if (gallery.length === 0) {
      currentSlide !== 0 && setCurrentSlide(0)
      return
    }

    if (currentSlide >= gallery.length) {
      setCurrentSlide(0)
    }
  }, [gallery.length, currentSlide])

  const trackStyle = useMemo(() => {
    if (!gallery.length) {
      return undefined
    }

    return {
      transform: `translateX(-${currentSlide * 100}%)`,
    }
  }, [gallery.length, currentSlide])

  if (!slug || error) {
    return <Error />
  }

  if (loading) {
    return <Loading />
  }

  if (!acao) {
    return <Error />
  }

  const { title, content } = acao

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="singleAcoes">
      <header className="singleAcoes__hero">
        <div className="singleAcoes__hero-media">
          {cover?.sourceUrl && (
            <img
              src={cover.sourceUrl}
              alt={cover.altText || title}
              className="singleAcoes__hero-img"
            />
          )}
        </div>
        <div className="singleAcoes__hero-info">
          <img src={textosImg1} alt="" className="singleAcoes__img-header" />
          {(type || formattedDate) && (
            <div className="singleAcoes__meta">
              {type && (
                <span className="singleAcoes__type">
                  {type}
                </span>
              )}
            </div>
          )}
          <span className="singleAcoes__divider" aria-hidden="true" />
          <h1 className="singleAcoes__title">
            {title}
          </h1>
          <span className="singleAcoes__divider" aria-hidden="true" />
          {formattedDate && (
            <span className="singleAcoes__date">
              {formattedDate}
            </span>
          )}
          <span className="singleAcoes__divider" aria-hidden="true" />
          {parceirosList.length > 0 && (
            <div className="singleAcoes__partners">
              {parceirosList.map((partner, index) => (
                <img
                key={partner?.sourceUrl || index}
                src={partner?.sourceUrl}
                alt={partner?.altText || 'Parceiro'}
                className="singleAcoes__partner"
                />
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="singleAcoes__content">
        <div
          className="singleAcoes__content-inner"
          dangerouslySetInnerHTML={{ __html: content || '' }}
        />
      </section>

      {gallery.length > 0 && (
        <section className="singleAcoes__gallery">
          {gallery.length > 1 && (
            <button
              type="button"
              className="singleAcoes__gallery-btn singleAcoes__gallery-btn--prev"
              onClick={goToPrev}
              aria-label="Imagem anterior"
            >
              <ArrowIcon direction="left" />
            </button>
          )}
          <div className="singleAcoes__gallery-viewport">
            <div
              className="singleAcoes__gallery-track"
              style={trackStyle}
            >
              {gallery.map((image, index) => (
                <figure
                  className="singleAcoes__gallery-item"
                  key={image?.sourceUrl || index}
                >
                  <img
                    src={image?.sourceUrl}
                    alt={image?.altText || `${title} imagem ${index + 1}`}
                    className="singleAcoes__gallery-img"
                  />
                </figure>
              ))}
            </div>
          </div>
          {gallery.length > 1 && (
            <button
              type="button"
              className="singleAcoes__gallery-btn singleAcoes__gallery-btn--next"
              onClick={goToNext}
              aria-label="Próxima imagem"
            >
              <ArrowIcon direction="right" />
            </button>
          )}
        </section>
      )}
    </section>
  )
}
