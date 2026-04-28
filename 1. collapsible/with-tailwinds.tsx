import clsx from "clsx";
import { useState } from "react";

const Collapsible = () => {
  const [active, setActive] = useState(false);

  return (
    <>
      <button onClick={setActive((prev) => !prev)}>isOpen </button>
      <div
        className={clsx(
          "grid transition-[grid-template-rows] duration-300 ease-in-out",
          active ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias
          dolorem suscipit quidem accusamus voluptates odit quaerat fugit
          voluptas. Beatae delectus ad quo qui! Vel sequi nemo voluptatem ipsum
          ex a.
        </div>
      </div>
    </>
  );
};
export default Collapsible;
