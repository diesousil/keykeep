'use client';

import * as React from 'react';
import FormList from '@/components/forms/formList';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import { credentialApi } from '@/features/credential/api/credentialApi';
import { tagApi } from '@/features/credential/api/tagApi';
import { Credential, CredentialTag, CredentialsResponse, CreateCredentialParams, EditCredentialParams } from '@/features/credential/types/credential';
import { CredentialForm } from './credentialForm';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import TextField from '@mui/material/TextField';

interface CredentialRow extends Record<string, unknown> {
    id: string;
    title: string;
    description: string | null;
    url: string | null;
    username: string | null;
    observations: string | null;
    tags?: CredentialTag[];
    [key: string]: unknown;
}

const toCredentialRow = (credential: Credential): CredentialRow => ({
    id: credential.id,
    title: credential.title,
    description: credential.description,
    url: credential.url,
    username: credential.username,
    observations: credential.observations,
    tags: credential.tags,
});

export default function CredentialFormList(): React.JSX.Element {
    const [rows, setRows] = React.useState<CredentialRow[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);
    const [searchTerm, setSearchTerm] = React.useState<string>('');
    const [pagination, setPagination] = React.useState({ page: 0, pageSize: 10, total: 0 });
    const [dialogOpen, setDialogOpen] = React.useState<boolean>(false);
    const [editingCredential, setEditingCredential] = React.useState<CredentialRow | null>(null);
    const [availableTags, setAvailableTags] = React.useState<CredentialTag[]>([]);
    const [formLoading, setFormLoading] = React.useState<boolean>(false);
    const [formMode, setFormMode] = React.useState<'create' | 'edit'>('create');

    const fetchCredentials = React.useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const params: Record<string, string | number> = {
                page: pagination.page + 1,
                page_size: pagination.pageSize,
            };

            if (searchTerm) {
                const response = await credentialApi.search(searchTerm, params);
                if (response.ok && response.data) {
                    setRows((response.data.data || []).map(toCredentialRow));
                    if (response.data.meta) {
                        setPagination(prev => ({ ...prev, total: response.data.meta!.total }));
                    }
                } else {
                    setError('Erro ao buscar credenciais');
                    setRows([]);
                }
            } else {
                const response = await credentialApi.list(params);
                if (response.ok && response.data) {
                    setRows((response.data.data || []).map(toCredentialRow));
                    if (response.data.meta) {
                        setPagination(prev => ({ ...prev, total: response.data.meta!.total }));
                    }
                } else {
                    setError('Erro ao buscar credenciais');
                    setRows([]);
                }
            }
        } catch (err) {
            console.error('Error fetching credentials:', err);
            setError('Erro ao carregar credenciais');
            setRows([]);
        } finally {
            setLoading(false);
        }
    }, [pagination.page, pagination.pageSize, searchTerm]);

    const fetchTags = React.useCallback(async () => {
        try {
            const response = await tagApi.list({ page_size: 100 });
            if (response.ok && response.data) {
                setAvailableTags(response.data.data || []);
            }
        } catch (err) {
            console.error('Error fetching tags:', err);
        }
    }, []);

    React.useEffect(() => {
        fetchCredentials();
        fetchTags();
    }, [fetchCredentials, fetchTags]);

    const handleCreate = async (data: CreateCredentialParams) => {
        setFormLoading(true);
        try {
            const response = await credentialApi.create(data);
            if (response.ok) {
                fetchCredentials();
            } else {
                throw new Error('Erro ao criar credencial');
            }
        } catch (err) {
            console.error('Error creating credential:', err);
            throw err;
        } finally {
            setFormLoading(false);
        }
    };

    const handleEdit = async (data: EditCredentialParams) => {
        if (!editingCredential) return;
        setFormLoading(true);
        try {
            const response = await credentialApi.edit(editingCredential.id, data);
            if (response.ok) {
                fetchCredentials();
            } else {
                throw new Error('Erro ao atualizar credencial');
            }
        } catch (err) {
            console.error('Error editing credential:', err);
            throw err;
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async (credential: CredentialRow) => {
        if (!window.confirm(`Tem certeza que deseja excluir "${credential.title}"?`)) {
            return;
        }
        try {
            const response = await credentialApi.remove(credential.id);
            if (response.ok) {
                fetchCredentials();
            } else {
                throw new Error('Erro ao excluir credencial');
            }
        } catch (err) {
            console.error('Error deleting credential:', err);
            alert('Erro ao excluir credencial');
        }
    };

    const handleSearch = (event: React.FormEvent) => {
        event.preventDefault();
        setPagination(prev => ({ ...prev, page: 0 }));
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const handlePageChange = (_: unknown, newPage: number) => {
        setPagination(prev => ({ ...prev, page: newPage }));
    };

    const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPagination(prev => ({ ...prev, pageSize: Number(event.target.value), page: 0 }));
    };

    const openCreateDialog = () => {
        setEditingCredential(null);
        setFormMode('create');
        setDialogOpen(true);
        fetchTags();
    };

    const openEditDialog = (credential: CredentialRow) => {
        setEditingCredential(credential);
        setFormMode('edit');
        setDialogOpen(true);
        fetchTags();
    };

    const closeDialog = () => {
        setDialogOpen(false);
        setEditingCredential(null);
    };

    const columns = [
        { field: 'title', headerName: 'Título', flex: 1 },
        { field: 'username', headerName: 'Usuário/Email', flex: 1 },
        { field: 'url', headerName: 'URL', flex: 1 },
        {
            field: 'tags',
            headerName: 'Tags',
            flex: 1,
            render: (_value: unknown, row: CredentialRow) => {
                const tags = row.tags;
                if (!tags || tags.length === 0) return '-';
                return tags.map(t => t.name).join(', ');
            }
        },
    ];

    return (
        <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                <Typography variant="h5" component="h1">Credenciais</Typography>
                <Button variant="contained" startIcon={<AddIcon />} onClick={openCreateDialog} disabled={loading}>
                    Nova Credencial
                </Button>
            </Stack>

            <Box component="form" onSubmit={handleSearch} sx={{ mb: 3 }}>
                <TextField
                    placeholder="Buscar credenciais..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    size="small"
                    variant="outlined"
                    InputProps={{
                        startAdornment: <SearchIcon sx={{ mr: 1 }} />,
                    }}
                    sx={{ minWidth: 300 }}
                />
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            <FormList<CredentialRow>
                columns={columns}
                rows={rows}
                onEdit={openEditDialog}
                onDelete={handleDelete}
                loading={loading}
                pagination={{
                    page: pagination.page,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    onPageChange: handlePageChange,
                    onRowsPerPageChange: handleRowsPerPageChange,
                }}
            />

            <CredentialForm
                open={dialogOpen}
                onClose={closeDialog}
                onCreate={handleCreate}
                onEdit={handleEdit}
                initialData={editingCredential}
                availableTags={availableTags}
                loading={formLoading}
                title={formMode === 'create' ? 'Nova Credencial' : 'Editar Credencial'}
            />
        </Box>
    );
}