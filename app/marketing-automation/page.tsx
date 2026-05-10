import { MarketingAutomationContainer } from '@/containers/MarketingAutomation/MarketingAutomationContainer';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export default function MarketingAutomationPage() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Cấu hình Marketing Automation' }]} />
      <MarketingAutomationContainer />
    </>
  );
}
