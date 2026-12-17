import SectionTitle from "../section-title";
import StepCard from "./card";

export default function Guide() {

    return (
        <section className="bg-foreground py-20 xl:py-40">
            <SectionTitle
                title="Built for people whose work runs on meetings"
                subTitle="Build guide"
                className="text-background"
            />
            <StepCard />
        </section>
    );
}