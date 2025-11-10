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
    Chip
} from '@mui/material';
import { Close, Add, Remove, Delete, ShoppingBag, Store, DeleteSweep } from '@mui/icons-material';

export default function CartModal({ open, onClose, onCheckout }) {
    const { items, totalPrice, totalQuantity, setQuantity, removeFromCart, clearCart } = useCart();

    const groupedBySeller = items.reduce((acc, item) => {
        const sellerId = item.sellerId || 'unknown';
        const sellerName = item.sellerName || 'Vendedor Desconocido';

        if (!acc[sellerId]) {
            acc[sellerId] = {
                sellerName,
                items: []
            };
        }

        acc[sellerId].items.push(item);
        return acc;
    }, {});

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
                    <Box>
                        {Object.entries(groupedBySeller).map(([sellerId, { sellerName, items: sellerItems }], groupIndex) => (
                            <Box key={sellerId} sx={{ mb: groupIndex < Object.keys(groupedBySeller).length - 1 ? 3 : 0 }}>
                                {/* Header del Vendedor */}
                                <Box sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    mb: 2,
                                    pb: 1,
                                    borderBottom: '2px solid',
                                    borderColor: 'primary.main'
                                }}>
                                    <Store sx={{ color: 'primary.main' }} />
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', flex: 1 }}>
                                        {sellerName}
                                    </Typography>
                                    <Chip
                                        label={`${sellerItems.length} producto${sellerItems.length !== 1 ? 's' : ''}`}
                                        size="small"
                                        color="primary"
                                        variant="outlined"
                                    />
                                </Box>

                                {/* Lista de productos del vendedor */}
                                <List sx={{ p: 0 }}>
                                    {sellerItems.map((item, index) => (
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
                                            {index < sellerItems.length - 1 && <Divider />}
                                        </Box>
                                    ))}
                                </List>

                                {/* Divider entre vendedores */}
                                {groupIndex < Object.keys(groupedBySeller).length - 1 && (
                                    <Divider sx={{ my: 2, borderStyle: 'dashed' }} />
                                )}
                            </Box>
                        ))}
                    </Box>
                )}
            </DialogContent>

            {items.length > 0 && (
                <DialogActions sx={{
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    p: 3,
                    gap: 2
                }}>
                    {/* Botón Vaciar Carrito */}
                    <Button
                        onClick={clearCart}
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteSweep />}
                        fullWidth
                        sx={{
                            borderStyle: 'dashed',
                            '&:hover': {
                                borderStyle: 'solid',
                                backgroundColor: 'rgba(211, 47, 47, 0.04)'
                            }
                        }}
                    >
                        Vaciar Carrito
                    </Button>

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
