"use client";

import * as React from "react";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";

interface PasswordViewFormProps {
	open: boolean;
	onClose: () => void;
	password: string;
	title: string;
}

export function PasswordViewForm({ open, onClose, password, title }: PasswordViewFormProps): React.JSX.Element {
	const handleClose = (event: React.SyntheticEvent, reason: string) => {
		onClose();
	};

	return (
		<Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
			<DialogTitle>Visualizar senha</DialogTitle>
			<form>
				<DialogContent dividers>
					<Stack spacing={3} sx={{ pt: 1 }}>
						<Grid size={{ xs: 12 }}>
							<TextField fullWidth label="Senha:" value={password} InputProps={{ readOnly: true }} />
						</Grid>
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button onClick={onClose} variant="outlined">
						Fechar
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
}

export default PasswordViewForm;
