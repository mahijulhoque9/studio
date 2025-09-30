import { AppLogo } from '@/components/app-logo';
import { Button } from './ui/button';
import { RefreshCw, Bell, Power } from 'lucide-react';

export function Header() {
  return (
    <header className="flex items-center justify-between p-2 bg-background/80 backdrop-blur-sm sticky top-0 z-40 w-full border-b">
      <div className="flex items-center gap-2">
        <AppLogo className="h-8 w-8" />
        <h1 className="text-lg font-bold text-primary">MY APP NAME</h1>
      </div>
      <div className='flex items-center gap-2'>
        <div className='text-right'>
            <p className='text-xs font-medium text-muted-foreground'>WALLET BAL: <span className='font-bold text-foreground'>₹200</span></p>
            <p className='text-xs font-medium text-muted-foreground'>REFERRAL BAL: <span className='font-bold text-foreground'>₹200</span></p>
        </div>
        <Button variant="ghost" size="icon">
            <RefreshCw className="h-5 w-5" />
        </Button>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon">
          <Bell className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-destructive">
          <Power className="h-6 w-6" />
        </Button>
      </div>
    </header>
  );
}
