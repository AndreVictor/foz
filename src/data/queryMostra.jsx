import React from 'react'

export default function queryMostra(mostra) {
  return `
    {
  mostra(id:"${mostra}", idType: SLUG) {
    title
    content
    informacoesMostras {
      diretoresRelacionades {
        __typename
        ... on Diretora {
          title
          slug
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
      obrasSelecionadas {
        __typename
        ... on Obra {
          title
          slug
          excerpt
          informacoesObras {
            fichaTecnica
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
  }
}
  `
}
