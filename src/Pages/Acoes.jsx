import React from 'react'
import acoesImg1 from '../assets/imgs/acoes-1.png';
import acoesImg2 from '../assets/imgs/acoes-2.png';
import CardAcoes from '../components/CardAcoes'
import { gql, useQuery } from '@apollo/client';
import Error from '../components/Error';
import Loading from '../components/Loading';

const GET_ACOES = gql`
  {
    acaoArr {
      nodes {
        title
        slug
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        informacoesAcoes {
          data
          tipoDeAcao
        }
      }
    }
  }
`

export default function Acoes() {
  const { loading, error, data } = useQuery(GET_ACOES);

  if (error) {
    return <Error />;
  }

  if (loading) {
    return <Loading />;
  }

  const acoes = data?.acaoArr?.nodes || []

  return (
    <section className="acoes">
      <img src={acoesImg1} alt="" className="acoes__img-2" />
      <img src={acoesImg2} alt="" className="acoes__img-1" />
      <div className="acoes__header-text">
        <h2 className="acoes__headline">
          Ações
        </h2>
      </div>
      <div className="acoes__card-box">
        {acoes.map((acao) => (
          <CardAcoes
            key={acao.slug || acao.title}
            title={acao.title}
            date={acao.informacoesAcoes?.data}
            type={acao.informacoesAcoes?.tipoDeAcao}
            excerpt={acao.excerpt}
            image={acao.featuredImage?.node}
            slug={acao.slug}
          />
        ))}
      </div>
    </section>
  )
}
