import './App.css';
import Home from './Component/Home.js';
import About from './Component/About.js';
import Tours from './Component/Tours.js';
import Reviews from './Component/Reviews.js';
import Contact from './Component/Contact.js';
import Layout from './Component/Layout.js';
import Error from './Component/Error.js';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
   <BrowserRouter>
      
      <Routes>

        <Route path='/' element={<Layout />}>
          
          <Route index element={<Home />}/>

          <Route path='about' element={<About />}/>

          <Route path='tours' element={<Tours />}/>

          <Route path='reviews' element={<Reviews />}/>

          <Route path='contact' element={<Contact />}/>

          <Route path='*' element={<Error />}/>

        </Route>

      </Routes>
    
    </BrowserRouter>

    </>
  );
}

export default App;
