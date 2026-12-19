import Header from '../components/Common/Header'
import Footer from '../components/Common/Footer'
import { Outlet } from 'react-router-dom'

export default function MainLAyout() {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}
