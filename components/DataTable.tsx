import React from 'react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {cn} from "@/lib/utils";

function DataTable<T>({columns, data, rowKey, tableClassName,
                   headerClassName, headerRowClassName,headerCellClassName,
                   bodyRowClassName, bodyCellClassName,}:DataTableProps<T>) {
    return (
        <Table className={cn('custom-scrollbar', tableClassName)}>
            <TableHeader className={headerClassName}>
                <TableRow className={headerRowClassName}>
                    {columns.map((column,i) => (
                        <TableHead key={i} className={cn(
                            'bg-amber-600', 'text-purple-100', 'py-4',
                            'first:pl-5', 'last:pr-5',
                            headerCellClassName)}>
                            {column.header}
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((row, rowIndex) => (
                    <TableRow key={rowKey(row, rowIndex)}
                              className={cn(bodyRowClassName,
                                  'overflow-hidden rounded-lg border-b border-purple-100/5 ' +
                                  'hover: bg-pink-300/30! relative')}>
                        {columns.map((column,colIndex) => (
                            <TableCell key={colIndex}
                                        className={cn(bodyCellClassName,
                                        'py-4 first:pl-5 last:pr-5',)}>
                                {column.cell(row, rowIndex)}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default DataTable;