// Kim Long Steel B2B Platform Theme
// Industrial, professional, clean design

export const theme = {
  colors: {
    // Primary - Kim Long Orange
    primary: {
      DEFAULT: '#F97316',
      light: '#FB923C',
      dark: '#EA580C',
    },

    // Backgrounds - Light, clean industrial
    background: {
      main: '#F8FAFC',      // Light gray-blue
      card: '#FFFFFF',
      sidebar: '#1E293B',   // Navy for sidebar
      hover: '#F1F5F9',
    },

    // Text
    text: {
      primary: '#0F172A',
      secondary: '#475569',
      muted: '#94A3B8',
      inverse: '#FFFFFF',
    },

    // Status colors
    status: {
      pending: '#F59E0B',     // Chờ xử lý
      processing: '#3B82F6',  // Đang xử lý
      success: '#10B981',     // Thành công
      warning: '#F59E0B',     // Cảnh báo
      error: '#EF4444',       // Lỗi/Quá hạn
      info: '#06B6D4',
    },

    // Borders
    border: {
      light: '#E2E8F0',
      DEFAULT: '#CBD5E1',
      dark: '#94A3B8',
    },
  },

  // Process status mappings
  processStatus: {
    // RFQ Status
    rfq: {
      'draft': { label: 'Bản nháp', color: '#94A3B8' },
      'submitted': { label: 'Đã gửi', color: '#3B82F6' },
      'quoted': { label: 'Đã báo giá', color: '#10B981' },
      'rejected': { label: 'Từ chối', color: '#EF4444' },
    },

    // Order Status
    order: {
      'pending': { label: 'Chờ xử lý', color: '#F59E0B' },
      'confirmed': { label: 'Đã xác nhận', color: '#3B82F6' },
      'manufacturing': { label: 'Đang sản xuất', color: '#8B5CF6' },
      'quality_check': { label: 'Kiểm tra chất lượng', color: '#06B6D4' },
      'shipping': { label: 'Đang giao hàng', color: '#F59E0B' },
      'delivered': { label: 'Đã giao hàng', color: '#10B981' },
      'cancelled': { label: 'Đã hủy', color: '#EF4444' },
    },

    // Payment Status
    payment: {
      'unpaid': { label: 'Chưa thanh toán', color: '#EF4444' },
      'partial': { label: 'Thanh toán một phần', color: '#F59E0B' },
      'paid': { label: 'Đã thanh toán', color: '#10B981' },
      'overdue': { label: 'Quá hạn', color: '#DC2626' },
    },

    // Contract Status
    contract: {
      'draft': { label: 'Bản nháp', color: '#94A3B8' },
      'pending': { label: 'Chờ ký', color: '#F59E0B' },
      'signed': { label: 'Đã ký', color: '#10B981' },
      'completed': { label: 'Hoàn thành', color: '#10B981' },
      'cancelled': { label: 'Đã hủy', color: '#EF4444' },
    },

    // Company verification
    company: {
      'pending': { label: 'Chờ duyệt', color: '#F59E0B' },
      'verified': { label: 'Đã xác minh', color: '#10B981' },
      'rejected': { label: 'Từ chối', color: '#EF4444' },
      'locked': { label: 'Đã khóa', color: '#DC2626' },
    },
  },
};

export type ProcessStatusType = keyof typeof theme.processStatus;
export type StatusKey<T extends ProcessStatusType> = keyof typeof theme.processStatus[T];
