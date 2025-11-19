import React from 'react'
import { gql, useQuery } from '@apollo/client'
import { useLocation, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import Error from '../components/Error'
import ShareModule from '../components/ShareModule'
import podcastImg from '../assets/imgs/textos-1.png'

const GET_SINGLE_PODCAST = gql`
  query Podcast($slug: ID!) {
    podcast(id: $slug, idType: SLUG) {
      title
      content
      informacoesPodcast {
        embedPodcast
      }
    }
  }
`

export default function SinglePodcast() {
  const { state } = useLocation()
  const { podcast: slugParam } = useParams()
  const slug = state?.slug || slugParam

  const { loading, error, data } = useQuery(GET_SINGLE_PODCAST, {
    variables: { slug },
    skip: !slug,
  })

  if (!slug || error) {
    return <Error />
  }

  if (loading) {
    return <Loading />
  }

  const episode = data?.podcast

  if (!episode) {
    return <Error />
  }

  const { title, content, informacoesPodcast } = episode
  const embed = informacoesPodcast?.embedPodcast

  return (
    <section className="singlePodcast">
      <header className="singlePodcast__header">
        <img src={podcastImg} alt="" className="singlePodcast__img" />
        <div className="singlePodcast__header-content">
          <h1 className="singlePodcast__title">
            {title}
          </h1>
          {embed && (
            <div
              className="singlePodcast__embed"
              dangerouslySetInnerHTML={{ __html: embed }}
            />
          )}
        </div>
      </header>
      <div className="singlePodcast__body">
        <div
          className="singlePodcast__content"
          dangerouslySetInnerHTML={{ __html: content || '' }}
        />
        <div className="singlePodcast__share">
          <ShareModule title={title} />
        </div>
      </div>
    </section>
  )
}
