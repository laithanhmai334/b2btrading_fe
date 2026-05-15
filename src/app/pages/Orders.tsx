import { Link } from 'react-router';
import { ArrowLeft, Search, Filter, Download, Eye, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '../components/shared/StatusBadge';

const orders = [
  {
    id: 'DH-1234',
    customer: 'ABC Construction',
    status: 'delivered' as const,
    deadline: '15/05/2026',
    payment: 'paid' as const,
    value: 125000000,
    date: '01/05/2026',
    product: 'Khung sắt chữ I 200x100',
    quantity: 100,
  },
  {
    id: 'DH-1233',
    customer: 'XYZ Building',
    status: 'manufacturing' as const,
    deadline: '20/05/2026',
    payment: 'partial' as const,
    value: 89000000,
    date: '05/05/2026',
    product: 'Thép hộp 100x100',
    quantity: 85,
  },
  {
    id: 'DH-1232',
    customer: 'Delta Corp',
    status: 'shipping' as const,
    deadline: '18/05/2026',
    payment: 'partial' as const,
    value: 156000000,
    date: '03/05/2026',
    product: 'Khung sắt chữ H 300x200',
    quantity: 120,
  },
  {
    id: 'DH-1231',
    customer: 'Gamma Industries',
    status: 'pending' as const,
    deadline: '25/05/2026',
    payment: 'unpaid' as const,
    value: 203000000,
    date: '10/05/2026',
    product: 'Thép góc L 100x100',
    quantity: 200,
  },
  {
    id: 'DH-1230',
    customer: 'Beta Construction',
    status: 'manufacturing' as const,
    deadline: '22/05/2026',
    payment: 'partial' as const,
    value: 97000000,
    date: '08/05/2026',
    product: 'Thép U200',
    quantity: 90,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

export function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const order = orders.find(o => o.id === selectedOrder);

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
              <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Quản lý đơn hàng</h1>
              <p className="text-gray-600">Theo dõi và quản lý tất cả đơn hàng</p>
            </div>
            <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium shadow-md flex items-center gap-2">
              <Download className="w-5 h-5" />
              Xuất Excel
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm đơn hàng..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <select className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
              <option value="">Tất cả trạng thái</option>
              <option value="pending">Chờ xử lý</option>
              <option value="manufacturing">Đang sản xuất</option>
              <option value="shipping">Đang giao hàng</option>
              <option value="delivered">Đã giao hàng</option>
            </select>

            <select className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
              <option value="">Tất cả thanh toán</option>
              <option value="paid">Đã thanh toán</option>
              <option value="partial">Thanh toán một phần</option>
              <option value="unpaid">Chưa thanh toán</option>
            </select>

            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Lọc
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-700 font-medium">Mã đơn</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-medium">Khách hàng</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-medium">Trạng thái</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-medium">Hạn giao</th>
                  <th className="px-6 py-4 text-left text-gray-700 font-medium">Thanh toán</th>
                  <th className="px-6 py-4 text-right text-gray-700 font-medium">Giá trị</th>
                  <th className="px-6 py-4 text-right text-gray-700 font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => setSelectedOrder(order.id)}
                  >
                    <td className="px-6 py-4">
                      <span className="text-gray-900 font-medium">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-gray-900">{order.customer}</div>
                        <div className="text-gray-500 text-sm">{order.date}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge type="order" status={order.status} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900">{order.deadline}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge type="payment" status={order.payment} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-gray-900 font-medium">{formatCurrency(order.value)}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedOrder(order.id);
                        }}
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

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="text-gray-600 text-sm">
              Hiển thị 1-{orders.length} trong {orders.length} đơn hàng
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium text-sm border border-gray-300">
                Trước
              </button>
              <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium text-sm">
                1
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium text-sm border border-gray-300">
                2
              </button>
              <button className="px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition font-medium text-sm border border-gray-300">
                Sau
              </button>
            </div>
          </div>
        </div>

        {/* Detail Modal */}
        {selectedOrder && order && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end md:items-center justify-center" onClick={() => setSelectedOrder(null)}>
            <div
              className="w-full max-w-2xl bg-white rounded-t-2xl md:rounded-2xl overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="font-['Poppins'] text-2xl text-gray-900">Chi tiết đơn hàng</h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-gray-100 rounded transition"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Mã đơn hàng</div>
                    <div className="font-medium text-gray-900">{order.id}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Trạng thái</div>
                    <StatusBadge type="order" status={order.status} />
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-sm text-gray-600 mb-2">Thông tin khách hàng</div>
                  <div className="text-gray-900 font-medium mb-1">{order.customer}</div>
                  <div className="text-gray-600 text-sm">contact@{order.customer.toLowerCase().replace(' ', '')}.com</div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-sm text-gray-600 mb-2">Sản phẩm</div>
                  <div className="text-gray-900 font-medium mb-1">{order.product}</div>
                  <div className="text-gray-600 text-sm">Số lượng: {order.quantity} bộ</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-sm text-gray-600 mb-1">Giá trị</div>
                    <div className="text-gray-900 font-medium">{formatCurrency(order.value)}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-sm text-gray-600 mb-1">Hạn giao</div>
                    <div className="text-gray-900 font-medium">{order.deadline}</div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium">
                    Cập nhật trạng thái
                  </button>
                  <button className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium">
                    Xem hợp đồng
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
