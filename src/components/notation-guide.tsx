import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const notations = [
  { notation: "R", description: "Turn the right face clockwise." },
  { notation: "R'", description: "Turn the right face counter-clockwise." },
  { notation: "R2", description: "Turn the right face twice (180 degrees)." },
  { notation: "L", description: "Turn the left face clockwise." },
  { notation: "L'", description: "Turn the left face counter-clockwise." },
  { notation: "U", description: "Turn the up face clockwise." },
  { notation: "U'", description: "Turn the up face counter-clockwise." },
  { notation: "D", description: "Turn the down face clockwise." },
  { notation: "D'", description: "Turn the down face counter-clockwise." },
  { notation: "F", description: "Turn the front face clockwise." },
  { notation: "F'", description: "Turn the front face counter-clockwise." },
  { notation: "B", description: "Turn the back face clockwise." },
  { notation: "B'", description: "Turn the back face counter-clockwise." },
  { notation: "M", description: "Turn the middle slice (between R and L) in the same direction as L." },
  { notation: "E", description: "Turn the equatorial slice (between U and D) in the same direction as D." },
  { notation: "S", description: "Turn the standing slice (between F and B) in the same direction as F." },
  { notation: "x", description: "Rotate the entire cube on the X axis (same as an R move)." },
  { notation: "y", description: "Rotate the entire cube on the Y axis (same as a U move)." },
  { notation: "z", description: "Rotate the entire cube on the Z axis (same as an F move)." },
  { notation: "r or Rw", description: "Turn the right two layers clockwise." },
  { notation: "l or Lw", description: "Turn the left two layers clockwise." },
];

export function NotationGuide() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Move Notation Reference</CardTitle>
        <CardDescription>The language of cubing. Understand the moves to master the algorithms.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Notation</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notations.map((item) => (
                <TableRow key={item.notation}>
                  <TableCell className="font-mono font-bold text-lg text-primary">{item.notation}</TableCell>
                  <TableCell>{item.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
