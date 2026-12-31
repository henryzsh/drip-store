import Header from '@components/header/Header';
import PageShell from './PageShell';

function Layout({ children }) {
  return <PageShell header={<Header />}>{children}</PageShell>;
}

export default Layout;
