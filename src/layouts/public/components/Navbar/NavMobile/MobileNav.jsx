import MenuNav from "./MenuNav";
import useToggle from "../../../../../hooks/UseToggle";
import clsx from "clsx";
import IndexMobileNav from "./IndexMobileNav";

export default function MobileNav() {
  const [nav, setNav] = useToggle(false);

  return (
    <>
      <MenuNav isActive={nav} setActiveToggle={setNav} />

      <div
        className={clsx(
          "w-100 max-sm:w-60 h-screen fixed z-10 mt-2.25",

          "rtl:right-0 ltr:left-0",
          "bg-white dark:bg-[#000136]",

          "ltr:border-r rtl:border-l border-white/20",
          "transition-transform duration-300",

          nav ? "translate-x-0" : "ltr:-translate-x-full rtl:translate-x-full",
        )}
      >
        <IndexMobileNav />
      </div>
    </>
  );
}
