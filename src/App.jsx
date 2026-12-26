import { Suspense } from 'react';
import RouterComponent from './routes';
import Loader from './components/Loader';
import SocialMediaSidebar from './components/SocialMediaSidebar';
import FloatingContact from './components/FloatingContact';
import { Toaster } from 'react-hot-toast';
import './fontawesome';

function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <RouterComponent />
        <Toaster />
      </Suspense>

      <SocialMediaSidebar />
      <FloatingContact />
    </>
  );
}

export default App;
