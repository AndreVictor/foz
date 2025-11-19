import React from 'react'
import sobreImg1 from '../assets/imgs/sobre-1.png'
import sobreImg2 from '../assets/imgs/sobre-2.png'
import sobreImg3 from '../assets/imgs/sobre-3.png'
import sobreImg4 from '../assets/imgs/sobre-4.png'

import CardEquipe from '../components/CardEquipe';
import Error from '../components/Error';
import Loading from '../components/Loading';
import { gql, useQuery } from '@apollo/client';
import Logo from '../components/Logo';

export default function Sobre() {
    const GET_TEXTO = gql`
      {
        pages(where: {title: "Sobre"}) {
        nodes {
          content
        }
      }
  			equipeArr {
                nodes {
                    title
                    content
                    informacoesEquipe {
                    funcao
                    }
                    featuredImage {
                    node {
                        sourceUrl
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
            <section className="sobre">
                <div className="sobre__header">
                    <img src={sobreImg1} alt="" className="sobre__img-1" />
                    <img src={sobreImg2} alt="" className="sobre__img-2" />
                    <img src={sobreImg3} alt="" className="sobre__img-3" />
                    <div className="sobre__header-text">
                    <div className="sobre__logo">
                        <Logo />
                    </div>
                    <h2 className="sobre__headline">
                        Circulação audiovisual pan-amazônica
                    </h2>
                    </div>                
                    <div 
                        className="sobre__content-text"
                        dangerouslySetInnerHTML={{__html: data.pages.nodes[0].content}}
                    >
                    </div>
                </div>
                <div className="sobre__equipe">
                    <h2 className="sobre__headline">
                        Equipe
                    </h2>
                    <div className="sobre__equipe-box">
                        {
                            data.equipeArr.nodes.map(({title, content, featuredImage, informacoesEquipe}, index) => {
                                return (
                                    <CardEquipe 
                                        key={index}
                                        title={title}
                                        content={content}
                                        image={featuredImage.node.sourceUrl}
                                        funcao={informacoesEquipe.funcao}
                                    />
                                )
                            })
                        }
                    </div>
                </div>
            </section>
        )
}
}
