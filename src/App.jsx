import './App.css'
import { Button } from 'primereact/button';
import Gestures from './components/Gestures';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Portfolio from './pages/frontend/Portfolio';
import Blog from './pages/frontend/Blog';
function App() {
  return (
    <>
      {/* Routes Admin */}


      {/* Route Frontend */}
      <BrowserRouter>
        <Routes>
          
          <Route path="/" element={ <Portfolio /> } />
          <Route path="/blog" element={ <Blog /> }/>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
