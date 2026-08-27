import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';

import { getSaleItems, SaleItem } from '../../services/sales';

const SaleDetail = () => {
    const { id } = useLocalSearchParams<{ id: string }>();

    const { data: items, isLoading, isError } = useQuery({
        queryKey: ['sale-items', id],
        queryFn: () => getSaleItems(id!),
        enabled: !!id,
    });

    const renderItem = ({ item }: { item: SaleItem }) => (
        <View style={styles.itemRow}>
            <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>KES {item.price} × {item.quantity}</Text>
            </View>
            <Text style={styles.itemTotal}>KES {item.lineTotal}</Text>
        </View>
    );

    if (isLoading) return <ActivityIndicator style={{ marginTop: 40 }} color="#ff5a0a" />;
    if (isError) return <Text style={styles.errorText}>Failed to load sale items.</Text>;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sale Details</Text>
            <FlatList
                data={items}
                keyExtractor={(item) => item.$id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
};

export default SaleDetail;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff', paddingTop: 16 },
    title: { fontSize: 18, fontWeight: '700', paddingHorizontal: 16, marginBottom: 12 },
    listContent: { paddingHorizontal: 16, paddingBottom: 20 },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    itemName: { fontSize: 15, fontWeight: '600', color: '#222' },
    itemMeta: { fontSize: 12, color: '#999', marginTop: 2 },
    itemTotal: { fontSize: 15, fontWeight: '700', color: '#ff5a0a' },
    errorText: { textAlign: 'center', marginTop: 40, color: '#dc2626' },
});