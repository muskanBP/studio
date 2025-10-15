'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit } from 'lucide-react';

const history = [
  {
    date: '2024-05-20',
    recommendation: 'Irrigate',
    amount: '2 hours',
    reason: 'Low soil moisture',
    status: 'Completed',
  },
  {
    date: '2024-05-17',
    recommendation: 'Skip',
    amount: 'N/A',
    reason: 'Rain forecasted',
    status: 'Skipped',
  },
  {
    date: '2024-05-14',
    recommendation: 'Irrigate',
    amount: '1.5 hours',
    reason: 'Low soil moisture',
    status: 'Completed',
  },
  {
    date: '2024-05-11',
    recommendation: 'Irrigate',
    amount: '2 hours',
    reason: 'Crop stress detected',
    status: 'Completed',
  },
];

export function IrrigationHistoryTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Irrigation History</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Recommendation</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history.map((item) => (
              <TableRow key={item.date}>
                <TableCell className="font-medium">{item.date}</TableCell>
                <TableCell>
                  <Badge variant={item.recommendation === 'Irrigate' ? 'default' : 'secondary'}
                    className={item.recommendation === 'Irrigate' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                    {item.recommendation}
                  </Badge>
                </TableCell>
                <TableCell>{item.amount}</TableCell>
                <TableCell>{item.reason}</TableCell>
                <TableCell className="text-right">
                    <Badge variant={item.status === 'Completed' ? 'default' : 'outline'}>{item.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
