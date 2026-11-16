import NavMenu from "@/components/molecules/NavMenu";
import MobileNavDrawer from "@/components/molecules/MobileNavDrawer";
import Logo from "@/components/atoms/Logo";
import CartButton from "@/components/molecules/CartButton";

export default function Header() {
  return (
    <nav className="fixed w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl shadow-xl">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <Logo size="sm" />
        <NavMenu />
        <div className="flex items-center gap-2">
          <CartButton />
          <MobileNavDrawer />
        </div>
      </div>
    </nav>
  );
}
