import { StudentChrome } from '@/app-gen/views/chrome/student';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <StudentChrome>{children}</StudentChrome>;
}
