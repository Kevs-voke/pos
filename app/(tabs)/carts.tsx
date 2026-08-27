import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    FlatList,
} from 'react-native';

import {
    useCartStore,
    CartItem,
} from '../../store/cartStore';
import { useCheckout } from '../../hooks/useCheckout';

const CartTab = () => {
    const items = useCartStore((state) => state.items);
    const { mutate: checkout, isPending, error } = useCheckout();

    const updateQuantity = useCartStore(
        (state) => state.updateQuantity
    );

    const removeItem = useCartStore(
        (state) => state.removeItem
    );

    const handleDecrease = (
        productCode: string,
        quantity: number
    ) => {
        if (quantity <= 1) {
            removeItem(productCode);
        } else {
            updateQuantity(productCode, -1);
        }
    };

    const getProductTotal = (item: CartItem) => {
        return item.price * item.quantity;
    };

    const cartTotal = items.reduce(
        (total, item) =>
            total + getProductTotal(item),
        0
    );

    const renderItem = ({
        item,
    }: {
        item: CartItem;
    }) => {
        const productTotal = getProductTotal(item);

        return (
            <View style={styles.itemCard}>

                <View style={styles.productRow}>
                    <View style={styles.productInfo}>
                        <Text
                            style={styles.productName}
                            numberOfLines={1}
                        >
                            {item.name}
                        </Text>

                        <Text style={styles.productCode}>
                            {item.productCode}
                        </Text>
                    </View>
                    <Text style={styles.productTotal}>
                        KES {productTotal}
                    </Text>
                </View>


                <View style={styles.bottomRow}>
                    <Text style={styles.priceText}>
                        KES {item.price} × {item.quantity}
                    </Text>


                    <View style={styles.actions}>
                        <Pressable
                            style={styles.quantityButton}
                            onPress={() =>
                                handleDecrease(
                                    item.productCode,
                                    item.quantity
                                )
                            }
                        >
                            <Text style={styles.buttonText}>
                                −
                            </Text>
                        </Pressable>

                        <Text style={styles.quantity}>
                            {item.quantity}
                        </Text>

                        <Pressable
                            style={styles.quantityButton}
                            onPress={() =>
                                updateQuantity(
                                    item.productCode,
                                    1
                                )
                            }
                        >
                            <Text style={styles.buttonText}>
                                +
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.removeButton}
                            onPress={() =>
                                removeItem(
                                    item.productCode
                                )
                            }
                        >
                            <Text style={styles.removeText}>
                                ×
                            </Text>
                        </Pressable>

                    </View>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>
                        Cart
                    </Text>

                    <Text style={styles.itemCount}>
                        {items.length}{' '}
                        {items.length === 1
                            ? 'item'
                            : 'items'}
                    </Text>
                </View>

                <Text style={styles.cartIcon}>
                    🛒
                </Text>
            </View>

            {items.length > 0 ? (
                <FlatList
                    data={items}
                    keyExtractor={(item) =>
                        item.productCode
                    }
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={
                        styles.listContent
                    }
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>
                        🛒
                    </Text>

                    <Text style={styles.emptyTitle}>
                        Your cart is empty
                    </Text>

                    <Text style={styles.emptyText}>
                        Add products to your cart
                        to get started.
                    </Text>
                </View>
            )}

            {items.length > 0 && (
                <View style={styles.bottomContainer}>

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>
                            Total
                        </Text>

                        <Text style={styles.totalAmount}>
                            KES {cartTotal}
                        </Text>
                    </View>

                    {error ? (
                        <Text style={styles.errorText}>
                            {error instanceof Error
                                ? error.message
                                : 'Checkout failed. Please try again.'}
                        </Text>
                    ) : null}

                    <Pressable
                        style={[
                            styles.checkoutButton,
                            isPending && styles.checkoutButtonDisabled,
                        ]}
                        onPress={() => checkout()}
                        disabled={isPending}
                    >
                        <Text style={styles.checkoutText}>
                            {isPending ? 'PROCESSING...' : 'CHECKOUT'}
                        </Text>
                    </Pressable>

                </View>
            )}
        </View>
    );
};

export default CartTab;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },

    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#222',
    },

    itemCount: {
        marginTop: 2,
        fontSize: 13,
        color: '#999',
    },

    cartIcon: {
        fontSize: 24,
    },

    listContent: {
        padding: 12,
        paddingBottom: 20,
    },


    itemCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 14,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#eee',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.04,
        shadowRadius: 2,

        elevation: 1,
    },

    productRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    productInfo: {
        flex: 1,
        marginRight: 10,
    },

    productName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#222',
    },

    productCode: {
        marginTop: 4,
        fontSize: 11,
        fontWeight: '600',
        color: '#999',
    },

    productTotal: {
        fontSize: 15,
        fontWeight: '700',
        color: '#ff5a0a',
    },

    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
    },

    priceText: {
        fontSize: 13,
        color: '#888',
    },


    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    quantityButton: {
        width: 32,
        height: 32,
        borderRadius: 7,
        backgroundColor: '#f1f1f1',
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonText: {
        fontSize: 19,
        fontWeight: '600',
        color: '#333',
        lineHeight: 20,
    },

    quantity: {
        minWidth: 28,
        textAlign: 'center',
        fontSize: 15,
        fontWeight: '700',
        color: '#ff5a0a',
    },

    removeButton: {
        width: 32,
        height: 32,
        borderRadius: 7,
        backgroundColor: '#ffe7e7',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 2,
    },

    removeText: {
        fontSize: 19,
        fontWeight: '700',
        color: '#e53935',
        lineHeight: 20,
    },

    bottomContainer: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },

    totalRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },

    totalLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },

    totalAmount: {
        fontSize: 21,
        fontWeight: '800',
        color: '#ff5a0a',
    },

    errorText: {
        color: '#dc2626',
        fontSize: 13,
        marginBottom: 10,
        textAlign: 'center',
    },

    checkoutButton: {
        height: 50,
        borderRadius: 10,
        backgroundColor: '#ff5a0a',
        alignItems: 'center',
        justifyContent: 'center',
    },

    checkoutButtonDisabled: {
        opacity: 0.6,
    },

    checkoutText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.5,
    },

    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },

    emptyIcon: {
        fontSize: 45,
        marginBottom: 12,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#444',
    },

    emptyText: {
        marginTop: 6,
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
        lineHeight: 20,
    },
});