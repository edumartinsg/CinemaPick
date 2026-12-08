/**
 * Product rules that must behave the same on every client.
 * Nothing here may import React, Next.js, React Native or touch the DOM, because the web app
 * and a future mobile app both depend on this package. A lint rule enforces that.
 */
export * from "./comfort";
export * from "./film-filter";
export * from "./match";
export * from "./recommend";
export * from "./selection";
export * from "./spin";
export * from "./taste";
export * from "./wizard-selection";
