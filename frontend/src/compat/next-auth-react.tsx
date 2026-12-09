import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export interface SessionShape {
  user: {
    email: string;
    name: string;
    image: string;
  } | null;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function useSession(): { data: SessionShape | null; status: "loading" | "authenticated" | "unauthenticated" } {
  const [session, setSession] = useState<SessionShape | null>(null);
  const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">("loading");

  useEffect(() => {
    void fetch("/api/auth/session", { credentials: "include" })
      .then((response) => response.json())
      .then((data: { user?: { email: string; name: string; picture: string } | null }) => {
        if (data.user) {
          setSession({
            user: {
              email: data.user.email,
              name: data.user.name,
              image: data.user.picture,
            },
          });
          setStatus("authenticated");
        } else {
          setSession(null);
          setStatus("unauthenticated");
        }
      })
      .catch(() => setStatus("unauthenticated"));
  }, []);

  return { data: session, status };
}

export function signIn(
  provider: "google" = "google",
  _options?: { redirect?: boolean },
): Promise<void> {
  window.location.assign(`/api/auth/signin/${provider}`);
  return Promise.resolve();
}

export async function signOut(
  _options?: { redirect?: boolean },
): Promise<void> {
  await fetch("/api/auth/signout", {
    method: "POST",
    credentials: "include",
  });
  window.location.assign("/login");
}
