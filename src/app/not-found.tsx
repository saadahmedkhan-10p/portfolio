import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 / NOT FOUND</p><h1>This page isn’t here.</h1><Link href="/" className="text-link">Return to portfolio →</Link></main>;
}
