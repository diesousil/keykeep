'use client';

import * as React from 'react';
import FormList from '@/components/forms/form-list';

export default function Page(): React.JSX.Element {
    const columns = [
        { field: 'id', headerName: 'ID' },
        { field: 'nome', headerName: 'Nome' },
        { field: 'email', headerName: 'E-mail' },
    ];

    const rows = [
        {
            id: 1,
            nome: 'Ana Silva',
            email: 'ana@example.com',
        },
        {
            id: 2,
            nome: 'João Santos',
            email: 'joao@example.com',
        },
    ];

    return <FormList columns={columns} rows={rows} />;
}