import React from 'https://esm.sh/react@19/?dev'
import ReactDOMClient from 'https://esm.sh/react-dom@19/client?dev'
const className = 'greeting'
const name = 'Adithya'
const element = <h1 className={className}>Hello {name}</h1>

const element1 = (
  <div>
    <h1 className='greeting'>hello world</h1>
    <p>welcome to my account</p>
  </div>
)

const root = ReactDOMClient.createRoot(document.getElementById('root'))
root.render(element)
root.render(element1)
