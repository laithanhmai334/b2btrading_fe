import { Link } from 'react-router';
import { ArrowLeft, Upload, FileText, Calculator, Info } from 'lucide-react';
import { useState, useEffect } from 'react';

// Bảng giá vật liệu thô (VNĐ/kg)
const MATERIAL_PRICES = {
  'steel-ct3': 18000,      // Thép CT3
  'steel-ss400': 19500,    // Thép SS400
  'stainless-304': 125000, // Inox 304
  'aluminum-6061': 85000,  // Nhôm 6061
};

// Công đoạn gia công (VNĐ/kg)
const PROCESS_COSTS = {
  rolling: 3500,    // Cán
  cutting: 2800,    // Cắt
  welding: 8500,    // Hàn
  painting: 12000,  // Sơn
};

// Vận chuyển (VNĐ/km/tấn)
const SHIPPING_RATE = 15000;

interface PriceBreakdown {
  materialCost: number;
  rollingCost: number;
  cuttingCost: number;
  weldingCost: number;
  paintingCost: number;
  shippingCost: number;
  subtotal: number;
  vat: number;
  total: number;
  weight: number;
}

export function CreateRFQ() {
  const [formData, setFormData] = useState({
    productName: '',
    material: '',
    thickness: '',
    length: '',
    width: '',
    height: '',
    quantity: '',
    distance: '50', // km
    needRolling: true,
    needCutting: true,
    needWelding: true,
    needPainting: false,
    isReturningCustomer: false,
  });

  const [priceBreakdown, setPriceBreakdown] = useState<PriceBreakdown | null>(null);

  // Tính toán giá tự động
  useEffect(() => {
    if (
      formData.material &&
      formData.thickness &&
      formData.length &&
      formData.width &&
      formData.quantity
    ) {
      calculatePrice();
    }
  }, [formData]);

  const calculatePrice = () => {
    const thickness = parseFloat(formData.thickness) || 0;
    const length = parseFloat(formData.length) || 0;
    const width = parseFloat(formData.width) || 0;
    const quantity = parseInt(formData.quantity) || 0;
    const distance = parseFloat(formData.distance) || 0;

    // Tính khối lượng (giả sử tỷ trọng thép 7850 kg/m³)
    const volume = (length / 1000) * (width / 1000) * (thickness / 1000); // m³
    const weightPerUnit = volume * 7850; // kg
    const totalWeight = weightPerUnit * quantity;

    // 1. Vật liệu thô
    const materialPrice = MATERIAL_PRICES[formData.material as keyof typeof MATERIAL_PRICES] || 0;
    const materialCost = totalWeight * materialPrice;

    // 2. Cán
    const rollingCost = formData.needRolling ? totalWeight * PROCESS_COSTS.rolling : 0;

    // 3. Cắt
    const cuttingCost = formData.needCutting ? totalWeight * PROCESS_COSTS.cutting : 0;

    // 4. Hàn
    const weldingCost = formData.needWelding ? totalWeight * PROCESS_COSTS.welding : 0;

    // 5. Sơn (nếu có)
    const paintingCost = formData.needPainting ? totalWeight * PROCESS_COSTS.painting : 0;

    // 6. Vận chuyển
    const shippingCost = (totalWeight / 1000) * distance * SHIPPING_RATE;

    // Tổng trước VAT
    const subtotal = materialCost + rollingCost + cuttingCost + weldingCost + paintingCost + shippingCost;

    // VAT 10%
    const vat = subtotal * 0.1;

    // Tổng
    const total = subtotal + vat;

    setPriceBreakdown({
      materialCost,
      rollingCost,
      cuttingCost,
      weldingCost,
      paintingCost,
      shippingCost,
      subtotal,
      vat,
      total,
      weight: totalWeight,
    });
  };

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const estimatedDays = formData.quantity ? Math.ceil(parseInt(formData.quantity) / 10) + 14 : 15;

  // Điều kiện thanh toán
  const paymentTerms = formData.isReturningCustomer
    ? [
        { stage: 'Sau khi ký hợp đồng', percent: 30 },
        { stage: 'Khi bắt đầu sản xuất', percent: 40 },
        { stage: 'Khi giao hàng hoàn tất', percent: 30 },
      ]
    : [
        { stage: 'Ứng trước khi ký hợp đồng', percent: 30 },
        { stage: 'Thanh toán đợt 2', percent: 0, note: 'Chưa có công nợ' },
      ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition mb-4">
            <ArrowLeft className="w-5 h-5" />
            <span>Quay lại Dashboard</span>
          </Link>
          <h1 className="font-['Poppins'] text-3xl text-gray-900 mb-2">Tạo yêu cầu báo giá (RFQ)</h1>
          <p className="text-gray-600">Điền thông tin chi tiết để nhận báo giá chính xác với tính năng tự động tính giá</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Technical Information */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Thông tin kỹ thuật</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-900 font-medium mb-2">Tên sản phẩm *</label>
                  <input
                    type="text"
                    placeholder="VD: Khung sắt chữ I 200x100"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Vật liệu *</label>
                    <select
                      value={formData.material}
                      onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Chọn vật liệu</option>
                      <option value="steel-ct3">Thép CT3 (18,000đ/kg)</option>
                      <option value="steel-ss400">Thép SS400 (19,500đ/kg)</option>
                      <option value="stainless-304">Inox 304 (125,000đ/kg)</option>
                      <option value="aluminum-6061">Nhôm 6061 (85,000đ/kg)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Độ dày (mm) *</label>
                    <input
                      type="number"
                      placeholder="VD: 2.5"
                      value={formData.thickness}
                      onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Chiều dài (mm) *</label>
                    <input
                      type="number"
                      placeholder="VD: 2000"
                      value={formData.length}
                      onChange={(e) => setFormData({ ...formData, length: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Chiều rộng (mm) *</label>
                    <input
                      type="number"
                      placeholder="VD: 1000"
                      value={formData.width}
                      onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-900 font-medium mb-2">Số lượng *</label>
                    <input
                      type="number"
                      placeholder="VD: 100"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-900 font-medium mb-2">Khoảng cách giao hàng (km)</label>
                  <input
                    type="number"
                    value={formData.distance}
                    onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Công đoạn gia công */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Công đoạn gia công</h2>

              <div className="space-y-4">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.needRolling}
                    onChange={(e) => setFormData({ ...formData, needRolling: e.target.checked })}
                    className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-gray-900">Cán (3,500đ/kg)</span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.needCutting}
                    onChange={(e) => setFormData({ ...formData, needCutting: e.target.checked })}
                    className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-gray-900">Cắt (2,800đ/kg)</span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.needWelding}
                    onChange={(e) => setFormData({ ...formData, needWelding: e.target.checked })}
                    className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-gray-900">Hàn (8,500đ/kg)</span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.needPainting}
                    onChange={(e) => setFormData({ ...formData, needPainting: e.target.checked })}
                    className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-gray-900">Sơn (12,000đ/kg)</span>
                </label>
              </div>
            </div>

            {/* Điều kiện khách hàng */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Điều kiện thanh toán</h2>

              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={formData.isReturningCustomer}
                  onChange={(e) => setFormData({ ...formData, isReturningCustomer: e.target.checked })}
                  className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500 mt-0.5"
                />
                <div>
                  <span className="text-gray-900 font-medium">Khách hàng thân thiết (có công nợ 30-45 ngày)</span>
                  <p className="text-sm text-gray-600 mt-1">
                    Nếu bạn đã từng giao dịch với Kim Long, chọn mục này để được hỗ trợ công nợ
                  </p>
                </div>
              </label>
            </div>

            {/* Upload bản vẽ */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
              <h2 className="font-['Poppins'] text-xl text-gray-900 mb-6">Upload bản vẽ</h2>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-orange-500 transition cursor-pointer bg-gray-50">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 mb-2">Kéo thả file vào đây hoặc click để chọn</p>
                <p className="text-gray-500 text-sm">Hỗ trợ PDF, DWG, PNG, JPG (tối đa 20MB)</p>
              </div>
            </div>
          </div>

          {/* Right Column - Price Breakdown */}
          <div className="lg:col-span-1 space-y-6">
            {/* Bảng tính giá */}
            <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-sm sticky top-6">
              <div className="flex items-center gap-2 mb-6">
                <Calculator className="w-5 h-5 text-orange-600" />
                <h3 className="font-['Poppins'] text-lg text-gray-900">Bảng tính giá tự động</h3>
              </div>

              {priceBreakdown ? (
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Khối lượng ước tính</div>
                    <div className="text-gray-900 font-medium">{priceBreakdown.weight.toFixed(2)} kg</div>
                  </div>

                  <div className="space-y-3 pb-4 border-b border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Vật liệu thô</span>
                      <span className="text-gray-900">{formatMoney(priceBreakdown.materialCost)}</span>
                    </div>

                    {formData.needRolling && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Cán</span>
                        <span className="text-gray-900">{formatMoney(priceBreakdown.rollingCost)}</span>
                      </div>
                    )}

                    {formData.needCutting && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Cắt</span>
                        <span className="text-gray-900">{formatMoney(priceBreakdown.cuttingCost)}</span>
                      </div>
                    )}

                    {formData.needWelding && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Hàn</span>
                        <span className="text-gray-900">{formatMoney(priceBreakdown.weldingCost)}</span>
                      </div>
                    )}

                    {formData.needPainting && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Sơn</span>
                        <span className="text-gray-900">{formatMoney(priceBreakdown.paintingCost)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Vận chuyển ({formData.distance}km)</span>
                      <span className="text-gray-900">{formatMoney(priceBreakdown.shippingCost)}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pb-4 border-b border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tạm tính</span>
                      <span className="text-gray-900">{formatMoney(priceBreakdown.subtotal)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600">VAT 10%</span>
                      <span className="text-gray-900">{formatMoney(priceBreakdown.vat)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-medium">Tổng cộng</span>
                    <span className="text-orange-600 font-['Poppins'] text-2xl">{formatMoney(priceBreakdown.total)}</span>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm text-blue-900 font-medium mb-1">Thời gian sản xuất</div>
                    <div className="text-blue-700">{estimatedDays} ngày làm việc</div>
                  </div>

                  {/* Điều kiện thanh toán */}
                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="text-sm text-orange-900 font-medium mb-3">
                      {formData.isReturningCustomer ? 'Khách hàng thân thiết' : 'Khách hàng mới'}
                    </div>
                    <div className="space-y-2">
                      {paymentTerms.map((term, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-orange-800">{term.stage}</span>
                          <span className="text-orange-900 font-medium">
                            {term.percent > 0 ? `${term.percent}%` : term.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-medium shadow-md">
                    Gửi yêu cầu báo giá
                  </button>

                  <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium">
                    Lưu nháp
                  </button>

                  <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                    <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-gray-600">
                      Đây là giá tham khảo tự động. Báo giá chính thức sẽ được gửi sau khi xem xét bản vẽ chi tiết.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calculator className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">Điền đủ thông tin để xem giá tự động</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
