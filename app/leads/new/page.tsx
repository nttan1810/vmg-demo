import { CreateLeadContainer } from '@/containers/CreateLead/CreateLeadContainer';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default function CreateLeadPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Quản lý Leads', href: '/leads' },
          { label: 'Tạo Lead Mới' },
        ]}
      />
      <CreateLeadContainer />
    </>
  );
}
