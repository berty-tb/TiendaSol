import {
    Dialog,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    FormControlLabel,
    Checkbox
} from '@mui/material';
import { Warning, Delete, DeleteSweep } from '@mui/icons-material';
import { useState } from 'react';

export default function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title,
    message,
    variant = 'delete',
    onDontAskAgain
}) {
    const [dontAskAgain, setDontAskAgain] = useState(false);

    const handleConfirm = () => {
        if (dontAskAgain && onDontAskAgain) {
            onDontAskAgain(variant);
        }
        onConfirm();
        onClose();
        setDontAskAgain(false); // Reset para próxima vez
    };

    const handleClose = () => {
        setDontAskAgain(false);
        onClose();
    };

    const getIcon = () => {
        switch (variant) {
            case 'clear':
                return <DeleteSweep sx={{ fontSize: 48 }} />;
            case 'delete':
            default:
                return <Delete sx={{ fontSize: 48 }} />;
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 'var(--radius-lg)',
                    border: '2px solid var(--color-danger)',
                }
            }}
        >
            <DialogContent sx={{ textAlign: 'center', pt: 4, pb: 2 }}>
                {/* Icono de advertencia */}
                <Box sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(234, 88, 12, 0.1)',
                    border: '3px solid var(--color-danger)',
                    mb: 3
                }}>
                    <Box sx={{ color: 'var(--color-danger)' }}>
                        {getIcon()}
                    </Box>
                </Box>

                {/* Título */}
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 'bold',
                        mb: 2,
                        color: 'var(--color-text-primary)'
                    }}
                >
                    {title}
                </Typography>

                {/* Mensaje */}
                <Typography
                    variant="body1"
                    sx={{
                        color: 'var(--color-text-secondary)',
                        mb: 1
                    }}
                >
                    {message}
                </Typography>

                {/* Advertencia adicional */}
                <Box sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    justifyContent: 'center',
                    mt: 2,
                    p: 1.5,
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(234, 88, 12, 0.05)',
                    border: '1px dashed var(--color-danger)'
                }}>
                    <Warning sx={{ color: 'var(--color-danger)', fontSize: 20 }} />
                    <Typography
                        variant="body2"
                        sx={{
                            color: 'var(--color-danger)',
                            fontWeight: 600
                        }}
                    >
                        Esta acción no se puede deshacer
                    </Typography>
                </Box>

                {/* Checkbox "No volver a preguntar" */}
                <Box sx={{ mt: 2, textAlign: 'left' }}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={dontAskAgain}
                                onChange={(e) => setDontAskAgain(e.target.checked)}
                                sx={{
                                    color: 'var(--color-text-secondary)',
                                    '&.Mui-checked': {
                                        color: 'var(--color-accent)',
                                    }
                                }}
                            />
                        }
                        label={
                            <Typography variant="body2" sx={{ color: 'var(--color-text-secondary)' }}>
                                No volver a preguntar
                            </Typography>
                        }
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 2, gap: 1.5 }}>
                <Button
                    onClick={handleClose}
                    variant="outlined"
                    fullWidth
                    sx={{
                        borderColor: 'var(--color-border-hover)',
                        color: 'var(--color-text-primary)',
                        '&:hover': {
                            borderColor: 'var(--color-text-secondary)',
                            backgroundColor: 'var(--color-bg-light)'
                        }
                    }}
                >
                    Cancelar
                </Button>
                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    fullWidth
                    sx={{
                        backgroundColor: 'var(--color-danger)',
                        color: 'white',
                        fontWeight: 'bold',
                        '&:hover': {
                            backgroundColor: '#c2410c',
                            transform: 'scale(1.02)',
                            boxShadow: '0 4px 12px rgba(234, 88, 12, 0.3)'
                        },
                        transition: 'all 0.2s ease'
                    }}
                >
                    Sí, eliminar
                </Button>
            </DialogActions>
        </Dialog>
    );
}

