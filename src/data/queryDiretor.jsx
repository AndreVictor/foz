import React from 'react'

export default function queryDiretor(diretor) {
  return `
    {
        diretora(id:"${diretor}", idType: SLUG) {
            title
            content
            featuredImage {
                node {
                    sourceUrl
                }
            }
            informacoesDiretores {
            cidadeEEstado
            igInstagram
            linkInstagram
            filmografia
            obrasDisponiveis {
                __typename
                ... on Obra {
                slug
                title
                informacoesObras {
                    fichaTecnica
                }
                excerpt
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
