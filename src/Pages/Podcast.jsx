import React from 'react'
import { gql, useQuery } from '@apollo/client'
import podcastImg from '../assets/imgs/podcast-1.png'
import Loading from '../components/Loading'
import Error from '../components/Error'
import CardPodcast from '../components/CardPodcast'

const GET_PODCASTS = gql`
  {
    pages(where: { title: "Podcast" }) {
      nodes {
        content
      }
    }
    podcastArr {
      nodes {
        title
        slug
        excerpt
        content
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`

export default function Podcast() {
  const { loading, error, data } = useQuery(GET_PODCASTS)

  if (error) {
    return <Error />
  }

  if (loading) {
    return <Loading />
  }

  const pageContent = data?.pages?.nodes?.[0]?.content || ''
  const podcasts = data?.podcastArr?.nodes || []

  return (
    <section className="podcast">
      <div className="podcast__header">
        <img src={podcastImg} alt="" className="podcast__img podcast__img--left" />
        <img src={podcastImg} alt="" className="podcast__img podcast__img--right" />
        <div className="podcast__header-text">
          <h2 className="podcast__headline">
            Podcast
          </h2>
        </div>
      </div>
      {pageContent && (
        <div
          className="podcast__content"
          dangerouslySetInnerHTML={{ __html: pageContent }}
        />
      )}
      <div className="podcast__list">
        {podcasts.map((episode) => {
          const cover = episode.featuredImage?.node
          const summary = episode.excerpt || episode.content || ''

          return (
            <CardPodcast
              key={episode.slug || episode.title}
              title={episode.title}
              summary={summary}
              slug={episode.slug}
              image={cover}
            />
          )
        })}
      </div>
    </section>
  )
}
