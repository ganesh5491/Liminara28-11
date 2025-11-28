import fs from 'fs/promises';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'users.json');

export async function readUsers() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return {};
    }
}

export async function writeUsers(users: any) {
    await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

export async function getUser(identifier: string) {
    const users = await readUsers();
    return users[identifier] || null;
}

export async function createOrUpdateUser(identifier: string, userData: any) {
    const users = await readUsers();

    if (!users[identifier]) {
        users[identifier] = {
            name: userData.name || '',
            email: userData.email || identifier,
            phone: userData.phone || '',
            address: userData.address || '',
            created_at: new Date().toISOString(),
            cart: [],
            wishlist: [],
            orders: []
        };
    } else {
        Object.assign(users[identifier], userData);
    }

    await writeUsers(users);
    return users[identifier];
}

export async function addToCart(identifier: string, productId: string, qty: number = 1) {
    const users = await readUsers();
    if (!users[identifier]) return null;

    const existing = users[identifier].cart.find((item: any) => item.productId === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        users[identifier].cart.push({ productId, qty });
    }

    await writeUsers(users);
    return users[identifier].cart;
}

export async function getCart(identifier: string) {
    const user = await getUser(identifier);
    return user?.cart || [];
}

export async function updateCartItem(identifier: string, productId: string, qty: number) {
    const users = await readUsers();
    if (!users[identifier]) return null;

    const item = users[identifier].cart.find((item: any) => item.productId === productId);
    if (item) {
        item.qty = qty;
        await writeUsers(users);
        return item;
    }
    return null;
}

export async function removeFromCart(identifier: string, productId: string) {
    const users = await readUsers();
    if (!users[identifier]) return false;

    users[identifier].cart = users[identifier].cart.filter((item: any) => item.productId !== productId);
    await writeUsers(users);
    return true;
}

export async function addToWishlist(identifier: string, productId: string) {
    const users = await readUsers();
    if (!users[identifier]) return null;

    if (!users[identifier].wishlist.find((item: any) => item.productId === productId)) {
        users[identifier].wishlist.push({ productId });
        await writeUsers(users);
    }

    return users[identifier].wishlist;
}

export async function getWishlist(identifier: string) {
    const user = await getUser(identifier);
    return user?.wishlist || [];
}

export async function removeFromWishlist(identifier: string, productId: string) {
    const users = await readUsers();
    if (!users[identifier]) return false;

    users[identifier].wishlist = users[identifier].wishlist.filter((item: any) => item.productId !== productId);
    await writeUsers(users);
    return true;
}

export async function addOrder(identifier: string, orderData: any) {
    const users = await readUsers();
    if (!users[identifier]) return null;

    users[identifier].orders.push({
        orderId: orderData.orderId,
        items: orderData.items,
        date: new Date().toISOString(),
        total: orderData.total,
        status: orderData.status || 'pending'
    });

    await writeUsers(users);
    return users[identifier].orders[users[identifier].orders.length - 1];
}

export async function getOrders(identifier: string) {
    const user = await getUser(identifier);
    return user?.orders || [];
}
