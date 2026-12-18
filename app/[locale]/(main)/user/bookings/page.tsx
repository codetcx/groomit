export default function BookingsPage({ params }: {
    params: Promise<{ locale: string }>;
}) {

    return (
        <div className="py-20 page">
            用户预约记录
        </div>
    );
}