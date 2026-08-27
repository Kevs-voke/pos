import { create } from 'zustand';

export type Product = {
    productCode: string;
    name: string;
    price: number;
    category: string;
};

export type CartItem = Product & {
    quantity: number;
};

type CartState = {
    products: Product[];
    items: CartItem[];
    activeProductCode: string | null;
    searchQuery: string;
    selectedCategories: string[];

    // Cart
    addToCart: (product: Product) => void;
    updateQuantity: (productCode: string, delta: number) => void;
    removeItem: (productCode: string) => void;

    // Active product
    setActiveProduct: (productCode: string) => void;

    // Search
    setSearchQuery: (query: string) => void;

    // Categories
    toggleCategory: (category: string) => void;
    setSelectedCategories: (categories: string[]) => void;   // ← added
};

export const useCartStore = create<CartState>((set) => ({
    // -------------------------
    // PRODUCTS
    // -------------------------
    products: [
        {
            productCode: 'P001',
            name: 'Fanta 500ml',
            price: 60,
            category: 'Drinks',
        },
        {
            productCode: 'P002',
            name: 'Bread - White',
            price: 65,
            category: 'Food',
        },
        {
            productCode: 'P003',
            name: 'Cooking Oil 2L',
            price: 480,
            category: 'Food',
        },
        {
            productCode: 'P004',
            name: 'Sugar 2kg',
            price: 240,
            category: 'Household',
        },
    ],

    // -------------------------
    // CART
    // -------------------------
    items: [],

    // -------------------------
    // ACTIVE PRODUCT
    // -------------------------
    activeProductCode: null,

    // -------------------------
    // SEARCH
    // -------------------------
    searchQuery: '',

    // -------------------------
    // CATEGORIES
    // -------------------------
    selectedCategories: [],

    // =========================
    // ADD TO CART
    // =========================
    addToCart: (product) =>
        set((state) => {
            const existing = state.items.find(
                (item) => item.productCode === product.productCode
            );

            if (existing) {
                return {
                    items: state.items.map((item) =>
                        item.productCode === product.productCode
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    activeProductCode: product.productCode,
                };
            }

            return {
                items: [...state.items, { ...product, quantity: 1 }],
                activeProductCode: product.productCode,
            };
        }),

    // =========================
    // UPDATE QUANTITY
    // =========================
    updateQuantity: (productCode, delta) =>
        set((state) => ({
            items: state.items.map((item) =>
                item.productCode === productCode
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity + delta),
                    }
                    : item
            ),
        })),

    // =========================
    // REMOVE FROM CART
    // =========================
    removeItem: (productCode) =>
        set((state) => ({
            items: state.items.filter(
                (item) => item.productCode !== productCode
            ),
            activeProductCode:
                state.activeProductCode === productCode
                    ? null
                    : state.activeProductCode,
        })),

    // =========================
    // SET ACTIVE PRODUCT
    // =========================
    setActiveProduct: (productCode) =>
        set({
            activeProductCode: productCode,
        }),

    // =========================
    // SEARCH
    // =========================
    setSearchQuery: (query) =>
        set({
            searchQuery: query,
        }),

    // =========================
    // CATEGORY FILTER
    // =========================
    toggleCategory: (category) =>
        set((state) => ({
            selectedCategories: state.selectedCategories.includes(category)
                ? state.selectedCategories.filter((c) => c !== category)
                : [...state.selectedCategories, category],
        })),

    // ← new action
    setSelectedCategories: (categories) =>
        set({
            selectedCategories: categories,
        }),
}));