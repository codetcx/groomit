'use client'

import { useScrollLocked } from "@/hooks/scroll-locked";
import { cn } from "@/lib/utils";
import { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import SvgIcon from "./svg-icon";
import Button from "./ui/button";

const DialogContext = createContext<{
    close: () => void;
} | null>(null);

function Dialog({ children, render, className }: {
    children: React.ReactNode;
    render: React.ReactNode;
    className?: string;
}) {
    const [visible, setVisible] = useState<boolean>(false);

    const close = () => setVisible(false);

    useScrollLocked(visible);

    return (
        <DialogContext.Provider value={{ close }}>
            <div className="shrink-0 w-fit"
                onClick={() => setVisible(true)}
            >
                { render }
            </div>
            {visible && createPortal(<div
                className="fixed inset-0 flex items-center justify-center z-40 bg-[rgba(0,0,0,.4)]"
            >
                <div className={cn(
                    "w-11/12 max-w-md rounded-xl bg-popover text-popover-foreground ring-1 ring-foreground/10 animate-enter",
                    className
                )}>
                    { children }
                </div>
            </div>, document.body, 'dialog')}
        </DialogContext.Provider>
    );
}


function DialogHeader({ title, description, closeAble = true }: {
    title: string;
    description?: string;
    closeAble?: boolean;
}) {
    const dialog = useContext(DialogContext);

    return (
        <div className="flex items-start gap-2 p-5">
            <div className="flex-1">
                <h2 className="text-base leading-none font-medium">
                    { title }
                </h2>
                { description && <p
                    className="text-sm text-muted-foreground pt-2"
                >
                    { description }
                </p>}
            </div>
            {closeAble && <span
                className="inline-block p-1 cursor-pointer hover:bg-muted rounded"
                onClick={() => dialog?.close()}
                aria-label="Close"
            >
                <SvgIcon name="icon-close" />
            </span>}
        </div>
    );
}

function DialogContent({ children, className }: {
    children: React.ReactNode;
    className?: string;
}) {

    return (
        <div className={cn("px-5 pb-5", className)}>
            { children }
        </div>
    );
}

function DialogFooter({ showCloseButton = true, closeText = "cancel", children, className }: {
    showCloseButton?: boolean;
    closeText?: string;
    children: React.ReactNode;
    className?: string;
}) {
    const dialog = useContext(DialogContext);

    return (
        <div className={cn(
            "flex flex-col-reverse gap-2 rounded-b-xl border-t border-border bg-muted/50 p-4 sm:flex-row sm:justify-end",
            className
        )}>
            {showCloseButton && (
                <Button variant="outline" onClick={() => dialog?.close()} aria-label="Cancel">
                    {closeText}
                </Button>
            )}
            {children}
        </div>
    );
}

export {
    Dialog,
    DialogHeader,
    DialogContent,
    DialogFooter
}