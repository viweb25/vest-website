"use client";

import { ComponentProps, useEffect, useRef, createContext, useContext } from "react";
import { useInView } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export const ScrambleContext = createContext<boolean | undefined>(undefined);

type ScrambleTextProps = {
  random?: boolean;
} & ComponentProps<"span">;

const defaultChars =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export const ScrambleText = ({
  random = true,
  ...props
}: ScrambleTextProps) => {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const originalTextRef = useRef<string>("");
  const isInViewInternal = useInView(wrapperRef, { once: true, margin: "-10%" });
  const contextTrigger = useContext(ScrambleContext);
  
  const shouldTrigger = contextTrigger !== undefined ? contextTrigger : isInViewInternal;

  const { contextSafe } = useGSAP();

  const scramble = contextSafe(() => {
    const target = wrapperRef.current;
    if (!target) return;
    if (!originalTextRef.current && target.innerText) {
      originalTextRef.current = target.innerText;
    }
    const finalTxt = originalTextRef.current || target.innerText;
    if (!finalTxt || gsap.isTweening(target)) return;
    gsap.to(target, {
      duration: 1,
      ease: "sine.in",
      scrambleText: {
        text: finalTxt,
        speed: 2,
        chars: random ? defaultChars : finalTxt.replace(/\s/g, ""),
      },
    });
  });

  useEffect(() => {
    if (typeof props.children === "string") {
      originalTextRef.current = props.children;
    } else if (typeof props.children === "number") {
      originalTextRef.current = String(props.children);
    }
  }, [props.children]);

  useEffect(() => {
    if (shouldTrigger) {
      scramble();
    }
  }, [shouldTrigger, scramble, props.children]);

  return (
    <span
      {...props}
      ref={wrapperRef}
      onMouseEnter={(e) => {
        scramble();
        props.onMouseEnter?.(e);
      }}
    />
  );
};

export default ScrambleText;
