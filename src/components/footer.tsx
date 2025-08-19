import { Gamepad2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex items-center justify-between py-6">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-6 w-6 text-primary" />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} GameHub Wintru. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
