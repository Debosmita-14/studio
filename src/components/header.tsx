
import Link from 'next/link';
import { Button } from './ui/button';
import { Box, Settings, List, Users, MoreVertical } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
  onSettingsClick: () => void;
  onNotationClick: () => void;
  onCommunityClick: () => void;
}


export function Header({ onSettingsClick, onNotationClick, onCommunityClick }: HeaderProps) {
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
           <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <MoreVertical />
                         <span className="sr-only">More Options</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={onSettingsClick}>
                        <Settings className="mr-2" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onNotationClick}>
                        <List className="mr-2" />
                        <span>Notation Guide</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onCommunityClick}>
                        <Users className="mr-2" />
                        <span>Community</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                     <DropdownMenuItem asChild>
                       <Link href="/login">Sign In</Link>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
