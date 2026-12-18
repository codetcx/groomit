import MainFooter from "@/components/layout/footer";
import MainHeader from "@/components/layout/header";

export default function MainLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <MainHeader />
            <main className="pt-16 lg:pt-18">
                {children}
            </main>
            <MainFooter />
        </>
    )
}