import Socials from "@/components/socials";
import Brand from "@/components/brand";

export default function MainFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-foreground text-background py-16">
            <div className="page">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <Brand alwayShowName />
                    <Socials
                        className="border border-white/10 size-12 rounded-xl hover:border-white transition-all duration-500"
                    />
                </div>

                <p className="pt-5 text-ring">
                    Copyright &copy; {year}, Goomit all right reserved.
                </p>
            </div>
        </footer>
    );
}