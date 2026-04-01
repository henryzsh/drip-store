import Logo from '@components/ui/Logo';
import Footer from '@components/ui/Footer';

function AuthLayout({ children }) {
    return (
        <>
            <header className="bg-white shadow-sm py-4">
                <div className="max-w-7xl mx-auto px-4 flex justify-center md:justify-start">
                    <Logo />
                </div>
            </header>
            {children}
            <Footer />
        </>
    );
}

export default AuthLayout;