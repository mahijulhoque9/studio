import { AppLogo } from '@/components/app-logo';
import { ProfileManager } from '@/components/profile-manager';

export function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="flex items-center gap-2">
        <AppLogo className="h-8 w-8" />
        <h1 className="text-xl md:text-2xl font-bold text-primary">BAI Wallet</h1>
      </div>
      <ProfileManager />
    </header>
  );
}
