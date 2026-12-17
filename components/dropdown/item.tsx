import SvgIcon from "@/components/svg-icon";

export const DropdownItem = ({ name, icon, onClick }: { name: string; icon?: string; onClick?: () => void }) => {
    return (
        <div
            className="hover:bg-primary flex items-center px-4 py-2.5 gap-2 cursor-pointer"
            onClick={onClick}
        >
            {!!icon && <SvgIcon name={icon} className="size-4.5 shrink-0" />}
            <span className="break-keep whitespace-nowrap">{name}</span>
        </div>
    );
}