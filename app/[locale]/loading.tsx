import Logo from "@/components/logo";

export default function Loading() {
    return (
        <div className="h-dvh flex items-center justify-center">
            <div className="text-center animate-pulse flex items-center flex-col gap-2">
                <Logo className="size-24" />
            </div>
        </div>
    );
}