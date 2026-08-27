import { useMutation } from '@tanstack/react-query';
import { checkoutSale } from '../services/sales';
import { useCartStore } from '../store/cartStore';
import { useAuth } from '../context/AuthContext';

export function useCheckout() {
    const items = useCartStore((state) => state.items);
    const { user } = useAuth();

    return useMutation({
        mutationFn: () => {
            if (!user) throw new Error('Not authenticated');
            return checkoutSale(items, user.$id);
        },
        onSuccess: () => {
            useCartStore.setState({ items: [] });
        },
    });
}