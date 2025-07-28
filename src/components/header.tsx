import Link from 'next/link';
import { Button } from './ui/button';
import { SidebarTrigger } from './ui/sidebar';

export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2 md:hidden">
            <SidebarTrigger />
        </div>
        <div className="hidden md:flex" />
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
