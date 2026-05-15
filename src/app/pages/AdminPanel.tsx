import { Link } from 'react-router';
import { Shield, Users, FileCheck, TrendingUp, AlertTriangle, Activity, CheckCircle, XCircle, Clock, Search, Eye, Download } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';
import { StatusBadge } from '../components/shared/StatusBadge';

const activityData = [
  { date: 'T1', companies: 12, contracts: 45 },
  { date: 'T2', companies: 18, contracts: 52 },
  { date: 'T3', companies: 15, contracts: 48 },
  { date: 'T4', companies: 22, contracts: 61 },
  { date: 'T5', companies: 19, contracts: 55 },
  { date: 'T6', companies: 25, contracts: 67 },
];

const pendingCompanies = [
  {
    id: 1,
    name: 'Công ty TNHH Epsilon',
    taxId: '0123456789',
    representative: 'Nguyễn Văn E',
    email: 'contact@epsilon.vn',
    phone: '0901234567',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    registeredDate: '13/05/2026 09:30',
    documents: [
      { name: 'Giấy phép kinh doanh', status: 'uploaded', url: '#' },
      { name: 'Giấy ủy quyền', status: 'uploaded', url: '#' },
      { name: 'Con dấu công ty', status: 'uploaded', url: '#' },
    ],
    status: 'pending' as const,
  },
  {
    id: 2,
    name: 'Công ty CP Zeta',
    taxId: '0987654321',
    representative: 'Trần Thị Z',
    email: 'admin@zeta.vn',
    phone: '0912345678',
    address: '456 Đường XYZ, Quận 3, TP.HCM',
    registeredDate: '13/05/2026 08:15',
    documents: [
      { name: 'Giấy phép kinh doanh', status: 'uploaded', url: '#' },
      { name: 'Giấy ủy quyền', status: 'missing', url: null },
      { name: 'Con dấu công ty', status: 'uploaded', url: '#' },
    ],
    status: 'pending' as const,
  },
];

export function AdminPanel() {
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const company = pendingCompanies.find(c => c.id === selectedCompany);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 flex flex-col shadow-lg">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-orange-500" />
            <div>
              <span className="font-['Poppins'] font-semibold text-white">Admin Panel</span>
              <div className="text-xs text-gray-400">Kim Long Steel</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-orange-500 text-white rounded-lg transition">
            <Activity className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </a>

          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition">
            <Users className="w-5 h-5" />
            <span className="font-medium">Doanh nghiệp</span>
          </a>

          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition">
            <FileCheck className="w-5 h-5" />
            <span className="font-medium">Hợp đồng</span>
          </a>

          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition">
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">Giao dịch</span>
          </a>

          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Audit Logs</span>
          </a>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-slate-700 rounded-lg transition">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="font-medium">Trang chủ</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Giám sát và quản lý hệ thống</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-green-600 font-medium text-sm">+12 tuần này</span>
            </div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">120</div>
            <div className="text-gray-600">Doanh nghiệp đã duyệt</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <FileCheck className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-orange-600 font-medium text-sm">+8 hôm nay</span>
            </div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">67</div>
            <div className="text-gray-600">Hợp đồng hôm nay</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-blue-600 font-medium text-sm">+15%</span>
            </div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">₫820M</div>
            <div className="text-gray-600">Tổng doanh thu tháng</div>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-yellow-600 font-medium text-sm">Cần xử lý</span>
            </div>
            <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">{pendingCompanies.length}</div>
            <div className="text-gray-600">Doanh nghiệp chờ duyệt</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Hoạt động hệ thống</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="companies" stroke="#10B981" name="Doanh nghiệp" strokeWidth={2} />
                <Line type="monotone" dataKey="contracts" stroke="#F97316" name="Hợp đồng" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Doanh thu (triệu đồng)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={activityData.map(d => ({ ...d, revenue: d.contracts * 12 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="date" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Companies - Điểm chính */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-['Poppins'] text-xl text-gray-900">Doanh nghiệp chờ duyệt</h2>
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium text-sm border border-yellow-200">
              {pendingCompanies.length} chờ xử lý
            </span>
          </div>

          <div className="space-y-4">
            {pendingCompanies.map((comp) => (
              <div key={comp.id} className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-['Poppins'] text-lg text-gray-900">{comp.name}</h3>
                      <StatusBadge type="company" status="pending" size="sm" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Mã số thuế</div>
                        <div className="text-gray-900 font-medium">{comp.taxId}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Người đại diện</div>
                        <div className="text-gray-900 font-medium">{comp.representative}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Email</div>
                        <div className="text-gray-900 font-medium">{comp.email}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Điện thoại</div>
                        <div className="text-gray-900 font-medium">{comp.phone}</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {comp.registeredDate}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Địa chỉ</div>
                  <div className="text-gray-900">{comp.address}</div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-3">Giấy tờ đã nộp</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {comp.documents.map((doc, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          doc.status === 'uploaded'
                            ? 'bg-green-50 border-green-200'
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {doc.status === 'uploaded' ? (
                              <CheckCircle className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span className={`text-sm ${doc.status === 'uploaded' ? 'text-green-900' : 'text-red-900'}`}>
                              {doc.name}
                            </span>
                          </div>
                          {doc.url && (
                            <button className="p-1 hover:bg-white/50 rounded">
                              <Download className="w-4 h-4 text-gray-600" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedCompany(comp.id)}
                    className="flex-shrink-0 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Xem chi tiết
                  </button>
                  <button className="flex-1 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Duyệt
                  </button>
                  <button
                    onClick={() => setSelectedCompany(comp.id)}
                    className="flex-1 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-5 h-5" />
                    Từ chối
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Detail Modal */}
        {selectedCompany && company && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setSelectedCompany(null)}>
            <div
              className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="font-['Poppins'] text-2xl text-gray-900">Xét duyệt doanh nghiệp</h2>
                  <button
                    onClick={() => setSelectedCompany(null)}
                    className="p-2 hover:bg-gray-100 rounded transition"
                  >
                    <XCircle className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-3">Thông tin doanh nghiệp</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Tên công ty</div>
                      <div className="text-gray-900 font-medium">{company.name}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Mã số thuế</div>
                      <div className="text-gray-900 font-medium">{company.taxId}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Người đại diện</div>
                      <div className="text-gray-900 font-medium">{company.representative}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Email</div>
                      <div className="text-gray-900 font-medium">{company.email}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-gray-600">Địa chỉ</div>
                      <div className="text-gray-900 font-medium">{company.address}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Giấy tờ pháp lý</h3>
                  <div className="space-y-3">
                    {company.documents.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          {doc.status === 'uploaded' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                          <span className="text-gray-900">{doc.name}</span>
                        </div>
                        {doc.url && (
                          <button className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition text-sm">
                            Xem file
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-900 font-medium mb-2">Lý do từ chối (nếu có)</label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Nhập lý do từ chối nếu giấy tờ không hợp lệ..."
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium">
                    Duyệt doanh nghiệp
                  </button>
                  <button className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium">
                    Từ chối với lý do
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
