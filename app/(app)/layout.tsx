import Link from "next/link";
import { signOut } from "../login/actions";

const link = "rounded px-2 py-2 font-medium underline-offset-4 hover:underline";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-xl items-center gap-2 px-2 py-2">
          <nav className="flex gap-2">
            <Link href="/log" className={link}>Log</Link>
            <Link href="/history" className={link}>History</Link>
          </nav>
          <form action={signOut} className="ml-auto">
            <button className={`${link} text-muted`}>Sign out</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 py-6">{children}</main>
    </>
  );
}
