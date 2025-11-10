import { useCart } from '../../context/CartContext';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    IconButton,
    Typography,
    Box,
    Divider,
    List,
    ListItem,
    ListItemAvatar,
    Avatar,
    ListItemText
} from '@mui/material';
import { Close, Add, Remove, Delete, ShoppingBag } from '@mui/icons-material';

export default function CartModal({ open, onClose, onCheckout }) {
    const { items, totalPrice, totalQuantity, setQuantity, removeFromCart } = useCart();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 'var(--radius-lg)',
                    maxHeight: '80vh'
                }
            }}
        >
            <DialogTitle sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                pb: 2
            }}>
                <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                    Tu Carrito {totalQuantity > 0 && `(${totalQuantity})`}
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ px: 2 }}>
                {items.length === 0 ? (
                    <Box sx={{
                        textAlign: 'center',
                        py: 6,
                        color: 'text.secondary'
                    }}>
                        <ShoppingBag sx={{ fontSize: 64, mb: 2, opacity: 0.3 }} />
                        <Typography variant="body1">
                            Tu carrito está vacío
                        </Typography>
                    </Box>
                ) : (
                    <List sx={{ p: 0 }}>
                        {items.map((item, index) => (
                            <Box key={item.productId}>
                                <ListItem
                                    sx={{
                                        px: 0,
                                        py: 2,
                                        display: 'flex',
                                        gap: 2
                                    }}
                                >
                                    <ListItemAvatar>
                                        <Avatar
                                            src={item.thumbnail}
                                            alt={item.title}
                                            variant="rounded"
                                            sx={{ width: 80, height: 80 }}
                                        />
                                    </ListItemAvatar>

                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                                            {item.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                            ${item.price.toFixed(2)}
                                        </Typography>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Box sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                border: '1px solid',
                                                borderColor: 'divider',
                                                borderRadius: 1
                                            }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => setQuantity(item.productId, item.quantity - 1)}
                                                    sx={{ borderRadius: 0 }}
                                                >
                                                    <Remove fontSize="small" />
                                                </IconButton>
                                                <Typography sx={{ px: 2, minWidth: 30, textAlign: 'center' }}>
                                                    {item.quantity}
                                                </Typography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => setQuantity(item.productId, item.quantity + 1)}
                                                    sx={{ borderRadius: 0 }}
                                                >
                                                    <Add fontSize="small" />
                                                </IconButton>
                                            </Box>

                                            <Typography variant="body2" sx={{ fontWeight: 'bold', flex: 1 }}>
                                                Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                            </Typography>

                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => removeFromCart(item.productId)}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </ListItem>
                                {index < items.length - 1 && <Divider />}
                            </Box>
                        ))}
                    </List>
                )}
            </DialogContent>

            {items.length > 0 && (
                <DialogActions sx={{
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    p: 3,
                    gap: 2
                }}>
                    <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        mb: 1
                    }}>
                        <Typography variant="h6">Total:</Typography>
                        <Typography variant="h6" sx={{
                            color: 'var(--color-accent)',
                            fontWeight: 'bold'
                        }}>
                            ${totalPrice.toFixed(2)}
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                            onClick={onClose}
                            variant="outlined"
                            fullWidth
                        >
                            Seguir comprando
                        </Button>
                        <Button
                            onClick={onCheckout}
                            variant="contained"
                            fullWidth
                            sx={{
                                background: 'linear-gradient(135deg, var(--color-gradient-start), var(--color-gradient-end))',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, var(--color-gradient-end), var(--color-gradient-start))',
                                }
                            }}
                        >
                            Finalizar compra
                        </Button>
                    </Box>
                </DialogActions>
            )}
        </Dialog>
    );
}
