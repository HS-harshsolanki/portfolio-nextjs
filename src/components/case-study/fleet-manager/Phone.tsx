"use client";

import { forwardRef, type CSSProperties, type ReactNode } from "react";
import s from "./fm.module.css";
import { PHONE_TRAVEL, SHOTS, type ScreenKey } from "./data";

/**
 * Phone bezel around one of the four real screens.
 *  - default: static first screen (top of the image).
 *  - `roll`: the image scrolls slowly inside the bezel via CSS phoneRoll (--travel from PHONE_TRAVEL,
 *    --dur seconds). Parent pauses it with data-paused / data-offscreen / :hover / :focus-within (see .phones).
 *  - `scrollable`: the screen scrolls by hand (tabIndex 0, role=region). `children` render in an overlay
 *    layer that scrolls with the image, so percent-positioned .spot buttons track the content.
 * Width: set --pw on the element or pass `width`. Aspect of the screen is 9 / 19.5.
 */
const Phone = forwardRef<
  HTMLDivElement,
  {
    screen: ScreenKey;
    roll?: boolean;
    dur?: number;
    scrollable?: boolean;
    /** Width in px; default comes from --pw (150px). */
    width?: number;
    dark?: boolean;
    eager?: boolean;
    /** Overlay children (spots), positioned in percent of the image. */
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
  }
>(function Phone({ screen, roll, dur = 8, scrollable, width, dark, eager, children, className, style }, ref) {
  const sh = SHOTS[screen];
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={sh.src} alt="" width={sh.w} height={sh.h} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
  );
  const vars = { ...(width ? { "--pw": `${width}px` } : null), ...style } as CSSProperties;
  return (
    <div className={[s.phone, dark && s.phoneDk, className].filter(Boolean).join(" ")} style={vars}>
      <div
        ref={ref}
        className={[s.phoneScreen, scrollable && s.phoneScreenScroll].filter(Boolean).join(" ")}
        {...(scrollable ? { tabIndex: 0, role: "region", "aria-label": `Scrollable ${sh.name.toLowerCase()} screen` } : null)}
      >
        <i className={s.phoneNotch} aria-hidden="true" />
        {roll ? (
          <div className={s.phoneRoll} style={{ "--travel": PHONE_TRAVEL[screen], "--dur": `${dur}s` } as CSSProperties}>
            {img}
          </div>
        ) : (
          <div className={s.phoneScroll}>
            {img}
            {children}
          </div>
        )}
      </div>
    </div>
  );
});
export default Phone;
