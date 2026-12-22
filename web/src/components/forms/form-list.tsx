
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
} from '@mui/material';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

import { useState } from 'react';

export default function FormList({
    columns,
    rows,
    onEdit,
    onDelete,
    getRowId = (row) => row.id,
}) {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const visibleRows = rows.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );

    return (
        <Paper variant="outlined">
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            {columns.map((column) => (
                                <TableCell key={column.field}>
                                    {column.headerName}
                                </TableCell>
                            ))}

                            <TableCell align="right">
                                Ações
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {visibleRows.map((row) => (
                            <TableRow
                                key={getRowId(row)}
                                hover
                            >
                                {columns.map((column) => (
                                    <TableCell key={column.field}>
                                        {column.render
                                            ? column.render(row[column.field], row)
                                            : row[column.field]}
                                    </TableCell>
                                ))}

                                <TableCell align="right">
                                    <Stack
                                        direction="row"
                                        justifyContent="flex-end"
                                    >
                                        <IconButton
                                            aria-label="Editar"
                                            onClick={() => onEdit?.(row)}
                                        >
                                            <EditOutlinedIcon />
                                        </IconButton>

                                        <IconButton
                                            aria-label="Excluir"
                                            color="error"
                                            onClick={() => onDelete?.(row)}
                                        >
                                            <DeleteOutlineIcon />
                                        </IconButton>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}

                        {visibleRows.length === 0 && (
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
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                count={rows.length}
                page={page}
                rowsPerPage={rowsPerPage}
                rowsPerPageOptions={[5, 10, 25, 50]}
                onPageChange={(_, newPage) => setPage(newPage)}
                onRowsPerPageChange={(event) => {
                    setRowsPerPage(Number(event.target.value));
                    setPage(0);
                }}
                labelRowsPerPage="Linhas por página:"
                labelDisplayedRows={({ from, to, count }) =>
                    `${from}–${to} de ${count}`
                }
            />
        </Paper>
    );
}
