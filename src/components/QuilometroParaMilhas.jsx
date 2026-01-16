import React from 'react'

const QuilometroParaMilhas = ({km}) => {
    let milhas = km / 1.609
  return (
    <div>
        <h2>{km} kilômetros equivale à {milhas} milhas.</h2>
    </div>
  )
}

export default QuilometroParaMilhas