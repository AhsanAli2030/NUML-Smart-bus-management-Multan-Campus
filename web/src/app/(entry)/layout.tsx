import { EntryChrome } from '@/app-gen/views/chrome/entry';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <EntryChrome>{children}</EntryChrome>;
}
