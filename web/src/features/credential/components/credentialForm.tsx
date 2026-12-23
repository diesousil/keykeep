'use client';

import * as React from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormHelperText from '@mui/material/FormHelperText';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { Credential, CredentialTag, CreateCredentialParams, EditCredentialParams } from '@/features/credential/types/credential';

interface CredentialFormProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: CreateCredentialParams) => Promise<void>;
  onEdit: (data: EditCredentialParams) => Promise<void>;
  initialData?: Credential | null;
  availableTags: CredentialTag[];
  loading: boolean;
  title: string;
}

export function CredentialForm({
  open,
  onClose,
  onCreate,
  onEdit,
  initialData = null,
  availableTags = [],
  loading,
  title,
}: CredentialFormProps): React.JSX.Element {
  const [formData, setFormData] = React.useState<Partial<CreateCredentialParams & EditCredentialParams>>({
    title: '',
    description: '',
    url: '',
    username: '',
    password: '',
    observations: '',
    tags: [],
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    if (open) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          url: initialData.url || '',
          username: initialData.username || '',
          password: '',
          observations: initialData.observations || '',
          tags: initialData.tags?.map(t => t.id) || [],
        });
      } else {
        setFormData({
          title: '',
          description: '',
          url: '',
          username: '',
          password: '',
          observations: '',
          tags: [],
        });
      }
      setErrors({});
    }
  }, [open, initialData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      newErrors.title = 'Título é obrigatório';
    }

    if (initialData === null && !formData.password?.trim()) {
      newErrors.password = 'Senha é obrigatória para novas credenciais';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) return;

    const submitData = { ...formData };
    if (initialData !== null) {
      // For edit, remove password if empty (don't update password unless explicitly changed)
      if (!submitData.password?.trim()) {
        delete submitData.password;
      }
      try {
        await onEdit(submitData as EditCredentialParams);
        onClose();
      } catch (error) {
        console.error('Error editing credential:', error);
      }
    } else {
      try {
        await onCreate(submitData as CreateCredentialParams);
        onClose();
      } catch (error) {
        console.error('Error creating credential:', error);
      }
    }
  };

  const handleChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleTagChange = (tagId: string, checked: boolean) => {
    const currentTags = formData.tags || [];
    if (checked) {
      handleChange('tags', [...currentTags, tagId]);
    } else {
      handleChange('tags', currentTags.filter(id => id !== tagId));
    }
  };

  const handleClose = (event: React.SyntheticEvent, reason: string) => {
    if (reason === 'backdropClick' && loading) {
      return;
    }
    if (reason === 'escapeKeyDown' && loading) {
      return;
    }
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>{title}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ pt: 1 }}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth error={!!errors.title}>
                  <InputLabel>Título *</InputLabel>
                  <OutlinedInput
                    label="Título"
                    name="title"
                    value={formData.title || ''}
                    onChange={(e) => handleChange('title', e.target.value)}
                    error={!!errors.title}
                  />
                  {errors.title && <FormHelperText>{errors.title}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>URL</InputLabel>
                  <OutlinedInput
                    label="URL"
                    name="url"
                    type="url"
                    value={formData.url || ''}
                    onChange={(e) => handleChange('url', e.target.value)}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Usuário/Email</InputLabel>
                  <OutlinedInput
                    label="Usuário/Email"
                    name="username"
                    value={formData.username || ''}
                    onChange={(e) => handleChange('username', e.target.value)}
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth error={!!errors.password}>
                  <InputLabel>{initialData ? 'Nova Senha (deixe em branco para manter a atual)' : 'Senha *'}</InputLabel>
                  <OutlinedInput
                    label={initialData ? 'Nova Senha' : 'Senha'}
                    name="password"
                    type="password"
                    value={formData.password || ''}
                    onChange={(e) => handleChange('password', e.target.value)}
                    error={!!errors.password}
                  />
                  {errors.password && <FormHelperText>{errors.password}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth>
                  <InputLabel>Descrição</InputLabel>
                  <TextField
                    multiline
                    rows={3}
                    label="Descrição"
                    name="description"
                    value={formData.description || ''}
                    onChange={(e) => handleChange('description', e.target.value)}
                    fullWidth
                    variant="outlined"
                  />
                </FormControl>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth>
                  <InputLabel>Observações</InputLabel>
                  <TextField
                    multiline
                    rows={3}
                    label="Observações"
                    name="observations"
                    value={formData.observations || ''}
                    onChange={(e) => handleChange('observations', e.target.value)}
                    fullWidth
                    variant="outlined"
                  />
                </FormControl>
              </Grid>

              {availableTags.length > 0 && (
                <Grid size={{ xs: 12 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Tags
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {availableTags.map((tag) => (
                      <FormControlLabel
                        key={tag.id}
                        control={
                          <Checkbox
                            checked={(formData.tags || []).includes(tag.id)}
                            onChange={(e) => handleTagChange(tag.id, e.target.checked)}
                            value={tag.id}
                          />
                        }
                        label={tag.name}
                        labelPlacement="end"
                      />
                    ))}
                  </Box>
                </Grid>
              )}
            </Grid>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading} variant="outlined">
            Cancelar
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <Box component="span" className="material-symbols-outlined" style={{ animation: 'spin 1s linear infinite' }}>sync</Box> : null}
          >
            {initialData ? 'Atualizar' : 'Criar'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default CredentialForm;