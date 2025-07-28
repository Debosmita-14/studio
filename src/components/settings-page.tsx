"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useTheme } from "next-themes";
import { Community } from './community';
import { Button } from './ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Users } from 'lucide-react';

export function SettingsPage() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="grid gap-6 pt-4">
            <div className="flex items-center justify-between space-x-2 p-4 border rounded-lg">
                <Label htmlFor="theme-switch" className="flex flex-col space-y-1">
                    <span>Theme</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Select between light and dark mode.
                    </span>
                </Label>
                <Switch
                    id="theme-switch"
                    checked={theme === 'dark'}
                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    aria-label="Toggle theme"
                />
            </div>
             <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                        <Users className="mr-2 h-4 w-4" />
                        Show Community Links
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Community Resources</DialogTitle>
                        <DialogDescription>
                            Connect with other cubers, share tips, and compete!
                        </DialogDescription>
                    </DialogHeader>
                    <Community />
                </DialogContent>
            </Dialog>
        </div>
    );
}
