import { cn } from "../lib/utils";
import { useReveal } from "../hooks/useReveal";

const Reveal = (props) => {
  const { as: Tag = "div", delay = 0, className, children, ...rest } = props;
  const [ref, inView] = useReveal();

  return (
    <Tag
      ref={ref}
      className={cn("reveal", inView && "reveal-in", className)}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
