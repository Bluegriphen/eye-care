import React from "react";
import Cancel from "../icons/Cancel";
import CheckCircle from "../icons/CheckCircle";
import HowToReg from "../icons/HowToReg";
import Schedule from "../icons/Schedule";

export type AppointmentStatus =
    | "Booked"
    | "Checked In"
    | "Completed"
    | "Cancelled";

interface BadgeProps {
    status?: AppointmentStatus;
    numericValue?: string;
    className?: string;
}

const STATUS_STYLES: Record<
    AppointmentStatus,
    {
        containerClass: string;
        Icon: React.ComponentType<{ className?: string }>;
    }
> = {
    Booked: {
        containerClass: "bg-secondary-container text-on-secondary-container",
        Icon: Schedule,
    },
    "Checked In": {
        containerClass: "bg-success-container text-on-success-container",
        Icon: HowToReg,
    },
    Completed: {
        containerClass: "bg-primary-container text-on-primary-container",
        Icon: CheckCircle,
    },
    Cancelled: {
        containerClass: "bg-error-container text-on-error-container",
        Icon: Cancel,
    },
};

const ALL_STATUSES: AppointmentStatus[] = [
    "Booked",
    "Checked In",
    "Completed",
    "Cancelled",
];

const Badge = ({ status, numericValue, className = "" }: BadgeProps) => {
    if (numericValue) {
        return (
            <span
                className={`type-mono-md inline-flex items-center rounded-full bg-surface-container-low px-2.5 py-0.5 text-on-surface border border-outline-variant ${className}`}
            >
                {numericValue}
            </span>
        );
    }

    const statusesToRender = status ? [status] : ALL_STATUSES;

    return (
        <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
            {statusesToRender.map((item) => {
                const { containerClass, Icon } = STATUS_STYLES[item];
                return (
                    <span
                        key={item}
                        className={`type-label-md motion-state inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${containerClass}`}
                    >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item}</span>
                    </span>
                );
            })}
        </div>
    );
};

export default Badge;
