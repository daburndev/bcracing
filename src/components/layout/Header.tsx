import { nav } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-bc-bg">
      <Container className="flex h-header items-center justify-between">
        <Logo />
        <DesktopNav items={nav} />
        <MobileMenu items={nav} />
      </Container>
    </header>
  );
}
