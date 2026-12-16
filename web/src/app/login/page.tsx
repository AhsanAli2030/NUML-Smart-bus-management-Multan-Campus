import { redirect } from 'next/navigation';

export default async function Login({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = new URLSearchParams();
  for (const [k, v] of Object.entries(await searchParams)) for (const x of [v].flat()) if (x !== undefined) query.append(k, x);
  redirect(query.toString() ? `/?${query}` : "/");
}
