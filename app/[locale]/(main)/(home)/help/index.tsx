import Marquee from "./marquee";

export default function Help() {

    return (
        <section className="pt-10 bg-shadow">
            <Marquee />
            <div className="text-background bg-primary">
                <div className="page relative min-h-96 bg-size-[100%_auto] md:bg-size-[auto_100%] bg-no-repeat bg-bottom md:bg-left"
                    style={{ backgroundImage: 'url(/images/paw.avif)' }}
                >
                    <div className="h-80">

                    </div>
                    <img
                        src="/images/black-cat.avif"
                        className="md:absolute md:h-[140%] w-2/3 ml-[33%] md:w-auto clear-both right-0 bottom-0"
                    />
                </div>
            </div>
        </section>
    );
}