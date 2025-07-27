"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Community() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Join the Community</CardTitle>
        <CardDescription>Connect with other cubers, share tips, and compete!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-6 bg-muted/50 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">World Cube Association (WCA)</h3>
            <p className="text-muted-foreground mb-4">The official hub for speedcubing competitions worldwide. Find official events, see your rankings, and explore records.</p>
            <Link href="https://www.worldcubeassociation.org/" target="_blank">
                <Button>Visit WCA Website</Button>
            </Link>
        </div>
        <div className="p-6 bg-muted/50 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">r/Cubers on Reddit</h3>
            <p className="text-muted-foreground mb-4">A large and active community of Rubik's Cube enthusiasts. Ask questions, show off your collection, and discuss the latest in the cubing world.</p>
            <Link href="https://www.reddit.com/r/Cubers/" target="_blank">
                <Button>Join the Subreddit</Button>
            </Link>
        </div>
        <div className="p-6 bg-muted/50 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">SpeedSolving.com Wiki</h3>
            <p className="text-muted-foreground mb-4">An extensive wiki covering everything from beginner's methods to advanced speedsolving techniques, hardware reviews, and more.</p>
            <Link href="https://www.speedsolving.com/wiki/" target="_blank">
                <Button>Explore the Wiki</Button>
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}
