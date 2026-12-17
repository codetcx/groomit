import { cn } from "@/lib/utils";

export default function SectionTitle({ title, subTitle, className }: {
    title: string;
    subTitle?: string;
    className?: string;
}) {

    return (
        <div className={cn("px-4 uppercase max-w-2xl lg:max-w-4xl mx-auto text-center", className)}>
            {subTitle && <span className="pb-4 block font-semibold">{ subTitle }</span>}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-momo">
                {title}
            </h2>
        </div>
    );
}