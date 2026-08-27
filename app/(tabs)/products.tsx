import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore } from '../../store/cartStore';
import ProductsList from '../../ui/productList';

const categories = [
    'Drinks',
    'Food',
    'Snacks',
    'Electronics',
    'Household',
];

const Products = () => {
    const insets = useSafeAreaInsets();
    const [open, setOpen] = useState(false);

    const searchQuery = useCartStore((state) => state.searchQuery);
    const setSearchQuery = useCartStore((state) => state.setSearchQuery);
    const selectedCategories = useCartStore((state) => state.selectedCategories);
    const toggleCategory = useCartStore((state) => state.toggleCategory);
    const setSelectedCategories = useCartStore((state) => state.setSelectedCategories);
    const items = useCartStore((state) => state.items);

    const total = items.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
    );

    const selectAll = () => {
        setSelectedCategories([...categories]);
    };

    const clearAll = () => {
        setSelectedCategories([]);
    };

    return (
        <View style={styles.container}>
            <View
                style={{
                    paddingTop: insets.top,
                    paddingHorizontal: 16,
                    marginTop: 2,
                }}
            >
                <TextInput
                    placeholder="Search Item"
                    placeholderTextColor="#8b8f98"
                    style={styles.searchInput}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />

                <Pressable
                    style={styles.dropdown}
                    onPress={() => setOpen(true)}
                >
                    <Text numberOfLines={1} style={styles.dropdownText}>
                        {selectedCategories.length > 0
                            ? selectedCategories.join(', ')
                            : 'Select categories'}
                    </Text>
                    <Text>▼</Text>
                </Pressable>
            </View>

            <ProductsList />

            <View style={styles.totalContainer}>
                <Text style={styles.totalText}>
                    Total: KES {total}
                </Text>
            </View>


            <Modal
                visible={open}
                transparent
                animationType="fade"
                onRequestClose={() => setOpen(false)}
            >
                <Pressable
                    style={styles.overlay}
                    onPress={() => setOpen(false)}
                >

                    <Pressable style={styles.menu} onPress={(e) => e.stopPropagation()}>
                        <View style={styles.menuHeader}>
                            <Pressable onPress={selectAll} style={styles.headerBtn}>
                                <Text style={styles.headerBtnText}>Select all</Text>
                            </Pressable>
                            <Pressable onPress={clearAll} style={styles.headerBtn}>
                                <Text style={styles.headerBtnText}>Clear</Text>
                            </Pressable>
                        </View>

                        {categories.map((category) => {
                            const isSelected = selectedCategories.includes(category);
                            return (
                                <Pressable
                                    key={category}
                                    style={styles.option}
                                    onPress={() => toggleCategory(category)}
                                >
                                    <View
                                        style={[
                                            styles.checkbox,
                                            isSelected && styles.checked,
                                        ]}
                                    >
                                        {isSelected && (
                                            <Text style={styles.check}>✓</Text>
                                        )}
                                    </View>
                                    <Text>{category}</Text>
                                </Pressable>
                            );
                        })}


                        <Pressable
                            style={styles.doneBtn}
                            onPress={() => setOpen(false)}
                        >
                            <Text style={styles.doneBtnText}>Done</Text>
                        </Pressable>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
};

export default Products;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchInput: {
        height: 45,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
    },
    dropdown: {
        height: 45,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    dropdownText: {
        flex: 1,
        marginRight: 8,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        padding: 20,
    },
    menu: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingVertical: 8,
        overflow: 'hidden',
    },
    menuHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#eee',
    },
    headerBtn: {
        paddingVertical: 4,
        paddingHorizontal: 4,
    },
    headerBtnText: {
        color: '#ff5a0a',
        fontWeight: '600',
        fontSize: 14,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        gap: 10,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1,
        borderColor: '#aaa',
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checked: {
        backgroundColor: '#ff5a0a',
        borderColor: '#ff5a0a',
    },
    check: {
        color: '#fff',
        fontWeight: 'bold',
    },
    doneBtn: {
        marginTop: 8,
        marginHorizontal: 14,
        marginBottom: 8,
        backgroundColor: '#ff5a0a',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center',
    },
    doneBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    totalContainer: {
        marginTop: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: '#fff5f0',
        borderRadius: 10,
        alignItems: 'center',
    },

    totalText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
    },
});