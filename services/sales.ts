import { databases, ID, DB_ID, SALES_COLLECTION_ID, SALES_ITEMS_COLLECTION_ID } from '../lib/appwrite';
import { CartItem } from '../store/cartStore';
import { Query } from 'react-native-appwrite';

export type Sale = {
    $id: string;
    $createdAt: string;
    cashierId: string;
    totalAmount: number;
    itemCount: number;
    status: string;
};

export type SaleItem = {
    $id: string;
    saleId: string;
    productCode: string;
    name: string;
    price: number;
    quantity: number;
    lineTotal: number;
};

export async function getSales(cashierId: string, from: Date, to: Date): Promise<Sale[]> {
    const response = await databases.listDocuments(DB_ID, SALES_COLLECTION_ID, [
        Query.equal('cashierId', cashierId),
        Query.greaterThanEqual('$createdAt', from.toISOString()),
        Query.lessThanEqual('$createdAt', to.toISOString()),
        Query.orderDesc('$createdAt'),
        Query.limit(100),
    ]);
    return response.documents as unknown as Sale[];
}

export async function getSaleItems(saleId: string): Promise<SaleItem[]> {
    const response = await databases.listDocuments(DB_ID, SALES_ITEMS_COLLECTION_ID, [
        Query.equal('saleId', saleId),
        Query.limit(100),
    ]);
    return response.documents as unknown as SaleItem[];
}

export async function checkoutSale(items: CartItem[], cashierId: string) {
    if (items.length === 0) {
        throw new Error('Cannot checkout an empty cart');
    }

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const sale = await databases.createDocument(
        DB_ID,
        SALES_COLLECTION_ID,
        ID.unique(),
        {
            cashierId,
            totalAmount,
            itemCount,
            status: 'completed',
        }
    );

    try {
        await Promise.all(
            items.map((item) =>
                databases.createDocument(
                    DB_ID,
                    SALES_ITEMS_COLLECTION_ID,
                    ID.unique(),
                    {
                        saleId: sale.$id,
                        productCode: item.productCode,
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity,
                        lineTotal: item.price * item.quantity,
                    }
                )
            )
        );
    } catch (err) {
        await databases.deleteDocument(DB_ID, SALES_COLLECTION_ID, sale.$id).catch(() => { });
        throw err;
    }

    return sale;
}