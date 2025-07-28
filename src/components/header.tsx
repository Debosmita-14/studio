import { Cube } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Cube className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary font-headline">
            Cube Master
          </h1>
        </Link>
        <Button asChild variant="outline">
          <Link href="/login">Sign In</Link>
        </Button>
      </div>
    </header>
  );
}
