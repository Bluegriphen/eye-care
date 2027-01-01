import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLElement> & {
  as?: "div" | "li" | "figure";
};

export const Card = ({ as: Tag = "div", className = "", ...props }: Props) => (
  <Tag className={`card ${className}`} {...props} />
);
