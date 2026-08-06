'use client'

import * as React from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export type DataTableColumn<T> = {
  id: string
  header: string
  accessor: (row: T) => React.ReactNode
  sortable?: boolean
  sortValue?: (row: T) => string | number
  className?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  getRowId: (row: T) => string
  searchable?: boolean
  searchPlaceholder?: string
  searchFilter?: (row: T, query: string) => boolean
  pageSize?: number
  emptyMessage?: string
  className?: string
}

type SortState = { columnId: string; direction: 'asc' | 'desc' } | null

export function DataTable<T>({
  data,
  columns,
  getRowId,
  searchable = true,
  searchPlaceholder = 'Search rows…',
  searchFilter,
  pageSize = 10,
  emptyMessage = 'No results.',
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState('')
  const [sort, setSort] = React.useState<SortState>(null)
  const [page, setPage] = React.useState(0)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    if (searchFilter) return data.filter((row) => searchFilter(row, q))
    return data.filter((row) => JSON.stringify(row).toLowerCase().includes(q))
  }, [data, query, searchFilter])

  const sorted = React.useMemo(() => {
    if (!sort) return filtered
    const column = columns.find((col) => col.id === sort.columnId)
    if (!column?.sortValue) return filtered
    const copy = [...filtered]
    copy.sort((a, b) => {
      const av = column.sortValue!(a)
      const bv = column.sortValue!(b)
      if (av < bv) return sort.direction === 'asc' ? -1 : 1
      if (av > bv) return sort.direction === 'asc' ? 1 : -1
      return 0
    })
    return copy
  }, [filtered, sort, columns])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageData = sorted.slice(page * pageSize, page * pageSize + pageSize)

  React.useEffect(() => {
    setPage(0)
  }, [query, sort, pageSize])

  const toggleSort = (columnId: string, sortable?: boolean) => {
    if (!sortable) return
    setSort((prev) => {
      if (prev?.columnId !== columnId) return { columnId, direction: 'asc' }
      if (prev.direction === 'asc') return { columnId, direction: 'desc' }
      return null
    })
  }

  const SortIcon = ({ columnId, sortable }: { columnId: string; sortable?: boolean }) => {
    if (!sortable) return null
    if (sort?.columnId !== columnId) return <ArrowUpDown className="ml-1 h-3.5 w-3.5 opacity-40" />
    return sort.direction === 'asc' ? (
      <ArrowUp className="ml-1 h-3.5 w-3.5" />
    ) : (
      <ArrowDown className="ml-1 h-3.5 w-3.5" />
    )
  }

  return (
    <div className={cn('space-y-4', className)}>
      {searchable && (
        <div className="relative max-w-sm">
          <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="pl-9"
          />
        </div>
      )}

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.id} className={column.className}>
                  <button
                    type="button"
                    className={cn(
                      'inline-flex items-center',
                      column.sortable && 'hover:text-foreground cursor-pointer select-none',
                    )}
                    onClick={() => toggleSort(column.id, column.sortable)}
                  >
                    {column.header}
                    <SortIcon columnId={column.id} sortable={column.sortable} />
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="text-muted-foreground h-24 text-center"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              pageData.map((row) => (
                <TableRow key={getRowId(row)}>
                  {columns.map((column) => (
                    <TableCell key={column.id} className={column.className}>
                      {column.accessor(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {sorted.length > pageSize && (
        <div className="text-muted-foreground flex items-center justify-between text-sm">
          <span>
            Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, sorted.length)} of{' '}
            {sorted.length}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-md border px-2 py-1 disabled:opacity-50"
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-md border px-2 py-1 disabled:opacity-50"
              disabled={page >= totalPages - 1}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
