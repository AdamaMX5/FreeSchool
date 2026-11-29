// The panel's scrolling element, used as IntersectionObserver root so the lazy
// iframes react to scrolling inside the panel rather than the page viewport.
import { createContext } from "react";

export const YoutubeScrollRootContext = createContext<HTMLElement | null>(null);
