import { Link } from 'react-router';
import { Factory, Mail, Lock } from 'lucide-react';

export function Login() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Factory className="w-10 h-10 text-orange-500" />
            <span className="font-['Poppins'] font-semibold text-2xl text-gray-900">Kim Long Steel</span>
          </div>
          <h1 className="font-['Poppins'] text-2xl text-gray-900 mb-2">Đăng nhập</h1>
          <p className="text-gray-600">Đăng nhập vào tài khoản doanh nghiệp</p>
        </div>

        <div className="p-8 bg-white rounded-xl border border-gray-200 shadow-sm">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-900 font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="email@company.com"
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-900 font-medium mb-2">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                <span className="text-gray-600 text-sm">Ghi nhớ đăng nhập</span>
              </label>
              <a href="#" className="text-orange-500 text-sm hover:underline">Quên mật khẩu?</a>
            </div>

            <Link
              to="/dashboard"
              className="w-full py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium shadow-md flex items-center justify-center"
            >
              Đăng nhập
            </Link>
          </form>

          <div className="mt-6 text-center">
            <span className="text-gray-600 text-sm">Chưa có tài khoản? </span>
            <Link to="/register" className="text-orange-500 text-sm hover:underline font-medium">Đăng ký ngay</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
