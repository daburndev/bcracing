import { nav } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { HeaderShell } from "./HeaderShell";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <HeaderShell>
      <Container className="relative flex h-header items-center justify-between">
        <Logo />
        <DesktopNav items={nav} />
        <MobileMenu items={nav} />
      </Container>
    </HeaderShell>
  );
}
