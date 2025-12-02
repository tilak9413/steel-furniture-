import React from 'react';
import { Table, Button } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';

export interface Column<T> {
    key: keyof T | string;
    title: string;
    render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
    onRowClick?: (item: T) => void;
    actions?: boolean;
}

const DataTable = <T extends { id: string | number }>({ data, columns, onEdit, onDelete, onRowClick, actions = true }: DataTableProps<T>) => {
    return (
        <div className="table-responsive">
            <Table hover bordered striped className="align-middle">
                <thead className="bg-light">
                    <tr>
                        {columns.map((col, idx) => (
                            <th key={idx} className="py-3">{col.title}</th>
                        ))}
                        {actions && <th className="py-3 text-end">Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.length > 0 ? (
                        data.map((item) => (
                            <tr
                                key={item.id}
                                onClick={() => onRowClick && onRowClick(item)}
                                style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                            >
                                {columns.map((col, idx) => (
                                    <td key={idx}>
                                        {col.render ? col.render(item) : (item[col.key as keyof T] as React.ReactNode)}
                                    </td>
                                ))}
                                {actions && (
                                    <td className="text-end" onClick={(e) => e.stopPropagation()}>
                                        {onEdit && (
                                            <Button variant="outline-primary" size="sm" className="me-2" onClick={() => onEdit(item)}>
                                                <FaEdit />
                                            </Button>
                                        )}
                                        {onDelete && (
                                            <Button variant="outline-danger" size="sm" onClick={() => onDelete(item)}>
                                                <FaTrash />
                                            </Button>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-4 text-muted">
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </div>
    );
};

export default DataTable;
