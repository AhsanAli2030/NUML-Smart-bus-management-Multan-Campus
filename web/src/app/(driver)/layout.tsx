import { DriverChrome } from '@/app-gen/views/chrome/driver';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DriverChrome>{children}</DriverChrome>;
}
