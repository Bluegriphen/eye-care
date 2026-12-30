import React from "react";
import PlusIcon from "./icons/PlusIcon";
import CrossIcon from "./icons/CrossIcon";

export type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    primary:
        "bg-primary text-on-primary hover:opacity-95 disabled:opacity-50",
    secondary:
        "bg-secondary-container text-on-secondary-container hover:opacity-90 disabled:opacity-50",
    outline:
        "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low disabled:opacity-50",
    danger:
        "bg-error-container text-on-error-container hover:opacity-90 disabled:opacity-50",
    icon:
        "h-10 w-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low disabled:opacity-50",
};

export const Button = ({
    variant = "primary",
    leftIcon,
    rightIcon,
    className = "",
    children,
    type = "button",
    ...props
}: ButtonProps) => {
    const isIconOnly = variant === "icon";

    return (
        <button
            type={type}
            className={`motion-state type-label-lg inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isIconOnly ? "" : "rounded-lg px-4 py-2"
                } ${VARIANT_CLASSES[variant]} ${className}`}
            {...props}
        >
            {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
            {children}
            {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
        </button>
    );
};


