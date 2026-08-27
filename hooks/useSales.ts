import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { getSales } from '../services/sales';
import { useAuth } from '../context/AuthContext';

export function useSales(from: Date, to: Date) {
    const { user } = useAuth();

    const query = useQuery({
        queryKey: ['sales', user?.$id, from.toISOString(), to.toISOString()],
        queryFn: () => getSales(user!.$id, from, to),
        enabled: !!user,
    });

    useFocusEffect(
        useCallback(() => {
            if (user) query.refetch();
        }, [user, from, to])
    );

    return query;
}