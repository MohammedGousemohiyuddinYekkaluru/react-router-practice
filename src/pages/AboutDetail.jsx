import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useParams } from 'react-router-dom'

const AboutDetail = () => {

  const params = useParams()

  return (
    <div>
      <Navbar />
      <h1>{params.aboutid} About page details</h1>
      <Footer />
    </div>
  )
}

export default AboutDetail
