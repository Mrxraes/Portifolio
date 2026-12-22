import { motion, useReducedMotion } from "motion/react";

/* Surge uma única vez, com um deslize curto, quando entra na tela.
   x: deslocamento lateral opcional (em px) · delay: em segundos */
export default function Reveal({ as = "div", x = 0, y = 24, delay = 0, children, ...props }) {
  const Tag = motion[as];
  const sem = useReducedMotion();
  if (sem) return <Tag {...props}>{children}</Tag>;
  return (
    <Tag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.3, 1] }}
      {...props}
    >
      {children}
    </Tag>
  );
}
