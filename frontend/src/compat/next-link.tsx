import type { ComponentProps, ReactNode } from "react";
import { Link as RouterLink, type To } from "react-router-dom";

type NextLinkProps = Omit<ComponentProps<typeof RouterLink>, "to" | "children"> & {
  href: To;
  children?: ReactNode;
  prefetch?: boolean;
  legacyBehavior?: boolean;
  passHref?: boolean;
};

export default function NextLink({
  href,
  children,
  prefetch: _prefetch,
  legacyBehavior: _legacyBehavior,
  passHref: _passHref,
  ...props
}: NextLinkProps) {
  if (href === "#") {
    return (
      <a href="#" {...props}>
        {children}
      </a>
    );
  }

  return (
    <RouterLink to={href} {...props}>
      {children}
    </RouterLink>
  );
}
