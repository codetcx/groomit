import 'server-only';

import { prisma } from '@/lib/prisma';
import { ShopDTO } from '@/lib/schema';

export async function getShopByUserId(userId: string): Promise<ShopDTO | null> {
    const shop = await prisma.shop.findUnique({
        where: { userId }
    });

    return shop;
}