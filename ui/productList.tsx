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
    Product,
    CartItem,
} from '../store/cartStore';

const ProductList = () => {
    const products = useCartStore((state) => state.products);
    const items = useCartStore((state) => state.items);

    const searchQuery = useCartStore(
        (state) => state.searchQuery
    );

    const selectedCategories = useCartStore(
        (state) => state.selectedCategories
    );

    const addToCart = useCartStore(
        (state) => state.addToCart
    );

    const updateQuantity = useCartStore(
        (state) => state.updateQuantity
    );

    const removeItem = useCartStore(
        (state) => state.removeItem
    );

    const getCartItem = (
        productCode: string
    ): CartItem | undefined => {
        return items.find(
            (item) => item.productCode === productCode
        );
    };

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            searchQuery.trim() === '' ||
            product.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            product.productCode
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        return matchesSearch && matchesCategory;
    });

    const handleDecrease = (
        productCode: string,
        currentQty: number
    ) => {
        if (currentQty <= 1) {
            removeItem(productCode);
        } else {
            updateQuantity(productCode, -1);
        }
    };

    const renderItem = ({
        item,
    }: {
        item: Product;
    }) => {
        const cartItem = getCartItem(
            item.productCode
        );

        const isInCart = !!cartItem;
        const quantity = cartItem?.quantity ?? 0;

        return (
            <View
                style={[
                    styles.row,
                    isInCart && styles.rowHighlighted,
                ]}
            >
                <View style={styles.topRow}>

                    <View style={styles.productInfo}>
                        <View style={styles.codeContainer}>
                            <Text style={styles.code}>
                                {item.productCode}
                            </Text>
                        </View>

                        <Text
                            style={styles.name}
                            numberOfLines={1}
                        >
                            {item.name}
                        </Text>
                    </View>

                    <Text style={styles.price}>
                        KES {item.price}
                    </Text>
                </View>

                <View style={styles.bottomRow}>

                    <Text
                        style={styles.category}
                        numberOfLines={1}
                    >
                        {item.category}
                    </Text>

                    {isInCart ? (
                        <View style={styles.actions}>

                            <Pressable
                                style={styles.smallButton}
                                onPress={() =>
                                    handleDecrease(
                                        item.productCode,
                                        quantity
                                    )
                                }
                            >
                                <Text
                                    style={
                                        styles.buttonText
                                    }
                                >
                                    −
                                </Text>
                            </Pressable>

                            <Text
                                style={styles.quantity}
                            >
                                {quantity}
                            </Text>


                            <Pressable
                                style={styles.smallButton}
                                onPress={() =>
                                    updateQuantity(
                                        item.productCode,
                                        1
                                    )
                                }
                            >
                                <Text
                                    style={
                                        styles.buttonText
                                    }
                                >
                                    +
                                </Text>
                            </Pressable>


                            <Pressable
                                style={
                                    styles.removeButton
                                }
                                onPress={() =>
                                    removeItem(
                                        item.productCode
                                    )
                                }
                            >
                                <Text
                                    style={
                                        styles.removeText
                                    }
                                >
                                    ×
                                </Text>
                            </Pressable>

                        </View>
                    ) : (
                        <Pressable
                            style={styles.addButton}
                            onPress={() =>
                                addToCart(item)
                            }
                        >
                            <Text style={styles.addText}>
                                ADD
                            </Text>
                        </Pressable>
                    )}
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    Products
                </Text>

                <Text style={styles.productCount}>
                    {filteredProducts.length} items
                </Text>
            </View>

            <FlatList
                data={filteredProducts}
                keyExtractor={(item) =>
                    item.productCode
                }
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={
                    styles.listContent
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>
                            No products found
                        </Text>

                        <Text style={styles.emptyText}>
                            Try changing your search or
                            category filter.
                        </Text>
                    </View>
                }
            />
        </View>
    );
};

export default ProductList;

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
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },

    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#222',
    },

    productCount: {
        fontSize: 13,
        color: '#999',
    },


    listContent: {
        padding: 12,
        paddingBottom: 30,
    },


    row: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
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

    rowHighlighted: {
        backgroundColor: '#fff7f2',
        borderColor: '#ff5a0a',
    },


    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    productInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },

    codeContainer: {
        backgroundColor: '#f1f1f1',
        borderRadius: 5,
        paddingHorizontal: 7,
        paddingVertical: 4,
        marginRight: 9,
    },

    code: {
        fontSize: 11,
        fontWeight: '700',
        color: '#666',
    },

    name: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#222',
    },

    price: {
        fontSize: 15,
        fontWeight: '700',
        color: '#ff5a0a',
    },



    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    category: {
        flex: 1,
        fontSize: 13,
        color: '#888',
        marginRight: 10,
    },



    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    smallButton: {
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


    addButton: {
        paddingHorizontal: 16,
        height: 32,
        borderRadius: 7,
        backgroundColor: '#ff5a0a',
        alignItems: 'center',
        justifyContent: 'center',
    },

    addText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },



    emptyContainer: {
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
    },

    emptyText: {
        fontSize: 13,
        color: '#999',
        marginTop: 6,
        textAlign: 'center',
    },
});