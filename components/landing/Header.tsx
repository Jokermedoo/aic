import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CodeXml } from "lucide-react";
import { auth } from "@/auth";
import { signOutAction } from "@/lib/actions";

async function AuthButton() {
  const session = await auth();
  if (session?.user) {
    return (
      <form action={signOutAction}>
        <Button variant="ghost">Sign Out</Button>
      </form>
    );
  }
  return (
    <Link href="/signin">
      <Button variant="ghost">Sign In</Button>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <CodeXml className="h-6 w-6 text-primary" />
          <span className="font-bold">Chat2Site</span>
        </Link>
        <nav className="flex items-center gap-4">
          <AuthButton />
          <Link href="/signup">
            <Button>Sign Up</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
