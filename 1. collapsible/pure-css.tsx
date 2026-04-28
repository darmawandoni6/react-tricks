import clsx from "clsx";
import styles from "./styles.module.scss";
import { useState } from "react";

const Collapsible = () => {
  const [active, setActive] = useState(false);

  return (
    <>
      <button onClick={setActive((prev) => !prev)}>isOpen </button>
      <div className={clsx(styles.wrapper, { [styles.active]: active })}>
        <div className={styles.wrapper__content}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea facilis
          quaerat dignissimos, ad officia reprehenderit blanditiis porro earum
          id. Nam delectus quia quasi odio beatae magnam hic velit minus
          pariatur.
        </div>
      </div>
    </>
  );
};

export default Collapsible;
