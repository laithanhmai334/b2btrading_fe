import { Link } from 'react-router';
import {
  LayoutDashboard, FileText, FileCheck, ShoppingCart, CreditCard,
  FileSpreadsheet, MessageSquare, Wallet, Building, LogOut, Factory,
  AlertCircle, Clock, TrendingUp, ChevronRight
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StatusBadge } from '../components/shared/StatusBadge';
import { ProgressTimeline } from '../components/shared/ProgressTimeline';

const revenueData = [
  { month: 'T1', value: 45 },
  { month: 'T2', value: 52 },
  { month: 'T3', value: 48 },
  { month: 'T4', value: 61 },
  { month: 'T5', value: 55 },
  { month: 'T6', value: 67 },
];

// Công việc ưu tiên - đây là điểm quan trọng của dashboard B2B
const priorityTasks = [
  { id: 1, type: 'rfq', title: 'RFQ-2347 - ABC Construction', action: 'Chờ báo giá', priority: 'high', deadline: 'Hôm nay' },
  { id: 2, type: 'contract', title: 'Hợp đồng HD-023', action: 'Chờ ký', priority: 'high', deadline: '1 ngày' },
  { id: 3, type: 'payment', title: 'Hóa đơn INV-2344 - XYZ Building', action: 'Quá hạn thanh toán', priority: 'urgent', deadline: 'Quá hạn 2 ngày' },
  { id: 4, type: 'order', title: 'Đơn hàng DH-1233', action: 'Đang sản xuất', priority: 'medium', deadline: '5 ngày' },
  { id: 5, type: 'rfq', title: 'RFQ-2346 - Delta Corp', action: 'Chờ xác nhận giá', priority: 'medium', deadline: '2 ngày' },
];

const recentActivity = [
  { text: 'ABC Construction gửi yêu cầu báo giá #RFQ-2347', time: '5 phút trước', type: 'rfq' },
  { text: 'Hợp đồng #HD023 đã được ký thành công', time: '1 giờ trước', type: 'contract' },
  { text: 'Thanh toán đơn hàng #DH-1234 thành công 50 triệu', time: '2 giờ trước', type: 'payment' },
  { text: 'Đơn hàng #DH-1233 bắt đầu sản xuất', time: '3 giờ trước', type: 'manufacturing' },
  { text: 'Gửi báo giá #RFQ-2345 cho Gamma Industries', time: '5 giờ trước', type: 'quote' },
];

const currentProcesses = [
  {
    orderId: 'DH-1234',
    customer: 'ABC Construction',
    steps: [
      { id: '1', label: 'RFQ', status: 'completed' as const, date: '01/05' },
      { id: '2', label: 'Báo giá', status: 'completed' as const, date: '02/05' },
      { id: '3', label: 'Hợp đồng', status: 'completed' as const, date: '05/05' },
      { id: '4', label: 'Sản xuất', status: 'current' as const },
      { id: '5', label: 'Giao hàng', status: 'pending' as const },
      { id: '6', label: 'Thanh toán', status: 'pending' as const },
    ],
  },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 flex flex-col shadow-lg">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <Factory className="w-8 h-8 text-orange-500" />
            <div>
              <span className="font-['Poppins'] font-semibold text-white">Kim Long</span>
              <div className="text-xs text-gray-400">B2B Platform</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 bg-orange-500 text-white rounded-lg transition"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </Link>

          <Link
            to="/rfq/create"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <FileText className="w-5 h-5" />
            <span className="font-medium">Báo giá</span>
          </Link>

          <Link
            to="/contract/1"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <FileCheck className="w-5 h-5" />
            <span className="font-medium">Hợp đồng</span>
          </Link>

          <Link
            to="/orders"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-medium">Đơn hàng</span>
          </Link>

          <Link
            to="/payment"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <CreditCard className="w-5 h-5" />
            <span className="font-medium">Công nợ</span>
          </Link>

          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span className="font-medium">Sao kê</span>
          </a>

          <Link
            to="/chat"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">Tin nhắn</span>
            <span className="ml-auto px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">3</span>
          </Link>

          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <Wallet className="w-5 h-5" />
            <span className="font-medium">Thanh toán</span>
          </a>

          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <Building className="w-5 h-5" />
            <span className="font-medium">Hồ sơ công ty</span>
          </a>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="p-3 bg-slate-700/50 rounded-lg mb-3">
            <div className="text-white text-sm font-medium">Công ty ABC</div>
            <div className="text-gray-400 text-xs">admin@abc.com</div>
          </div>
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Đăng xuất</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Tổng quan hoạt động và công việc cần xử lý</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <ShoppingCart className="w-6 h-6 text-orange-600" />
                </div>
                <span className="text-green-600 font-medium text-sm">+12%</span>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">23</div>
              <div className="text-gray-600">Đơn hàng đang xử lý</div>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-red-600 font-medium text-sm">Cảnh báo</span>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">₫45M</div>
              <div className="text-gray-600">Công nợ hiện tại</div>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <FileCheck className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-yellow-600 font-medium text-sm">Cần xử lý</span>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">5</div>
              <div className="text-gray-600">Hợp đồng chờ ký</div>
            </div>

            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <span className="text-red-600 font-medium text-sm">Quá hạn</span>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">2</div>
              <div className="text-gray-600">Thanh toán quá hạn</div>
            </div>
          </div>

          {/* Priority Tasks - Điểm quan trọng nhất */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-['Poppins'] text-xl text-gray-900">Công việc cần xử lý</h2>
              <span className="text-sm text-gray-500">{priorityTasks.length} việc</span>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              {priorityTasks.map((task, index) => (
                <div
                  key={task.id}
                  className={`p-4 flex items-center gap-4 hover:bg-gray-50 transition cursor-pointer ${
                    index !== priorityTasks.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div
                    className={`w-1 h-12 rounded-full ${
                      task.priority === 'urgent'
                        ? 'bg-red-500'
                        : task.priority === 'high'
                        ? 'bg-orange-500'
                        : 'bg-blue-500'
                    }`}
                  />

                  <div className="flex-1">
                    <div className="font-medium text-gray-900 mb-1">{task.title}</div>
                    <div className="text-sm text-gray-600">{task.action}</div>
                  </div>

                  <div className="text-right">
                    <div
                      className={`text-sm font-medium mb-1 ${
                        task.deadline.includes('Quá hạn')
                          ? 'text-red-600'
                          : task.deadline === 'Hôm nay'
                          ? 'text-orange-600'
                          : 'text-gray-600'
                      }`}
                    >
                      {task.deadline}
                    </div>
                    <StatusBadge
                      type={task.type as any}
                      status={
                        task.type === 'rfq' ? 'submitted' :
                        task.type === 'contract' ? 'pending' :
                        task.type === 'payment' ? 'overdue' :
                        'manufacturing'
                      }
                      size="sm"
                    />
                  </div>

                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-8">
            <h2 className="font-['Poppins'] text-xl text-gray-900 mb-4">Tiến độ đơn hàng</h2>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              {currentProcesses.map((process) => (
                <div key={process.orderId}>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="font-medium text-gray-900">{process.orderId}</div>
                      <div className="text-sm text-gray-600">{process.customer}</div>
                    </div>
                    <StatusBadge type="order" status="manufacturing" />
                  </div>

                  <ProgressTimeline steps={process.steps} orientation="horizontal" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Doanh thu 6 tháng (triệu đồng)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  />
                  <Bar dataKey="value" fill="#F97316" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activity */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Hoạt động gần đây</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-orange-500"></div>
                    <div className="flex-1">
                      <p className="text-gray-900 text-sm mb-1">{activity.text}</p>
                      <p className="text-gray-500 text-xs">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
