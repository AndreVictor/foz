import React from 'react'
import imgTeste from '../assets/imgs/home-base.png';
import CardObra from '../components/CardObra';
import { gql, useQuery } from '@apollo/client';
import Error from '../components/Error';
import Loading from '../components/Loading';
import queryDiretor from '../data/queryDiretor';
import { useParams } from 'react-router-dom';

export default function SingleDiretor() {
  let {diretors} = useParams();

  const GET_TEXTO = gql`
  ${queryDiretor(diretors)}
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
        <section className="singleDiretor">
          <div className="singleDiretor__header">
            <img src={data.diretora.featuredImage.node.sourceUrl} alt="" className="singleDiretor__img" />
            <div className="singleDiretor__content">
              <h2 className="singleDiretor__titulo">
                {data.diretora.title}
              </h2>
              <h3 className="singleDiretor__cidade">
                {data.diretora.informacoesDiretores.cidadeEEstado}
              </h3>
              <a href={data.diretora.informacoesDiretores.linkInstagram} className="singleDiretor__ig" target='_blank'>
                {data.diretora.informacoesDiretores.igInstagram}
              </a>
              <div 
                className="singleDiretor__bio"
                dangerouslySetInnerHTML={{__html: data.diretora.content}}
              >
              </div>
            </div>
          </div>
          <div className="singleDiretor__obras">
            <h2 className="singleDiretor__obras-title">
              Obras Disponíveis
            </h2>
            <div className="singleDiretor__obras-box">
              {
                data.diretora.informacoesDiretores.obrasDisponiveis? (
                  data.diretora.informacoesDiretores.obrasDisponiveis.map(({slug, title, informacoesObras, excerpt, featuredImage}, index) => {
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
                ) : ''
              }
            </div>
          </div>
          {
              data.diretora.informacoesDiretores.filmografia ? (
                <div className="singleDiretor__filmografia">
                  <h2 className="singleDiretor__filmografia-title">
                      Filmografia
                  </h2>
                  <div className="singleDiretor__filmografia-content">
                    {data.diretora.informacoesDiretores.filmografia}
                  </div>
                </div>
              ) : ''
          }
        </section>
      )
  }
}
