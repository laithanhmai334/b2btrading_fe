import { Link } from 'react-router';
import { ArrowLeft, Send, Paperclip, Pin, FileText, CheckCircle, Clock, DollarSign } from 'lucide-react';

const messages = [
  {
    id: 1,
    sender: 'seller',
    text: 'Xin chào! Chúng tôi đã nhận được yêu cầu báo giá của bạn.',
    time: '10:30',
    type: 'text'
  },
  {
    id: 2,
    sender: 'buyer',
    text: 'Chào bạn, tôi muốn hỏi thêm về thời gian giao hàng.',
    time: '10:32',
    type: 'text'
  },
  {
    id: 3,
    sender: 'seller',
    text: 'Thời gian sản xuất dự kiến là 15-20 ngày kể từ khi ký hợp đồng.',
    time: '10:35',
    type: 'text'
  },
  {
    id: 4,
    sender: 'seller',
    text: 'Đây là báo giá chi tiết cho yêu cầu của bạn.',
    time: '10:36',
    type: 'file',
    file: { name: 'bao-gia-rfq-2345.pdf', size: '1.2 MB' }
  },
  {
    id: 5,
    sender: 'buyer',
    text: 'Giá này có bao gồm vận chuyển chưa?',
    time: '10:40',
    type: 'text'
  },
  {
    id: 6,
    sender: 'seller',
    text: 'Có, giá đã bao gồm vận chuyển miễn phí nội thành TP.HCM.',
    time: '10:42',
    type: 'text'
  },
];

export function Chat() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#1F2937] flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#1F2937]/80 backdrop-blur-md p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-gray-300 hover:text-white transition">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-['Poppins'] text-lg text-white">Thương lượng #RFQ-2345</h1>
              <p className="text-gray-400 font-['Inter'] text-sm">Kim Long Steel - Bộ phận kinh doanh</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-[#10B981]/10 text-[#10B981] rounded-full font-['Inter'] text-sm border border-[#10B981]/30">
              Đang thương lượng
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="container mx-auto max-w-4xl">
              {/* Timeline marker */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-white/10"></div>
                <span className="text-gray-400 font-['Inter'] text-sm">Hôm nay, 10:30</span>
                <div className="flex-1 h-px bg-white/10"></div>
              </div>

              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 mb-4 ${message.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}>
                  {message.sender === 'seller' && (
                    <div className="w-10 h-10 rounded-full bg-[#F97316]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#F97316] font-['Poppins']">KL</span>
                    </div>
                  )}

                  <div className={`max-w-xl ${message.sender === 'buyer' ? 'order-2' : 'order-1'}`}>
                    {message.type === 'text' && (
                      <div className={`px-4 py-3 rounded-2xl ${
                        message.sender === 'buyer'
                          ? 'bg-[#3B82F6] text-white'
                          : 'bg-white/10 text-white'
                      }`}>
                        <p className="font-['Inter']">{message.text}</p>
                      </div>
                    )}

                    {message.type === 'file' && (
                      <div className={`${
                        message.sender === 'buyer'
                          ? 'bg-[#3B82F6]/20 border-[#3B82F6]/30'
                          : 'bg-white/10 border-white/20'
                      } border rounded-2xl p-4`}>
                        <p className="text-white font-['Inter'] mb-3">{message.text}</p>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                          <FileText className="w-5 h-5 text-[#F97316]" />
                          <div className="flex-1">
                            <div className="text-white font-['Inter'] text-sm">{message.file?.name}</div>
                            <div className="text-gray-400 font-['Inter'] text-xs">{message.file?.size}</div>
                          </div>
                          <button className="text-[#F97316] font-['Inter'] text-sm hover:underline">Tải về</button>
                        </div>
                      </div>
                    )}

                    <div className={`flex items-center gap-2 mt-1 ${message.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-gray-400 font-['Inter'] text-xs">{message.time}</span>
                    </div>
                  </div>

                  {message.sender === 'buyer' && (
                    <div className="w-10 h-10 rounded-full bg-[#3B82F6]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-[#3B82F6] font-['Poppins']">U</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-white/10 bg-[#1F2937]/80 backdrop-blur-md p-4">
            <div className="container mx-auto max-w-4xl">
              <div className="flex items-end gap-3">
                <button className="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition border border-white/10">
                  <Paperclip className="w-5 h-5 text-gray-400" />
                </button>

                <div className="flex-1">
                  <textarea
                    placeholder="Nhập tin nhắn..."
                    rows={1}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent resize-none"
                  />
                </div>

                <button className="p-3 bg-[#F97316] rounded-lg hover:bg-[#F97316]/90 transition">
                  <Send className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="w-80 border-l border-white/10 bg-[#1F2937]/50 backdrop-blur-md overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Deal Status */}
            <div>
              <h3 className="font-['Poppins'] text-white mb-4 flex items-center gap-2">
                <Pin className="w-4 h-4 text-[#F97316]" />
                Trạng thái giao dịch
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-gray-400 font-['Inter'] text-sm">Trạng thái</span>
                  <span className="text-[#10B981] font-['Inter'] text-sm">Thương lượng</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-gray-400 font-['Inter'] text-sm">Giá hiện tại</span>
                  <span className="text-white font-['Poppins']">₫125M</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-gray-400 font-['Inter'] text-sm">Deadline</span>
                  <span className="text-white font-['Inter'] text-sm">30/05/2026</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="font-['Poppins'] text-white mb-4">Timeline giao dịch</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-px h-full bg-white/10 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="text-white font-['Inter'] text-sm mb-1">RFQ gửi</div>
                    <div className="text-gray-400 font-['Inter'] text-xs">10/05/2026 09:00</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-px h-full bg-white/10 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="text-white font-['Inter'] text-sm mb-1">Báo giá nhận</div>
                    <div className="text-gray-400 font-['Inter'] text-xs">11/05/2026 10:30</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#F97316] flex items-center justify-center">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-px h-full bg-white/10 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="text-white font-['Inter'] text-sm mb-1">Thương lượng</div>
                    <div className="text-gray-400 font-['Inter'] text-xs">Đang diễn ra</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="w-px h-full bg-white/10 mt-2"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="text-gray-400 font-['Inter'] text-sm mb-1">Ký hợp đồng</div>
                    <div className="text-gray-500 font-['Inter'] text-xs">Chưa hoàn thành</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-gray-400 font-['Inter'] text-sm mb-1">Thanh toán</div>
                    <div className="text-gray-500 font-['Inter'] text-xs">Chưa hoàn thành</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <button className="w-full py-3 bg-[#F97316] text-white rounded-lg hover:bg-[#F97316]/90 transition font-['Inter']">
                Gửi báo giá mới
              </button>
              <button className="w-full py-3 bg-[#10B981] text-white rounded-lg hover:bg-[#10B981]/90 transition font-['Inter']">
                Chấp nhận & ký HĐ
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
