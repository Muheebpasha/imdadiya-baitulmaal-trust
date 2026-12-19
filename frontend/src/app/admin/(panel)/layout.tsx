import { AdminShell } from "@/components/admin/AdminShell";
import { getCurrentAdmin } from "@/services/authService";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentAdmin();
  return <AdminShell user={user}>{children}</AdminShell>;
}
