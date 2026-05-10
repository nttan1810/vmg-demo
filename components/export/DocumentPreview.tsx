import { formatCurrency, convertNumberToWords } from '@/types/payment';

type DocumentType = 'collection_slip' | 'receipt' | 'tax_invoice';

interface DocumentPreviewData {
  customerId: string;
  customerName: string;
  customerAddress: string;
  amount: number;
  reason: string;
  issuedDate: Date;
}

interface DocumentPreviewProps {
  documentType: DocumentType;
  data: DocumentPreviewData;
}

export function DocumentPreview({ documentType, data }: DocumentPreviewProps) {
  const documentNumber = `${documentType === 'collection_slip' ? 'PT' : documentType === 'receipt' ? 'BL' : 'HĐ'}-${Date.now().toString().slice(-6)}`;
  const series = 'AA/26E';

  const getDocumentTitle = () => {
    switch (documentType) {
      case 'collection_slip':
        return 'PHIẾU THU';
      case 'receipt':
        return 'BIÊN LAI THU TIỀN';
      case 'tax_invoice':
        return 'HÓA ĐƠN GIÁ TRỊ GIA TĂNG';
    }
  };

  const amountInWords = data.amount > 0 ? convertNumberToWords(data.amount) : '';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-[#cfdbe7] dark:border-gray-700 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-[#0d141b] dark:text-white">
          Xem trước
        </h3>
        <span className="text-xs text-[#4c739a] dark:text-slate-400">
          Khổ A4 (210 × 297mm)
        </span>
      </div>

      {/* A4 Preview */}
      <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden">
        <div
          className="p-12 text-black"
          style={{
            aspectRatio: '210 / 297',
            fontSize: '11px',
            lineHeight: '1.6',
          }}
        >
          {/* Company Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="text-xs">
              <p className="font-bold text-sm">CÔNG TY TNHH VMG EDUCATION</p>
              <p>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</p>
              <p>Điện thoại: (028) 1234 5678</p>
              <p>Email: info@vmgeducation.vn</p>
              <p>MST: 0123456789</p>
            </div>
            <div className="text-right text-xs">
              <p>Mẫu số: {series}</p>
              <p>Ký hiệu: {documentNumber}</p>
            </div>
          </div>

          {/* Document Title */}
          <div className="text-center mb-8">
            <h1 className="text-xl font-bold mb-2">{getDocumentTitle()}</h1>
            <p className="text-xs">
              Ngày {data.issuedDate.getDate()} tháng {data.issuedDate.getMonth() + 1} năm {data.issuedDate.getFullYear()}
            </p>
            <p className="text-xs mt-1">Số: {documentNumber}</p>
          </div>

          {/* Document Content */}
          <div className="space-y-4 mb-8">
            <div className="flex">
              <span className="w-32 flex-shrink-0">Họ và tên người nộp:</span>
              <span className="flex-1 border-b border-dotted border-gray-400 font-semibold">
                {data.customerName || '...................................'}
              </span>
            </div>

            <div className="flex">
              <span className="w-32 flex-shrink-0">Địa chỉ:</span>
              <span className="flex-1 border-b border-dotted border-gray-400">
                {data.customerAddress || '...................................'}
              </span>
            </div>

            <div className="flex">
              <span className="w-32 flex-shrink-0">Lý do nộp:</span>
              <span className="flex-1 border-b border-dotted border-gray-400">
                {data.reason || '...................................'}
              </span>
            </div>

            <div className="flex">
              <span className="w-32 flex-shrink-0">Số tiền:</span>
              <span className="flex-1 border-b border-dotted border-gray-400 font-bold">
                {data.amount > 0 ? formatCurrency(data.amount) : '...................................'}
              </span>
            </div>

            <div className="flex">
              <span className="w-32 flex-shrink-0">Bằng chữ:</span>
              <span className="flex-1 border-b border-dotted border-gray-400 italic">
                {amountInWords || '...................................'}
              </span>
            </div>

            {documentType === 'tax_invoice' && (
              <>
                <div className="flex">
                  <span className="w-32 flex-shrink-0">Thuế VAT (10%):</span>
                  <span className="flex-1 border-b border-dotted border-gray-400">
                    {data.amount > 0 ? formatCurrency(data.amount * 0.1) : '...................................'}
                  </span>
                </div>
                <div className="flex">
                  <span className="w-32 flex-shrink-0">Tổng cộng:</span>
                  <span className="flex-1 border-b border-dotted border-gray-400 font-bold">
                    {data.amount > 0 ? formatCurrency(data.amount * 1.1) : '...................................'}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="text-center">
              <p className="font-semibold mb-12">Người nộp tiền</p>
              <p className="text-xs italic">(Ký, ghi rõ họ tên)</p>
            </div>
            <div className="text-center">
              <p className="font-semibold mb-1">Người lập phiếu</p>
              <p className="text-xs mb-8 italic">(Ký, ghi rõ họ tên)</p>
              {/* Company Seal Simulation */}
              <div className="inline-flex items-center justify-center relative">
                <div className="size-20 rounded-full border-4 border-red-600 flex items-center justify-center text-red-600 font-bold text-[10px] text-center leading-tight rotate-12 opacity-60">
                  VMG<br />EDUCATION<br />★
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-[10px] text-gray-500">
            <p>Liên: {documentType === 'collection_slip' ? 'Lưu' : 'Giao khách hàng'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
