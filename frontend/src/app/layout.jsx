import './globals.css';
import Navbar from '../components/Navbar';
import AuthModal from '../components/AuthModal';
import PetDetailModal from '../components/PetDetailModal';
import AdoptionModal from '../components/AdoptionModal';
import CreatePetModal from '../components/CreatePetModal';
import Toast from '../components/Toast';

export const metadata = {
  title: 'DoFo — Pet Adoption & Marketplace',
  description: 'Adopt loving companions or browse ethical pet essentials with DoFo.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between">
        <div>
          <Navbar />
          <main>{children}</main>
        </div>

        {/* Global Modals & Notifications */}
        <AuthModal />
        <PetDetailModal />
        <AdoptionModal />
        <CreatePetModal />
        <Toast />

        {/* Footer */}
        <footer className="mt-20 border-t border-gray-200/80 bg-white py-10 px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-gray-900 text-sm">DoFo.</span>
              <span>© {new Date().getFullYear()} Pet Adoption & Marketplace. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-4 font-medium">
              <a href="http://localhost:5000/api/v1/health" target="_blank" rel="noreferrer" className="hover:text-orange-600 transition-colors">
                API Health Status
              </a>
              <span>•</span>
              <span className="text-gray-400">Node.js Express + MongoDB + Firebase + Next.js</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
