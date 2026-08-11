import './index.css'

import { Header } from './Components/Header'
import { Body } from './Components/Body'
import { SideBar } from './Components/SideBar'
import { Footer } from './Components/Footer'

function App() {
  return (
    <>
      <Header />

      <div className="content">
        <SideBar />
        <Body />
      </div>

      <Footer />
    </>
  )
}

export default App