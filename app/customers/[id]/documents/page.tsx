import { DocumentManagementContainer } from '@/containers/DocumentManagement/DocumentManagementContainer';

export default async function CustomerDocumentsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DocumentManagementContainer customerId={id} />;
}
