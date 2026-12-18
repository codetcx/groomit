import Hero from "./hero";
import Socials from "@/components/socials";
import StartButton from "./start-btn";

export default function Banner() {

    return (
        <div className="relative select-none overflow-hidden pt-20 md:pt-24 md:pb-24 xl:pt-32 xl:pb-24 page">
            <div className="xl:min-h-152 flex flex-col gap-12 md:gap-36 xl:gap-64 pb-20 md:pb-0">
                <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold font-momo xl:max-w-lg uppercase">
                    Smarter wellness everyday
                </h1>
                <div className="flex flex-col md:flex-col-reverse xl:flex-row w-full xl:items-end justify-between gap-8 md:gap-10">
                    <Socials
                        className="size-14 bg-shadow transition-colors duration-500 rounded-xl hover:bg-foreground hover:text-white"
                    />
                    <div className="flex flex-col xl:items-end max-w-80 gap-5">
                        <p className="xl:text-right text-lg text-light">
                            Trusted by busy pet parents across New York City & leading European cities
                        </p>
                        <StartButton />
                    </div>
                </div>
            </div>
            <Hero />
        </div>
    );
}