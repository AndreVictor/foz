
import React from 'react'
import mostrasImg1 from '../assets/imgs/mostras-1.png';
import mostrasImg2 from '../assets/imgs/mostras-2.png';
import imgFundo from '../assets/imgs/fundo-1.png'
import CardMostras from '../components/CardMostras'
import { gql, useQuery } from '@apollo/client';
import Error from '../components/Error';
import Loading from '../components/Loading';

export default function Mostras() {
  const GET_TEXTO = gql`
      {
      mostraArr {
        nodes {
          title
          slug
          informacoesMostras {
            dataDeEstreia
            diaDeEstreia
            horarioDeEstreia
            diretoresRelacionades {
              __typename
              ... on Diretora {
                title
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
      <section className="mostras">
          <img src={mostrasImg1} alt="" className="mostras__img-2" />
          <img src={mostrasImg2} alt="" className="mostras__img-1" />
          <div className="mostras__header-text">
              <h2 className="mostras__headline">
                mostras
              </h2>
          </div>
          <div className="mostras__card-box">
            {
              data.mostraArr.nodes.map(({title,slug, informacoesMostras}, index) => {
                return (
                  <CardMostras
                    key={index}
                    slug={slug} 
                    title={title}
                    data={informacoesMostras.dataDeEstreia}
                    dia={informacoesMostras.diaDeEstreia}
                    horario={informacoesMostras.horarioDeEstreia}
                    diretores={informacoesMostras.diretoresRelacionades}
                  />
                )
              })
            }
          </div>
      </section>
    )
  }
}
