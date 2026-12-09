"use client";

import React from "react";
import { SessionProvider } from "../frontend/src/compat/next-auth-react";
import type { ReactNode } from "react";

const SessionWraper = ({ children }: { children: ReactNode }) => {
  return <SessionProvider>{children}</SessionProvider>;
};

export default SessionWraper;
