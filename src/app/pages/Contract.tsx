import { Link } from 'react-router';
import { ArrowLeft, Download, FileCheck, Shield, Clock, User, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Contract() {
  const handleSign = () => {
    // Simulate signing animation
    alert('Hợp đồng đã được ký thành công!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#1F2937] py-8 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition mb-4">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-['Inter']">Quay lại Dashboard</span>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-['Poppins'] text-3xl text-white mb-2">Hợp đồng điện tử #HD023</h1>
              <p className="text-gray-400 font-['Inter']">Hợp đồng cung cấp khung sắt công nghiệp</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 bg-yellow-500/10 text-yellow-500 rounded-lg font-['Inter'] text-sm border border-yellow-500/30 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Chờ ký
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Center - PDF Viewer */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden">
              {/* PDF Viewer Toolbar */}
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1F2937]/80">
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5 text-[#F97316]" />
                  <span className="text-white font-['Inter']">hop-dong-khung-sat-HD023.pdf</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-white/5 rounded transition">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </button>
                  <button className="p-2 hover:bg-white/5 rounded transition">
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                    </svg>
                  </button>
                  <div className="h-6 w-px bg-white/10 mx-2"></div>
                  <button className="p-2 hover:bg-white/5 rounded transition">
                    <Download className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* PDF Content Area */}
              <div className="bg-gray-100 p-8 min-h-[800px] max-h-[800px] overflow-y-auto">
                <div className="bg-white shadow-lg rounded-lg p-12 max-w-3xl mx-auto">
                  {/* Contract Header */}
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</h2>
                    <p className="text-gray-600">Độc lập - Tự do - Hạnh phúc</p>
                    <div className="border-t-2 border-gray-900 w-32 mx-auto my-4"></div>
                  </div>

                  <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">HỢP ĐỒNG CUNG CẤP KHUNG SẮT</h1>

                  <div className="space-y-6 text-gray-800">
                    <div>
                      <p className="mb-2">Số: <strong>HD023/2026</strong></p>
                      <p>Ngày: <strong>13/05/2026</strong></p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">BÊN A (BÊN MUA):</h3>
                      <p>Công ty: <strong>Công ty TNHH ABC Construction</strong></p>
                      <p>Địa chỉ: 123 Đường ABC, Quận 1, TP.HCM</p>
                      <p>Mã số thuế: <strong>0123456789</strong></p>
                      <p>Người đại diện: <strong>Nguyễn Văn A</strong></p>
                      <p>Chức vụ: Giám đốc</p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">BÊN B (BÊN BÁN):</h3>
                      <p>Công ty: <strong>Công ty Kim Long Steel</strong></p>
                      <p>Địa chỉ: 456 Đường XYZ, Quận Bình Tân, TP.HCM</p>
                      <p>Mã số thuế: <strong>0987654321</strong></p>
                      <p>Người đại diện: <strong>Trần Văn B</strong></p>
                      <p>Chức vụ: Giám đốc kinh doanh</p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">ĐIỀU 1: NỘI DUNG HỢP ĐỒNG</h3>
                      <p className="mb-2">Bên B đồng ý cung cấp cho Bên A các sản phẩm khung sắt với thông tin chi tiết như sau:</p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Loại sản phẩm: Khung sắt chữ I 200x100</li>
                        <li>Vật liệu: Thép CT3</li>
                        <li>Độ dày: 2.5mm</li>
                        <li>Kích thước: 2000 x 1000 x 500 mm</li>
                        <li>Số lượng: 100 bộ</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">ĐIỀU 2: GIÁ TRỊ HỢP ĐỒNG</h3>
                      <p>Tổng giá trị hợp đồng: <strong>125,000,000 VNĐ</strong> (Một trăm hai mươi lăm triệu đồng)</p>
                      <p>Đã bao gồm VAT 10%</p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">ĐIỀU 3: PHƯƠNG THỨC THANH TOÁN</h3>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Đợt 1: 30% sau khi ký hợp đồng</li>
                        <li>Đợt 2: 40% khi bắt đầu sản xuất</li>
                        <li>Đợt 3: 30% khi giao hàng hoàn tất</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">ĐIỀU 4: THỜI GIAN GIAO HÀNG</h3>
                      <p>Thời gian sản xuất: 15-20 ngày làm việc kể từ ngày ký hợp đồng</p>
                      <p>Địa điểm giao hàng: Theo địa chỉ của Bên A</p>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg mb-3">ĐIỀU 5: CAM KẾT VÀ TRÁCH NHIỆM</h3>
                      <p className="mb-2">Bên B cam kết:</p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Sản phẩm đảm bảo chất lượng theo tiêu chuẩn</li>
                        <li>Giao hàng đúng thời gian cam kết</li>
                        <li>Bảo hành sản phẩm trong 12 tháng</li>
                      </ul>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-300">
                      <div className="grid grid-cols-2 gap-12">
                        <div className="text-center">
                          <p className="font-bold mb-16">ĐẠI DIỆN BÊN A</p>
                          <div className="border-t border-gray-400 pt-2">
                            <p className="italic text-sm">(Ký và ghi rõ họ tên)</p>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="font-bold mb-16">ĐẠI DIỆN BÊN B</p>
                          <div className="border-t border-gray-400 pt-2">
                            <p className="italic text-sm">(Ký và ghi rõ họ tên)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contract Status */}
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <h3 className="font-['Poppins'] text-lg text-white mb-4">Trạng thái hợp đồng</h3>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 font-['Inter'] text-sm">Trạng thái</span>
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 rounded-full font-['Inter'] text-xs border border-yellow-500/30">
                      Chờ ký
                    </span>
                  </div>
                  <div className="h-px bg-white/10 my-3"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 font-['Inter'] text-sm">Giá trị</span>
                    <span className="text-white font-['Poppins']">₫125M</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Signers */}
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <h3 className="font-['Poppins'] text-lg text-white mb-4">Người ký</h3>

              <div className="space-y-3">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-['Inter'] mb-1">Trần Văn B</div>
                      <div className="text-gray-400 font-['Inter'] text-sm mb-2">Kim Long Steel</div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#10B981]" />
                        <span className="text-[#10B981] font-['Inter'] text-xs">Đã ký - 13/05/2026 10:30</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-['Inter'] mb-1">Nguyễn Văn A</div>
                      <div className="text-gray-400 font-['Inter'] text-sm mb-2">ABC Construction</div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-yellow-500" />
                        <span className="text-yellow-500 font-['Inter'] text-xs">Chờ ký</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Signature Section */}
            <div className="p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
              <h3 className="font-['Poppins'] text-lg text-white mb-4">Chữ ký điện tử</h3>

              <div className="space-y-4">
                <button
                  onClick={handleSign}
                  className="w-full py-3 bg-[#F97316] text-white rounded-lg hover:bg-[#F97316]/90 transition font-['Inter'] flex items-center justify-center gap-2"
                >
                  <FileCheck className="w-5 h-5" />
                  Ký bằng chữ ký số
                </button>

                <button className="w-full py-3 bg-white/5 text-white rounded-lg hover:bg-white/10 transition font-['Inter'] border border-white/10 flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Tải PDF
                </button>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-blue-900 font-medium text-sm mb-2">Chữ ký số PKI</div>
                      <div className="text-blue-700 text-xs space-y-1">
                        <div>Chứng thư số: Kim Long Steel CA</div>
                        <div>Mã băm SHA-256: 7a8f...9d2e</div>
                        <div>Dấu thời gian: 13/05/2026 10:30</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
