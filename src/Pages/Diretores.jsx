import React from 'react'
import diretoresImg1 from '../assets/imgs/diretores-1.png'
import CardDiretores from '../components/CardDiretores'
import { gql, useQuery } from '@apollo/client';
import Loading from '../components/Loading'
import Error from '../components/Error'

export default function Diretores() {
  const GET_TEXTO = gql`
{
        pages(where: {title: "Diretor_s"}) {
        nodes {
          content
        }
      }
  			diretoraArr {
          nodes {
            slug
            title
            informacoesDiretores {
              cidadeEEstado
            }
            featuredImage {
              node {
                mediaDetails {
                  sizes {
                    sourceUrl
                  }
                }
              }
            }
          }
        }
    }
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
      <section className="diretores">
          <div className="diretores__header">
              <img src={diretoresImg1} alt="" className="diretores__img-1" />
              <img src={diretoresImg1} alt="" className="diretores__img-2" />
              <div className="diretores__header-text">
              <h2 className="diretores__headline">
                diretor_s
              </h2>
              </div>
          </div>
          <div 
            className="diretores__content-text"
            dangerouslySetInnerHTML={{__html: data.pages.nodes[0].content}}
          >    
          </div>
          <div className="diretores__card-box">
          {
                            data.diretoraArr.nodes.map(({title, slug, featuredImage, informacoesDiretores}, index) => {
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
      </section>
    )
  }
}
