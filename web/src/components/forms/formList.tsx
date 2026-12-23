import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    IconButton,
    Stack,
    Typography,
    Skeleton,
} from '@mui/material';
import { Fragment } from 'react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

import { useState } from 'react';

interface Column<T> {
    field: keyof T | string;
    headerName: string;
    flex?: number;
    render?: (value: unknown, row: T) => React.ReactNode;
}

interface PaginationProps {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (event: unknown, page: number) => void;
    onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

type CustomButtonRenderer<T = unknown> = (row: T) => React.ReactNode;

export default function FormList<T extends Record<string, unknown>>({
    columns,
    rows,
    onEdit,
    onDelete,
    customButtons,
    getRowId = (row: T) => row.id as string,
    loading = false,
    pagination,
}: {
    columns: Column<T>[];
    rows: T[];
    onEdit?: (row: T) => void;
    onDelete?: (row: T) => void;
    customButtons?: CustomButtonRenderer<T>[];
    getRowId?: (row: T) => string;
    loading?: boolean;
    pagination?: PaginationProps;
}) {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const isServerPagination = !!pagination;

    const currentPage = isServerPagination ? pagination.page : page;
    const currentRowsPerPage = isServerPagination ? pagination.pageSize : rowsPerPage;
    const totalRows = isServerPagination ? pagination.total : rows.length;

    const visibleRows = isServerPagination ? rows : rows.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    const handlePageChange = (event: unknown, newPage: number) => {
        if (isServerPagination && pagination) {
            pagination.onPageChange(event, newPage);
        } else {
            setPage(newPage);
        }
    };

    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newRowsPerPage = Number(event.target.value);
        if (isServerPagination && pagination) {
            pagination.onRowsPerPageChange(event);
        } else {
            setRowsPerPage(newRowsPerPage);
            setPage(0);
        }
    };

    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell key={String(column.field)}>
                                    {column.headerName}
                                </TableCell>
                            ))}

                            <TableCell align="right">
                                Ações
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading && !isServerPagination && (
                            <>
                                {[...Array(5)].map((_, index) => (
                                    <TableRow key={index} hover>
                                        {columns.map(() => (
                                            <TableCell key={index}>
                                                <Skeleton variant="text" width="80%" />
                                            </TableCell>
                                        ))}
                                        <TableCell align="right">
                                            <Stack direction="row" justifyContent="flex-end" spacing={1}>
                                                <Skeleton variant="circular" width={36} height={36} />
                                                <Skeleton variant="circular" width={36} height={36} />
                                            </Stack>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </>
                        )}

                        {!loading && visibleRows.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length + 1}
                                    align="center"
                                >
                                    <Typography color="text.secondary" py={3}>
                                        Nenhum registro encontrado.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}

                        {!loading && visibleRows.map((row) => (
                            <TableRow
                                key={getRowId(row)}
                                hover
                            >
                                {columns.map((column) => (
                                    <TableCell key={String(column.field)}>
                                        {column.render
                                            ? column.render(row[column.field], row)
                                            : String(row[column.field] ?? '')}
                                    </TableCell>
                                ))}

                                <TableCell align="right">
                                    <Stack
                                        direction="row"
                                        justifyContent="flex-end"
                                        spacing={1}
                                    >
                                        {customButtons?.map((render, i) => (
                                            <Fragment key={i}>{render(row)}</Fragment>
                                        ))}

                                        {onEdit && (
                                            <IconButton
                                                aria-label="Editar"
                                                onClick={() => onEdit(row)}
                                                disabled={loading}
                                            >
                                                <EditOutlinedIcon />
                                            </IconButton>
                                        )}

                                        {onDelete && (
                                            <IconButton
                                                aria-label="Excluir"
                                                color="error"
                                                onClick={() => onDelete(row)}
                                                disabled={loading}
                                            >
                                                <DeleteOutlineIcon />
                                            </IconButton>
                                        )}

                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                count={totalRows}
                page={currentPage}
                rowsPerPage={currentRowsPerPage}
                rowsPerPageOptions={[5, 10, 25, 50]}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
                labelRowsPerPage="Linhas por página:"
                labelDisplayedRows={({ from, to, count }) =>
                    `${from}–${to} de ${count}`
                }
            />
        </Paper>
    );
}