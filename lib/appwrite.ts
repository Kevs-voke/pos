import { Client, Account, Databases, ID } from 'react-native-appwrite';

const client = new Client()
    .setEndpoint('https://sgp.cloud.appwrite.io/v1')
    .setProject('6a7ce0f70010bed86d5f')
    .setPlatform('com.gkev.lexwholesale');

export const account = new Account(client);

export const databases = new Databases(client);
export { ID };

export const DB_ID = '6a7d6dd400270541b24f';
export const SALES_COLLECTION_ID = 'sales';
export const SALES_ITEMS_COLLECTION_ID = 'sales_items';