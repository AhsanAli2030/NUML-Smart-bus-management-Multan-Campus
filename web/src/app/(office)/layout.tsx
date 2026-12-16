import { OfficeChrome } from '@/app-gen/views/chrome/office';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <OfficeChrome>{children}</OfficeChrome>;
}
