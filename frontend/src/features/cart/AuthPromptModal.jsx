import { Dialog, DialogContent, DialogActions, Button, Typography, Box } from '@mui/material';
import { ShoppingCart, Login, PersonAdd } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export default function AuthPromptModal({ open, onClose }) {
    const navigate = useNavigate();

    const handleLogin = () => {
        onClose();
        navigate('/login');
    };

    const handleRegister = () => {
        onClose();
        navigate('/register');
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 'var(--radius-lg)',
                    textAlign: 'center',
                    p: 2
                }
            }}
        >
            <DialogContent sx={{ py: 4 }}>
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 3
                }}>
                    <Box sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--color-gradient-start), var(--color-gradient-end))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ShoppingCart sx={{ fontSize: 40, color: 'white' }} />
                    </Box>
                </Box>

                <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Inicia sesión para continuar
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Para agregar productos al carrito y realizar compras, necesitas tener una cuenta.
                </Typography>
            </DialogContent>

            <DialogActions sx={{
                flexDirection: 'column',
                gap: 2,
                px: 3,
                pb: 3
            }}>
                <Button
                    onClick={handleLogin}
                    variant="contained"
                    fullWidth
                    startIcon={<Login />}
                    sx={{
                        background: 'linear-gradient(135deg, var(--color-gradient-start), var(--color-gradient-end))',
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        '&:hover': {
                            background: 'linear-gradient(135deg, var(--color-gradient-end), var(--color-gradient-start))',
                        }
                    }}
                >
                    Iniciar Sesión
                </Button>

                <Button
                    onClick={handleRegister}
                    variant="outlined"
                    fullWidth
                    startIcon={<PersonAdd />}
                    sx={{
                        py: 1.5,
                        fontSize: '1rem',
                        borderWidth: 2,
                        '&:hover': {
                            borderWidth: 2
                        }
                    }}
                >
                    Crear Cuenta Nueva
                </Button>

                <Button
                    onClick={onClose}
                    variant="text"
                    fullWidth
                    sx={{ color: 'text.secondary' }}
                >
                    Cancelar
                </Button>
            </DialogActions>
        </Dialog>
    );
}

