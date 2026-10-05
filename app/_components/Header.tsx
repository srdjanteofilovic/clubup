import Logo from "./Logo";
import NavigationMarketing from "./NavigationMarketing";
import PhoneNavigation from "./PhoneNavigation";
import HeaderAnimation from "./HeaderAnimation";

export function Header() {
  return (
    <HeaderAnimation>
      <div className=" flex items-center justify-between mx-auto">
        <Logo />

        <div className="flex justify-center items-center  lg:flex">
          <NavigationMarketing />
        </div>

        <PhoneNavigation />
      </div>
    </HeaderAnimation>
  );
}

export default Header;
