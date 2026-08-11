import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Header } from './header.jsx'
import { Props1 } from './sayfa2.jsx'
import { information } from './veri.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>


        <Header />



      </div>
      <div>
        {information?.map((data) =>
          <Props1 key={data.id} data={data} />


        )}
      </div>
    </>
  )
}

export default App
