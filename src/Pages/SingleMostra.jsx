import React from 'react'
import singleMostrasImg1 from '../assets/imgs/sobre-1.png'
import singleMostrasImg2 from '../assets/imgs/sobre-2.png'
import Arrow from '../assets/svg/Arrow'
import CardObra from '../components/CardObra'
import CardDiretores from '../components/CardDiretores'
import { gql, useQuery } from '@apollo/client'
import queryMostra from '../data/queryMostra'
import Loading from '../components/Loading'
import Error from '../components/Error'
import { useParams } from 'react-router-dom'

export default function singleMostras() {
  let {mostra} = useParams();

  const GET_TEXTO = gql`
  ${queryMostra(mostra)}
  `;

  const { loading, error, data } = useQuery(GET_TEXTO);

  if (error) {
      return <Error />;
  }

  if (!data && loading) {
      return <Loading />;
  }

  if (data) {
    return (
      <section className="singleMostras">
          <div className="singleMostras__header">
              <img src={singleMostrasImg1} alt="" className="singleMostras__img-1" />
              
              <div className="singleMostras__header-text">
                <h4 className="singleMostras__titulo">
                  MOSTRA
                </h4>
              <h2 className="singleMostras__headline">
                  {data.mostra.title}
              </h2>
              </div>
              <div className="singleMostras__box">
                <div className="singleMostras__btn-box">
                  <a href="#obras" className="singleMostras__btn btn btn--marrom">
                    <p>Ver filmes</p>
                    <Arrow />
                  </a>
                  <a href="#diretores" className="singleMostras__btn btn btn--marrom">
                    <p>Ver diretor_s</p>
                    <Arrow />
                  </a>
                </div>
                <div 
                  className="singleMostras__content-text"
                  dangerouslySetInnerHTML={{__html: data.mostra.content}}
                >
                </div>
              </div>
          </div>
          {
            data.mostra.informacoesMostras.obrasSelecionadas ? (
              <div id="obras" className="singleMostras__obras-box">
              {
                data.mostra.informacoesMostras.obrasSelecionadas.map(({title, slug, excerpt, informacoesObras, featuredImage}, index) => {
                  return (
                    <CardObra 
                          key={index}
                          title={title}
                          fichaTec={informacoesObras.fichaTecnica}
                          slug={slug}
                          excerpt={excerpt}
                          image={featuredImage.node.mediaDetails.sizes[1].sourceUrl}
                    />
                  )
                })
              }
            </div>
            ) : ''
          }
          {
            data.mostra.informacoesMostras.diretoresRelacionades ? (
              <div id="diretores" className="singleMostras__diretores-box">
                {
                  data.mostra.informacoesMostras.diretoresRelacionades.map(({title, slug, informacoesDiretores, featuredImage}, index) => {
                    return (
                      <CardDiretores
                            key={index}
                            slug={slug}
                            title={title}
                            image={featuredImage.node.mediaDetails.sizes[1].sourceUrl}
                            cidade={informacoesDiretores.cidadeEEstado}
                      />
                    )
                  })
                }
              </div>
            ) : ''
          }
      </section>
    )
}
}
