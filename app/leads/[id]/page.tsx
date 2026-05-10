import { LeadDetailsContainer } from '@/containers/LeadDetails/LeadDetailsContainer';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Quản lý Leads', href: '/leads' },
          { label: 'Chi tiết Lead' },
        ]}
      />
      <LeadDetailsContainer leadId={id} />
    </>
  );
}
