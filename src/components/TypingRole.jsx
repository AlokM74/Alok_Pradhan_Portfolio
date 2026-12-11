import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const FIRST = "Java Full Stack Developer";
const FINAL = "Java Backend Developer";

export default function TypingRole() {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [switched, setSwitched] = useState(false);

  const target = switched ? FINAL : FIRST;

  useEffect(() => {
    if (reduceMotion) return;

    let delay = deleting ? 50 : 90;
    if (!deleting && text === target) delay = 1500;
    const timer = setTimeout(() => {
      if (!deleting && text === target) {
        setDeleting(true);
      } else if (deleting && text === "Java ") {
        setDeleting(false);
        setSwitched(!switched); // swap roles, forever
      } else if (deleting) {
        setText(text.slice(0, -1));
      } else {
        setText(target.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, switched, target, reduceMotion]);

  if (reduceMotion) return <span>{FINAL}</span>;

  return (
    <>
      <span className="sr-only">{FINAL}</span>
      <span aria-hidden="true">
        {text}
        <span className="ml-0.5 inline-block h-[0.85em] w-[2px] animate-caret bg-current align-middle" />
      </span>
    </>
  );
}