import SvgIcon from "@/components/svg-icon";
import Brand from "@/components/brand";

export default function AuthAvatar() {
    return (
        <div className="relative hidden overflow-hidden bg-foreground text-background lg:flex lg:flex-col lg:justify-between">
            <img
                src="/images/pets.webp"
                alt=""
                className="absolute inset-0 size-full object-cover"
                aria-hidden="true"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(60,32,20,0.38)_0%,rgba(60,32,20,0.72)_60%,rgba(60,32,20,0.94)_100%)]" />
            <div className="relative z-10 flex items-start justify-between p-10 xl:p-12">
                <Brand className="sm:text-xl" size="sm:size-10" />
                <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em]">
                    Pet grooming
                </span>
            </div>
            <div className="relative z-10 max-w-xl p-10 xl:p-12">
                <h2 className="font-momo text-5xl font-medium uppercase leading-normal">
                    有牠陪著<br />平凡的日子也多了一份值得回家的理由
                </h2>
                <ul className="mt-8 flex flex-col gap-3 text-sm">
                    <li className="flex items-center gap-3">
                        <span className="flex size-6 items-center justify-center rounded-full bg-background/15">
                            <SvgIcon name="icon-check" className="size-4" />
                        </span>
                        专属预约主页
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="flex size-6 items-center justify-center rounded-full bg-background/15">
                            <SvgIcon name="icon-check" className="size-4" />
                        </span>
                        清晰好用的日历
                    </li>
                    <li className="flex items-center gap-3">
                        <span className="flex size-6 items-center justify-center rounded-full bg-background/15">
                            <SvgIcon name="icon-check" className="size-4" />
                        </span>
                        每日经营数据
                    </li>
                </ul>
            </div>
        </div>
    );
}