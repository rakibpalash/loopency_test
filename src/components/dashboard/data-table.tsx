import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Column {
  key: string
  header: string
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode
}

interface DataTableProps {
  title: string
  columns: Column[]
  data: Record<string, unknown>[]
  statusColumn?: string
}

const statusColors: Record<string, string> = {
  "closed won": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "won": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "negotiation": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "proposal": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "needs analysis": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "qualification": "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  "draft": "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  "sent": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "accepted": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "rejected": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  "pending": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "active": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "expired": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export function DataTable({ title, columns, data, statusColumn }: DataTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col.key}>{col.header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row, idx) => (
              <TableRow key={idx}>
                {columns.map((col) => (
                  <TableCell key={col.key}>
                    {col.render
                      ? col.render(row[col.key], row)
                      : col.key === statusColumn
                      ? (
                        <Badge
                          className={cn(
                            "capitalize",
                            statusColors[String(row[col.key]).toLowerCase()]
                          )}
                        >
                          {String(row[col.key])}
                        </Badge>
                      )
                      : col.key === "value"
                      ? `$${Number(row[col.key]).toLocaleString()}`
                      : String(row[col.key])}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
