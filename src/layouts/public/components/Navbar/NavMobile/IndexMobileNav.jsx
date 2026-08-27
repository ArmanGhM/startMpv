// ----------------------------------------------------------------------
// IndexMobileNav.jsx
// ----------------------------------------------------------------------
import BtnLoginMobile from "./BtnAuthNav/BtnLoginNav";
import BtnLoguotNav from "./BtnAuthNav/BtnLoguotNav";
import LinkMobileNav from "./LinkMobileNav";

export default function IndexMobileNav() {
  return (
    <div className="flex flex-col h-full">
      <BtnLoginMobile />
      <LinkMobileNav />
      <BtnLoguotNav />
     
    </div>
  );
}
