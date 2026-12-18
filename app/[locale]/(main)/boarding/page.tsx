export default function BoardingPage({ params }: {
    params: Promise<{ locale: string }>;
}) {

    return (
        <div className="py-20 page">
            填写商户资料，开通预约功能
        </div>
    );
}