import Script from "next/script";

export default function AppScript() {
    return (
        <>
            <Script
                src="/icons/svg-sprite.js"
                strategy="afterInteractive"
            />
        </>
    );
}