import Footer from '../components/modules/footer';
import Header from '../components/modules/header';

type MainLayoutProps = {
  children: React.ReactNode;
  className?: string;
};

const MainLayout = ({ children, className = '' }: MainLayoutProps) => {
  return (
    <>
      <Header />
      <main className={`max-w-[96rem] m-[0_auto] min-h-[calc(100vh-19.2rem)] ${className}`}>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
