import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    FlatList,
    ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';

import { useSales } from '../../hooks/useSales';
import { getTodayRange, getThisWeekRange, getThisMonthRange } from '../../lib/dateRanges';
import { Sale } from '../../services/sales';

type Preset = 'today' | 'week' | 'month';

const SalesTab = () => {
    const [preset, setPreset] = useState<Preset>('today');
    const [range, setRange] = useState(getTodayRange());

    const selectPreset = (p: Preset) => {
        setPreset(p);
        if (p === 'today') setRange(getTodayRange());
        if (p === 'week') setRange(getThisWeekRange());
        if (p === 'month') setRange(getThisMonthRange());
    };

    const { data: sales, isLoading, isError, refetch, isRefetching } = useSales(range.from, range.to);

    const periodTotal = (sales ?? []).reduce((sum, sale) => sum + sale.totalAmount, 0);

    const renderItem = ({ item }: { item: Sale }) => {
        const time = new Date(item.$createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });

        return (
            <Pressable
                style={styles.saleCard}
                onPress={() => router.push(`/sale/${item.$id}`)}
            >
                <View style={styles.saleRow}>
                    <View>
                        <Text style={styles.saleTime}>{time}</Text>
                        <Text style={styles.saleMeta}>
                            {item.itemCount} {item.itemCount === 1 ? 'item' : 'items'}
                        </Text>
                    </View>
                    <Text style={styles.saleTotal}>KES {item.totalAmount}</Text>
                </View>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Sales</Text>
            </View>

            <View style={styles.filterRow}>
                {(['today', 'week', 'month'] as Preset[]).map((p) => (
                    <Pressable
                        key={p}
                        style={[styles.filterButton, preset === p && styles.filterButtonActive]}
                        onPress={() => selectPreset(p)}
                    >
                        <Text style={[styles.filterText, preset === p && styles.filterTextActive]}>
                            {p === 'today' ? 'Today' : p === 'week' ? 'This Week' : 'This Month'}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total</Text>
                <Text style={styles.summaryAmount}>KES {periodTotal}</Text>
            </View>

            {isLoading ? (
                <ActivityIndicator style={{ marginTop: 40 }} color="#ff5a0a" />
            ) : isError ? (
                <Text style={styles.errorText}>Failed to load sales.</Text>
            ) : sales && sales.length > 0 ? (
                <FlatList
                    data={sales}
                    keyExtractor={(item) => item.$id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    refreshing={isRefetching}
                    onRefresh={refetch}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No sales in this range.</Text>
                </View>
            )}
        </View>
    );
};

export default SalesTab;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f8f8' },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: { fontSize: 20, fontWeight: '700', color: '#222' },
    filterRow: {
        flexDirection: 'row',
        gap: 8,
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    filterButton: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    filterButtonActive: {
        backgroundColor: '#ff5a0a',
        borderColor: '#ff5a0a',
    },
    filterText: { fontSize: 13, fontWeight: '600', color: '#666' },
    filterTextActive: { color: '#fff' },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    summaryLabel: { fontSize: 15, color: '#666', fontWeight: '600' },
    summaryAmount: { fontSize: 18, color: '#ff5a0a', fontWeight: '800' },
    listContent: { paddingHorizontal: 12, paddingBottom: 20 },
    saleCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#eee',
    },
    saleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    saleTime: { fontSize: 15, fontWeight: '700', color: '#222' },
    saleMeta: { fontSize: 12, color: '#999', marginTop: 2 },
    saleTotal: { fontSize: 16, fontWeight: '800', color: '#ff5a0a' },
    errorText: { textAlign: 'center', marginTop: 40, color: '#dc2626' },
    emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    emptyText: { color: '#999', fontSize: 14 },
});