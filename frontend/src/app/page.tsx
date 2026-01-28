import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-slate-900">
            FreeDeskSpace
          </h1>
          <p className="mb-8 text-xl text-slate-600">
            Multi-tenant asset booking platform for desks, parking, storage, and ghost kitchens
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/auth/login"
              className="rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="rounded-lg border-2 border-slate-900 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-50"
            >
              Register
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">🖥️</div>
              <h3 className="mb-2 font-semibold">Desks</h3>
              <p className="text-sm text-slate-600">
                Book workspace by the hour
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">🅿️</div>
              <h3 className="mb-2 font-semibold">Parking</h3>
              <p className="text-sm text-slate-600">
                Reserve parking spaces in advance
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">📦</div>
              <h3 className="mb-2 font-semibold">Storage</h3>
              <p className="text-sm text-slate-600">
                Rent lockers and storage space
              </p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-4 text-4xl">🍳</div>
              <h3 className="mb-2 font-semibold">Ghost Kitchens</h3>
              <p className="text-sm text-slate-600">
                Book professional kitchen space
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
