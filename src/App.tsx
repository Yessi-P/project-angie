
import './index.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Landing/Home';
import Information from './components/Landing/Information';
import Contact from './components/Landing/Contact';


function App() {

  return (
    <>
    < Router>
   
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/information" element={<Information />} />
         <Route path="/contact" element={< Contact />} />
    </Routes>
</Router>
   
    </>
  )
}

export default App
