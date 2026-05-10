import { LaborExportOrdersContainer } from '@/containers/LaborExportOrders/LaborExportOrdersContainer';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default function LaborExportOrdersPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Portal', href: '/portal' },
          { label: 'Đơn hàng XKLĐ' },
        ]}
      />
      <LaborExportOrdersContainer />
    </>
  );
}
