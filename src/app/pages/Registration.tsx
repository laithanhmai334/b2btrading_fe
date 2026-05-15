import { useState } from 'react';
import { Link } from 'react-router';
import { Factory, Building, FileText, Upload, CheckCircle, Clock, XCircle } from 'lucide-react';

export function Registration() {
  const [step, setStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; status: 'pending' | 'verified' | 'rejected' }>>([
    { name: 'giay-phep-kinh-doanh.pdf', status: 'pending' },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Factory className="w-10 h-10 text-orange-500" />
            <span className="font-['Poppins'] font-semibold text-2xl text-gray-900">Kim Long Steel</span>
          </div>
          <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Đăng ký doanh nghiệp</h1>
          <p className="text-gray-600">Hoàn tất 2 bước để bắt đầu giao dịch</p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-orange-500' : 'bg-gray-200'} transition`}>
                <Building className="w-6 h-6 text-white" />
              </div>
              <div className="ml-3">
                <div className={`font-medium ${step >= 1 ? 'text-gray-900' : 'text-gray-400'}`}>Bước 1</div>
                <div className="text-gray-500 text-sm">Thông tin DN</div>
              </div>
            </div>

            <div className={`w-24 h-1 ${step >= 2 ? 'bg-orange-500' : 'bg-gray-200'} transition`}></div>

            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-orange-500' : 'bg-gray-200'} transition`}>
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="ml-3">
                <div className={`font-medium ${step >= 2 ? 'text-gray-900' : 'text-gray-400'}`}>Bước 2</div>
                <div className="text-gray-500 text-sm">Upload giấy tờ</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="p-8 bg-white rounded-xl border border-gray-200 shadow-sm">
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Thông tin doanh nghiệp</h2>

                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Tên công ty *</label>
                    <input
                      type="text"
                      placeholder="Công ty TNHH..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-900 font-medium mb-2">Mã số thuế *</label>
                      <input
                        type="text"
                        placeholder="0123456789"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-900 font-medium mb-2">Người đại diện *</label>
                      <input
                        type="text"
                        placeholder="Nguyễn Văn A"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-900 font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        placeholder="contact@company.com"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-900 font-medium mb-2">Số điện thoại *</label>
                      <input
                        type="tel"
                        placeholder="0901234567"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Địa chỉ *</label>
                    <textarea
                      placeholder="Địa chỉ công ty..."
                      rows={3}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Link
                      to="/"
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                    >
                      Hủy
                    </Link>
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium shadow-md"
                    >
                      Tiếp theo
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Upload giấy tờ</h2>

                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-orange-500 transition cursor-pointer bg-gray-50">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-900 mb-2">Kéo thả file vào đây hoặc click để chọn</p>
                    <p className="text-gray-500 text-sm">Hỗ trợ PDF, JPG, PNG (tối đa 10MB)</p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-gray-900 font-medium mb-2">Giấy tờ cần thiết:</div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Giấy phép kinh doanh</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Chứng từ pháp lý khác (nếu có)</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span>Con dấu công ty</span>
                    </div>
                  </div>

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-3">
                      <div className="text-gray-900 font-medium mb-2">File đã tải lên:</div>
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-orange-500" />
                            <span className="text-gray-900 text-sm">{file.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {file.status === 'pending' && (
                              <>
                                <Clock className="w-4 h-4 text-yellow-600" />
                                <span className="text-yellow-600 text-sm font-medium">Chờ duyệt</span>
                              </>
                            )}
                            {file.status === 'verified' && (
                              <>
                                <CheckCircle className="w-4 h-4 text-green-600" />
                                <span className="text-green-600 text-sm font-medium">Đã xác minh</span>
                              </>
                            )}
                            {file.status === 'rejected' && (
                              <>
                                <XCircle className="w-4 h-4 text-red-600" />
                                <span className="text-red-600 text-sm font-medium">Bị từ chối</span>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={() => setStep(1)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
                    >
                      Quay lại
                    </button>
                    <Link
                      to="/login"
                      className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium text-center shadow-md"
                    >
                      Hoàn tất đăng ký
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Side Panel */}
          <div className="lg:col-span-1">
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm sticky top-6">
              <h3 className="font-['Poppins'] text-lg text-gray-900 mb-4">Lợi ích khi đăng ký</h3>
              <div className="space-y-4">
                {[
                  { title: 'Báo giá nhanh', desc: 'Nhận báo giá trong 24h' },
                  { title: 'Hợp đồng điện tử', desc: 'Ký hợp đồng an toàn với chữ ký số' },
                  { title: 'Theo dõi đơn hàng', desc: 'Cập nhật trạng thái realtime' },
                  { title: 'Quản lý công nợ', desc: 'Đối chiếu và thanh toán dễ dàng' },
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-gray-900 font-medium text-sm mb-1">{benefit.title}</div>
                      <div className="text-gray-600 text-xs">{benefit.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-orange-50 rounded-lg border border-orange-200">
                <Factory className="w-16 h-16 text-orange-500 mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
