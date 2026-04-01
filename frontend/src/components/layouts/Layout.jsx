import Header from '@components/header/Header';
import Footer from '@components/ui/Footer';

function Layout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default Layout;