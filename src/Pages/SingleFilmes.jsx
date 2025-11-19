import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Arrow from '../assets/svg/Arrow'
import { gql, useQuery } from '@apollo/client';
import Error from '../components/Error';
import Loading from '../components/Loading';

export default function SingleFilmes() {
    let {obra} = useParams();
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1)  // navigate(-1) é o equivalente ao history.goBack()
  }

  const GET_TEXTO = gql`
   {
        obra(id:"${obra}", idType: SLUG) {
            title
            content
            informacoesObras {
            fichaTecnica
            videoEmbed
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
            <section className="singleFilmes">
                <div 
                    className="singleFilmes__iframe-box"
                    dangerouslySetInnerHTML={{__html: data.obra.informacoesObras.videoEmbed}}
                >
                </div>
                <div className="singleFilmes__content-box">
                    <h1 className="singleFilmes__titulo">
                        {data.obra.title}
                    </h1>
                    <h2 className="singleFilmes__tec">
                        {data.obra.informacoesObras.fichaTecnica}
                    </h2>
                    <div 
                        className="singleFilmes__sinopse"
                        dangerouslySetInnerHTML={{__html: data.obra.content}}
                    >    
                    </div>
                </div>
                <a href="#" className="singleFilmes__btn btn btn--marrom btn--small" onClick={handleGoBack}>
                    <Arrow />
                    <p>Voltar</p>
                </a>
            </section>
        )
    }
}