// import './App.css'

// import Multiplication from './Components/Multiplication'
// import Division from './Components/Division'
// import { Addition } from './Components/Addition'
// import { Subtraction } from './Components/Subtraction'
// import Button from './Components/Button'
// import OnChange from './Components/onChange'
// import {Home } from './Components/Pages/Home'
// import {Contact } from './Components/Pages/Contact'
// import {Footer } from './Components/Pages/Footer'


// function App() {

//   return (

    

    

//     <>
//       <Addition number1={10} number2={20} />

//       <Subtraction number1={20} number2={10} />

//       <Multiplication />

//       <Division />

//       <Button />

//       <OnChange />

      
//     </>
//   )
// }

// export default App






import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./Components/Pages/Home";
import  { About } from "./Components/Pages/About";
import { Contact } from "./Components/Pages/Contact";
import { Footer }  from "./Components/Pages/Footer";

function App(){
  return (

    <BrowserRouter>

    <Router>
      <Route path="/" element={ <Home />} />
      <Route path="/about" element={<About />} />
       <Route path="/Contact" element={<Contact />} />
       <Route path="/Footer" element={<Footer />} />


    </Router>
    
    </BrowserRouter>
  )
}