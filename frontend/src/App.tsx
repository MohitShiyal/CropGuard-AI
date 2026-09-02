import { LanguageProvider } from './context/LanguageContext';
import { LandingPage } from './components-v0/cropguard/web/landing-page';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen w-full bg-background text-foreground selection:bg-primary/25">
        <LandingPage />
      </div>
    </LanguageProvider>
  );
}
