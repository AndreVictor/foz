import React, { useMemo } from 'react'
import textosImg1 from '../assets/imgs/textos-1.png'
import CardTextos from '../components/CardTextos'
import { gql, useQuery } from '@apollo/client'
import Loading from '../components/Loading'
import Error from '../components/Error'

const GET_TEXTO = gql`
  {
    pages(where: { title: "Textos" }) {
      nodes {
        tiposDeTexto {
          tiposDeTexto {
            categoria
          }
        }
        content
      }
    }
    textoCategorias {
      nodes {
        name
        slug
      }
    }
    textoArr {
      nodes {
        title
        slug
        excerpt
        informacoesTextos {
          autoria
          fotoAutoria {
            sourceUrl
            altText
          }
        }
        textoCategorias {
          nodes {
            slug
            name
          }
        }
      }
    }
  }
`

function buildCategorySections({ textos = [], categories = [], contentSections = [] }) {
  if (!Array.isArray(textos) || textos.length === 0) {
    return []
  }

  const descriptionBySlug = {}
  const leftovers = []

  contentSections.forEach((section) => {
    const html = section?.categoria
    if (!html) {
      return
    }

    const lower = html.toLowerCase()
    const matched = categories.find((category) =>
      lower.includes(category.name.toLowerCase())
    )

    if (matched && !descriptionBySlug[matched.slug]) {
      descriptionBySlug[matched.slug] = html
    } else {
      leftovers.push(html)
    }
  })

  const unmatchedCategories = categories.filter(
    ({ slug }) => !descriptionBySlug[slug]
  )

  leftovers.forEach((html, index) => {
    const category = unmatchedCategories[index]
    if (category) {
      descriptionBySlug[category.slug] = html
    }
  })

  const grouped = categories.map((category) => {
    const posts =
      textos.filter((texto) =>
        texto?.textoCategorias?.nodes?.some(
          (term) => term.slug === category.slug
        )
      ) || []

    return {
      slug: category.slug,
      name: category.name,
      description: descriptionBySlug[category.slug],
      posts,
    }
  })

  const uncategorized = textos.filter(
    (texto) => !texto?.textoCategorias?.nodes?.length
  )

  if (uncategorized.length) {
    grouped.push({
      slug: 'sem-categoria',
      name: 'Outros',
      description: null,
      posts: uncategorized,
    })
  }

  return grouped.filter((group) => group.posts.length > 0 || group.description)
}

export default function Textos() {
  const { loading, error, data } = useQuery(GET_TEXTO)

  const pageNode = data?.pages?.nodes?.[0]
  const pageContent = pageNode?.content || ''
  const textosArr = data?.textoArr?.nodes || []
  const categories = data?.textoCategorias?.nodes || []
  const contentSections = pageNode?.tiposDeTexto?.tiposDeTexto || []

  const categorySections = useMemo(
    () =>
      buildCategorySections({
        textos: textosArr,
        categories,
        contentSections,
      }),
    [textosArr, categories, contentSections]
  )

  const shouldRenderDefault = categorySections.length === 0

  if (error) {
    return <Error />
  }

  if (loading) {
    return <Loading />
  }

  return (
    <section className="textos">
      <div className="textos__header">
        <img src={textosImg1} alt="" className="textos__img-1" />
        <img src={textosImg1} alt="" className="textos__img-2" />
        <div className="textos__header-text">
          <h2 className="textos__headline">Textos</h2>
        </div>
      </div>

      {shouldRenderDefault ? (
        <>
          <div
            className="textos__content-text"
            dangerouslySetInnerHTML={{ __html: pageContent }}
          />
          <div className="textos__card-box">
            {textosArr.map((texto) => (
              <CardTextos
                key={texto.slug || texto.title}
                title={texto.title}
                author={texto.informacoesTextos?.autoria}
                photo={texto.informacoesTextos?.fotoAutoria}
                excerpt={texto.excerpt}
                slug={texto.slug}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="textos__categories">
          {categorySections.map((category) => (
            <section className="textos__category" key={category.slug}>
              <h3 className="textos__category-title">{category.name}</h3>
              {category.description && (
                <div
                  className="textos__content-text textos__content-text--category"
                  dangerouslySetInnerHTML={{ __html: category.description }}
                />
              )}
                {category.posts.length > 0 && (
                  <div className="textos__card-box textos__card-box--category">
                    {category.posts.map((texto) => (
                      <CardTextos
                        key={texto.slug || texto.title}
                        title={texto.title}
                        author={texto.informacoesTextos?.autoria}
                        photo={texto.informacoesTextos?.fotoAutoria}
                        excerpt={texto.excerpt}
                        slug={texto.slug}
                      />
                    ))}
                  </div>
              )}
            </section>
          ))}
        </div>
      )}
    </section>
  )
}
