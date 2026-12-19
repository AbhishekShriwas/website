"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const BUILD_YEAR = new Date().getFullYear();

/**
 * The static HTML carries the build year; the browser then shows the current year,
 * so the copyright stays correct without a rebuild every January.
 */
export function CurrentYear() {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
}
