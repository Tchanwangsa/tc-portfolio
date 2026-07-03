import * as React from "react";

type VTClassMap = string | Record<string, string>;

interface ViewTransitionProps {
  children?: React.ReactNode;
  name?: string;
  enter?: VTClassMap;
  exit?: VTClassMap;
  share?: VTClassMap;
  update?: VTClassMap;
  default?: VTClassMap;
}

/**
 * React's <ViewTransition> ships in the canary React build that Next.js
 * vendors (enabled via experimental.viewTransition), but stable @types/react
 * doesn't declare it yet — re-export it with the props we use.
 */
export const ViewTransition = (
  React as unknown as {
    ViewTransition: React.ComponentType<ViewTransitionProps>;
  }
).ViewTransition;
