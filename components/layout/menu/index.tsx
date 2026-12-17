import MenuItem from "./item";
import MenuWrapper from "./wrapper";

export default function MainMenu({ items }: { items: { name: string; href: string; }[] }) {

    return (
        <MenuWrapper>
            <ul className="flex flex-col md:flex-row items-center text-base md:justify-center md:gap-4 py-4 md:py-0 font-medium uppercase">
                {items.map(x => <li
                    key={x.name}
                    className="block w-full md:w-auto"
                >
                    <MenuItem
                        name={x.name}
                        href={x.href}
                    />
                </li>)}
            </ul>
        </MenuWrapper>
    );
}