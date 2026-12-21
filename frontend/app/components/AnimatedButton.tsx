import Link from "next/link";
import type {
  ReactNode,
  ComponentProps,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from "react";

type CommonProps = {
  label: string;
  icon?: ReactNode;
};

// Animated text
function AnimatedLabel({ label }: { label: string }) {
  return (
    <span className="animated-button-window">
      <span className="animated-button-track">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
    </span>
  );
}

// Next.js link properties
type AnimatedLinkProps = CommonProps &
  Omit<ComponentProps<typeof Link>, "children">;

// For navigation between pages
export function AnimatedLink({
  label,
  icon,
  className = "inline-flex",
  ...props
}: AnimatedLinkProps) {
  return (
    <Link
      {...props}
      className={`animated-button ${className}`}
    >
      <AnimatedLabel label={label} />

      {icon && (
        <span
          className="animated-button-icon"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
    </Link>
  );
}

// Native anchor properties
type AnimatedAnchorProps = CommonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "children"
  >;

// For scrolling to sections and external links
export function AnimatedAnchor({
  label,
  icon,
  className = "inline-flex",
  ...props
}: AnimatedAnchorProps) {
  return (
    <a
      {...props}
      className={`animated-button ${className}`}
    >
      <AnimatedLabel label={label} />

      {icon && (
        <span
          className="animated-button-icon"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
    </a>
  );
}

// Standard button properties
type AnimatedButtonProps = CommonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children"
  >;

// For submitting forms and button actions
export function AnimatedButton({
  label,
  icon,
  className = "inline-flex",
  type = "button",
  ...props
}: AnimatedButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`animated-button ${className}`}
    >
      <AnimatedLabel label={label} />

      {icon && (
        <span
          className="animated-button-icon"
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
    </button>
  );
}