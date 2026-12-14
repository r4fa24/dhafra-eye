import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AdminShell } from '../components/admin/admin-shell';
import { adminStatus } from '../lib/admin.functions';

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    const status = await adminStatus();
    if (!status.admin) throw redirect({ to: '/admin-login' });
    return { adminName: status.name };
  },
  head: () => ({ meta: [{ title: 'Administration | DHAFRA EYE' }, { name: 'robots', content: 'noindex' }] }),
  component: AdminLayout,
});
function AdminLayout() {
  const { adminName } = Route.useRouteContext();
  return <AdminShell name={adminName}><Outlet /></AdminShell>;
}
