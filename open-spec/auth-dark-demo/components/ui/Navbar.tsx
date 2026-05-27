import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface NavbarProps {
  actions?: React.ReactNode;
}

export function Navbar({ actions }: NavbarProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-sm dark:border-border dark:bg-background/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <span className="text-sm font-semibold tracking-tight text-foreground dark:text-foreground">
          Auth Demo
        </span>
        <div className="flex items-center gap-2">
          {actions}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
