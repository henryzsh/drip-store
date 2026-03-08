import Header from '../components/Header/index'
import Footer from '../components/Footer'

function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}

export default Layout