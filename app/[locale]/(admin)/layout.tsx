import AdminLayout from "@/components/admin/layout";
import { getShopByUserId } from "@/lib/data/shop";
import { requireUser } from "@/lib/auth";
import { redirect } from "@/locales/navigation";

export default async function Layout({ children, params }: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string; }>;
}>) {
    const { locale } = await params;
    const user = await requireUser(locale);
    const shop = await getShopByUserId(user.id);

    if (!shop) {
        redirect({ href: '/user', locale });
    }

    return (
        <AdminLayout
            user={{ name: user.name || 'Grommit', email: user.email || '', image: user.image }}
            shop={shop}
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-6">
                {children}
            </div>
        </AdminLayout>
    )
}