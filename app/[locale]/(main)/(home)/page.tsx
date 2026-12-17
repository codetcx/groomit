import Banner from "./banner";
import Booking from "./booking";
import Guide from "./guide";
import Help from "./help";
import Service from "./service";

export default function Home() {
    
    return (
        <>
            <Banner />
            <Service />
            <Guide />
            <Booking />
            <Help />
        </>
    );
}
