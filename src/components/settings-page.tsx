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
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>Customize the look and feel of the application.</CardDescription>
                </CardHeader>
                <CardContent>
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
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Community</CardTitle>
                    <CardDescription>Connect with other cubers.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline">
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
                </CardContent>
            </Card>
        </div>
    );
}
