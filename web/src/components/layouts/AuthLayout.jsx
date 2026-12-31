import Logo from '@components/ui/Logo';
import PageShell from './PageShell';

function AuthLayout({ children }) {
  const header = (
    <header className="bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 flex justify-center md:justify-start">
        <Logo />
      </div>
    </header>
  );

  return <PageShell header={header}>{children}</PageShell>;
}

export default AuthLayout;
