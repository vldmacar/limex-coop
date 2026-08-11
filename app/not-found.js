import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display text-4xl">Ova strana ne postoji</h1>
      <p className="max-w-md text-muted">
        Stranica koju tražite je premeštena ili je nikada nije ni bilo.
      </p>
      <Link href="/sr" className="btn btn-primary">
        Nazad na početnu
      </Link>
    </main>
  );
}
