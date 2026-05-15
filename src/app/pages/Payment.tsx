import { Link } from 'react-router';
import { ArrowLeft, Download, FileSpreadsheet, Plus, Eye, Check, X } from 'lucide-react';
import { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StatusBadge } from '../components/shared/StatusBadge';

const agingDebtData = [
  { period: '0-30 ngày', amount: 15, color: '#10B981' },
  { period: '31-45 ngày', amount: 20, color: '#F59E0B' },
  { period: 'Quá hạn', amount: 10, color: '#EF4444' },
];

const invoices = [
  {
    id: 'INV-2345',
    orderId: 'DH-1234',
    customer: 'ABC Construction',
    issueDate: '01/05/2026',
    dueDate: '20/05/2026',
    totalAmount: 125000000,
    paidAmount: 87500000,
    remainingAmount: 37500000,
    status: 'partial' as const,
    payments: [
      { date: '03/05/2026', amount: 37500000, method: 'Chuyển khoản', ref: 'TT-001' },
      { date: '10/05/2026', amount: 50000000, method: 'Chuyển khoản', ref: 'TT-002' },
    ],
  },
  {
    id: 'INV-2344',
    orderId: 'DH-1233',
    customer: 'XYZ Building',
    issueDate: '05/05/2026',
    dueDate: '15/05/2026',
    totalAmount: 89000000,
    paidAmount: 0,
    remainingAmount: 89000000,
    status: 'overdue' as const,
    payments: [],
  },
  {
    id: 'INV-2343',
    orderId: 'DH-1232',
    customer: 'Delta Corp',
    issueDate: '28/04/2026',
    dueDate: '10/05/2026',
    totalAmount: 156000000,
    paidAmount: 156000000,
    remainingAmount: 0,
    status: 'paid' as const,
    payments: [
      { date: '29/04/2026', amount: 46800000, method: 'Chuyển khoản', ref: 'TT-005' },
      { date: '05/05/2026', amount: 62400000, method: 'Chuyển khoản', ref: 'TT-006' },
      { date: '10/05/2026', amount: 46800000, method: 'Chuyển khoản', ref: 'TT-007' },
    ],
  },
];

// Bản đối chiếu công nợ
const reconciliation = {
  openingBalance: 12000000,  // Số dư đầu kỳ
  totalInvoiced: 370000000,  // Tổng hóa đơn phát sinh
  totalPaid: 331800000,      // Tổng đã thanh toán
  closingBalance: 50200000,  // Số dư cuối kỳ
  period: 'Tháng 5/2026',
};

// Phiếu chi (Payment Vouchers)
const paymentVouchers = [
  {
    id: 'PC-001',
    date: '03/05/2026',
    invoiceId: 'INV-2345',
    customer: 'ABC Construction',
    amount: 37500000,
    method: 'Chuyển khoản',
    bankRef: 'TT20260503ABC',
    status: 'approved' as const,
    approvedBy: 'Nguyễn Văn A',
  },
  {
    id: 'PC-002',
    date: '10/05/2026',
    invoiceId: 'INV-2345',
    customer: 'ABC Construction',
    amount: 50000000,
    method: 'Chuyển khoản',
    bankRef: 'TT20260510ABC',
    status: 'approved' as const,
    approvedBy: 'Nguyễn Văn A',
  },
  {
    id: 'PC-003',
    date: '13/05/2026',
    invoiceId: 'INV-2346',
    customer: 'Gamma Industries',
    amount: 60900000,
    method: 'Chuyển khoản',
    bankRef: null,
    status: 'pending' as const,
    approvedBy: null,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

export function Payment() {
  const [activeTab, setActiveTab] = useState('invoices');
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null);

  const invoice = invoices.find(inv => inv.id === selectedInvoice);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition mb-4">
            <ArrowLeft className="w-5 h-5" />
            <span>Quay lại Dashboard</span>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Quản lý công nợ</h1>
              <p className="text-gray-600">Theo dõi hóa đơn, thanh toán và đối chiếu công nợ</p>
            </div>
            <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium shadow-md flex items-center gap-2">
              <Download className="w-5 h-5" />
              Xuất báo cáo
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="text-gray-600 mb-2">Tổng công nợ</div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">₫50.2M</div>
            <div className="text-sm text-gray-500">Số dư cuối kỳ</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="text-gray-600 mb-2">Quá hạn</div>
            <div className="font-['Poppins'] text-3xl text-red-600 mb-1">₫10M</div>
            <div className="text-sm text-red-500">1 hóa đơn</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="text-gray-600 mb-2">Hóa đơn tháng này</div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">₫370M</div>
            <div className="text-sm text-gray-500">15 hóa đơn</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="text-gray-600 mb-2">Đã thu</div>
            <div className="font-['Poppins'] text-3xl text-green-600 mb-1">₫331.8M</div>
            <div className="text-sm text-green-600">89.7%</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Phân tích tuổi nợ (triệu đồng)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={agingDebtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="period" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {agingDebtData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Tỷ lệ công nợ</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={agingDebtData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="amount"
                  label={(entry) => `${entry.period}`}
                >
                  {agingDebtData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  formatter={(value) => `${value}M`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-2 border-b border-gray-200 bg-white rounded-t-xl px-6">
            {[
              { key: 'invoices', label: 'Hóa đơn' },
              { key: 'vouchers', label: 'Phiếu chi' },
              { key: 'reconciliation', label: 'Đối chiếu công nợ' },
              { key: 'reports', label: 'Báo cáo' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 font-medium transition ${
                  activeTab === tab.key
                    ? 'text-orange-600 border-b-2 border-orange-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hóa đơn Tab */}
        {activeTab === 'invoices' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Hóa đơn</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Khách hàng</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Tổng tiền</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Đã thanh toán</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Còn lại</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Hạn thanh toán</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Trạng thái</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{inv.id}</div>
                        <div className="text-sm text-gray-500">{inv.orderId}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-900">{inv.customer}</div>
                        <div className="text-sm text-gray-500">Ngày: {inv.issueDate}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-medium text-gray-900">{formatCurrency(inv.totalAmount)}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-green-600">{formatCurrency(inv.paidAmount)}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={inv.remainingAmount > 0 ? 'text-orange-600 font-medium' : 'text-gray-400'}>
                          {formatCurrency(inv.remainingAmount)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-900">{inv.dueDate}</span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge type="payment" status={inv.status} size="sm" />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedInvoice(inv.id)}
                          className="p-2 hover:bg-gray-100 rounded transition"
                        >
                          <Eye className="w-5 h-5 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Phiếu chi Tab */}
        {activeTab === 'vouchers' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="text-gray-600">{paymentVouchers.length} phiếu chi</div>
              <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Tạo phiếu chi
              </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Mã phiếu</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Ngày</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Hóa đơn</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Khách hàng</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Số tiền</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Phương thức</th>
                    <th className="px-6 py-4 text-left text-gray-700 font-medium">Trạng thái</th>
                    <th className="px-6 py-4 text-right text-gray-700 font-medium">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paymentVouchers.map((voucher) => (
                    <tr key={voucher.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{voucher.id}</td>
                      <td className="px-6 py-4 text-gray-900">{voucher.date}</td>
                      <td className="px-6 py-4 text-gray-900">{voucher.invoiceId}</td>
                      <td className="px-6 py-4 text-gray-900">{voucher.customer}</td>
                      <td className="px-6 py-4 text-right font-medium text-gray-900">
                        {formatCurrency(voucher.amount)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-900">{voucher.method}</div>
                        {voucher.bankRef && (
                          <div className="text-sm text-gray-500">{voucher.bankRef}</div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {voucher.status === 'approved' ? (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                            Đã duyệt
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
                            Chờ duyệt
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {voucher.status === 'pending' && (
                            <>
                              <button className="p-2 hover:bg-green-100 rounded transition">
                                <Check className="w-5 h-5 text-green-600" />
                              </button>
                              <button className="p-2 hover:bg-red-100 rounded transition">
                                <X className="w-5 h-5 text-red-600" />
                              </button>
                            </>
                          )}
                          <button className="p-2 hover:bg-gray-100 rounded transition">
                            <Download className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Đối chiếu công nợ Tab */}
        {activeTab === 'reconciliation' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
              <div className="text-center mb-8">
                <h2 className="font-['Poppins'] text-2xl text-gray-900 mb-2">Bảng đối chiếu công nợ</h2>
                <p className="text-gray-600">{reconciliation.period}</p>
              </div>

              <div className="max-w-2xl mx-auto space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">Số dư đầu kỳ</span>
                  <span className="text-gray-900 font-['Poppins'] text-xl">{formatCurrency(reconciliation.openingBalance)}</span>
                </div>

                <div className="pl-6 space-y-3 py-4 border-l-2 border-orange-500">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tổng hóa đơn phát sinh</span>
                    <span className="text-gray-900 font-medium">{formatCurrency(reconciliation.totalInvoiced)}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tổng đã thanh toán</span>
                    <span className="text-green-600 font-medium">- {formatCurrency(reconciliation.totalPaid)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg border-2 border-orange-500">
                  <span className="text-gray-900 font-medium text-lg">Số dư cuối kỳ</span>
                  <span className="text-orange-600 font-['Poppins'] text-2xl">{formatCurrency(reconciliation.closingBalance)}</span>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">0-30 ngày</div>
                    <div className="text-green-600 font-medium">₫15M</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">31-45 ngày</div>
                    <div className="text-yellow-600 font-medium">₫20M</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Quá hạn</div>
                    <div className="text-red-600 font-medium">₫10M</div>
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition flex items-center justify-center gap-2">
                    <Download className="w-5 h-5" />
                    Xuất PDF
                  </button>
                  <button className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2">
                    <FileSpreadsheet className="w-5 h-5" />
                    Xuất Excel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Báo cáo Tab */}
        {activeTab === 'reports' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
            <FileSpreadsheet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg text-gray-900 font-medium mb-2">Báo cáo tài chính</h3>
            <p className="text-gray-600 mb-6">Tạo báo cáo theo kỳ, khách hàng hoặc loại giao dịch</p>
            <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
              Tạo báo cáo mới
            </button>
          </div>
        )}

        {/* Invoice Detail Modal */}
        {selectedInvoice && invoice && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelectedInvoice(null)}>
            <div
              className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="font-['Poppins'] text-2xl text-gray-900">Chi tiết hóa đơn</h2>
                  <button
                    onClick={() => setSelectedInvoice(null)}
                    className="p-2 hover:bg-gray-100 rounded transition"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Mã hóa đơn</div>
                    <div className="font-medium text-gray-900">{invoice.id}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Đơn hàng</div>
                    <div className="font-medium text-gray-900">{invoice.orderId}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Khách hàng</div>
                    <div className="font-medium text-gray-900">{invoice.customer}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Trạng thái</div>
                    <StatusBadge type="payment" status={invoice.status} />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tổng tiền hóa đơn</span>
                      <span className="font-medium text-gray-900">{formatCurrency(invoice.totalAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Đã thanh toán</span>
                      <span className="font-medium text-green-600">{formatCurrency(invoice.paidAmount)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                      <span className="text-gray-900 font-medium">Còn lại</span>
                      <span className="font-['Poppins'] text-xl text-orange-600">{formatCurrency(invoice.remainingAmount)}</span>
                    </div>
                  </div>
                </div>

                {invoice.payments.length > 0 && (
                  <div className="border-t border-gray-200 pt-6">
                    <div className="text-gray-900 font-medium mb-4">Lịch sử thanh toán</div>
                    <div className="space-y-3">
                      {invoice.payments.map((payment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <div className="text-gray-900 font-medium">{payment.date}</div>
                            <div className="text-sm text-gray-600">{payment.method} - {payment.ref}</div>
                          </div>
                          <div className="text-green-600 font-medium">{formatCurrency(payment.amount)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                    Ghi nhận thanh toán
                  </button>
                  <button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
                    Tải hóa đơn
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
