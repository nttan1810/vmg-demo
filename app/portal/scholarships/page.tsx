import { ScholarshipListContainer } from '@/containers/ScholarshipList/ScholarshipListContainer';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default function ScholarshipsPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Portal', href: '/portal' },
          { label: 'Học bổng' },
        ]}
      />
      <ScholarshipListContainer />
    </>
  );
}
