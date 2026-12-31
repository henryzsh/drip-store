import Footer from '@components/ui/Footer';

// segura o rodapé no fim da tela quando a página é curta
function PageShell({ header, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      {header}
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

export default PageShell;
