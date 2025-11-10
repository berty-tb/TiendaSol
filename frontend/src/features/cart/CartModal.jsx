import { useCart } from '../../context/CartContext';
import { useState } from 'react';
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
    Chip,
    Snackbar,
    Alert,
    Collapse
} from '@mui/material';
import { Close, Add, Remove, Delete, ShoppingBag, Store, DeleteSweep } from '@mui/icons-material';
import ConfirmDialog from '../../components/confirmDialog/ConfirmDialog';
import { shouldShowConfirmation, setDontAskAgain } from '../../utils/confirmPreferences';

export default function CartModal({ open, onClose, onCheckout }) {
    const { items, totalPrice, totalQuantity, setQuantity, removeFromCart, clearCart } = useCart();
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
    const [deletingItemId, setDeletingItemId] = useState(null);
    const [confirmDialog, setConfirmDialog] = useState({
        open: false,
        type: null,
        productId: null,
        productTitle: ''
    });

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

    const handleClearCart = () => {
        if (!shouldShowConfirmation('clear')) {
            // Ejecutar directamente sin confirmación
            clearCart();
            setSnackbar({
                open: true,
                message: '🗑Carrito vaciado correctamente',
                severity: 'info'
            });
            return;
        }

        setConfirmDialog({
            open: true,
            type: 'clear',
            productId: null,
            productTitle: ''
        });
    };

    const handleRemoveItem = (productId, itemTitle) => {
        if (!shouldShowConfirmation('delete')) {
            // Ejecutar directamente sin confirmación
            setDeletingItemId(productId);
            setTimeout(() => {
                removeFromCart(productId);
                setDeletingItemId(null);
                setSnackbar({
                    open: true,
                    message: 'Producto eliminado del carrito',
                    severity: 'success'
                });
            }, 300);
            return;
        }

        setConfirmDialog({
            open: true,
            type: 'delete',
            productId,
            productTitle: itemTitle
        });
    };

    const handleConfirmAction = () => {
        if (confirmDialog.type === 'clear') {
            clearCart();
            setSnackbar({
                open: true,
                message: 'Carrito vaciado correctamente',
                severity: 'info'
            });
        } else if (confirmDialog.type === 'delete') {
            setDeletingItemId(confirmDialog.productId);

            setTimeout(() => {
                removeFromCart(confirmDialog.productId);
                setDeletingItemId(null);
                setSnackbar({
                    open: true,
                    message: 'Producto eliminado del carrito',
                    severity: 'success'
                });
            }, 300);
        }
    };

    const handleCloseConfirmDialog = () => {
        setConfirmDialog({ open: false, type: null, productId: null, productTitle: '' });
    };

    const handleCloseSnackbar = () => {
        setSnackbar({ ...snackbar, open: false });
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
                                    borderColor: 'var(--color-accent)'
                                }}>
                                    <Store sx={{ color: 'var(--color-accent)', fontSize: 20 }} />
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', flex: 1 }}>
                                        {sellerName}
                                    </Typography>
                                    <Chip
                                        label={`${sellerItems.length} producto${sellerItems.length !== 1 ? 's' : ''}`}
                                        size="small"
                                        variant="outlined"
                                        sx={{
                                            borderColor: 'rgba(251, 146, 60, 0.4)',
                                            color: 'rgba(249, 115, 22, 0.9)',
                                            backgroundColor: 'rgba(255, 247, 237, 0.5)',
                                            fontWeight: 500,
                                            fontSize: '0.75rem'
                                        }}
                                    />
                                </Box>

                                {/* Lista de productos del vendedor */}
                                <List sx={{ p: 0 }}>
                                    {sellerItems.map((item, index) => (
                                        <Collapse
                                            key={item.productId}
                                            in={deletingItemId !== item.productId}
                                            timeout={300}
                                        >
                                            <Box>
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
                                                                    disabled={item.quantity <= 1}
                                                                    sx={{
                                                                        borderRadius: 0,
                                                                        '&.Mui-disabled': {
                                                                            opacity: 0.3
                                                                        }
                                                                    }}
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
                                                                onClick={() => handleRemoveItem(item.productId, item.title)}
                                                            >
                                                                <Delete fontSize="small" />
                                                            </IconButton>
                                                        </Box>
                                                    </Box>
                                                </ListItem>
                                                {index < sellerItems.length - 1 && <Divider />}
                                            </Box>
                                        </Collapse>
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
                        onClick={handleClearCart}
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

            {/* Snackbar para feedback visual */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>

            {/* Modal de Confirmación */}
            <ConfirmDialog
                open={confirmDialog.open}
                onClose={handleCloseConfirmDialog}
                onConfirm={handleConfirmAction}
                onDontAskAgain={setDontAskAgain}
                title={
                    confirmDialog.type === 'clear'
                        ? '¿Vaciar carrito completo?'
                        : `¿Eliminar "${confirmDialog.productTitle}"?`
                }
                message={
                    confirmDialog.type === 'clear'
                        ? `Se eliminarán ${totalQuantity} producto${totalQuantity !== 1 ? 's' : ''} del carrito.`
                        : 'Este producto será removido de tu carrito de compras.'
                }
                variant={confirmDialog.type}
            />
        </Dialog>
    );
}
