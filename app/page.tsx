import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
        <h1 className="text-3xl font-bold ">Recharge Application</h1>
        <p className="mt-2 text-lg">Manage your mobile recharges effortlessly.</p>
        <Link href="/login" className="mt-4 text-blue-500 underline">Log in to Get Started</Link>
    </div>
  );
}
