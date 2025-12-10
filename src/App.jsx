import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Products from './pages/Products'
import Mens from './pages/Mens'
import Womens from './pages/Womens'
import Kids from './pages/Kids'
import AboutDetail from './pages/AboutDetail'
import Navbar2 from './components/Navbar2'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/about/:aboutid' element={<AboutDetail />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/products' element={<Products />}>
            <Route path='mens' element={<Mens />} />
            <Route path='womens' element={<Womens />} />
            <Route path='kids' element={<Kids />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
      {/* <Navbar2 /> */}
    </div>
  )
}

export default App
