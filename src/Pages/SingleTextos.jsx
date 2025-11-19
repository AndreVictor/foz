import React from 'react'
import { useLocation } from 'react-router-dom'
import { gql, useQuery } from '@apollo/client'
import textosImg1 from '../assets/imgs/textos-1.png'
import Loading from '../components/Loading'
import Error from '../components/Error'
import ShareModule from '../components/ShareModule'

const GET_SINGLE_TEXTO = gql`
  query Texto($slug: ID!) {
    texto(id: $slug, idType: SLUG) {
      title
      informacoesTextos {
        autoria
        miniBioAutoria
        obrasAbordadas
        fotoAutoria {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      content
    }
  }
`

export default function SingleTextos() {
  const { state } = useLocation()
  const slug = state?.slug

  const { loading, error, data } = useQuery(GET_SINGLE_TEXTO, {
    variables: { slug },
    skip: !slug,
  })

  if (!slug || error) {
    return <Error />
  }

  if (loading) {
    return <Loading />
  }

  const texto = data?.texto

  if (!texto) {
    return <Error />
  }

  const { title, informacoesTextos, content } = texto
  const autoria = informacoesTextos?.autoria || ''
  const miniBio = informacoesTextos?.miniBioAutoria || ''
  const obras = informacoesTextos?.obrasAbordadas || ''
  const fotoAutoria = informacoesTextos?.fotoAutoria
  const authorImage = fotoAutoria?.sourceUrl
    ? {
        src: fotoAutoria.sourceUrl,
        alt: fotoAutoria.altText || `Retrato de ${autoria || 'autor_s'}`,
      }
    : null

  return (
    <section className="singleTextos">
      <div className="singleTextos__header">
        <img src={textosImg1} alt="" className="textos__img-2" />
        <div className="singleTextos__header-content">
          <h2 className="singleTextos__title">
            {title}
          </h2>
          {(autoria || miniBio || obras) && (
            <div className="singleTextos__author">
              {authorImage && (
                <div className="singleTextos__author-photo">
                  <img src={authorImage.src} alt={authorImage.alt} loading="lazy" />
                </div>
              )}
              <div className="singleTextos__author-details">
                {autoria && (
                  <h3 className="singleTextos__autoria">
                    {autoria}
                  </h3>
                )}
                {miniBio && (
                  <p className="singleTextos__bio">
                    {miniBio}
                  </p>
                )}
                {obras && (
                  <p className="singleTextos__obras">
                    <strong>Obras abordadas</strong>: {obras}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="singleTextos__body">
        <div
          className="singleTextos__text"
          dangerouslySetInnerHTML={{ __html: content || '' }}
        />
        <div className="singleTextos__share">
          <ShareModule title={title} />
        </div>
      </div>
    </section>
  )
}
