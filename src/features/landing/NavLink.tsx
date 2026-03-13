import { NavLink as RouterNavLink } from "react-router-dom";
import { forwardRef } from "react";

interface NavLinkCompatProps {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  to: string;
  children?: React.ReactNode;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className = "", activeClassName = "", pendingClassName = "", to, children, ...props }, ref) => {
    return (
      <RouterNavLink
        to={to}
        ref={ref}
        className={({ isActive, isPending }) => {
          let classes = className;

          if (isActive && activeClassName) classes += ` ${activeClassName}`;
          if (isPending && pendingClassName) classes += ` ${pendingClassName}`;

          return classes.trim();
        }}
        {...props}
      >
        {children}
      </RouterNavLink>
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };
