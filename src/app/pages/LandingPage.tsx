import { Link } from 'react-router';
import { Factory, FileText, FileCheck, Eye, CreditCard, TrendingUp, Users, Clock, CheckCircle, Phone, Mail, MapPin, Award } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Factory className="w-8 h-8 text-orange-500" />
            <div>
              <span className="font-['Poppins'] font-semibold text-xl text-gray-900">Kim Long Steel</span>
              <div className="text-xs text-gray-500">Nền tảng B2B khung sắt công nghiệp</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#intro" className="text-gray-600 hover:text-orange-500 transition font-medium">Giới thiệu</a>
            <a href="#products" className="text-gray-600 hover:text-orange-500 transition font-medium">Sản phẩm</a>
            <a href="#process" className="text-gray-600 hover:text-orange-500 transition font-medium">Quy trình</a>
            <a href="#quote" className="text-gray-600 hover:text-orange-500 transition font-medium">Báo giá</a>
            <a href="#contact" className="text-gray-600 hover:text-orange-500 transition font-medium">Liên hệ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 transition font-medium"
            >
              Đăng nhập
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition shadow-md"
            >
              Đăng ký doanh nghiệp
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-800 to-slate-900 py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full backdrop-blur-sm">
              <span className="text-orange-400 font-medium">Nền tảng B2B hàng đầu Việt Nam</span>
            </div>

            <h1 className="font-['Poppins'] text-4xl md:text-6xl mb-6 text-white leading-tight">
              Nền tảng giao dịch khung sắt công nghiệp
              <span className="block text-orange-400 mt-2">tích hợp hợp đồng điện tử</span>
            </h1>

            <p className="text-xl text-gray-300 mb-10 font-['Inter']">
              Kết nối doanh nghiệp với Kim Long Steel một cách minh bạch, nhanh chóng và an toàn. <br />
              Quy trình số hóa toàn diện từ báo giá đến thanh toán.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-4 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition font-medium shadow-lg flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Gửi yêu cầu báo giá
              </Link>
              <a
                href="#products"
                className="px-8 py-4 bg-white/10 text-white rounded-xl hover:bg-white/20 transition font-medium backdrop-blur-sm border border-white/20"
              >
                Xem sản phẩm
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-orange-50 to-white border border-orange-100 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">500+</div>
              <div className="text-gray-600 font-medium">Đơn hàng hoàn thành</div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">120</div>
              <div className="text-gray-600 font-medium">Doanh nghiệp tin dùng</div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-white border border-green-100 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">98%</div>
              <div className="text-gray-600 font-medium">Giao hàng đúng hạn</div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-white border border-purple-100 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="font-['Poppins'] text-3xl text-gray-900 mb-1">24h</div>
              <div className="text-gray-600 font-medium">Phản hồi báo giá</div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl text-gray-900 mb-4">Về Kim Long Steel</h2>
            <p className="text-gray-600 text-lg">
              Với hơn 15 năm kinh nghiệm trong ngành sản xuất và phân phối khung sắt công nghiệp, Kim Long Steel tự hào là đối tác tin cậy của hàng trăm doanh nghiệp xây dựng trên toàn quốc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-['Poppins'] text-xl text-gray-900 mb-2">Chất lượng đảm bảo</h3>
              <p className="text-gray-600">Sản phẩm đạt tiêu chuẩn quốc gia, kiểm định chặt chẽ từng công đoạn</p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Factory className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-['Poppins'] text-xl text-gray-900 mb-2">Công nghệ hiện đại</h3>
              <p className="text-gray-600">Trang bị máy móc tiên tiến, quy trình sản xuất tự động hóa</p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-['Poppins'] text-xl text-gray-900 mb-2">Giá cạnh tranh</h3>
              <p className="text-gray-600">Báo giá minh bạch, hỗ trợ thanh toán linh hoạt theo từng giai đoạn</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl text-gray-900 mb-4">Sản phẩm chính</h2>
            <p className="text-gray-600 text-lg">Đa dạng chủng loại, đáp ứng mọi nhu cầu công trình</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Khung sắt chữ I', desc: 'Tiết diện I, độ bền cao, ứng dụng kết cấu nhà xưởng', specs: 'H100-400mm' },
              { name: 'Khung sắt chữ H', desc: 'Kết cấu chịu lực tốt, dùng cho cột, dầm chính', specs: 'H200-500mm' },
              { name: 'Thép hình hộp', desc: 'Tiết diện vuông/chữ nhật, ứng dụng khung cửa, lan can', specs: '40x40-200x200mm' },
              { name: 'Thép góc', desc: 'Chữ L, dùng gia cố kết cấu, giá đỡ, thanh chống', specs: '40x40-150x150mm' },
              { name: 'Thép U/C', desc: 'Kênh đỡ, xà gồ, kết cấu phụ', specs: 'U100-300mm' },
              { name: 'Sản xuất theo yêu cầu', desc: 'Gia công riêng theo bản vẽ kỹ thuật của khách hàng', specs: 'Tùy chỉnh' },
            ].map((product, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Factory className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="font-['Poppins'] text-xl text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-3">{product.desc}</p>
                <div className="text-sm text-orange-600 font-medium">Kích thước: {product.specs}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section id="process" className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl text-white mb-4">Quy trình giao dịch</h2>
            <p className="text-gray-300 text-lg">7 bước đơn giản, minh bạch từ yêu cầu đến thanh toán</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-green-500"></div>

              {[
                { icon: FileText, label: 'Gửi bản vẽ', desc: 'Upload bản vẽ kỹ thuật' },
                { icon: FileCheck, label: 'Nhận báo giá', desc: 'Trong vòng 24h' },
                { icon: FileCheck, label: 'Ký hợp đồng', desc: 'Hợp đồng điện tử' },
                { icon: Eye, label: 'Theo dõi SX', desc: 'Cập nhật realtime' },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4 relative z-10 shadow-lg">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="font-['Poppins'] text-white mb-2">Bước {index + 1}</div>
                    <div className="text-white font-medium mb-1">{step.label}</div>
                    <div className="text-gray-400 text-sm">{step.desc}</div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                { icon: Factory, label: 'Sản xuất', desc: '15-20 ngày' },
                { icon: CreditCard, label: 'Thanh toán', desc: 'Theo tiến độ' },
                { icon: CheckCircle, label: 'Đối chiếu', desc: 'Hóa đơn GTGT' },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="p-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{step.label}</div>
                        <div className="text-gray-400 text-sm">{step.desc}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section id="quote" className="py-20 bg-orange-500">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-['Poppins'] text-3xl md:text-4xl text-white mb-4">
            Bắt đầu nhận báo giá ngay hôm nay
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
            Đăng ký tài khoản doanh nghiệp và gửi yêu cầu báo giá đầu tiên của bạn. Chúng tôi sẽ phản hồi trong 24h.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-orange-600 rounded-xl hover:bg-gray-100 transition font-medium shadow-lg"
          >
            Đăng ký miễn phí
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="font-['Poppins'] text-3xl md:text-4xl text-gray-900 mb-4">Liên hệ với chúng tôi</h2>
            <p className="text-gray-600 text-lg">Đội ngũ tư vấn sẵn sàng hỗ trợ bạn</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Phone className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Hotline</h3>
              <p className="text-gray-600">1900 xxxx</p>
              <p className="text-gray-500 text-sm mt-1">24/7 hỗ trợ khách hàng</p>
            </div>

            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">sales@kimlongsteel.vn</p>
              <p className="text-gray-500 text-sm mt-1">Phản hồi trong 24h</p>
            </div>

            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Nhà máy</h3>
              <p className="text-gray-600">KCN Tân Bình, TP.HCM</p>
              <p className="text-gray-500 text-sm mt-1">Thứ 2 - Thứ 7, 8h-17h</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-slate-900 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Factory className="w-6 h-6 text-orange-500" />
                <span className="font-['Poppins'] text-white">Kim Long Steel</span>
              </div>
              <p className="text-gray-400 text-sm">
                Nền tảng giao dịch khung sắt công nghiệp hàng đầu Việt Nam
              </p>
            </div>

            <div>
              <div className="font-medium text-white mb-4">Thông tin công ty</div>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>MST: 0123456789</p>
                <p>Email: contact@kimlongsteel.vn</p>
                <p>Hotline: 1900 xxxx</p>
              </div>
            </div>

            <div>
              <div className="font-medium text-white mb-4">Liên kết</div>
              <div className="space-y-2 text-gray-400 text-sm">
                <p><a href="#intro" className="hover:text-white transition">Về chúng tôi</a></p>
                <p><a href="#products" className="hover:text-white transition">Sản phẩm</a></p>
                <p><a href="#process" className="hover:text-white transition">Quy trình</a></p>
                <p><a href="#contact" className="hover:text-white transition">Liên hệ</a></p>
              </div>
            </div>

            <div>
              <div className="font-medium text-white mb-4">Chính sách</div>
              <div className="space-y-2 text-gray-400 text-sm">
                <p><a href="#" className="hover:text-white transition">Điều khoản sử dụng</a></p>
                <p><a href="#" className="hover:text-white transition">Chính sách bảo mật</a></p>
                <p><a href="#" className="hover:text-white transition">Hướng dẫn thanh toán</a></p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © 2026 Kim Long Steel. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
