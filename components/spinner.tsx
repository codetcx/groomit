import { cn } from "@/lib/utils";

export default function Spinner({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 1024 1024" width="128" height="128" className={cn("animate-spin size-4", className)} fill="currentColor">
            <path d="M512 96a416 416 0 0 0 0 832v-104A312 312 0 1 1 824 512H928A416 416 0 0 0 512 96z"></path>
        </svg>
    );
}