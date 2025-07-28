import { Box, List, Settings } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { NotationGuide } from './notation-guide';
import { SettingsPage } from './settings-page';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';


export function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Box className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary font-headline">
            Cube Master
          </h1>
        </Link>
        <div className="flex items-center gap-2">
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <List />
                        <span className="sr-only">Move Notation</span>
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Move Notation Reference</DialogTitle>
                        <DialogDescription>The language of cubing. Understand the moves to master the algorithms.</DialogDescription>
                    </DialogHeader>
                    <NotationGuide />
                </DialogContent>
            </Dialog>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Settings />
                        <span className="sr-only">Settings</span>
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-xl">
                    <DialogHeader>
                        <DialogTitle>Settings</DialogTitle>
                        <DialogDescription>Customize your experience.</DialogDescription>
                    </DialogHeader>
                    <SettingsPage />
                </DialogContent>
            </Dialog>
          <Button asChild variant="outline">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
