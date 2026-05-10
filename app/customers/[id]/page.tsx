import { CustomerDetailContainer } from '@/containers/CustomerDetail/CustomerDetailContainer';

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerDetailContainer customerId={id} />;
}
