import React from 'react'

const Livro = ({titulo,nomeAutor}) => {
  return (
    <div>
        <h1>Lista de livros</h1>
        <h1>{titulo}</h1>
        <p>Autor: {nomeAutor}</p>
        <h1>{titulo}</h1>
        <p>Autor: {nomeAutor}</p>
        <h1>{titulo}</h1>
        <p>Autor: {nomeAutor}</p>
    </div>
  )
}

export default Livro