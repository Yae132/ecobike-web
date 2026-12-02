export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export type VehicleType = 'BICYCLE' | 'E_BICYCLE' | 'E_MOTORBIKE' | 'ACCESSORY';

export type UserRole =
  | 'CUSTOMER'
  | 'SALES_STAFF'
  | 'WAREHOUSE_STAFF'
  | 'TECHNICIAN'
  | 'ACCOUNTANT'
  | 'MANAGER'
  | 'OWNER'
  | 'ADMIN';

export type ProductGroup = 'VEHICLE' | 'ACCESSORY';

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  productGroup?: ProductGroup;
  vehicleType: VehicleType;
  frameSpec?: string;
  batterySpec?: string;
  price: number;
  stock: number;
  minQuantity?: number; // UC29: Ngưỡng tồn kho tối thiểu (min_quantity)
  status: StockStatus;
  specs: string;
  description: string;
  technicalSpecs: { label: string; value: string }[];
  warrantyMonths: number;
}

export interface Promotion {
  code: string;
  type: 'PERCENT' | 'FIXED';
  value: number;
  maxDiscount?: number;
  minOrderValue?: number;
  description: string;
  active: boolean;
  stackable?: false; // UC48: Luôn tắt cộng dồn
}

export interface DemoAccount {
  id: string;
  username: string;
  password: string;
  fullName: string;
  role: UserRole;
  roleLabel: string;
  department: string;
  email: string;
  phone: string;
  isActive?: boolean;
  isLocked?: boolean; // UC62: Trạng thái khóa tài khoản
  mustChangePassword?: boolean; // UC60 & UC63: Cờ bắt buộc đổi mật khẩu ở lần đăng nhập kế tiếp
  linkedEmployeeCode?: string;
  createdAt?: string;
}

export interface PasswordValidationResult {
  isValid: boolean;
  lengthOk: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export interface CartItem {
  productCode: string;
  quantity: number;
}

export type ShippingMethod = 'STANDARD' | 'EXPRESS' | 'STORE_PICKUP';

export type PaymentMethod = 'BANK_TRANSFER' | 'CASH';

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'POS_DRAFT'
  | 'PAID'
  | 'SHIPPING'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURN_REQUESTED'
  | 'COMPLETED'
  | 'PENDING'
  | 'WARRANTY';

export type PaymentStatus = 'UNPAID' | 'PAID';

export type ShippingStatus =
  | 'WAITING_CONFIRM'
  | 'PACKING'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'RETURN_PENDING';

export interface OrderRecord {
  id: string;
  customerUsername?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress?: string;
  shippingMethod?: ShippingMethod;
  shippingStatus?: ShippingStatus;
  items: { productCode: string; productName: string; quantity: number; unitPrice: number }[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  total: number;
  createdAt: string;
  status: OrderStatus;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paidAt?: string;
  invoiceId?: string;
  cancelReason?: string;
  cancelRequestedAt?: string;
  returnReason?: string;
  returnRequestedAt?: string;
  channel: 'ONLINE' | 'POS';
}

export interface WarrantyFrameRecord {
  frameNumber: string;
  productCode: string;
  productName: string;
  vehicleType: VehicleType;
  orderId: string;
  customerUsername: string;
  customerName: string;
  customerPhone: string;
  purchaseDate: string;
  vehicleWarrantyMonths: number;
  vehicleWarrantyUntil: string;
  vehicleWarrantyStatus: 'ACTIVE' | 'EXPIRED';
  batteryWarrantyMonths: number;
  batteryWarrantyUntil: string;
  batteryWarrantyStatus: 'ACTIVE' | 'EXPIRED' | 'NOT_APPLICABLE';
  policyVersion: string;
  policySummary: string;
}

export type WarrantyEligibilityStatus = 'PENDING_CHECK' | 'ELIGIBLE' | 'INELIGIBLE';

export interface WarrantyRequestRecord {
  id: string;
  frameNumber: string;
  productCode: string;
  productName: string;
  customerUsername: string;
  customerName: string;
  customerPhone: string;
  issueDescription: string;
  createdAt: string;
  status: 'RECEIVED' | 'IN_PROGRESS' | 'COMPLETED';
  policyVersion: string;
  // UC33: Tiếp nhận yêu cầu bảo hành (nhận xe & ghi tình trạng ban đầu)
  vehicleReceived?: boolean;
  initialCondition?: string;
  receivedAt?: string;
  receivedBy?: string;
  // UC34: Kiểm tra điều kiện bảo hành (bằng chứng kỹ thuật & kết luận ELIGIBLE | INELIGIBLE)
  technicalEvidence?: string;
  eligibilityConclusion?: WarrantyEligibilityStatus;
  checkedAt?: string;
  checkedBy?: string;
  linkedRepairId?: string;
}

export type FeedbackType = 'FEEDBACK' | 'COMPLAINT';

// UC49: Tin nhắn phản hồi dạng chỉ thêm mới (append-only)
export interface FeedbackReplyMessage {
  id: string;
  senderName: string;
  senderRole: string;
  message: string;
  createdAt: string;
}

export interface FeedbackRecord {
  id: string;
  type: FeedbackType;
  orderId: string;
  customerUsername: string;
  customerName: string;
  customerPhone: string;
  content: string;
  createdAt: string;
  status: 'SUBMITTED' | 'RESOLVED';
  // UC49: Phân công nhân viên xử lý & danh sách tin nhắn phản hồi chỉ thêm mới (append-only)
  assignedStaffUsername?: string;
  assignedStaffName?: string;
  replies?: FeedbackReplyMessage[];
}

// UC22: Lập / điều chỉnh hóa đơn (ORIGINAL | ADJUSTMENT)
export type InvoiceType = 'ORIGINAL' | 'ADJUSTMENT';

export interface InvoiceRecord {
  id: string;
  orderId: string;
  invoiceType: InvoiceType;
  parentInvoiceId?: string;
  customerName: string;
  customerPhone: string;
  taxCode?: string;
  originalAmount: number;
  adjustedAmount: number;
  adjustmentReason?: string;
  createdAt: string;
  createdBy: string;
  status: 'ISSUED';
}

// UC24: Quản lý thông tin khách hàng (có checkbox bắt buộc "Khách đồng ý lưu thông tin")
export interface CustomerProfileRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  consentAccepted: boolean;
  consentTimestamp: string;
  note?: string;
  updatedAt: string;
}

// UC25 & UC51: Tiếp nhận đổi trả & Duyệt đổi trả thông thường (MANAGER)
export type ReturnIntakeStatus = 'PENDING_INTAKE' | 'DOCS_VERIFIED' | 'RECEIVED_COMPLETED';
export type ReturnManagerApprovalStatus = 'PENDING_MANAGER' | 'APPROVED' | 'REJECTED';

export interface ReturnReceiptRecord {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  productSummary: string;
  returnReason: string;
  requestedAt: string;
  docsVerified: boolean;
  docsNote?: string;
  actualCondition: string;
  intakeStatus: ReturnIntakeStatus;
  processedAt?: string;
  processedBy?: string;
  // UC51: Duyệt đổi trả thông thường trong chính sách (kèm lý do duyệt/từ chối)
  withinPolicy?: boolean;
  policyCheckSummary?: string;
  managerApprovalStatus?: ReturnManagerApprovalStatus;
  managerDecisionReason?: string;
  managerReviewedAt?: string;
  managerReviewedBy?: string;
}

// UC27: Nhập hàng & Kiểm tra QC (Đạt + Không đạt + Chờ = Tổng nhận, tự động cộng tồn khả dụng cho Đạt QC)
export interface InboundQcReceiptRecord {
  id: string;
  productCode: string;
  productName: string;
  supplierName: string;
  receivedQty: number;
  passedQty: number;
  failedQty: number;
  pendingQty: number;
  stockBefore: number;
  stockAfter: number;
  note?: string;
  createdAt: string;
  createdBy: string;
}

// UC28: Giữ hàng / Xuất kho (chọn đơn hàng đã xác nhận, chọn số khung vehicle_unit AVAILABLE để gán và xuất kho)
export type VehicleUnitStatus = 'AVAILABLE' | 'RESERVED' | 'ISSUED';

export interface VehicleUnitRecord {
  frameNumber: string;
  productCode: string;
  productName: string;
  vehicleType: VehicleType;
  status: VehicleUnitStatus;
  warehouseLocation: string;
  assignedOrderId?: string;
  updatedAt: string;
}

export interface OutboundIssueRecord {
  id: string;
  orderId: string;
  customerName: string;
  productCode: string;
  productName: string;
  frameNumber: string;
  actionType: 'RESERVE_ONLY' | 'ISSUE_OUTBOUND';
  unitStatusAfter: VehicleUnitStatus;
  orderStatusAfter: OrderStatus;
  createdAt: string;
  createdBy: string;
}

// UC30: Kiểm kê kho (nhập số lượng kiểm đếm thực tế so với tồn hệ thống, tự tính Chênh lệch, lưu phiếu không tự sửa tồn ngay)
export interface StocktakeItemLine {
  productCode: string;
  productName: string;
  systemStock: number;
  actualCount: number;
  variance: number; // actualCount - systemStock
}

export interface StocktakeReceiptRecord {
  id: string;
  createdAt: string;
  createdBy: string;
  note: string;
  items: StocktakeItemLine[];
  totalSystemStock: number;
  totalActualCount: number;
  totalVariance: number;
  mismatchedSkuCount: number;
  status: 'SAVED_NO_AUTO_ADJUST'; // Lưu phiếu kiểm kê (không tự sửa tồn ngay)
}

// UC31 & UC50: Lập đơn đặt hàng nhập (PO) & Duyệt đơn nhập thông thường (<= 50.000.000đ, chặn tự duyệt đơn của mình)
export type PurchaseOrderStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'RECEIVED';

export interface PurchaseOrderRecord {
  id: string;
  supplierName: string;
  productCode: string;
  productName: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  note?: string;
  status: PurchaseOrderStatus;
  createdAt: string;
  createdBy: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewReason?: string;
}

// UC32: Theo dõi vận chuyển (bảng vận đơn tách rõ INBOUND nhập và OUTBOUND giao khách, có nút cập nhật sang DELIVERED)
export type ShipmentDirection = 'INBOUND' | 'OUTBOUND';
export type ShipmentTrackingStatus = 'PREPARING' | 'IN_TRANSIT' | 'DELIVERED';

export interface ShipmentTrackingRecord {
  id: string;
  direction: ShipmentDirection; // INBOUND | OUTBOUND
  referenceCode: string; // Mã PO (cho INBOUND) hoặc Mã Đơn hàng (cho OUTBOUND)
  partnerOrCustomer: string;
  productSummary: string;
  carrierName: string;
  routeSummary: string;
  status: ShipmentTrackingStatus;
  updatedAt: string;
  deliveredAt?: string;
}

// UC35, UC36, UC37: Phân hệ Bảo hành / Sửa chữa (TECHNICIAN) - Phiếu sửa chữa & Phụ tùng & Tiến độ
export type RepairServiceType = 'WARRANTY_REPAIR' | 'SERVICE_REPAIR'; // Bảo hành (miễn phí) | Sửa dịch vụ (có báo giá)
export type RepairMilestoneStatus =
  | 'RECEIVED'
  | 'IN_PROGRESS'
  | 'QC_DONE'
  | 'READY'
  | 'DELIVERED';

export interface RepairPartTransaction {
  id: string;
  partCode: string;
  partName: string;
  actionType: 'ISSUE_PART' | 'RETURN_PART'; // Xuất dùng | Hoàn kho
  quantity: number;
  unitPrice: number;
  createdAt: string;
  createdBy: string;
}

export interface RepairProgressLog {
  id: string;
  milestone: RepairMilestoneStatus;
  technicalNote: string;
  oldPartSerial?: string;
  newPartSerial?: string;
  updatedAt: string;
  updatedBy: string;
}

export interface RepairTicketRecord {
  id: string;
  warrantyRequestId?: string; // Liên kết WR001, WR002... (nếu có)
  repairType: RepairServiceType; // WARRANTY_REPAIR | SERVICE_REPAIR
  frameNumber: string;
  productCode: string;
  productName: string;
  customerName: string;
  customerPhone: string;
  issueSummary: string;
  quotedAmount: number;
  // UC35: Nếu sửa dịch vụ (không bảo hành) thì bắt buộc tích "Khách đã đồng ý báo giá" mới được bấm Bắt đầu sửa
  customerQuoteApproved: boolean;
  milestone: RepairMilestoneStatus; // RECEIVED -> IN_PROGRESS -> QC_DONE -> READY -> DELIVERED
  technicalNote: string;
  oldPartSerial: string;
  newPartSerial: string;
  partTransactions: RepairPartTransaction[];
  progressLogs: RepairProgressLog[];
  createdAt: string;
  updatedAt: string;
  assignedTechnician: string;
}

// =========================================================================
// UC38, UC39, UC40, UC41: PHẦN 1 PHÂN HỆ KẾ TOÁN (VAI TRÒ ACCOUNTANT)
// =========================================================================

// UC39: Đối soát giao dịch thanh toán (Số tiền kỳ vọng vs Số tiền cổng thanh toán/ngân hàng -> MATCHED | MISMATCH + Chênh lệch)
export type ReconciliationStatus = 'MATCHED' | 'MISMATCH';

export interface PaymentReconciliationRecord {
  id: string;
  referenceCode: string; // Mã đơn hàng hoặc Mã hóa đơn (VD: ORD101, HD-2026-0101)
  paymentChannel: string; // VD: VietQR / Napas 247, VNPay Gateway, Chuyển khoản Vietcombank
  expectedAmount: number;
  actualGatewayAmount: number;
  discrepancyAmount: number; // actualGatewayAmount - expectedAmount
  status: ReconciliationStatus; // MATCHED | MISMATCH
  note: string;
  reconciledAt: string;
  reconciledBy: string;
}

// UC40 & UC41: Quản lý & đối soát công nợ (Nhà cung cấp SUPPLIER & Khách hàng CUSTOMER, tự tính Dư nợ = Tổng - Đã trả)
export type DebtPartnerType = 'SUPPLIER' | 'CUSTOMER';

export interface DebtLedgerRecord {
  id: string;
  partnerType: DebtPartnerType; // SUPPLIER | CUSTOMER
  partnerName: string;
  partnerPhone: string;
  referenceDoc: string; // Mã PO nhập kho hoặc Mã Hóa đơn / Hợp đồng
  totalAmount: number;
  paidAmount: number;
  remainingDebt: number; // totalAmount - paidAmount
  dueDate: string;
  updatedAt: string;
  status: 'OPEN' | 'SETTLED';
}

// UC41 & UC43: Sổ quỹ (Cashbook) - Ghi nhận dòng thu (IN) / dòng chi (OUT), hỗ trợ phiếu thu/chi thủ công có chứng từ & operationKey duy nhất
export type CashbookDirection = 'IN' | 'OUT';

export interface CashbookEntryRecord {
  id: string;
  direction: CashbookDirection; // IN | OUT
  category: string;
  referenceId: string;
  partnerName: string;
  amount: number;
  note: string;
  createdAt: string;
  createdBy: string;
  hasSupportingDoc?: boolean;
  operationKey?: string;
}

// UC42: Xử lý hoàn tiền cho đơn hủy / đổi trả đủ điều kiện (validate <= số tiền đã thu, trạng thái PENDING -> SUCCESS)
export type RefundRequestType = 'CANCEL_ORDER' | 'RETURN_ORDER';
export type RefundTransactionStatus = 'ELIGIBLE' | 'PENDING' | 'SUCCESS';

export interface RefundTransactionRecord {
  id: string;
  orderId: string;
  requestRefId: string; // Mã đơn hủy hoặc Mã phiếu đổi trả (VD: RET-2026-001, ORD105-CANCEL)
  refundType: RefundRequestType;
  customerName: string;
  customerPhone: string;
  productSummary: string;
  reason: string;
  collectedAmount: number; // Số tiền đã thu thực tế từ khách
  refundAmount: number; // Số tiền hoàn (validate <= collectedAmount)
  refundMethod: string;
  status: RefundTransactionStatus; // ELIGIBLE -> PENDING -> SUCCESS
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
}

// UC47: Quản lý nhà cung cấp (Bảng danh sách NCC, form thêm/sửa mã và tên NCC)
export interface SupplierRecord {
  id: string;
  code: string; // Mã NCC (VD: NCC-ECO-01, NCC-SHIMANO-02)
  name: string; // Tên NCC
  contactPhone?: string;
  categorySummary?: string;
  updatedAt: string;
}

// UC55: Quyết định giá / chính sách bán của Owner (chọn SKU, nhập giá mới >= 0 và ngày áp dụng tương lai, lưu vào bảng lịch sử giá chờ hiệu lực)
export interface PricePolicyDecisionRecord {
  id: string;
  productCode: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  effectiveDate: string; // YYYY-MM-DD (ngày áp dụng tương lai)
  policyNote: string;
  status: 'PENDING_EFFECTIVE' | 'EFFECTIVE';
  createdAt: string;
  decidedBy: string;
}

// UC56: Duyệt giảm giá vượt mức (chỉ cho duyệt khi đơn chưa thanh toán UNPAID)
export interface OwnerDiscountExceptionRecord {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  productSummary: string;
  orderSubtotal: number;
  currentDiscount: number;
  requestedExtraDiscount: number; // Số tiền giảm vượt mức đề xuất thêm
  proposedFinalTotal: number;
  paymentStatus: 'UNPAID' | 'PAID';
  requestedBy: string;
  requestReason: string;
  requestedAt: string;
  status: 'PENDING_OWNER' | 'APPROVED' | 'REJECTED';
  ownerNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

// UC57: Duyệt ngoại lệ đổi trả / bảo hành (bắt buộc có bằng chứng kỹ thuật technicalEvidence)
export interface OwnerPolicyExceptionRecord {
  id: string;
  exceptionType: 'WARRANTY_EXCEPTION' | 'RETURN_EXCEPTION';
  referenceCode: string; // VD: WR001-EX, RET-2026-103-EX
  frameOrOrderCode: string; // VD: DEMO-FRAME-002 hoặc HD-2026-0101
  customerName: string;
  customerPhone: string;
  productSummary: string;
  exceptionReason: string;
  technicalEvidence: string; // Bắt buộc có bằng chứng kỹ thuật mới được duyệt
  estimatedCostImpact: number;
  requestedBy: string;
  requestedAt: string;
  status: 'PENDING_OWNER' | 'APPROVED' | 'REJECTED';
  ownerDecisionNote?: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

// UC60 & UC61: 7 Vai trò nhân sự nội bộ (Không bao gồm CUSTOMER / ACCOUNT_USER)
export type InternalStaffRole =
  | 'SALES_STAFF'
  | 'WAREHOUSE_STAFF'
  | 'TECHNICIAN'
  | 'ACCOUNTANT'
  | 'MANAGER'
  | 'OWNER'
  | 'ADMIN';

export type PermissionCode =
  | 'POS_CREATE_ORDER'
  | 'ORDER_APPROVE_DISCOUNT'
  | 'PO_CREATE'
  | 'PO_APPROVE_NORMAL'
  | 'PO_APPROVE_LARGE'
  | 'RETURN_INTAKE'
  | 'RETURN_APPROVE'
  | 'CASHBOOK_CREATE'
  | 'USER_RBAC_ADMIN';

export interface RolePermissionMatrixState {
  permissionsByRole: Record<InternalStaffRole, PermissionCode[]>;
  inheritsFrom: Record<InternalStaffRole, InternalStaffRole | ''>;
  updatedAt: string;
  updatedBy: string;
}

// UC64: Nhật ký hệ thống (audit_logs) chỉ đọc (Read-only, không có nút sửa/xóa)
export type AuditLogActionType =
  | 'LOGIN_SUCCESS'
  | 'PASSWORD_CHANGED'
  | 'STAFF_ACCOUNT_CREATED'
  | 'PERMISSION_MATRIX_UPDATED'
  | 'ACCOUNT_LOCKED'
  | 'ACCOUNT_UNLOCKED'
  | 'PASSWORD_RESET_BY_ADMIN'
  | 'PO_APPROVED'
  | 'EXCEPTION_APPROVED';

export interface AuditLogRecord {
  id: string;
  timestamp: string;
  action: AuditLogActionType;
  actorUsername: string;
  actorRole: string;
  targetEntity: string;
  ipAddress: string;
  details: string;
  immutableHash: string;
}

const STORAGE_KEYS = {
  PRODUCTS: 'ecobike_products_v1',
  PROMOTIONS: 'ecobike_promotions_v1',
  ACCOUNTS: 'ecobike_accounts_v1',
  CURRENT_USER: 'ecobike_current_user_v1',
  CART: 'ecobike_cart_v1',
  ORDERS: 'ecobike_orders_v1',
  WARRANTY_FRAMES: 'ecobike_warranty_frames_v1',
  WARRANTY_REQUESTS: 'ecobike_warranty_requests_v1',
  FEEDBACKS: 'ecobike_feedbacks_v1',
  INVOICES: 'ecobike_invoices_v1',
  CUSTOMER_PROFILES: 'ecobike_customer_profiles_v1',
  RETURN_RECEIPTS: 'ecobike_return_receipts_v1',
  INBOUND_QC_RECEIPTS: 'ecobike_inbound_qc_receipts_v1',
  VEHICLE_UNITS: 'ecobike_vehicle_units_v1',
  OUTBOUND_ISSUES: 'ecobike_outbound_issues_v1',
  STOCKTAKE_RECEIPTS: 'ecobike_stocktake_receipts_v1',
  PURCHASE_ORDERS: 'ecobike_purchase_orders_v1',
  SHIPMENTS: 'ecobike_shipments_v1',
  REPAIR_TICKETS: 'ecobike_repair_tickets_v1',
  PAYMENT_RECONCILIATIONS: 'ecobike_payment_reconciliations_v1',
  DEBT_LEDGER: 'ecobike_debt_ledger_v1',
  CASHBOOK_ENTRIES: 'ecobike_cashbook_entries_v1',
  REFUND_TRANSACTIONS: 'ecobike_refund_transactions_v1',
  SUPPLIERS: 'ecobike_suppliers_v1',
  PRICE_DECISIONS: 'ecobike_price_decisions_v1',
  OWNER_DISCOUNT_EXCEPTIONS: 'ecobike_owner_discount_exceptions_v1',
  OWNER_POLICY_EXCEPTIONS: 'ecobike_owner_policy_exceptions_v1',
  ROLE_PERMISSION_MATRIX: 'ecobike_role_permission_matrix_v1',
  AUDIT_LOGS: 'ecobike_audit_logs_v1',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    code: 'XD001',
    name: 'Xe đạp địa hình mẫu',
    category: 'Xe đạp địa hình',
    vehicleType: 'BICYCLE',
    price: 5500000,
    stock: 3,
    status: 'LOW_STOCK',
    specs: 'Khung hợp kim nhôm 6061 · Bộ truyền động Shimano 21 tốc độ · Phanh đĩa cơ',
    description:
      'Xe đạp địa hình MTB thiết kế khí động học, khung hợp kim nhôm 6061 siêu nhẹ không mối hàn, phuộc nhún giảm xóc có khóa hành trình phù hợp cả đường phố lẫn đường đồi núi.',
    technicalSpecs: [
      { label: 'Phân loại (Vehicle Type)', value: 'BICYCLE (Xe đạp thể thao / địa hình)' },
      { label: 'Chất liệu khung sườn', value: 'Hợp kim nhôm 6061 đi dây âm sườn' },
      { label: 'Bộ truyền động', value: 'Shimano Tourney 21 tốc độ (3 đĩa trước, 7 líp sau)' },
      { label: 'Hệ thống phanh', value: 'Phanh đĩa cơ trước và sau 160mm' },
      { label: 'Kích thước bánh / Lốp', value: '27.5 inch · Lốp gai bám đường Kenda' },
      { label: 'Trọng lượng xe / Tải trọng', value: '13.5 kg · Tải trọng tối đa 130 kg' },
    ],
    warrantyMonths: 24,
  },
  {
    id: '2',
    code: 'XDD001',
    name: 'Xe đạp điện mẫu',
    category: 'Xe đạp điện',
    vehicleType: 'E_BICYCLE',
    price: 12000000,
    stock: 18,
    status: 'IN_STOCK',
    specs: 'Động cơ không chổi than 350W · Pin Lithium 48V-15Ah · Quãng đường 65km/lần sạc',
    description:
      'Xe đạp điện trợ lực thông minh trang bị pin Lithium LFP tháo rời tiện lợi, màn hình LCD hiển thị vận tốc và dung lượng pin, đạt chuẩn chống nước IP65.',
    technicalSpecs: [
      { label: 'Phân loại (Vehicle Type)', value: 'E_BICYCLE (Xe đạp điện thông minh)' },
      { label: 'Công suất động cơ', value: 'Brushless 350W (Tối đa 500W) chống nước IP65' },
      { label: 'Pin / Dung lượng', value: 'Pin Lithium-ion 48V - 15Ah (Sạc đầy trong 4.5 giờ)' },
      { label: 'Quãng đường di chuyển', value: '60 - 65 km / 1 lần sạc đầy' },
      { label: 'Vận tốc tối đa', value: '35 km/h (3 chế độ: Đạp thường, Trợ lực, Thuần điện)' },
      { label: 'Hệ thống phanh & Giảm xóc', value: 'Phanh đĩa thủy lực · Giảm xóc đôi thủy lực trước' },
    ],
    warrantyMonths: 36,
  },
  {
    id: '3',
    code: 'XTE001',
    name: 'Xe đạp trẻ em',
    category: 'Xe đạp trẻ em',
    vehicleType: 'BICYCLE',
    price: 2300000,
    stock: 0,
    status: 'OUT_OF_STOCK',
    specs: 'Bánh 16 inch có bánh phụ · Khung thép chịu lực sơn tĩnh điện · Phù hợp 4-8 tuổi',
    description:
      'Xe đạp trẻ em cao cấp với khung thép carbon chịu lực, sơn tĩnh điện 3 lớp không chì an toàn cho bé, kèm hai bánh phụ giữ thăng bằng dễ tháo lắp.',
    technicalSpecs: [
      { label: 'Phân loại (Vehicle Type)', value: 'BICYCLE (Xe đạp trẻ em)' },
      { label: 'Chất liệu khung', value: 'Hợp kim thép High-Tensile sơn tĩnh điện không độc hại' },
      { label: 'Kích thước bánh xe', value: '16 inch kèm 2 bánh phụ tập đi phát sáng' },
      { label: 'Độ tuổi / Chiều cao phù hợp', value: 'Trẻ từ 4 - 8 tuổi (Chiều cao 100cm - 130cm)' },
      { label: 'Hệ thống an toàn', value: 'Hộp chắn xích kín toàn phần · Phanh cụm trước/sau' },
      { label: 'Trọng lượng xe', value: '8.8 kg (Yên và cổ lái nâng hạ linh hoạt)' },
    ],
    warrantyMonths: 12,
  },
  {
    id: '4',
    code: 'PK001',
    name: 'Mũ bảo hiểm mẫu',
    category: 'Phụ kiện an toàn',
    vehicleType: 'ACCESSORY',
    price: 250000,
    stock: 45,
    status: 'IN_STOCK',
    specs: 'Vỏ PC đúc nguyên khối + Xốp EPS mật độ cao · Siêu nhẹ 240g · 18 khe thoáng khí',
    description:
      'Mũ bảo hiểm chuyên dụng cho xe đạp và xe đạp điện, công nghệ đúc In-Mold nguyên khối giúp hấp thụ xung lực tối ưu và thoáng mát khi di chuyển.',
    technicalSpecs: [
      { label: 'Phân loại', value: 'ACCESSORY (Phụ kiện bảo hộ xe đạp / xe điện)' },
      { label: 'Cấu tạo vỏ & Xốp', value: 'Vỏ Polycarbonate (PC) + Xốp EPS chịu lực nén cao' },
      { label: 'Trọng lượng & Khe gió', value: 'Siêu nhẹ 240g · 18 rãnh thông gió khí động học' },
      { label: 'Chu vi vòng đầu', value: 'Size M/L (54cm - 61cm) có núm xoay chỉnh size 360 độ' },
    ],
    warrantyMonths: 6,
  },
  {
    id: '5',
    code: 'XMD001',
    name: 'Xe máy điện EcoBike Evo',
    category: 'Xe máy điện',
    vehicleType: 'E_MOTORBIKE',
    price: 18500000,
    stock: 9,
    status: 'IN_STOCK',
    specs: 'Động cơ Inhub 1500W · Pin LFP 60V-25Ah · Quãng đường 95km/lần sạc · Phanh đĩa CBS',
    description:
      'Dòng xe máy điện đô thị hiệu suất cao trang bị động cơ không chổi than 1500W leo dốc khỏe, cốp rộng 22 lít và hệ thống đèn Full LED Projector.',
    technicalSpecs: [
      { label: 'Phân loại (Vehicle Type)', value: 'E_MOTORBIKE (Xe máy điện đô thị)' },
      { label: 'Động cơ điện', value: 'EcoMotor Inhub 1500W (Công suất cực đại 2400W) · Chuẩn IP67' },
      { label: 'Hệ thống Pin LFP', value: 'Pin LFP 60V - 25Ah chống cháy nổ (1000 chu kỳ sạc)' },
      { label: 'Quãng đường & Tốc độ', value: '95 km/lần sạc · Vận tốc tối đa 55 km/h' },
      { label: 'Hệ thống phanh & Lốp', value: 'Phanh đĩa CBS trước/sau · Lốp không săm 90/90-12' },
      { label: 'Tiện ích thông minh', value: 'Khóa Smartkey chống trộm, cổng sạc USB, cốp 22L' },
    ],
    warrantyMonths: 36,
  },
  {
    id: '6',
    code: 'XD002',
    name: 'Xe đạp đường phố EcoBike Touring',
    category: 'Xe đạp Touring',
    vehicleType: 'BICYCLE',
    price: 4200000,
    stock: 4,
    status: 'LOW_STOCK',
    specs: 'Khung nhôm thanh lịch · Bộ đề Shimano 7 cấp · Kèm baga sau & chắn bùn',
    description:
      'Xe đạp đường phố (City/Touring Bike) thiết kế nhẹ nhàng, tư thế ngồi thẳng lưng thoải mái, trang bị sẵn baga chở đồ và chắn bùn đi mưa.',
    technicalSpecs: [
      { label: 'Phân loại (Vehicle Type)', value: 'BICYCLE (Xe đạp đường phố Touring)' },
      { label: 'Khung sườn', value: 'Hợp kim nhôm Aluxx nhẹ, chống gỉ sét' },
      { label: 'Bộ truyền động', value: 'Shimano Revoshift 7 tốc độ vặn tay nhẹ nhàng' },
      { label: 'Bánh xe', value: '700x32C lướt nhẹ trên mặt đường nhựa' },
      { label: 'Phụ kiện đi kèm', value: 'Baga nhôm chịu tải 25kg, chắn bùn trước/sau, chân chống' },
    ],
    warrantyMonths: 24,
  },
  {
    id: '7',
    code: 'PK004',
    name: 'Má phanh đĩa Ceramic EcoBike (Bộ 2 chiếc)',
    category: 'Phụ tùng sửa chữa',
    productGroup: 'ACCESSORY',
    vehicleType: 'ACCESSORY',
    price: 180000,
    stock: 30,
    minQuantity: 10,
    status: 'IN_STOCK',
    specs: 'Hợp chất gốm Ceramic chịu nhiệt cao · Chống ồn · Tương thích phanh đĩa cơ & thủy lực 160mm',
    description:
      'Má phanh đĩa chính hãng EcoBike dùng thay thế bảo dưỡng định kỳ cho các dòng xe đạp địa hình, xe đạp điện và xe máy điện.',
    technicalSpecs: [
      { label: 'Phân loại', value: 'ACCESSORY (Phụ tùng tiêu hao / Má phanh)' },
      { label: 'Vật liệu ma sát', value: 'Hợp chất Ceramic pha đồng chống mài mòn đĩa phanh' },
      { label: 'Dòng xe tương thích', value: 'XD001, XDD001, XMD001, XD002' },
    ],
    warrantyMonths: 6,
  },
];

export const INITIAL_PROMOTIONS: Promotion[] = [
  {
    code: 'ECO10',
    type: 'PERCENT',
    value: 10,
    maxDiscount: 1000000,
    minOrderValue: 0,
    description: 'Giảm 10% giá trị đơn hàng, tối đa 1.000.000đ',
    active: true,
  },
  {
    code: 'ECO500',
    type: 'FIXED',
    value: 500000,
    minOrderValue: 5000000,
    description: 'Giảm 500.000đ cho đơn hàng từ 5.000.000đ',
    active: true,
  },
];

export const INITIAL_ACCOUNTS: DemoAccount[] = [
  {
    id: 'acc_1',
    username: 'demo_user',
    password: 'Demo@1234',
    fullName: 'Nguyễn Minh Khách',
    role: 'CUSTOMER',
    roleLabel: 'Khách hàng',
    department: 'Cửa hàng Trực tuyến',
    email: 'demo_user@ecobike.vn',
    phone: '0901234501',
    isActive: true,
  },
  {
    id: 'acc_2',
    username: 'demo_sales',
    password: 'Demo@1234',
    fullName: 'Trần Thu Bán Hàng',
    role: 'SALES_STAFF',
    roleLabel: 'Nhân viên Bán hàng / POS',
    department: 'Bán hàng / POS',
    email: 'demo_sales@ecobike.vn',
    phone: '0901234502',
    isActive: true,
  },
  {
    id: 'acc_3',
    username: 'demo_warehouse',
    password: 'Demo@1234',
    fullName: 'Lê Hoàng Thủ Kho',
    role: 'WAREHOUSE_STAFF',
    roleLabel: 'Nhân viên Kho hàng',
    department: 'Kho hàng',
    email: 'demo_warehouse@ecobike.vn',
    phone: '0901234503',
    isActive: true,
  },
  {
    id: 'acc_4',
    username: 'demo_tech',
    password: 'Demo@1234',
    fullName: 'Phạm Văn Kỹ Thuật',
    role: 'TECHNICIAN',
    roleLabel: 'Kỹ thuật viên Bảo hành',
    department: 'Bảo hành / Sửa chữa',
    email: 'demo_tech@ecobike.vn',
    phone: '0901234504',
    isActive: true,
  },
  {
    id: 'acc_5',
    username: 'demo_accountant',
    password: 'Demo@1234',
    fullName: 'Võ Thị Kế Toán',
    role: 'ACCOUNTANT',
    roleLabel: 'Kế toán viên',
    department: 'Kế toán',
    email: 'demo_accountant@ecobike.vn',
    phone: '0901234505',
    isActive: true,
  },
  {
    id: 'acc_6',
    username: 'demo_manager',
    password: 'Demo@1234',
    fullName: 'Đặng Quốc Quản Lý',
    role: 'MANAGER',
    roleLabel: 'Cửa hàng trưởng (Manager)',
    department: 'Manager',
    email: 'demo_manager@ecobike.vn',
    phone: '0901234506',
    isActive: true,
  },
  {
    id: 'acc_7',
    username: 'demo_owner',
    password: 'Demo@1234',
    fullName: 'Bùi Thanh Chủ Sở Hữu',
    role: 'OWNER',
    roleLabel: 'Chủ doanh nghiệp (Owner)',
    department: 'Owner',
    email: 'demo_owner@ecobike.vn',
    phone: '0901234507',
    isActive: true,
  },
  {
    id: 'acc_8',
    username: 'demo_admin',
    password: 'Demo@1234',
    fullName: 'Hoàng Gia Quản Trị',
    role: 'ADMIN',
    roleLabel: 'Quản trị hệ thống (Admin)',
    department: 'Admin',
    email: 'demo_admin@ecobike.vn',
    phone: '0901234508',
    isActive: true,
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ORD101',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    shippingAddress: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    shippingMethod: 'STANDARD',
    shippingStatus: 'DELIVERED',
    items: [
      { productCode: 'XDD001', productName: 'Xe đạp điện mẫu', quantity: 1, unitPrice: 12000000 },
      { productCode: 'PK001', productName: 'Mũ bảo hiểm mẫu', quantity: 1, unitPrice: 250000 },
    ],
    subtotal: 12250000,
    discountCode: 'ECO10',
    discountAmount: 1000000,
    total: 11250000,
    createdAt: '2026-11-24 10:15',
    status: 'DELIVERED',
    paymentStatus: 'PAID',
    paymentMethod: 'BANK_TRANSFER',
    paidAt: '2026-11-24 10:20',
    channel: 'ONLINE',
  },
  {
    id: 'ORD102',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    shippingAddress: '45 Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    shippingMethod: 'EXPRESS',
    shippingStatus: 'WAITING_CONFIRM',
    items: [
      { productCode: 'XD001', productName: 'Xe đạp địa hình mẫu', quantity: 1, unitPrice: 5500000 },
    ],
    subtotal: 5500000,
    discountCode: 'ECO500',
    discountAmount: 500000,
    total: 5000000,
    createdAt: '2026-11-26 08:40',
    status: 'PLACED',
    paymentStatus: 'UNPAID',
    channel: 'ONLINE',
  },
  {
    id: 'HD-2026-0101',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    shippingAddress: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    shippingMethod: 'STANDARD',
    shippingStatus: 'PACKING',
    items: [
      { productCode: 'XDD001', productName: 'Xe đạp điện mẫu', quantity: 1, unitPrice: 12000000 },
      { productCode: 'PK001', productName: 'Mũ bảo hiểm mẫu', quantity: 1, unitPrice: 250000 },
    ],
    subtotal: 12250000,
    discountCode: 'ECO10',
    discountAmount: 1000000,
    total: 11250000,
    createdAt: '2026-11-25 14:30',
    status: 'PAID',
    paymentStatus: 'PAID',
    paymentMethod: 'BANK_TRANSFER',
    paidAt: '2026-11-25 14:35',
    channel: 'ONLINE',
  },
  {
    id: 'HD-2026-0102',
    customerName: 'Khách lẻ tại quầy',
    customerPhone: '0988776655',
    shippingAddress: 'Nhận trực tiếp tại Showroom EcoBike',
    shippingMethod: 'STORE_PICKUP',
    shippingStatus: 'DELIVERED',
    items: [
      { productCode: 'XD001', productName: 'Xe đạp địa hình mẫu', quantity: 1, unitPrice: 5500000 },
    ],
    subtotal: 5500000,
    discountCode: 'ECO500',
    discountAmount: 500000,
    total: 5000000,
    createdAt: '2026-11-26 09:15',
    status: 'PAID',
    paymentStatus: 'PAID',
    paymentMethod: 'CASH',
    paidAt: '2026-11-26 09:15',
    channel: 'POS',
  },
];

export const INITIAL_WARRANTY_FRAMES: WarrantyFrameRecord[] = [
  {
    frameNumber: 'DEMO-FRAME-002',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    vehicleType: 'E_BICYCLE',
    orderId: 'ORD101',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    purchaseDate: '2026-11-24',
    vehicleWarrantyMonths: 36,
    vehicleWarrantyUntil: '2029-11-24 (36 tháng)',
    vehicleWarrantyStatus: 'ACTIVE',
    batteryWarrantyMonths: 24,
    batteryWarrantyUntil: '2028-11-24 (24 tháng · Pin Lithium 48V-15Ah)',
    batteryWarrantyStatus: 'ACTIVE',
    policyVersion: 'DEMO-V1',
    policySummary:
      'Chính sách DEMO-V1: Bảo hành khung sườn & động cơ 36 tháng, bảo hành khối Pin Lithium 24 tháng (1 đổi 1 nếu dung lượng suy hao > 25% trong năm đầu).',
  },
  {
    frameNumber: 'DEMO-FRAME-003',
    productCode: 'XD001',
    productName: 'Xe đạp địa hình mẫu',
    vehicleType: 'BICYCLE',
    orderId: 'ORD102',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    purchaseDate: '2026-11-26',
    vehicleWarrantyMonths: 24,
    vehicleWarrantyUntil: '2028-11-26 (24 tháng)',
    vehicleWarrantyStatus: 'ACTIVE',
    batteryWarrantyMonths: 0,
    batteryWarrantyUntil: 'Không áp dụng (Xe đạp địa hình cơ học · 0 tháng)',
    batteryWarrantyStatus: 'NOT_APPLICABLE',
    policyVersion: 'DEMO-V1',
    policySummary:
      'Chính sách DEMO-V1: Bảo hành khung hợp kim nhôm 6061 và bộ truyền động Shimano 24 tháng chính hãng tại tất cả trạm dịch vụ EcoBike.',
  },
  {
    frameNumber: 'DEMO-FRAME-001',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    vehicleType: 'E_MOTORBIKE',
    orderId: 'HD-2026-0101',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    purchaseDate: '2026-11-25',
    vehicleWarrantyMonths: 36,
    vehicleWarrantyUntil: '2029-11-25 (36 tháng)',
    vehicleWarrantyStatus: 'ACTIVE',
    batteryWarrantyMonths: 36,
    batteryWarrantyUntil: '2029-11-25 (36 tháng · Pin LFP 60V-25Ah)',
    batteryWarrantyStatus: 'ACTIVE',
    policyVersion: 'DEMO-V1',
    policySummary:
      'Chính sách DEMO-V1: Bảo hành toàn diện xe máy điện và hệ thống Pin LFP chống cháy nổ 36 tháng hoặc 30.000 km.',
  },
];

const INITIAL_WARRANTY_REQUESTS: WarrantyRequestRecord[] = [
  {
    id: 'WR001',
    frameNumber: 'DEMO-FRAME-002',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    issueDescription: 'Màn hình LCD hiển thị báo phần trăm pin chập chờn và cùm phanh trước kêu khi bóp phanh.',
    createdAt: '2026-11-25 14:20',
    status: 'RECEIVED',
    policyVersion: 'DEMO-V1',
    vehicleReceived: false,
    initialCondition: '',
    technicalEvidence: '',
    eligibilityConclusion: 'PENDING_CHECK',
  },
  {
    id: 'WR002',
    frameNumber: 'DEMO-FRAME-003',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    issueDescription: 'Tay ga điện tử phản hồi trễ khoảng 1 giây khi khởi hành lên dốc hầm gửi xe.',
    createdAt: '2026-11-26 08:30',
    status: 'IN_PROGRESS',
    policyVersion: 'DEMO-V1',
    vehicleReceived: true,
    initialCondition: 'Đã tiếp nhận xe tại xưởng Q1: Ngoại quan nguyên vẹn 98%, tem niêm phong pin & IC còn nguyên.',
    receivedAt: '2026-11-26 08:50',
    receivedBy: 'demo_tech (TECHNICIAN)',
    technicalEvidence: 'Đo xung cảm biến Hall tay ga lệch 0.4V do lỗi linh kiện xuất xưởng; xe còn hạn bảo hành 36 tháng (DEMO-V1).',
    eligibilityConclusion: 'ELIGIBLE',
    checkedAt: '2026-11-26 09:10',
    checkedBy: 'demo_tech (TECHNICIAN)',
    linkedRepairId: 'REP002',
  },
  {
    id: 'WR101',
    frameNumber: 'DEMO-FRAME-002',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    issueDescription: 'Kiểm tra định kỳ cáp màn hình LCD và hiệu chuẩn BMS pin Lithium 48V-15Ah.',
    createdAt: '2026-11-24 16:10',
    status: 'COMPLETED',
    policyVersion: 'DEMO-V1',
    vehicleReceived: true,
    initialCondition: 'Xe sạch sẽ, không móp méo, khách mang kèm sổ bảo hành gốc.',
    receivedAt: '2026-11-24 16:30',
    receivedBy: 'demo_tech (TECHNICIAN)',
    technicalEvidence: 'Giắc cắm màn hình LCD lỏng nhẹ, thuộc phạm vi bảo hành miễn phí DEMO-V1.',
    eligibilityConclusion: 'ELIGIBLE',
    checkedAt: '2026-11-24 16:45',
    checkedBy: 'demo_tech (TECHNICIAN)',
  },
];

const INITIAL_FEEDBACKS: FeedbackRecord[] = [
  {
    id: 'FB101',
    type: 'FEEDBACK',
    orderId: 'ORD101',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    content: 'Xe đạp điện chạy rất êm, nhân viên giao hàng hướng dẫn sạc pin cẩn thận.',
    createdAt: '2026-11-25 18:00',
    status: 'SUBMITTED',
    assignedStaffUsername: 'demo_sales',
    assignedStaffName: 'Trần Thu Bán Hàng (Bán hàng / POS)',
    replies: [
      {
        id: 'MSG-FB101-1',
        senderName: 'Đặng Quốc Quản Lý (demo_manager)',
        senderRole: 'MANAGER',
        message: 'Cảm ơn quý khách đã tin dùng EcoBike! Bộ phận CSKH đã ghi nhận lời khen và nhắc lịch bảo dưỡng định kỳ 3 tháng cho xe.',
        createdAt: '2026-11-25 18:30',
      },
    ],
  },
  {
    id: 'FB102',
    type: 'COMPLAINT',
    orderId: 'ORD102',
    customerUsername: 'demo_user',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    content: 'Đơn hàng giao chậm hơn dự kiến 30 phút vào giờ cao điểm chiều, mong cửa hàng thông báo sớm hơn.',
    createdAt: '2026-11-26 09:00',
    status: 'SUBMITTED',
    assignedStaffUsername: 'demo_warehouse',
    assignedStaffName: 'Lê Hoàng Thủ Kho (Kho hàng)',
    replies: [
      {
        id: 'MSG-FB102-1',
        senderName: 'Đặng Quốc Quản Lý (demo_manager)',
        senderRole: 'MANAGER',
        message: 'Cửa hàng trưởng đã phân công bộ phận Kho & Điều phối kiểm tra lộ trình shipper và gọi điện xin lỗi khách hàng.',
        createdAt: '2026-11-26 09:15',
      },
    ],
  },
];

const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 'INV-2026-001',
    orderId: 'ORD101',
    invoiceType: 'ORIGINAL',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    taxCode: '0315897421',
    originalAmount: 11250000,
    adjustedAmount: 11250000,
    createdAt: '2026-11-24 10:25',
    createdBy: 'demo_sales (SALES_STAFF)',
    status: 'ISSUED',
  },
  {
    id: 'INV-2026-002',
    orderId: 'HD-2026-0101',
    invoiceType: 'ORIGINAL',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    taxCode: '0315897421',
    originalAmount: 11250000,
    adjustedAmount: 11250000,
    createdAt: '2026-11-25 14:40',
    createdBy: 'demo_sales (SALES_STAFF)',
    status: 'ISSUED',
  },
];

const INITIAL_CUSTOMER_PROFILES: CustomerProfileRecord[] = [
  {
    id: 'CUS001',
    fullName: 'Nguyễn Minh Khách',
    phone: '0901234501',
    email: 'demo_user@ecobike.vn',
    address: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    consentAccepted: true,
    consentTimestamp: '2026-11-24 10:00',
    note: 'Khách hàng thân thiết mua xe đạp điện XDD001 & xe địa hình XD001',
    updatedAt: '2026-11-26 08:30',
  },
  {
    id: 'CUS002',
    fullName: 'Lê Thị Thu Thảo',
    phone: '0988776655',
    email: 'thuthao.le@gmail.com',
    address: '88 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh',
    consentAccepted: true,
    consentTimestamp: '2026-11-25 15:20',
    note: 'Khách mua tại quầy POS Showroom Quận 1',
    updatedAt: '2026-11-26 09:15',
  },
  {
    id: 'CUS003',
    fullName: 'Phạm Quốc Bảo',
    phone: '0912345678',
    email: 'quocbao.pham@ecobike.vn',
    address: '45 Lê Lợi, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    consentAccepted: true,
    consentTimestamp: '2026-11-26 09:45',
    note: 'Quan tâm dòng xe máy điện EcoBike Evo XMD001',
    updatedAt: '2026-11-26 09:45',
  },
];

const INITIAL_RETURN_RECEIPTS: ReturnReceiptRecord[] = [
  {
    id: 'RET-2026-101',
    orderId: 'ORD101',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Xe đạp điện mẫu (XDD001 x1), Mũ bảo hiểm mẫu (PK001 x1)',
    returnReason: 'Khách yêu cầu đổi màu xe đạp điện XDD001 sang màu Xanh Teal trong hạn 7 ngày',
    requestedAt: '2026-11-26 08:15',
    docsVerified: true,
    docsNote: 'Chứng từ hóa đơn INV-2026-001 hợp lệ, nằm trong hạn 7 ngày đổi trả theo chính sách DEMO-V1',
    actualCondition: 'Xe và mũ bảo hiểm nguyên tem, chưa lăn bánh ngoài đường',
    intakeStatus: 'DOCS_VERIFIED',
    withinPolicy: true,
    policyCheckSummary: 'Đạt chuẩn chính sách đổi trả thông thường (<= 7 ngày kể từ ngày giao)',
    managerApprovalStatus: 'PENDING_MANAGER',
  },
  {
    id: 'RET-2026-102',
    orderId: 'HD-2026-0102',
    customerName: 'Khách lẻ tại quầy',
    customerPhone: '0988776655',
    productSummary: 'Xe đạp địa hình mẫu (XD001 x1)',
    returnReason: 'Đổi cỡ khung xe đạp địa hình từ size M sang size L',
    requestedAt: '2026-11-26 09:30',
    docsVerified: true,
    docsNote: 'Đã kiểm tra hóa đơn gốc HD-2026-0102 và phiếu xuất kho hợp lệ',
    actualCondition: 'Xe nguyên vẹn 99%, khung không trầy xước, đầy đủ phụ kiện tiêu chuẩn',
    intakeStatus: 'RECEIVED_COMPLETED',
    processedAt: '2026-11-26 10:05',
    processedBy: 'demo_sales (SALES_STAFF)',
    withinPolicy: true,
    policyCheckSummary: 'Đạt chuẩn chính sách đổi trả thông thường (Khung xe còn nguyên tem niêm phong)',
    managerApprovalStatus: 'PENDING_MANAGER',
  },
];

const INITIAL_INBOUND_QC_RECEIPTS: InboundQcReceiptRecord[] = [
  {
    id: 'QC-IN-2026-101',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    supplierName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    receivedQty: 10,
    passedQty: 8,
    failedQty: 1,
    pendingQty: 1,
    stockBefore: 10,
    stockAfter: 18,
    note: '8 xe đạt chuẩn QC nhập kho khả dụng; 1 xe xước sơn dè trước; 1 xe chờ đo dung lượng pin',
    createdAt: '2026-11-25 11:20',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
  },
  {
    id: 'QC-IN-2026-102',
    productCode: 'PK001',
    productName: 'Mũ bảo hiểm mẫu',
    supplierName: 'Công ty Phụ kiện An Toàn Việt',
    receivedQty: 20,
    passedQty: 20,
    failedQty: 0,
    pendingQty: 0,
    stockBefore: 25,
    stockAfter: 45,
    note: '100% mũ bảo hiểm đạt kiểm định vỏ PC + xốp EPS',
    createdAt: '2026-11-26 08:05',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
  },
];

const INITIAL_VEHICLE_UNITS: VehicleUnitRecord[] = [
  {
    frameNumber: 'VU-XD001-FRAME-01',
    productCode: 'XD001',
    productName: 'Xe đạp địa hình mẫu',
    vehicleType: 'BICYCLE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Tổng Q7 · Kệ A1-01',
    updatedAt: '2026-11-26 08:00',
  },
  {
    frameNumber: 'VU-XD001-FRAME-02',
    productCode: 'XD001',
    productName: 'Xe đạp địa hình mẫu',
    vehicleType: 'BICYCLE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Tổng Q7 · Kệ A1-02',
    updatedAt: '2026-11-26 08:00',
  },
  {
    frameNumber: 'VU-XDD001-FRAME-01',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    vehicleType: 'E_BICYCLE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Xe Điện · Kệ B2-01',
    updatedAt: '2026-11-26 08:30',
  },
  {
    frameNumber: 'VU-XDD001-FRAME-02',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    vehicleType: 'E_BICYCLE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Xe Điện · Kệ B2-02',
    updatedAt: '2026-11-26 08:30',
  },
  {
    frameNumber: 'VU-XMD001-FRAME-01',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    vehicleType: 'E_MOTORBIKE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Xe Máy Điện · Kệ C1-01',
    updatedAt: '2026-11-26 09:00',
  },
  {
    frameNumber: 'VU-XD002-FRAME-01',
    productCode: 'XD002',
    productName: 'Xe đạp đường phố EcoBike Touring',
    vehicleType: 'BICYCLE',
    status: 'AVAILABLE',
    warehouseLocation: 'Kho Tổng Q7 · Kệ A2-01',
    updatedAt: '2026-11-26 09:10',
  },
  {
    frameNumber: 'DEMO-FRAME-002',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    vehicleType: 'E_BICYCLE',
    status: 'ISSUED',
    warehouseLocation: 'Đã xuất kho giao khách',
    assignedOrderId: 'ORD101',
    updatedAt: '2026-11-24 11:00',
  },
];

const INITIAL_OUTBOUND_ISSUES: OutboundIssueRecord[] = [
  {
    id: 'OUT-2026-101',
    orderId: 'ORD101',
    customerName: 'Nguyễn Minh Khách',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    frameNumber: 'DEMO-FRAME-002',
    actionType: 'ISSUE_OUTBOUND',
    unitStatusAfter: 'ISSUED',
    orderStatusAfter: 'DELIVERED',
    createdAt: '2026-11-24 11:00',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
  },
];

const INITIAL_STOCKTAKE_RECEIPTS: StocktakeReceiptRecord[] = [
  {
    id: 'ST-2026-101',
    createdAt: '2026-11-25 17:30',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
    note: 'Kiểm kê định kỳ cuối ngày Kho Tổng Q7 (Ghi nhận chênh lệch chờ Manager duyệt, không tự sửa tồn)',
    items: [
      {
        productCode: 'XD001',
        productName: 'Xe đạp địa hình mẫu',
        systemStock: 3,
        actualCount: 3,
        variance: 0,
      },
      {
        productCode: 'XDD001',
        productName: 'Xe đạp điện mẫu',
        systemStock: 18,
        actualCount: 17,
        variance: -1,
      },
      {
        productCode: 'PK001',
        productName: 'Mũ bảo hiểm mẫu',
        systemStock: 45,
        actualCount: 46,
        variance: 1,
      },
    ],
    totalSystemStock: 66,
    totalActualCount: 66,
    totalVariance: 0,
    mismatchedSkuCount: 2,
    status: 'SAVED_NO_AUTO_ADJUST',
  },
];

const INITIAL_PURCHASE_ORDERS: PurchaseOrderRecord[] = [
  {
    id: 'PO-2026-101',
    supplierName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    productCode: 'XTE001',
    productName: 'Xe đạp trẻ em',
    quantity: 15,
    unitCost: 1650000,
    totalCost: 24750000,
    note: 'Đặt nhập bổ sung khẩn cấp do SKU XTE001 đã chạm mức OUT_OF_STOCK (0 <= min_quantity 5)',
    status: 'PENDING_APPROVAL',
    createdAt: '2026-11-26 08:20',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
  },
  {
    id: 'PO-2026-102',
    supplierName: 'Tập đoàn Linh kiện Shimano & Giant Châu Á',
    productCode: 'XD001',
    productName: 'Xe đạp địa hình mẫu',
    quantity: 10,
    unitCost: 3900000,
    totalCost: 39000000,
    note: 'Bổ sung tồn kho cho SKU XD001 đang cảnh báo tồn thấp (3 <= min_quantity 5)',
    status: 'APPROVED',
    createdAt: '2026-11-25 15:45',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
    reviewedAt: '2026-11-25 16:10',
    reviewedBy: 'demo_manager (MANAGER)',
    reviewReason: 'Đơn nhập thông thường <= 50trđ hợp lệ, đồng ý nhập bổ sung tồn kho.',
  },
  {
    id: 'PO-2026-103',
    supplierName: 'Công ty Phụ kiện An Toàn Việt',
    productCode: 'PK001',
    productName: 'Mũ bảo hiểm mẫu',
    quantity: 40,
    unitCost: 150000,
    totalCost: 6000000,
    note: 'Đơn nhập mũ bảo hiểm do chính Cửa hàng trưởng (demo_manager) trực tiếp lập — Dùng để kiểm tra quy tắc chặn tự duyệt đơn của mình',
    status: 'PENDING_APPROVAL',
    createdAt: '2026-11-26 09:10',
    createdBy: 'demo_manager (MANAGER)',
  },
  {
    id: 'PO-2026-104',
    supplierName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    quantity: 6,
    unitCost: 13500000,
    totalCost: 81000000,
    note: 'Đơn nhập lô lớn (> 50.000.000đ) vượt thẩm quyền duyệt thông thường của Manager — Chuyển cấp Owner',
    status: 'PENDING_APPROVAL',
    createdAt: '2026-11-26 09:30',
    createdBy: 'demo_warehouse (WAREHOUSE_STAFF)',
  },
  {
    id: 'PO-2026-105',
    supplierName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    quantity: 12,
    unitCost: 8500000,
    totalCost: 102000000,
    note: 'Nhập lô 12 xe đạp điện XDD001 chuẩn bị mùa cao điểm cuối năm (> 50.000.000đ) — Trình Owner phê duyệt',
    status: 'PENDING_APPROVAL',
    createdAt: '2026-11-26 10:15',
    createdBy: 'demo_manager (MANAGER)',
  },
];

const INITIAL_SHIPMENTS: ShipmentTrackingRecord[] = [
  {
    id: 'SHIP-IN-2026-01',
    direction: 'INBOUND',
    referenceCode: 'PO-2026-102',
    partnerOrCustomer: 'Tập đoàn Linh kiện Shimano & Giant Châu Á',
    productSummary: 'Xe đạp địa hình mẫu (XD001 x10 chiếc)',
    carrierName: 'EcoLogistics Freight (Xe tải 5 tấn)',
    routeSummary: 'KCN Bắc Ninh → Kho Tổng EcoBike Quận 7, TP.HCM',
    status: 'IN_TRANSIT',
    updatedAt: '2026-11-26 09:00',
  },
  {
    id: 'SHIP-IN-2026-02',
    direction: 'INBOUND',
    referenceCode: 'PO-2026-101',
    partnerOrCustomer: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    productSummary: 'Xe đạp trẻ em (XTE001 x15 chiếc)',
    carrierName: 'Viettel Post Cargo',
    routeSummary: 'Nhà máy Bắc Ninh → Kho Tổng EcoBike Quận 7, TP.HCM',
    status: 'PREPARING',
    updatedAt: '2026-11-26 09:15',
  },
  {
    id: 'SHIP-OUT-2026-01',
    direction: 'OUTBOUND',
    referenceCode: 'HD-2026-0101',
    partnerOrCustomer: 'Nguyễn Minh Khách (0901234501)',
    productSummary: 'Xe đạp điện mẫu (XDD001 x1), Mũ bảo hiểm mẫu (PK001 x1)',
    carrierName: 'Đội Giao Xe Chuyên Dụng EcoBike Express',
    routeSummary: 'Kho Tổng Quận 7 → 123 Nguyễn Huệ, Quận 1, TP.HCM',
    status: 'IN_TRANSIT',
    updatedAt: '2026-11-26 09:30',
  },
  {
    id: 'SHIP-OUT-2026-02',
    direction: 'OUTBOUND',
    referenceCode: 'ORD102',
    partnerOrCustomer: 'Nguyễn Minh Khách (0901234501)',
    productSummary: 'Xe đạp địa hình mẫu (XD001 x1)',
    carrierName: 'EcoBike Hỏa Tốc 2H',
    routeSummary: 'Showroom Quận 1 → 45 Lê Lợi, Quận 1, TP.HCM',
    status: 'IN_TRANSIT',
    updatedAt: '2026-11-26 09:40',
  },
  {
    id: 'SHIP-OUT-2026-03',
    direction: 'OUTBOUND',
    referenceCode: 'ORD101',
    partnerOrCustomer: 'Nguyễn Minh Khách (0901234501)',
    productSummary: 'Xe đạp điện mẫu (XDD001 x1 · Số khung DEMO-FRAME-002)',
    carrierName: 'Đội Giao Xe Chuyên Dụng EcoBike Express',
    routeSummary: 'Kho Tổng Quận 7 → 123 Nguyễn Huệ, Quận 1, TP.HCM',
    status: 'DELIVERED',
    updatedAt: '2026-11-24 16:00',
    deliveredAt: '2026-11-24 16:00',
  },
];

const INITIAL_REPAIR_TICKETS: RepairTicketRecord[] = [
  {
    id: 'REP001',
    warrantyRequestId: 'WR001',
    repairType: 'SERVICE_REPAIR',
    frameNumber: 'DEMO-FRAME-002',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    issueSummary: 'Thay thế bộ má phanh đĩa trước/sau bị mòn do sử dụng & cân chỉnh đĩa phanh (Sửa dịch vụ ngoài bảo hành)',
    quotedAmount: 250000,
    customerQuoteApproved: false,
    milestone: 'RECEIVED',
    technicalNote: 'Đã tiếp nhận xe vào cầu nâng số 01. Chờ khách xác nhận đồng ý báo giá dịch vụ trước khi bắt đầu sửa.',
    oldPartSerial: 'SN-PAD-OLD-2024-88A',
    newPartSerial: 'SN-PAD-NEW-2026-99B',
    partTransactions: [],
    progressLogs: [
      {
        id: 'LOG-REP001-1',
        milestone: 'RECEIVED',
        technicalNote: 'Tiếp nhận xe và lập phiếu sửa chữa dịch vụ REP001 (Báo giá dự kiến: 250.000đ).',
        oldPartSerial: 'SN-PAD-OLD-2024-88A',
        newPartSerial: '',
        updatedAt: '2026-11-26 08:40',
        updatedBy: 'demo_tech (TECHNICIAN)',
      },
    ],
    createdAt: '2026-11-26 08:40',
    updatedAt: '2026-11-26 08:40',
    assignedTechnician: 'Lê Hoàng Kỹ Thuật (demo_tech)',
  },
  {
    id: 'REP002',
    warrantyRequestId: 'WR002',
    repairType: 'WARRANTY_REPAIR',
    frameNumber: 'DEMO-FRAME-003',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    issueSummary: 'Bảo hành miễn phí cụm cảm biến Hall tay ga điện tử theo kết luận ELIGIBLE của phiếu WR002',
    quotedAmount: 0,
    customerQuoteApproved: true,
    milestone: 'IN_PROGRESS',
    technicalNote: 'Đang tháo cụm tay ga cũ và lắp cụm cảm biến Hall mới chính hãng EcoBike.',
    oldPartSerial: 'SN-THROTTLE-OLD-019',
    newPartSerial: 'SN-THROTTLE-NEW-502',
    partTransactions: [
      {
        id: 'PT-2026-101',
        partCode: 'PK004',
        partName: 'Má phanh đĩa Ceramic EcoBike (Bộ 2 chiếc)',
        actionType: 'ISSUE_PART',
        quantity: 1,
        unitPrice: 180000,
        createdAt: '2026-11-26 09:20',
        createdBy: 'demo_tech (TECHNICIAN)',
      },
    ],
    progressLogs: [
      {
        id: 'LOG-REP002-1',
        milestone: 'RECEIVED',
        technicalNote: 'Khởi tạo phiếu sửa chữa bảo hành từ yêu cầu WR002 (ELIGIBLE).',
        oldPartSerial: 'SN-THROTTLE-OLD-019',
        newPartSerial: '',
        updatedAt: '2026-11-26 09:12',
        updatedBy: 'demo_tech (TECHNICIAN)',
      },
      {
        id: 'LOG-REP002-2',
        milestone: 'IN_PROGRESS',
        technicalNote: 'Bắt đầu thay thế cảm biến tay ga & kiểm tra phanh.',
        oldPartSerial: 'SN-THROTTLE-OLD-019',
        newPartSerial: 'SN-THROTTLE-NEW-502',
        updatedAt: '2026-11-26 09:25',
        updatedBy: 'demo_tech (TECHNICIAN)',
      },
    ],
    createdAt: '2026-11-26 09:12',
    updatedAt: '2026-11-26 09:25',
    assignedTechnician: 'Lê Hoàng Kỹ Thuật (demo_tech)',
  },
];

const INITIAL_PAYMENT_RECONCILIATIONS: PaymentReconciliationRecord[] = [
  {
    id: 'REC-2026-101',
    referenceCode: 'ORD101 (INV-2026-001)',
    paymentChannel: 'Chuyển khoản Ngân hàng Vietcombank (VietQR)',
    expectedAmount: 11250000,
    actualGatewayAmount: 11250000,
    discrepancyAmount: 0,
    status: 'MATCHED',
    note: 'Sao kê ngân hàng khớp 100% với số tiền kỳ vọng trên hóa đơn INV-2026-001.',
    reconciledAt: '2026-11-25 17:00',
    reconciledBy: 'demo_accountant (ACCOUNTANT)',
  },
  {
    id: 'REC-2026-102',
    referenceCode: 'HD-2026-0102',
    paymentChannel: 'Cổng thanh toán VNPay QR Gateway',
    expectedAmount: 5500000,
    actualGatewayAmount: 5450000,
    discrepancyAmount: -50000,
    status: 'MISMATCH',
    note: 'Chênh lệch thiếu 50.000đ do phí giao dịch cổng thanh toán chưa tách riêng.',
    reconciledAt: '2026-11-26 09:30',
    reconciledBy: 'demo_accountant (ACCOUNTANT)',
  },
];

const INITIAL_DEBT_LEDGER: DebtLedgerRecord[] = [
  {
    id: 'DEBT-NCC-001',
    partnerType: 'SUPPLIER',
    partnerName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    partnerPhone: '02223889900',
    referenceDoc: 'PO-2026-101 & QC-IN-2026-101 (Lô xe đạp điện XDD001)',
    totalAmount: 96000000,
    paidAmount: 56000000,
    remainingDebt: 40000000,
    dueDate: '2026-12-15',
    updatedAt: '2026-11-26 08:30',
    status: 'OPEN',
  },
  {
    id: 'DEBT-NCC-002',
    partnerType: 'SUPPLIER',
    partnerName: 'Tập đoàn Linh kiện Shimano & Giant Châu Á',
    partnerPhone: '02839112233',
    referenceDoc: 'PO-2026-102 (Lô xe đạp địa hình XD001 x10)',
    totalAmount: 39000000,
    paidAmount: 19000000,
    remainingDebt: 20000000,
    dueDate: '2026-12-20',
    updatedAt: '2026-11-26 09:00',
    status: 'OPEN',
  },
  {
    id: 'DEBT-NCC-003',
    partnerType: 'SUPPLIER',
    partnerName: 'Công ty Phụ kiện An Toàn Việt',
    partnerPhone: '02837778899',
    referenceDoc: 'QC-IN-2026-102 (Lô mũ bảo hiểm PK001 & Má phanh PK004)',
    totalAmount: 12000000,
    paidAmount: 12000000,
    remainingDebt: 0,
    dueDate: '2026-11-30',
    updatedAt: '2026-11-25 16:00',
    status: 'SETTLED',
  },
  {
    id: 'DEBT-KH-001',
    partnerType: 'CUSTOMER',
    partnerName: 'Nguyễn Minh Khách (Khách hàng Doanh nghiệp / Mua trả chậm)',
    partnerPhone: '0901234501',
    referenceDoc: 'ORD102 (Xe đạp địa hình mẫu XD001)',
    totalAmount: 5500000,
    paidAmount: 2000000,
    remainingDebt: 3500000,
    dueDate: '2026-12-05',
    updatedAt: '2026-11-26 09:15',
    status: 'OPEN',
  },
  {
    id: 'DEBT-KH-002',
    partnerType: 'CUSTOMER',
    partnerName: 'Phạm Quốc Bảo (Hợp đồng cung cấp xe EcoBike Evo)',
    partnerPhone: '0912345678',
    referenceDoc: 'HD-B2B-2026-09 (Xe máy điện EcoBike Evo XMD001)',
    totalAmount: 18500000,
    paidAmount: 10000000,
    remainingDebt: 8500000,
    dueDate: '2026-12-10',
    updatedAt: '2026-11-26 09:40',
    status: 'OPEN',
  },
];

const INITIAL_CASHBOOK_ENTRIES: CashbookEntryRecord[] = [
  {
    id: 'CB-2026-101',
    direction: 'IN',
    category: 'Thu tiền bán hàng hóa đơn gốc',
    referenceId: 'INV-2026-001 (ORD101)',
    partnerName: 'Nguyễn Minh Khách',
    amount: 11250000,
    note: 'Thu tiền đơn hàng xe đạp điện XDD001 + Mũ bảo hiểm PK001 (Đã đối soát MATCHED)',
    createdAt: '2026-11-24 10:30',
    createdBy: 'demo_accountant (ACCOUNTANT)',
    hasSupportingDoc: true,
    operationKey: 'OP-IN-2026-001',
  },
  {
    id: 'CB-2026-102',
    direction: 'OUT',
    category: 'Chi thanh toán công nợ Nhà cung cấp',
    referenceId: 'DEBT-NCC-001',
    partnerName: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    amount: 56000000,
    note: 'Thanh toán đợt 1 tiền nhập lô xe đạp điện XDD001 theo PO-2026-101',
    createdAt: '2026-11-25 15:00',
    createdBy: 'demo_accountant (ACCOUNTANT)',
    hasSupportingDoc: true,
    operationKey: 'OP-OUT-2026-001',
  },
  {
    id: 'CB-2026-103',
    direction: 'IN',
    category: 'Thu tiền bán hàng tại quầy (POS)',
    referenceId: 'INV-2026-002 (ORD102)',
    partnerName: 'Nguyễn Minh Khách',
    amount: 5500000,
    note: 'Thu tiền đơn hàng xe đạp địa hình mẫu XD001 tại showroom',
    createdAt: '2026-11-25 16:20',
    createdBy: 'demo_accountant (ACCOUNTANT)',
    hasSupportingDoc: true,
    operationKey: 'OP-IN-2026-002',
  },
  {
    id: 'CB-2026-104',
    direction: 'OUT',
    category: 'Chi phí vận hành cửa hàng & vận chuyển',
    referenceId: 'VOUCHER-OPEX-1126',
    partnerName: 'Điện lực & Logistics EcoTrans',
    amount: 2450000,
    note: 'Chi phí điện năng trạm sạc showroom và cước vận chuyển nội thành tháng 11',
    createdAt: '2026-11-26 08:45',
    createdBy: 'demo_accountant (ACCOUNTANT)',
    hasSupportingDoc: true,
    operationKey: 'OP-OUT-2026-002',
  },
];

// UC42: Dữ liệu mẫu danh sách đơn hủy / đổi trả đủ điều kiện hoàn tiền
const INITIAL_REFUND_TRANSACTIONS: RefundTransactionRecord[] = [
  {
    id: 'RF-2026-101',
    orderId: 'ORD101',
    requestRefId: 'RET-2026-001 (Phiếu đổi trả đã kiểm tra chứng từ)',
    refundType: 'RETURN_ORDER',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Mũ bảo hiểm EcoBike Pro (PK001) x1 — Đổi trả phụ kiện thuộc đơn ORD101',
    reason: 'Khách đổi trả phụ kiện mũ bảo hiểm do chọn nhầm cỡ, kho đã nhận lại hàng nguyên hộp.',
    collectedAmount: 11250000,
    refundAmount: 450000,
    refundMethod: 'Chuyển khoản ngân hàng (VietQR / Napas 247)',
    status: 'ELIGIBLE',
    requestedAt: '2026-11-25 14:20',
  },
  {
    id: 'RF-2026-102',
    orderId: 'ORD105-CANCEL',
    requestRefId: 'CANCEL-ORD105 (Đơn hủy trước xuất kho đã thu cọc)',
    refundType: 'CANCEL_ORDER',
    customerName: 'Trần Thu Hà',
    customerPhone: '0988776655',
    productSummary: 'Xe đạp địa hình mẫu (XD001) x1',
    reason: 'Khách hủy đơn để đổi sang dòng Xe đạp điện EcoBike City XDD001, đủ điều kiện hoàn 100% tiền đã thu.',
    collectedAmount: 5500000,
    refundAmount: 5500000,
    refundMethod: 'Chuyển khoản ngân hàng (Vietcombank)',
    status: 'PENDING',
    requestedAt: '2026-11-26 09:00',
    processedAt: '2026-11-26 09:15',
    processedBy: 'demo_accountant (ACCOUNTANT)',
  },
  {
    id: 'RF-2026-103',
    orderId: 'ORD104-RET',
    requestRefId: 'RET-2026-002 (Hoàn tiền chênh lệch phụ kiện)',
    refundType: 'RETURN_ORDER',
    customerName: 'Lê Hoàng Nam',
    customerPhone: '0933445566',
    productSummary: 'Bộ sạc nhanh 48V-3A chính hãng (PK003) x1',
    reason: 'Hoàn tiền đổi trả bộ sạc không tương thích chân cắm xe đời cũ.',
    collectedAmount: 650000,
    refundAmount: 650000,
    refundMethod: 'Tiền mặt tại quầy kế toán',
    status: 'SUCCESS',
    requestedAt: '2026-11-24 11:00',
    processedAt: '2026-11-24 15:30',
    processedBy: 'demo_accountant (ACCOUNTANT)',
  },
];

// UC47: Dữ liệu mẫu danh sách Nhà cung cấp (NCC)
const INITIAL_SUPPLIERS: SupplierRecord[] = [
  {
    id: 'SUP-101',
    code: 'NCC-ECO-01',
    name: 'Nhà máy Lắp ráp EcoBike Bắc Ninh',
    contactPhone: '02223889900',
    categorySummary: 'Xe đạp điện (E_BICYCLE) & Xe máy điện (E_MOTORBIKE)',
    updatedAt: '2026-11-25 10:00',
  },
  {
    id: 'SUP-102',
    code: 'NCC-SHIMANO-02',
    name: 'Tập đoàn Linh kiện Shimano & Giant Châu Á',
    contactPhone: '02839112233',
    categorySummary: 'Xe đạp địa hình (BICYCLE) & Bộ truyền động Shimano',
    updatedAt: '2026-11-25 14:30',
  },
  {
    id: 'SUP-103',
    code: 'NCC-ANTOAN-03',
    name: 'Công ty Phụ kiện An Toàn Việt',
    contactPhone: '02837778899',
    categorySummary: 'Mũ bảo hiểm, Bộ sạc nhanh, Má phanh & Phụ tùng (ACCESSORY)',
    updatedAt: '2026-11-26 08:15',
  },
];

// UC55: Dữ liệu mẫu bảng lịch sử giá chờ hiệu lực
const INITIAL_PRICE_DECISIONS: PricePolicyDecisionRecord[] = [
  {
    id: 'PRC-2026-101',
    productCode: 'XDD001',
    productName: 'Xe đạp điện mẫu',
    oldPrice: 12000000,
    newPrice: 11800000,
    effectiveDate: '2026-12-01',
    policyNote: 'Điều chỉnh giá kích cầu mùa lễ hội cuối năm cho dòng xe đạp điện chủ lực XDD001',
    status: 'PENDING_EFFECTIVE',
    createdAt: '2026-11-25 16:00',
    decidedBy: 'demo_owner (OWNER)',
  },
  {
    id: 'PRC-2026-102',
    productCode: 'XMD001',
    productName: 'Xe máy điện EcoBike Evo',
    oldPrice: 18500000,
    newPrice: 18900000,
    effectiveDate: '2026-12-15',
    policyNote: 'Cập nhật biểu giá bán lẻ mới sau khi nâng cấp gói Pin LFP chuẩn chống nước IP67',
    status: 'PENDING_EFFECTIVE',
    createdAt: '2026-11-26 09:00',
    decidedBy: 'demo_owner (OWNER)',
  },
];

// UC56: Dữ liệu mẫu yêu cầu duyệt giảm giá vượt mức (Chỉ cho phép duyệt khi đơn chưa thanh toán UNPAID)
const INITIAL_OWNER_DISCOUNT_EXCEPTIONS: OwnerDiscountExceptionRecord[] = [
  {
    id: 'DISC-EX-101',
    orderId: 'ORD102',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Xe đạp địa hình mẫu (XD001 x1)',
    orderSubtotal: 5500000,
    currentDiscount: 500000,
    requestedExtraDiscount: 400000,
    proposedFinalTotal: 4600000,
    paymentStatus: 'UNPAID',
    requestedBy: 'demo_sales (SALES_STAFF)',
    requestReason: 'Khách hàng thân thiết mua chiếc thứ 2 trong tháng, xin giảm thêm 400.000đ vượt khung voucher ECO500',
    requestedAt: '2026-11-26 09:20',
    status: 'PENDING_OWNER',
  },
  {
    id: 'DISC-EX-102',
    orderId: 'ORD-B2B-106',
    customerName: 'Phạm Quốc Bảo (Khách Doanh nghiệp B2B)',
    customerPhone: '0912345678',
    productSummary: 'Xe máy điện EcoBike Evo (XMD001 x2 chiếc)',
    orderSubtotal: 37000000,
    currentDiscount: 1000000,
    requestedExtraDiscount: 2500000,
    proposedFinalTotal: 33500000,
    paymentStatus: 'UNPAID',
    requestedBy: 'demo_manager (MANAGER)',
    requestReason: 'Đơn đặt mua 2 xe máy điện cho nhân viên giao nhận công ty đối tác, đề xuất chiết khấu ngoại lệ B2B trước khi thanh toán',
    requestedAt: '2026-11-26 10:05',
    status: 'PENDING_OWNER',
  },
  {
    id: 'DISC-EX-103',
    orderId: 'ORD101',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Xe đạp điện mẫu (XDD001 x1), Mũ bảo hiểm mẫu (PK001 x1)',
    orderSubtotal: 12250000,
    currentDiscount: 1000000,
    requestedExtraDiscount: 500000,
    proposedFinalTotal: 10750000,
    paymentStatus: 'PAID',
    requestedBy: 'demo_sales (SALES_STAFF)',
    requestReason: 'Khách xin áp dụng hồi tố mức giảm giá VIP sau khi đã chuyển khoản thanh toán xong đơn ORD101 (Dùng để kiểm tra quy tắc chặn duyệt đơn đã thanh toán PAID)',
    requestedAt: '2026-11-26 10:15',
    status: 'PENDING_OWNER',
  },
];

// UC57: Dữ liệu mẫu yêu cầu duyệt ngoại lệ đổi trả / bảo hành (Bắt buộc phải có bằng chứng kỹ thuật technicalEvidence)
const INITIAL_OWNER_POLICY_EXCEPTIONS: OwnerPolicyExceptionRecord[] = [
  {
    id: 'EX-WR-2026-01',
    exceptionType: 'WARRANTY_EXCEPTION',
    referenceCode: 'WR001 (Ngoại lệ bảo hành cụm LCD)',
    frameOrOrderCode: 'DEMO-FRAME-002',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Xe đạp điện mẫu (XDD001 · Số khung DEMO-FRAME-002)',
    exceptionReason: 'Khách đi mưa ngập nhẹ làm ẩm giắc màn hình LCD, vượt điều khoản bảo hành tiêu chuẩn nhưng xe mới mua 2 ngày, đề xuất Owner duyệt hỗ trợ bảo hành thiện chí 100%',
    technicalEvidence: 'Biên bản đo kiểm KTV #TECH-88: Áp suất gioăng cao su viền LCD đạt 85% chuẩn IP65, bo mạch chính và pin LFP hoàn toàn khô ráo nguyên tem niêm phong.',
    estimatedCostImpact: 450000,
    requestedBy: 'demo_tech (TECHNICIAN)',
    requestedAt: '2026-11-26 09:40',
    status: 'PENDING_OWNER',
  },
  {
    id: 'EX-RET-2026-02',
    exceptionType: 'RETURN_EXCEPTION',
    referenceCode: 'RET-2026-103 (Đổi trả quá hạn 7 ngày)',
    frameOrOrderCode: 'HD-2026-0101',
    customerName: 'Nguyễn Minh Khách',
    customerPhone: '0901234501',
    productSummary: 'Xe đạp điện mẫu (XDD001 x1)',
    exceptionReason: 'Khách công tác xa nên gửi yêu cầu đổi sang dòng Xe máy điện EcoBike Evo XMD001 ở ngày thứ 9 (vượt 2 ngày so với hạn đổi trả thông thường 7 ngày)',
    technicalEvidence: '',
    estimatedCostImpact: 0,
    requestedBy: 'demo_manager (MANAGER)',
    requestedAt: '2026-11-26 10:20',
    status: 'PENDING_OWNER',
  },
];

// UC61: Dữ liệu mẫu Ma trận Role – Permission & Kế thừa vai trò (Mặc định tuân thủ Duyệt độc lập & Không có chu trình)
const INITIAL_ROLE_PERMISSION_MATRIX: RolePermissionMatrixState = {
  permissionsByRole: {
    SALES_STAFF: ['POS_CREATE_ORDER', 'RETURN_INTAKE'],
    WAREHOUSE_STAFF: ['PO_CREATE'],
    TECHNICIAN: ['RETURN_INTAKE'],
    ACCOUNTANT: ['CASHBOOK_CREATE'],
    MANAGER: ['PO_APPROVE_NORMAL', 'RETURN_APPROVE'],
    OWNER: ['ORDER_APPROVE_DISCOUNT', 'PO_APPROVE_LARGE', 'RETURN_APPROVE'],
    ADMIN: ['USER_RBAC_ADMIN'],
  },
  inheritsFrom: {
    SALES_STAFF: '',
    WAREHOUSE_STAFF: '',
    TECHNICIAN: '',
    ACCOUNTANT: '',
    MANAGER: 'SALES_STAFF',
    OWNER: 'MANAGER',
    ADMIN: '',
  },
  updatedAt: '2026-11-26 08:00',
  updatedBy: 'demo_admin (ADMIN)',
};

// UC64: Dữ liệu mẫu Nhật ký hệ thống (audit_logs) chỉ đọc (Read-only, không cho sửa/xóa)
const INITIAL_AUDIT_LOGS: AuditLogRecord[] = [
  {
    id: 'AUD-2026-009',
    timestamp: '2026-11-26 10:35:12',
    action: 'LOGIN_SUCCESS',
    actorUsername: 'demo_admin',
    actorRole: 'ADMIN',
    targetEntity: 'AUTH_SESSION (demo_admin)',
    ipAddress: '10.128.0.10',
    details: 'Đăng nhập thành công vào Phân hệ Quản trị hệ thống (Management Layout).',
    immutableHash: 'SHA256:9f8a7b6c5d4e3f2a1b0c',
  },
  {
    id: 'AUD-2026-008',
    timestamp: '2026-11-26 10:22:45',
    action: 'EXCEPTION_APPROVED',
    actorUsername: 'demo_owner',
    actorRole: 'OWNER',
    targetEntity: 'PRC-2026-102 (SKU: XMD001)',
    ipAddress: '10.128.0.18',
    details: 'Ban hành quyết định giá bán chờ hiệu lực từ 2026-12-15 cho SKU XMD001.',
    immutableHash: 'SHA256:8e7d6c5b4a3f2e1d0c9b',
  },
  {
    id: 'AUD-2026-007',
    timestamp: '2026-11-26 10:10:04',
    action: 'PO_APPROVED',
    actorUsername: 'demo_manager',
    actorRole: 'MANAGER',
    targetEntity: 'PO-2026-102 (39.000.000đ)',
    ipAddress: '10.128.0.25',
    details: 'Phê duyệt độc lập đơn đặt hàng nhập thông thường PO-2026-102 (<= 50.000.000đ) do demo_warehouse lập.',
    immutableHash: 'SHA256:7d6c5b4a3f2e1d0c9b8a',
  },
  {
    id: 'AUD-2026-006',
    timestamp: '2026-11-26 09:50:30',
    action: 'PERMISSION_MATRIX_UPDATED',
    actorUsername: 'demo_admin',
    actorRole: 'ADMIN',
    targetEntity: 'RBAC_MATRIX_V1',
    ipAddress: '10.128.0.10',
    details: 'Kiểm tra và lưu ma trận phân quyền Role-Permission: Đảm bảo tách bạch Lập đơn và Duyệt độc lập.',
    immutableHash: 'SHA256:6c5b4a3f2e1d0c9b8a7f',
  },
  {
    id: 'AUD-2026-005',
    timestamp: '2026-11-26 09:30:18',
    action: 'PASSWORD_RESET_BY_ADMIN',
    actorUsername: 'demo_admin',
    actorRole: 'ADMIN',
    targetEntity: 'USER: demo_tech (TECHNICIAN)',
    ipAddress: '10.128.0.10',
    details: 'Cấp lại mật khẩu tạm thời cho kỹ thuật viên demo_tech và bật cờ bắt buộc đổi mật khẩu.',
    immutableHash: 'SHA256:5b4a3f2e1d0c9b8a7f6e',
  },
  {
    id: 'AUD-2026-004',
    timestamp: '2026-11-26 09:12:09',
    action: 'PASSWORD_CHANGED',
    actorUsername: 'demo_sales',
    actorRole: 'SALES_STAFF',
    targetEntity: 'USER: demo_sales',
    ipAddress: '10.128.0.42',
    details: 'Nhân viên bán hàng đổi mật khẩu định kỳ đạt chuẩn độ mạnh bảo mật (8-64 ký tự).',
    immutableHash: 'SHA256:4a3f2e1d0c9b8a7f6e5d',
  },
  {
    id: 'AUD-2026-003',
    timestamp: '2026-11-25 17:45:00',
    action: 'ACCOUNT_UNLOCKED',
    actorUsername: 'demo_admin',
    actorRole: 'ADMIN',
    targetEntity: 'USER: demo_warehouse',
    ipAddress: '10.128.0.10',
    details: 'Mở khóa tài khoản nhân viên kho demo_warehouse sau khi xác nhận bàn giao ca.',
    immutableHash: 'SHA256:3f2e1d0c9b8a7f6e5d4c',
  },
  {
    id: 'AUD-2026-002',
    timestamp: '2026-11-25 16:20:11',
    action: 'STAFF_ACCOUNT_CREATED',
    actorUsername: 'demo_admin',
    actorRole: 'ADMIN',
    targetEntity: 'USER: demo_accountant (ACCOUNTANT)',
    ipAddress: '10.128.0.10',
    details: 'Khởi tạo tài khoản nhân sự nội bộ vai trò ACCOUNTANT với cờ mustChangePassword = true.',
    immutableHash: 'SHA256:2e1d0c9b8a7f6e5d4c3b',
  },
  {
    id: 'AUD-2026-001',
    timestamp: '2026-11-25 08:05:00',
    action: 'LOGIN_SUCCESS',
    actorUsername: 'demo_owner',
    actorRole: 'OWNER',
    targetEntity: 'AUTH_SESSION (demo_owner)',
    ipAddress: '10.128.0.18',
    details: 'Chủ doanh nghiệp đăng nhập tra cứu Dashboard tổng quan và Báo cáo lợi nhuận.',
    immutableHash: 'SHA256:1d0c9b8a7f6e5d4c3b2a',
  },
];

export const mockApi = {
  init(): void {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PROMOTIONS)) {
      localStorage.setItem(STORAGE_KEYS.PROMOTIONS, JSON.stringify(INITIAL_PROMOTIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ACCOUNTS)) {
      localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(INITIAL_ACCOUNTS));
    }
    if (!localStorage.getItem('ecobike_guest_default_v2')) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, 'null');
      localStorage.setItem('ecobike_guest_default_v2', '1');
    } else if (localStorage.getItem(STORAGE_KEYS.CURRENT_USER) === null) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, 'null');
    }
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
      localStorage.setItem(
        STORAGE_KEYS.CART,
        JSON.stringify([{ productCode: 'XDD001', quantity: 1 }, { productCode: 'PK001', quantity: 1 }])
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(INITIAL_ORDERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.WARRANTY_FRAMES)) {
      localStorage.setItem(STORAGE_KEYS.WARRANTY_FRAMES, JSON.stringify(INITIAL_WARRANTY_FRAMES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.WARRANTY_REQUESTS)) {
      localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(INITIAL_WARRANTY_REQUESTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.FEEDBACKS)) {
      localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(INITIAL_FEEDBACKS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(INITIAL_INVOICES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CUSTOMER_PROFILES)) {
      localStorage.setItem(STORAGE_KEYS.CUSTOMER_PROFILES, JSON.stringify(INITIAL_CUSTOMER_PROFILES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RETURN_RECEIPTS)) {
      localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(INITIAL_RETURN_RECEIPTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.INBOUND_QC_RECEIPTS)) {
      localStorage.setItem(
        STORAGE_KEYS.INBOUND_QC_RECEIPTS,
        JSON.stringify(INITIAL_INBOUND_QC_RECEIPTS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.VEHICLE_UNITS)) {
      localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify(INITIAL_VEHICLE_UNITS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.OUTBOUND_ISSUES)) {
      localStorage.setItem(STORAGE_KEYS.OUTBOUND_ISSUES, JSON.stringify(INITIAL_OUTBOUND_ISSUES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.STOCKTAKE_RECEIPTS)) {
      localStorage.setItem(
        STORAGE_KEYS.STOCKTAKE_RECEIPTS,
        JSON.stringify(INITIAL_STOCKTAKE_RECEIPTS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.PURCHASE_ORDERS)) {
      localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify(INITIAL_PURCHASE_ORDERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SHIPMENTS)) {
      localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(INITIAL_SHIPMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REPAIR_TICKETS)) {
      localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(INITIAL_REPAIR_TICKETS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PAYMENT_RECONCILIATIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.PAYMENT_RECONCILIATIONS,
        JSON.stringify(INITIAL_PAYMENT_RECONCILIATIONS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.DEBT_LEDGER)) {
      localStorage.setItem(STORAGE_KEYS.DEBT_LEDGER, JSON.stringify(INITIAL_DEBT_LEDGER));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CASHBOOK_ENTRIES)) {
      localStorage.setItem(
        STORAGE_KEYS.CASHBOOK_ENTRIES,
        JSON.stringify(INITIAL_CASHBOOK_ENTRIES)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.REFUND_TRANSACTIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.REFUND_TRANSACTIONS,
        JSON.stringify(INITIAL_REFUND_TRANSACTIONS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.SUPPLIERS)) {
      localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(INITIAL_SUPPLIERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PRICE_DECISIONS)) {
      localStorage.setItem(STORAGE_KEYS.PRICE_DECISIONS, JSON.stringify(INITIAL_PRICE_DECISIONS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.OWNER_DISCOUNT_EXCEPTIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.OWNER_DISCOUNT_EXCEPTIONS,
        JSON.stringify(INITIAL_OWNER_DISCOUNT_EXCEPTIONS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.OWNER_POLICY_EXCEPTIONS)) {
      localStorage.setItem(
        STORAGE_KEYS.OWNER_POLICY_EXCEPTIONS,
        JSON.stringify(INITIAL_OWNER_POLICY_EXCEPTIONS)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.ROLE_PERMISSION_MATRIX)) {
      localStorage.setItem(
        STORAGE_KEYS.ROLE_PERMISSION_MATRIX,
        JSON.stringify(INITIAL_ROLE_PERMISSION_MATRIX)
      );
    }
    if (!localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS)) {
      localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(INITIAL_AUDIT_LOGS));
    }
  },

  resetSeedData(): void {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.PROMOTIONS, JSON.stringify(INITIAL_PROMOTIONS));
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(INITIAL_ACCOUNTS));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, 'null');
    localStorage.setItem('ecobike_guest_default_v2', '1');
    localStorage.setItem(
      STORAGE_KEYS.CART,
      JSON.stringify([{ productCode: 'XDD001', quantity: 1 }, { productCode: 'PK001', quantity: 1 }])
    );
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(INITIAL_ORDERS));
    localStorage.setItem(STORAGE_KEYS.WARRANTY_FRAMES, JSON.stringify(INITIAL_WARRANTY_FRAMES));
    localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(INITIAL_WARRANTY_REQUESTS));
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(INITIAL_FEEDBACKS));
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(INITIAL_INVOICES));
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_PROFILES, JSON.stringify(INITIAL_CUSTOMER_PROFILES));
    localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(INITIAL_RETURN_RECEIPTS));
    localStorage.setItem(
      STORAGE_KEYS.INBOUND_QC_RECEIPTS,
      JSON.stringify(INITIAL_INBOUND_QC_RECEIPTS)
    );
    localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify(INITIAL_VEHICLE_UNITS));
    localStorage.setItem(STORAGE_KEYS.OUTBOUND_ISSUES, JSON.stringify(INITIAL_OUTBOUND_ISSUES));
    localStorage.setItem(
      STORAGE_KEYS.STOCKTAKE_RECEIPTS,
      JSON.stringify(INITIAL_STOCKTAKE_RECEIPTS)
    );
    localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify(INITIAL_PURCHASE_ORDERS));
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(INITIAL_SHIPMENTS));
    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(INITIAL_REPAIR_TICKETS));
    localStorage.setItem(
      STORAGE_KEYS.PAYMENT_RECONCILIATIONS,
      JSON.stringify(INITIAL_PAYMENT_RECONCILIATIONS)
    );
    localStorage.setItem(STORAGE_KEYS.DEBT_LEDGER, JSON.stringify(INITIAL_DEBT_LEDGER));
    localStorage.setItem(STORAGE_KEYS.CASHBOOK_ENTRIES, JSON.stringify(INITIAL_CASHBOOK_ENTRIES));
    localStorage.setItem(
      STORAGE_KEYS.REFUND_TRANSACTIONS,
      JSON.stringify(INITIAL_REFUND_TRANSACTIONS)
    );
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(INITIAL_SUPPLIERS));
    localStorage.setItem(STORAGE_KEYS.PRICE_DECISIONS, JSON.stringify(INITIAL_PRICE_DECISIONS));
    localStorage.setItem(
      STORAGE_KEYS.OWNER_DISCOUNT_EXCEPTIONS,
      JSON.stringify(INITIAL_OWNER_DISCOUNT_EXCEPTIONS)
    );
    localStorage.setItem(
      STORAGE_KEYS.OWNER_POLICY_EXCEPTIONS,
      JSON.stringify(INITIAL_OWNER_POLICY_EXCEPTIONS)
    );
    localStorage.setItem(
      STORAGE_KEYS.ROLE_PERMISSION_MATRIX,
      JSON.stringify(INITIAL_ROLE_PERMISSION_MATRIX)
    );
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(INITIAL_AUDIT_LOGS));
  },

  getProducts(): Product[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) return INITIAL_PRODUCTS;
    try {
      const parsed: Product[] = JSON.parse(raw);
      const mergedSeeds = INITIAL_PRODUCTS.map((seedProd) => {
        const existing = parsed.find((p) => p.code.toUpperCase() === seedProd.code.toUpperCase());
        const base = existing ? { ...seedProd, ...existing } : seedProd;
        const vType = base.vehicleType || seedProd.vehicleType;
        const pGroup: ProductGroup =
          base.productGroup || (vType === 'ACCESSORY' ? 'ACCESSORY' : 'VEHICLE');
        const defaultMinQty =
          typeof base.minQuantity === 'number' && base.minQuantity >= 0
            ? base.minQuantity
            : pGroup === 'ACCESSORY'
            ? 10
            : 5;
        const defaultFrame =
          pGroup === 'VEHICLE'
            ? base.frameSpec ||
              seedProd.technicalSpecs.find((s) => s.label.toLowerCase().includes('khung'))?.value ||
              'Khung hợp kim nhôm tiêu chuẩn EcoBike'
            : '';
        const defaultBattery =
          pGroup === 'VEHICLE'
            ? base.batterySpec ||
              seedProd.technicalSpecs.find((s) => s.label.toLowerCase().includes('pin'))?.value ||
              (vType === 'BICYCLE'
                ? 'Không dùng pin (Xe đạp cơ học)'
                : 'Pin Lithium chính hãng EcoBike')
            : '';
        return {
          ...base,
          productGroup: pGroup,
          vehicleType: vType,
          minQuantity: defaultMinQty,
          frameSpec: defaultFrame,
          batterySpec: defaultBattery,
          description: base.description || seedProd.description,
          technicalSpecs:
            base.technicalSpecs && base.technicalSpecs.length > 0
              ? base.technicalSpecs
              : seedProd.technicalSpecs,
        };
      });

      // Giữ lại các SKU mới được thêm qua UC26
      const customSkus = parsed
        .filter(
          (p) => !INITIAL_PRODUCTS.some((seed) => seed.code.toUpperCase() === p.code.toUpperCase())
        )
        .map((custom) => ({
          ...custom,
          productGroup:
            custom.productGroup || (custom.vehicleType === 'ACCESSORY' ? 'ACCESSORY' : 'VEHICLE'),
          minQuantity:
            typeof custom.minQuantity === 'number' && custom.minQuantity >= 0
              ? custom.minQuantity
              : custom.vehicleType === 'ACCESSORY'
              ? 10
              : 5,
        }));

      const finalProducts = [...mergedSeeds, ...customSkus];
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(finalProducts));
      return finalProducts;
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  updateProductStock(code: string, newStock: number): Product[] {
    const products = this.getProducts().map((p) => {
      if (p.code !== code) return p;
      const clamped = Math.max(0, newStock);
      const minQty = typeof p.minQuantity === 'number' ? p.minQuantity : 5;
      const status: StockStatus =
        clamped === 0 ? 'OUT_OF_STOCK' : clamped <= minQty ? 'LOW_STOCK' : 'IN_STOCK';
      return { ...p, stock: clamped, status };
    });
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return products;
  },

  // UC29: Cập nhật ngưỡng tồn tối thiểu (min_quantity) cho SKU
  updateProductMinQuantity(code: string, newMinQty: number): Product[] {
    const clampedMin = Math.max(0, Math.round(newMinQty));
    const products = this.getProducts().map((p) => {
      if (p.code !== code) return p;
      const status: StockStatus =
        p.stock === 0 ? 'OUT_OF_STOCK' : p.stock <= clampedMin ? 'LOW_STOCK' : 'IN_STOCK';
      return { ...p, minQuantity: clampedMin, status };
    });
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    return products;
  },

  getPromotions(): Promotion[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.PROMOTIONS);
    return raw ? JSON.parse(raw) : INITIAL_PROMOTIONS;
  },

  calculateDiscount(subtotal: number, promoCode: string): { valid: boolean; discount: number; message: string } {
    const cleanCode = promoCode.trim().toUpperCase();
    if (!cleanCode) {
      return { valid: false, discount: 0, message: '' };
    }
    if (/[,+;&\s]/.test(cleanCode)) {
      return {
        valid: false,
        discount: 0,
        message: 'Chỉ được áp dụng 1 mã khuyến mãi duy nhất (ECO10 hoặc ECO500, không cộng dồn).',
      };
    }
    const promo = this.getPromotions().find((p) => p.code === cleanCode && p.active);
    if (!promo) {
      return { valid: false, discount: 0, message: 'Mã khuyến mãi không tồn tại hoặc đã hết hạn (chỉ hỗ trợ ECO10 hoặc ECO500).' };
    }
    if (promo.minOrderValue && subtotal < promo.minOrderValue) {
      return {
        valid: false,
        discount: 0,
        message: `Mã ${promo.code} áp dụng cho đơn từ ${promo.minOrderValue.toLocaleString('vi-VN')}đ.`,
      };
    }
    let discount = 0;
    if (promo.type === 'PERCENT') {
      discount = Math.round((subtotal * promo.value) / 100);
      if (promo.maxDiscount) {
        discount = Math.min(discount, promo.maxDiscount);
      }
    } else {
      discount = promo.value;
    }
    return {
      valid: true,
      discount,
      message: `Đã áp dụng mã ${promo.code}: Giảm ${discount.toLocaleString('vi-VN')}đ`,
    };
  },

  getAccounts(): DemoAccount[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
    return raw ? JSON.parse(raw) : INITIAL_ACCOUNTS;
  },

  getCurrentUser(): DemoAccount | null {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw || raw === 'null') return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  switchRoleByUsername(username: string): DemoAccount {
    const accounts = this.getAccounts();
    const target = accounts.find((a) => a.username === username) || accounts[0];
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(target));
    return target;
  },

  // UC01: Đăng nhập
  login(
    username: string,
    password: string
  ): { success: boolean; user?: DemoAccount; requiresOtp?: boolean; username?: string; error?: string } {
    const accounts = this.getAccounts();
    const found = accounts.find(
      (a) => a.username.toLowerCase() === username.trim().toLowerCase() && a.password === password
    );
    if (!found) {
      return { success: false, error: 'Sai tên đăng nhập hoặc mật khẩu (mật khẩu mặc định: Demo@1234).' };
    }
    if (found.isActive === false) {
      return {
        success: false,
        requiresOtp: true,
        username: found.username,
        error: 'Tài khoản chưa được xác minh OTP. Vui lòng nhập mã OTP 123456 để kích hoạt.',
      };
    }
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(found));
    return { success: true, user: found };
  },

  // UC02: Đăng xuất (giữ lại giỏ hàng)
  logout(): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, 'null');
  },

  // Kiểm tra độ mạnh mật khẩu cho UC06 (8-64 ký tự, chữ hoa, chữ thường, số, ký tự đặc biệt)
  validatePassword(password: string): PasswordValidationResult {
    const lengthOk = password.length >= 8 && password.length <= 64;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    return {
      isValid: lengthOk && hasUpper && hasLower && hasNumber && hasSpecial,
      lengthOk,
      hasUpper,
      hasLower,
      hasNumber,
      hasSpecial,
    };
  },

  // UC06: Đăng ký tài khoản mới (trạng thái chờ xác minh OTP)
  registerAccount(payload: {
    username: string;
    email: string;
    password: string;
    fullName?: string;
    phone?: string;
  }): { success: boolean; account?: DemoAccount; error?: string } {
    const cleanUser = payload.username.trim();
    const cleanEmail = payload.email.trim();

    if (!cleanUser || cleanUser.length < 3) {
      return { success: false, error: 'Username phải có ít nhất 3 ký tự.' };
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, error: 'Địa chỉ email không hợp lệ.' };
    }

    const pwdCheck = this.validatePassword(payload.password);
    if (!pwdCheck.isValid) {
      return {
        success: false,
        error: 'Mật khẩu phải từ 8-64 ký tự, bao gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.',
      };
    }

    const accounts = this.getAccounts();
    if (accounts.some((a) => a.username.toLowerCase() === cleanUser.toLowerCase())) {
      return { success: false, error: 'Username này đã tồn tại trong hệ thống.' };
    }
    if (accounts.some((a) => a.email.toLowerCase() === cleanEmail.toLowerCase())) {
      return { success: false, error: 'Email này đã được đăng ký.' };
    }

    const newAccount: DemoAccount = {
      id: `acc_${Date.now()}`,
      username: cleanUser,
      password: payload.password,
      fullName: payload.fullName?.trim() || cleanUser,
      role: 'CUSTOMER',
      roleLabel: 'Khách hàng',
      department: 'Cửa hàng Trực tuyến',
      email: cleanEmail,
      phone: payload.phone?.trim() || '0900000000',
      isActive: false,
    };

    const updated = [...accounts, newAccount];
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(updated));
    return { success: true, account: newAccount };
  },

  // UC07: Xác minh tài khoản OTP (mã mẫu 123456)
  verifyOtp(username: string, otpCode: string): { success: boolean; user?: DemoAccount; error?: string } {
    if (otpCode.trim() !== '123456') {
      return { success: false, error: 'Mã OTP không chính xác. Vui lòng nhập mã OTP mẫu: 123456.' };
    }
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.username.toLowerCase() === username.trim().toLowerCase());
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy tài khoản cần xác minh.' };
    }
    const activatedUser: DemoAccount = { ...accounts[idx], isActive: true };
    accounts[idx] = activatedUser;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(activatedUser));
    return { success: true, user: activatedUser };
  },

  // UC03: Đổi mật khẩu (kiểm tra mật khẩu hiện tại, không trùng mật khẩu cũ, thỏa mãn chính sách mật khẩu mạnh)
  changePassword(
    username: string,
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ): { success: boolean; user?: DemoAccount; error?: string } {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.username.toLowerCase() === username.trim().toLowerCase());
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy tài khoản đang đăng nhập.' };
    }
    const target = accounts[idx];
    if (target.password !== currentPassword) {
      return { success: false, error: 'Mật khẩu hiện tại không chính xác.' };
    }
    if (newPassword === currentPassword) {
      return { success: false, error: 'Mật khẩu mới không được trùng với mật khẩu hiện tại.' };
    }
    const pwdCheck = this.validatePassword(newPassword);
    if (!pwdCheck.isValid) {
      return {
        success: false,
        error: 'Mật khẩu mới phải từ 8-64 ký tự, gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.',
      };
    }
    if (newPassword !== confirmPassword) {
      return { success: false, error: 'Mật khẩu xác nhận không khớp với mật khẩu mới.' };
    }

    const updatedUser: DemoAccount = { ...target, password: newPassword };
    accounts[idx] = updatedUser;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    return { success: true, user: updatedUser };
  },

  // UC08: Quên / Đặt lại mật khẩu bằng Email + OTP mẫu 123456 + Mật khẩu mới
  resetPasswordByEmail(
    email: string,
    otpCode: string,
    newPassword: string
  ): { success: boolean; user?: DemoAccount; error?: string } {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      return { success: false, error: 'Vui lòng nhập địa chỉ email đã đăng ký.' };
    }
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.email.toLowerCase() === cleanEmail);
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy tài khoản nào khớp với email này.' };
    }
    if (otpCode.trim() !== '123456') {
      return { success: false, error: 'Mã OTP không chính xác. Vui lòng nhập mã OTP mẫu: 123456.' };
    }
    const pwdCheck = this.validatePassword(newPassword);
    if (!pwdCheck.isValid) {
      return {
        success: false,
        error: 'Mật khẩu mới phải từ 8-64 ký tự, gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt.',
      };
    }

    const updatedUser: DemoAccount = { ...accounts[idx], password: newPassword, isActive: true };
    accounts[idx] = updatedUser;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

    const current = this.getCurrentUser();
    if (current && current.username === updatedUser.username) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    }
    return { success: true, user: updatedUser };
  },

  // UC09: Cập nhật thông tin cá nhân (họ tên, số điện thoại, email)
  updateProfile(
    username: string,
    payload: { fullName: string; phone: string; email: string }
  ): { success: boolean; user?: DemoAccount; error?: string } {
    const cleanName = payload.fullName.trim();
    const cleanPhone = payload.phone.trim();
    const cleanEmail = payload.email.trim();

    if (!cleanName) {
      return { success: false, error: 'Họ và tên không được để trống.' };
    }
    if (!cleanPhone || !/^[0-9+\-\s]{8,15}$/.test(cleanPhone)) {
      return { success: false, error: 'Số điện thoại không hợp lệ (8-15 chữ số).' };
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, error: 'Địa chỉ email không hợp lệ.' };
    }

    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.username.toLowerCase() === username.trim().toLowerCase());
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy tài khoản cần cập nhật.' };
    }

    const emailConflict = accounts.some(
      (a, i) => i !== idx && a.email.toLowerCase() === cleanEmail.toLowerCase()
    );
    if (emailConflict) {
      return { success: false, error: 'Email này đã được sử dụng bởi một tài khoản khác.' };
    }

    const updatedUser: DemoAccount = {
      ...accounts[idx],
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
    };
    accounts[idx] = updatedUser;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedUser));
    return { success: true, user: updatedUser };
  },

  getCart(): CartItem[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  },

  saveCart(cart: CartItem[]): CartItem[] {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    return cart;
  },

  getOrders(): OrderRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (!raw) return INITIAL_ORDERS;
    try {
      const parsed: OrderRecord[] = JSON.parse(raw);
      // Đảm bảo luôn có đơn mẫu ORD101 và ORD102 trong localStorage để tra cứu UC13, UC14, UC15, UC16
      const missingSeeds = INITIAL_ORDERS.filter(
        (seed) => !parsed.some((existing) => existing.id.toUpperCase() === seed.id.toUpperCase())
      );
      if (missingSeeds.length > 0) {
        const merged = [...parsed, ...missingSeeds];
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_ORDERS;
    }
  },

  createOrder(order: Omit<OrderRecord, 'id' | 'createdAt'>): OrderRecord {
    const orders = this.getOrders();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();
    const newOrder: OrderRecord = {
      ...order,
      customerUsername: order.customerUsername || (currentUser ? currentUser.username : 'demo_user'),
      shippingStatus: order.shippingStatus || 'WAITING_CONFIRM',
      id: `ORD${101 + orders.length}`,
      createdAt: timestamp,
    };
    const updated = [newOrder, ...orders];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    return newOrder;
  },

  // UC12: Xác nhận thanh toán (cập nhật trạng thái đơn từ PLACED/UNPAID sang PAID)
  confirmOrderPayment(orderId: string, paymentMethod: PaymentMethod): OrderRecord | null {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const updatedOrder: OrderRecord = {
      ...orders[idx],
      status: 'PAID',
      paymentStatus: 'PAID',
      shippingStatus: orders[idx].shippingStatus === 'WAITING_CONFIRM' ? 'PACKING' : orders[idx].shippingStatus,
      paymentMethod,
      paidAt: timestamp,
    };

    orders[idx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return updatedOrder;
  },

  // UC13: Tra cứu & theo dõi đơn hàng theo mã đơn (ví dụ ORD101 hoặc các đơn vừa đặt)
  findOrderById(orderCode: string): OrderRecord | null {
    const clean = orderCode.trim().toUpperCase();
    if (!clean) return null;
    const orders = this.getOrders();
    return orders.find((o) => o.id.toUpperCase() === clean) || null;
  },

  // UC14: Yêu cầu hủy đơn (chỉ cho phép khi trạng thái đơn là PLACED, bắt buộc nhập lý do)
  requestCancelOrder(
    orderId: string,
    reason: string
  ): { success: boolean; order?: OrderRecord; error?: string } {
    const cleanReason = reason.trim();
    if (!cleanReason) {
      return { success: false, error: 'Vui lòng nhập lý do hủy đơn hàng (bắt buộc).' };
    }
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id.toUpperCase() === orderId.trim().toUpperCase());
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy đơn hàng cần hủy.' };
    }
    const target = orders[idx];
    if (target.status !== 'PLACED') {
      return {
        success: false,
        error: `Chỉ cho phép hủy đơn khi đơn hàng đang ở trạng thái PLACED (trạng thái hiện tại: ${target.status}).`,
      };
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const updatedOrder: OrderRecord = {
      ...target,
      status: 'CANCELLED',
      shippingStatus: 'CANCELLED',
      cancelReason: cleanReason,
      cancelRequestedAt: timestamp,
    };
    orders[idx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return { success: true, order: updatedOrder };
  },

  // UC15: Yêu cầu đổi trả (chỉ cho phép khi trạng thái đơn là DELIVERED, bắt buộc nhập lý do)
  requestReturnOrder(
    orderId: string,
    reason: string
  ): { success: boolean; order?: OrderRecord; error?: string } {
    const cleanReason = reason.trim();
    if (!cleanReason) {
      return { success: false, error: 'Vui lòng nhập lý do yêu cầu đổi trả (bắt buộc).' };
    }
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id.toUpperCase() === orderId.trim().toUpperCase());
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy đơn hàng cần đổi trả.' };
    }
    const target = orders[idx];
    if (target.status !== 'DELIVERED') {
      return {
        success: false,
        error: `Chỉ cho phép yêu cầu đổi trả khi đơn hàng đã giao thành công DELIVERED (trạng thái hiện tại: ${target.status}).`,
      };
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const updatedOrder: OrderRecord = {
      ...target,
      status: 'RETURN_REQUESTED',
      shippingStatus: 'RETURN_PENDING',
      returnReason: cleanReason,
      returnRequestedAt: timestamp,
    };
    orders[idx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return { success: true, order: updatedOrder };
  },

  // Hỗ trợ chuyển nhanh trạng thái đơn (PLACED / PAID / SHIPPING / DELIVERED) khi test demo UC13, UC14, UC15
  updateOrderStatusForDemo(orderId: string, nextStatus: OrderStatus): OrderRecord | null {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;

    const shippingMap: Record<string, ShippingStatus> = {
      PLACED: 'WAITING_CONFIRM',
      CONFIRMED: 'PACKING',
      POS_DRAFT: 'WAITING_CONFIRM',
      PAID: 'PACKING',
      SHIPPING: 'IN_TRANSIT',
      DELIVERED: 'DELIVERED',
      CANCELLED: 'CANCELLED',
      RETURN_REQUESTED: 'RETURN_PENDING',
    };

    const updated: OrderRecord = {
      ...orders[idx],
      status: nextStatus,
      paymentStatus:
        nextStatus === 'DELIVERED' || nextStatus === 'PAID' || nextStatus === 'SHIPPING'
          ? 'PAID'
          : nextStatus === 'PLACED'
          ? 'UNPAID'
          : orders[idx].paymentStatus,
      shippingStatus: shippingMap[nextStatus] || orders[idx].shippingStatus,
    };
    orders[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return updated;
  },

  // UC20: Kiểm tra hợp lệ địa chỉ giao hàng của đơn đặt online
  validateShippingAddress(address?: string): { valid: boolean; message: string } {
    const clean = (address || '').trim();
    if (!clean) {
      return { valid: false, message: 'Chưa có địa chỉ giao hàng' };
    }
    if (clean.length < 10) {
      return {
        valid: false,
        message: 'Địa chỉ quá ngắn (cần ghi rõ số nhà, đường, quận/huyện, tỉnh/thành)',
      };
    }
    return { valid: true, message: 'Địa chỉ hợp lệ · Đủ điều kiện giao xe' };
  },

  // UC20: Cập nhật địa chỉ giao hàng cho đơn online (nếu nhân viên cần bổ sung cho hợp lệ)
  updateOrderShippingAddress(orderId: string, newAddress: string): OrderRecord | null {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;
    const updated: OrderRecord = {
      ...orders[idx],
      shippingAddress: newAddress.trim(),
    };
    orders[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return updated;
  },

  // UC20: Xác nhận đơn hàng online (PLACED -> CONFIRMED) sau khi kiểm tra hợp lệ địa chỉ
  confirmOnlineOrder(
    orderId: string
  ): { success: boolean; order?: OrderRecord; error?: string } {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy đơn hàng online cần xác nhận.' };
    }
    const target = orders[idx];
    if (target.status !== 'PLACED') {
      return {
        success: false,
        error: `Chỉ xác nhận được đơn đang ở trạng thái PLACED (hiện tại: ${target.status}).`,
      };
    }
    const addrCheck = this.validateShippingAddress(target.shippingAddress);
    if (!addrCheck.valid) {
      return {
        success: false,
        error: `Không thể xác nhận đơn ${target.id}: ${addrCheck.message}. Vui lòng cập nhật địa chỉ trước.`,
      };
    }

    const updatedOrder: OrderRecord = {
      ...target,
      status: 'CONFIRMED',
      shippingStatus: 'PACKING',
    };
    orders[idx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return { success: true, order: updatedOrder };
  },

  // UC21: Lưu nháp đơn bán hàng tại quầy (POS Draft)
  savePosDraftOrder(payload: {
    draftId?: string | null;
    customerName: string;
    customerPhone: string;
    items: { productCode: string; productName: string; quantity: number; unitPrice: number }[];
    subtotal: number;
    discountCode?: string;
    discountAmount: number;
    total: number;
    paymentMethod: PaymentMethod;
  }): { success: boolean; order?: OrderRecord; error?: string } {
    if (payload.items.length === 0) {
      return { success: false, error: 'Giỏ hàng POS đang trống, không thể lưu nháp.' };
    }
    const orders = this.getOrders();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (payload.draftId) {
      const existingIdx = orders.findIndex((o) => o.id === payload.draftId);
      if (existingIdx !== -1) {
        const updatedDraft: OrderRecord = {
          ...orders[existingIdx],
          customerName: payload.customerName.trim() || 'Khách mua tại quầy',
          customerPhone: payload.customerPhone.trim() || '0900000000',
          items: payload.items,
          subtotal: payload.subtotal,
          discountCode: payload.discountCode,
          discountAmount: payload.discountAmount,
          total: payload.total,
          status: 'POS_DRAFT',
          paymentStatus: 'UNPAID',
          paymentMethod: payload.paymentMethod,
          channel: 'POS',
        };
        orders[existingIdx] = updatedDraft;
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        return { success: true, order: updatedDraft };
      }
    }

    const newDraft: OrderRecord = {
      id: `POS-DRAFT-${101 + orders.length}`,
      customerName: payload.customerName.trim() || 'Khách mua tại quầy',
      customerPhone: payload.customerPhone.trim() || '0900000000',
      shippingAddress: 'Mua trực tiếp tại quầy POS Showroom EcoBike',
      shippingMethod: 'STORE_PICKUP',
      shippingStatus: 'WAITING_CONFIRM',
      items: payload.items,
      subtotal: payload.subtotal,
      discountCode: payload.discountCode,
      discountAmount: payload.discountAmount,
      total: payload.total,
      createdAt: timestamp,
      status: 'POS_DRAFT',
      paymentStatus: 'UNPAID',
      paymentMethod: payload.paymentMethod,
      channel: 'POS',
    };

    const updated = [newDraft, ...orders];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    return { success: true, order: newDraft };
  },

  // Tạo đơn bán hàng tại quầy & Xuất hóa đơn, chuyển sang trạng thái chờ Kế toán / Thu ngân xác nhận thu tiền
  completePosOrder(payload: {
    draftId?: string | null;
    customerName: string;
    customerPhone: string;
    items: { productCode: string; productName: string; quantity: number; unitPrice: number }[];
    subtotal: number;
    discountCode?: string;
    discountAmount: number;
    total: number;
    paymentMethod: PaymentMethod;
  }): { success: boolean; order?: OrderRecord; invoice?: InvoiceRecord; error?: string } {
    if (payload.items.length === 0) {
      return { success: false, error: 'Giỏ hàng POS đang trống. Vui lòng chọn ít nhất 1 sản phẩm.' };
    }

    const currentProducts = this.getProducts();
    for (const item of payload.items) {
      const prod = currentProducts.find((p) => p.code === item.productCode);
      if (!prod || prod.stock < item.quantity) {
        return {
          success: false,
          error: `Sản phẩm ${item.productName} (${item.productCode}) không đủ tồn kho (còn ${
            prod ? prod.stock : 0
          }, cần ${item.quantity}).`,
        };
      }
    }

    const orders = this.getOrders();
    const invoices = this.getInvoices();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();
    const creatorLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_sales (SALES_STAFF)';

    const generatedOrderId =
      payload.draftId && !payload.draftId.startsWith('POS-DRAFT-')
        ? payload.draftId
        : `POS-2026-${101 + orders.length}`;
    const generatedInvoiceId = `INV-2026-00${invoices.length + 1}`;

    const newOriginalInvoice: InvoiceRecord = {
      id: generatedInvoiceId,
      orderId: generatedOrderId,
      invoiceType: 'ORIGINAL',
      customerName: payload.customerName.trim() || 'Khách mua tại quầy',
      customerPhone: payload.customerPhone.trim() || '0900000000',
      taxCode: '0315897421',
      originalAmount: payload.total,
      adjustedAmount: payload.total,
      createdAt: timestamp,
      createdBy: creatorLabel,
      status: 'ISSUED',
    };
    localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify([newOriginalInvoice, ...invoices]));

    if (payload.draftId) {
      const idx = orders.findIndex((o) => o.id === payload.draftId);
      if (idx !== -1) {
        const confirmedFromDraft: OrderRecord = {
          ...orders[idx],
          id: generatedOrderId,
          customerName: payload.customerName.trim() || 'Khách mua tại quầy',
          customerPhone: payload.customerPhone.trim() || '0900000000',
          shippingAddress: 'Nhận trực tiếp tại quầy POS Showroom EcoBike',
          shippingMethod: 'STORE_PICKUP',
          shippingStatus: 'WAITING_CONFIRM',
          items: payload.items,
          subtotal: payload.subtotal,
          discountCode: payload.discountCode,
          discountAmount: payload.discountAmount,
          total: payload.total,
          status: 'CONFIRMED',
          paymentStatus: 'UNPAID',
          paymentMethod: payload.paymentMethod,
          invoiceId: generatedInvoiceId,
          channel: 'POS',
        };
        orders[idx] = confirmedFromDraft;
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        return { success: true, order: confirmedFromDraft, invoice: newOriginalInvoice };
      }
    }

    const posPendingPaymentOrder: OrderRecord = {
      id: generatedOrderId,
      customerName: payload.customerName.trim() || 'Khách mua tại quầy',
      customerPhone: payload.customerPhone.trim() || '0900000000',
      shippingAddress: 'Nhận trực tiếp tại quầy POS Showroom EcoBike',
      shippingMethod: 'STORE_PICKUP',
      shippingStatus: 'WAITING_CONFIRM',
      items: payload.items,
      subtotal: payload.subtotal,
      discountCode: payload.discountCode,
      discountAmount: payload.discountAmount,
      total: payload.total,
      createdAt: timestamp,
      status: 'CONFIRMED',
      paymentStatus: 'UNPAID',
      paymentMethod: payload.paymentMethod,
      invoiceId: generatedInvoiceId,
      channel: 'POS',
    };

    const updated = [posPendingPaymentOrder, ...orders];
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    return { success: true, order: posPendingPaymentOrder, invoice: newOriginalInvoice };
  },

  // Kế toán / Thu ngân xác nhận đã thu tiền cho đơn bán hàng tại quầy (POS)
  confirmPosPaymentByCashier(
    orderId: string
  ): { success: boolean; order?: OrderRecord; cashbookEntry?: CashbookEntryRecord; error?: string } {
    const orders = this.getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) {
      return { success: false, error: `Không tìm thấy đơn hàng POS ${orderId}.` };
    }
    const target = orders[idx];
    if (target.paymentStatus === 'PAID') {
      return { success: false, error: `Đơn hàng ${target.id} đã được xác nhận thu tiền trước đó.` };
    }

    const currentProducts = this.getProducts();
    for (const item of target.items) {
      const prod = currentProducts.find((p) => p.code === item.productCode);
      if (!prod || prod.stock < item.quantity) {
        return {
          success: false,
          error: `Sản phẩm ${item.productName} (${item.productCode}) không đủ tồn kho (còn ${
            prod ? prod.stock : 0
          }, cần ${item.quantity}).`,
        };
      }
    }

    target.items.forEach((item) => {
      const prod = this.getProducts().find((p) => p.code === item.productCode);
      if (prod) {
        this.updateProductStock(item.productCode, prod.stock - item.quantity);
      }
    });

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();
    const actor = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_accountant (ACCOUNTANT)';

    const updatedOrder: OrderRecord = {
      ...target,
      status: 'COMPLETED',
      paymentStatus: 'PAID',
      shippingStatus: 'DELIVERED',
      paidAt: timestamp,
    };
    orders[idx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));

    const cashbook = this.getCashbookEntries();
    const newCashbookIn: CashbookEntryRecord = {
      id: `CB-2026-${101 + cashbook.length}`,
      direction: 'IN',
      category: 'Thu tiền bán hàng tại quầy POS',
      referenceId: `${updatedOrder.id}${updatedOrder.invoiceId ? ` (${updatedOrder.invoiceId})` : ''}`,
      partnerName: updatedOrder.customerName,
      amount: updatedOrder.total,
      note: `Kế toán/Thu ngân xác nhận thu tiền đơn POS ${updatedOrder.id} (${updatedOrder.paymentMethod || 'CASH'}).`,
      createdAt: timestamp,
      createdBy: actor,
      hasSupportingDoc: true,
      operationKey: `OP-POS-${updatedOrder.id}`,
    };
    localStorage.setItem(
      STORAGE_KEYS.CASHBOOK_ENTRIES,
      JSON.stringify([newCashbookIn, ...cashbook])
    );

    return {
      success: true,
      order: updatedOrder,
      cashbookEntry: newCashbookIn,
    };
  },

  // UC18: Lấy danh sách sổ bảo hành theo số khung (đảm bảo luôn có DEMO-FRAME-002 và DEMO-FRAME-003)
  getWarrantyFrames(): WarrantyFrameRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.WARRANTY_FRAMES);
    if (!raw) return INITIAL_WARRANTY_FRAMES;
    try {
      const parsed: WarrantyFrameRecord[] = JSON.parse(raw);
      const missing = INITIAL_WARRANTY_FRAMES.filter(
        (seed) =>
          !parsed.some((item) => item.frameNumber.toUpperCase() === seed.frameNumber.toUpperCase())
      );
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        localStorage.setItem(STORAGE_KEYS.WARRANTY_FRAMES, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_WARRANTY_FRAMES;
    }
  },

  // UC18: Tra cứu bảo hành theo số khung (DEMO-FRAME-002, DEMO-FRAME-003...)
  lookupWarrantyByFrame(frameNumber: string): WarrantyFrameRecord | null {
    const clean = frameNumber.trim().toUpperCase();
    if (!clean) return null;
    const frames = this.getWarrantyFrames();
    return frames.find((f) => f.frameNumber.toUpperCase() === clean) || null;
  },

  // UC17 & UC33: Lấy danh sách phiếu yêu cầu bảo hành (luôn đảm bảo có WR001 và WR002)
  getWarrantyRequests(): WarrantyRequestRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.WARRANTY_REQUESTS);
    if (!raw) return INITIAL_WARRANTY_REQUESTS;
    try {
      const parsed: WarrantyRequestRecord[] = JSON.parse(raw);
      const missingSeeds = INITIAL_WARRANTY_REQUESTS.filter(
        (seed) => !parsed.some((r) => r.id.toUpperCase() === seed.id.toUpperCase())
      );
      if (missingSeeds.length > 0) {
        const merged = [...missingSeeds, ...parsed];
        localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_WARRANTY_REQUESTS;
    }
  },

  // UC17: Gửi yêu cầu bảo hành mới (chọn số khung + mô tả lỗi -> tạo phiếu WR mới)
  createWarrantyRequest(payload: {
    frameNumber: string;
    issueDescription: string;
  }): { success: boolean; record?: WarrantyRequestRecord; error?: string } {
    const cleanFrame = payload.frameNumber.trim().toUpperCase();
    const cleanDesc = payload.issueDescription.trim();

    if (!cleanFrame) {
      return { success: false, error: 'Vui lòng chọn hoặc nhập số khung xe cần bảo hành.' };
    }
    if (!cleanDesc || cleanDesc.length < 5) {
      return { success: false, error: 'Vui lòng nhập mô tả lỗi chi tiết (tối thiểu 5 ký tự).' };
    }

    const frameInfo = this.lookupWarrantyByFrame(cleanFrame);
    const currentUser = this.getCurrentUser();
    const requests = this.getWarrantyRequests();

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRequest: WarrantyRequestRecord = {
      id: `WR${101 + requests.length}`,
      frameNumber: frameInfo ? frameInfo.frameNumber : cleanFrame,
      productCode: frameInfo ? frameInfo.productCode : 'XDD001',
      productName: frameInfo ? frameInfo.productName : 'Xe EcoBike chính hãng',
      customerUsername: currentUser ? currentUser.username : frameInfo?.customerUsername || 'demo_user',
      customerName: currentUser ? currentUser.fullName : frameInfo?.customerName || 'Nguyễn Minh Khách',
      customerPhone: currentUser ? currentUser.phone : frameInfo?.customerPhone || '0901234501',
      issueDescription: cleanDesc,
      createdAt: timestamp,
      status: 'RECEIVED',
      policyVersion: frameInfo ? frameInfo.policyVersion : 'DEMO-V1',
    };

    const updated = [newRequest, ...requests];
    localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(updated));
    return { success: true, record: newRequest };
  },

  // UC19: Lấy danh sách Phản hồi / Khiếu nại
  getFeedbacks(): FeedbackRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.FEEDBACKS);
    return raw ? JSON.parse(raw) : INITIAL_FEEDBACKS;
  },

  // UC19: Gửi phản hồi / khiếu nại mới (chọn loại FEEDBACK/COMPLAINT, mã đơn hàng, nội dung)
  createFeedback(payload: {
    type: FeedbackType;
    orderId: string;
    content: string;
  }): { success: boolean; record?: FeedbackRecord; error?: string } {
    const cleanOrder = payload.orderId.trim().toUpperCase();
    const cleanContent = payload.content.trim();

    if (!cleanOrder) {
      return { success: false, error: 'Vui lòng chọn hoặc nhập mã đơn hàng liên quan.' };
    }
    if (!cleanContent || cleanContent.length < 5) {
      return {
        success: false,
        error: 'Vui lòng nhập nội dung phản hồi / khiếu nại (tối thiểu 5 ký tự).',
      };
    }

    const currentUser = this.getCurrentUser();
    const feedbacks = this.getFeedbacks();

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newFeedback: FeedbackRecord = {
      id: `FB${101 + feedbacks.length}`,
      type: payload.type,
      orderId: cleanOrder,
      customerUsername: currentUser ? currentUser.username : 'demo_user',
      customerName: currentUser ? currentUser.fullName : 'Nguyễn Minh Khách',
      customerPhone: currentUser ? currentUser.phone : '0901234501',
      content: cleanContent,
      createdAt: timestamp,
      status: 'SUBMITTED',
    };

    const updated = [newFeedback, ...feedbacks];
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(updated));
    return { success: true, record: newFeedback };
  },

  // =========================================================================
  // UC22: LẬP / ĐIỀU CHỈNH HÓA ĐƠN (CHỌN ĐƠN ĐÃ THANH TOÁN -> ORIGINAL | ADJUSTMENT)
  // =========================================================================
  getInvoices(): InvoiceRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.INVOICES);
    if (!raw) return INITIAL_INVOICES;
    try {
      const parsed: InvoiceRecord[] = JSON.parse(raw);
      const missing = INITIAL_INVOICES.filter(
        (seed) => !parsed.some((item) => item.id.toUpperCase() === seed.id.toUpperCase())
      );
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_INVOICES;
    }
  },

  createOrAdjustInvoice(payload: {
    orderId: string;
    invoiceType: InvoiceType;
    taxCode?: string;
    adjustedAmount?: number;
    adjustmentReason?: string;
  }): { success: boolean; invoice?: InvoiceRecord; error?: string } {
    const cleanOrderId = payload.orderId.trim();
    if (!cleanOrderId) {
      return { success: false, error: 'Vui lòng chọn đơn hàng đã thanh toán để lập hóa đơn.' };
    }

    const order = this.findOrderById(cleanOrderId);
    if (!order) {
      return { success: false, error: `Không tìm thấy đơn hàng ${cleanOrderId}.` };
    }

    const isPaidOrder =
      order.paymentStatus === 'PAID' ||
      order.status === 'PAID' ||
      order.status === 'COMPLETED' ||
      order.status === 'DELIVERED';
    if (!isPaidOrder) {
      return {
        success: false,
        error: `Đơn hàng ${order.id} chưa thanh toán (${order.paymentStatus || 'UNPAID'}). Chỉ đơn đã thanh toán mới được xuất hóa đơn.`,
      };
    }

    const invoices = this.getInvoices();
    const existingOriginal = invoices.find(
      (inv) => inv.orderId.toUpperCase() === order.id.toUpperCase() && inv.invoiceType === 'ORIGINAL'
    );

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();
    const creatorLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_sales (SALES_STAFF)';

    if (payload.invoiceType === 'ORIGINAL') {
      if (existingOriginal) {
        return {
          success: false,
          error: `Đơn hàng ${order.id} đã được xuất hóa đơn gốc (${existingOriginal.id}). Vui lòng chọn chế độ "Lập hóa đơn điều chỉnh (ADJUSTMENT)" nếu cần thay đổi.`,
        };
      }

      const newOriginal: InvoiceRecord = {
        id: `INV-2026-00${invoices.length + 1}`,
        orderId: order.id,
        invoiceType: 'ORIGINAL',
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        taxCode: payload.taxCode?.trim() || '0315897421',
        originalAmount: order.total,
        adjustedAmount: order.total,
        createdAt: timestamp,
        createdBy: creatorLabel,
        status: 'ISSUED',
      };

      const updated = [newOriginal, ...invoices];
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
      return { success: true, invoice: newOriginal };
    } else {
      // ADJUSTMENT
      const cleanReason = (payload.adjustmentReason || '').trim();
      if (!cleanReason) {
        return {
          success: false,
          error: 'Vui lòng nhập lý do điều chỉnh hóa đơn (bắt buộc khi lập hóa đơn ADJUSTMENT).',
        };
      }
      const nextAmount =
        typeof payload.adjustedAmount === 'number' && !isNaN(payload.adjustedAmount) && payload.adjustedAmount >= 0
          ? payload.adjustedAmount
          : order.total;

      const newAdjustment: InvoiceRecord = {
        id: `INV-ADJ-2026-00${invoices.length + 1}`,
        orderId: order.id,
        invoiceType: 'ADJUSTMENT',
        parentInvoiceId: existingOriginal ? existingOriginal.id : undefined,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        taxCode: payload.taxCode?.trim() || existingOriginal?.taxCode || '0315897421',
        originalAmount: order.total,
        adjustedAmount: nextAmount,
        adjustmentReason: cleanReason,
        createdAt: timestamp,
        createdBy: creatorLabel,
        status: 'ISSUED',
      };

      const updated = [newAdjustment, ...invoices];
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(updated));
      return { success: true, invoice: newAdjustment };
    }
  },

  // =========================================================================
  // UC24: QUẢN LÝ THÔNG TIN KHÁCH HÀNG (BẮT BUỘC CHECKBOX "KHÁCH ĐỒNG Ý LƯU THÔNG TIN")
  // =========================================================================
  getCustomerProfiles(): CustomerProfileRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOMER_PROFILES);
    if (!raw) return INITIAL_CUSTOMER_PROFILES;
    try {
      const parsed: CustomerProfileRecord[] = JSON.parse(raw);
      const missing = INITIAL_CUSTOMER_PROFILES.filter(
        (seed) => !parsed.some((item) => item.id === seed.id)
      );
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        localStorage.setItem(STORAGE_KEYS.CUSTOMER_PROFILES, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_CUSTOMER_PROFILES;
    }
  },

  saveCustomerProfile(payload: {
    id?: string | null;
    fullName: string;
    phone: string;
    email: string;
    address: string;
    consentAccepted: boolean;
    note?: string;
  }): { success: boolean; profile?: CustomerProfileRecord; isNew?: boolean; error?: string } {
    const cleanName = payload.fullName.trim();
    const cleanPhone = payload.phone.trim();
    const cleanEmail = payload.email.trim();
    const cleanAddr = payload.address.trim();

    if (!cleanName) {
      return { success: false, error: 'Họ và tên khách hàng không được để trống.' };
    }
    if (!cleanPhone || !/^[0-9+\-\s]{8,15}$/.test(cleanPhone)) {
      return { success: false, error: 'Số điện thoại khách hàng không hợp lệ (8-15 chữ số).' };
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, error: 'Địa chỉ email khách hàng không hợp lệ.' };
    }
    if (!cleanAddr) {
      return { success: false, error: 'Vui lòng nhập địa chỉ liên hệ của khách hàng.' };
    }
    if (!payload.consentAccepted) {
      return {
        success: false,
        error: 'Bắt buộc phải tích chọn "Khách đồng ý lưu thông tin" trước khi thêm hoặc cập nhật hồ sơ khách hàng.',
      };
    }

    const profiles = this.getCustomerProfiles();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (payload.id) {
      const idx = profiles.findIndex((c) => c.id === payload.id);
      if (idx !== -1) {
        const updatedProfile: CustomerProfileRecord = {
          ...profiles[idx],
          fullName: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          address: cleanAddr,
          consentAccepted: true,
          note: payload.note?.trim() || profiles[idx].note,
          updatedAt: timestamp,
        };
        profiles[idx] = updatedProfile;
        localStorage.setItem(STORAGE_KEYS.CUSTOMER_PROFILES, JSON.stringify(profiles));
        return { success: true, profile: updatedProfile, isNew: false };
      }
    }

    const newProfile: CustomerProfileRecord = {
      id: `CUS00${profiles.length + 1}`,
      fullName: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      address: cleanAddr,
      consentAccepted: true,
      consentTimestamp: timestamp,
      note: payload.note?.trim() || 'Hồ sơ khách hàng tạo tại phân hệ Bán hàng / POS',
      updatedAt: timestamp,
    };

    const updated = [newProfile, ...profiles];
    localStorage.setItem(STORAGE_KEYS.CUSTOMER_PROFILES, JSON.stringify(updated));
    return { success: true, profile: newProfile, isNew: true };
  },

  // =========================================================================
  // UC25: TIẾP NHẬN ĐỔI TRẢ (KIỂM TRA CHỨNG TỪ & NHẬP TÌNH TRẠNG HÀNG THỰC TẾ NHẬN LẠI)
  // =========================================================================
  getReturnReceipts(): ReturnReceiptRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.RETURN_RECEIPTS);
    let list: ReturnReceiptRecord[] = raw ? JSON.parse(raw) : INITIAL_RETURN_RECEIPTS;

    // Đảm bảo có các phiếu mẫu RET-2026-101, RET-2026-102
    const missingSeeds = INITIAL_RETURN_RECEIPTS.filter(
      (seed) => !list.some((item) => item.id === seed.id)
    );
    if (missingSeeds.length > 0) {
      list = [...list, ...missingSeeds];
    }

    // Tự động đồng bộ các đơn hàng có trạng thái RETURN_REQUESTED từ UC15 sang danh sách phiếu đổi trả UC25
    const returnOrders = this.getOrders().filter((o) => o.status === 'RETURN_REQUESTED');
    let changed = missingSeeds.length > 0;
    returnOrders.forEach((ro) => {
      const exists = list.some((r) => r.orderId.toUpperCase() === ro.id.toUpperCase());
      if (!exists) {
        list.unshift({
          id: `RET-2026-${101 + list.length}`,
          orderId: ro.id,
          customerName: ro.customerName,
          customerPhone: ro.customerPhone,
          productSummary: ro.items.map((i) => `${i.productName} (${i.productCode} x${i.quantity})`).join(', '),
          returnReason: ro.returnReason || 'Khách hàng gửi yêu cầu đổi trả từ Storefront',
          requestedAt: ro.returnRequestedAt || ro.createdAt,
          docsVerified: false,
          docsNote: '',
          actualCondition: '',
          intakeStatus: 'PENDING_INTAKE',
        });
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(list));
    }
    return list;
  },

  verifyReturnDocuments(
    returnId: string,
    docsNote?: string
  ): { success: boolean; record?: ReturnReceiptRecord; error?: string } {
    const receipts = this.getReturnReceipts();
    const idx = receipts.findIndex((r) => r.id === returnId);
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy phiếu yêu cầu đổi trả.' };
    }

    const target = receipts[idx];
    const updatedRecord: ReturnReceiptRecord = {
      ...target,
      docsVerified: true,
      docsNote:
        docsNote?.trim() ||
        target.docsNote ||
        `Đã đối chiếu hợp lệ Hóa đơn gốc & Phiếu xuất kho của đơn ${target.orderId}`,
      intakeStatus:
        target.intakeStatus === 'RECEIVED_COMPLETED' ? 'RECEIVED_COMPLETED' : 'DOCS_VERIFIED',
    };

    receipts[idx] = updatedRecord;
    localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(receipts));
    return { success: true, record: updatedRecord };
  },

  submitReturnActualCondition(
    returnId: string,
    payload: {
      docsVerified: boolean;
      docsNote?: string;
      actualCondition: string;
    }
  ): { success: boolean; record?: ReturnReceiptRecord; error?: string } {
    const receipts = this.getReturnReceipts();
    const idx = receipts.findIndex((r) => r.id === returnId);
    if (idx === -1) {
      return { success: false, error: 'Không tìm thấy phiếu yêu cầu đổi trả cần tiếp nhận.' };
    }

    if (!payload.docsVerified) {
      return {
        success: false,
        error: 'Vui lòng bấm "Kiểm tra chứng từ" (xác nhận hóa đơn/phiếu mua hàng hợp lệ) trước khi hoàn tất tiếp nhận hàng đổi trả.',
      };
    }

    const cleanCond = payload.actualCondition.trim();
    if (!cleanCond || cleanCond.length < 5) {
      return {
        success: false,
        error: 'Vui lòng nhập chi tiết tình trạng hàng thực tế nhận lại (tối thiểu 5 ký tự).',
      };
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();

    const updatedRecord: ReturnReceiptRecord = {
      ...receipts[idx],
      docsVerified: true,
      docsNote:
        payload.docsNote?.trim() ||
        receipts[idx].docsNote ||
        `Chứng từ đơn ${receipts[idx].orderId} hợp lệ`,
      actualCondition: cleanCond,
      intakeStatus: 'RECEIVED_COMPLETED',
      processedAt: timestamp,
      processedBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_sales (SALES_STAFF)',
    };

    receipts[idx] = updatedRecord;
    localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(receipts));
    return { success: true, record: updatedRecord };
  },

  // =========================================================================
  // UC26: QUẢN LÝ DỮ LIỆU KỸ THUẬT SẢN PHẨM (VEHICLE -> CHỌN LOẠI XE + KHUNG/PIN; ACCESSORY -> ẨN LOẠI XE)
  // =========================================================================
  saveProductTechnicalSku(payload: {
    editingCode?: string | null;
    code: string;
    name: string;
    productGroup: ProductGroup;
    vehicleType?: 'BICYCLE' | 'E_BICYCLE' | 'E_MOTORBIKE';
    category: string;
    price: number;
    warrantyMonths: number;
    frameSpec?: string;
    batterySpec?: string;
    specs: string;
    description?: string;
  }): { success: boolean; product?: Product; isNew?: boolean; error?: string } {
    const cleanCode = payload.code.trim().toUpperCase();
    const cleanName = payload.name.trim();
    const cleanCategory = payload.category.trim();
    const cleanSpecs = payload.specs.trim();

    if (!cleanCode || cleanCode.length < 3) {
      return { success: false, error: 'Mã SKU phải có tối thiểu 3 ký tự (VD: XD003, PK002).' };
    }
    if (!cleanName) {
      return { success: false, error: 'Tên sản phẩm không được để trống.' };
    }
    if (isNaN(payload.price) || payload.price <= 0) {
      return { success: false, error: 'Giá niêm yết sản phẩm phải lớn hơn 0đ.' };
    }

    const isVehicle = payload.productGroup === 'VEHICLE';
    const resolvedVehicleType: VehicleType = isVehicle
      ? payload.vehicleType || 'BICYCLE'
      : 'ACCESSORY';

    const cleanFrame = isVehicle ? (payload.frameSpec || '').trim() : '';
    const cleanBattery = isVehicle ? (payload.batterySpec || '').trim() : '';

    if (isVehicle && !cleanFrame) {
      return {
        success: false,
        error: 'Khi chọn phân nhóm VEHICLE (Xe), bắt buộc nhập Thông số Khung sườn.',
      };
    }
    if (isVehicle && !cleanBattery) {
      return {
        success: false,
        error: 'Khi chọn phân nhóm VEHICLE (Xe), bắt buộc nhập Thông số Pin / Hệ truyền động.',
      };
    }

    const products = this.getProducts();
    const existingIdx = products.findIndex(
      (p) => p.code.toUpperCase() === (payload.editingCode || cleanCode).toUpperCase()
    );

    if (!payload.editingCode && existingIdx !== -1) {
      return {
        success: false,
        error: `Mã SKU "${cleanCode}" đã tồn tại. Vui lòng bấm "Sửa SKU" trên bảng hoặc nhập mã SKU mới.`,
      };
    }

    const builtTechnicalSpecs: { label: string; value: string }[] = isVehicle
      ? [
          {
            label: 'Phân nhóm & Loại xe',
            value: `VEHICLE · ${resolvedVehicleType}`,
          },
          {
            label: 'Thông số Khung sườn',
            value: cleanFrame,
          },
          {
            label: 'Thông số Pin / Truyền động',
            value: cleanBattery,
          },
          {
            label: 'Cấu hình tổng quát',
            value: cleanSpecs || `${cleanFrame} · ${cleanBattery}`,
          },
        ]
      : [
          {
            label: 'Phân nhóm sản phẩm',
            value: 'ACCESSORY (Phụ kiện chính hãng — Không áp dụng loại xe)',
          },
          {
            label: 'Thông số kỹ thuật phụ kiện',
            value: cleanSpecs || 'Phụ kiện tiêu chuẩn EcoBike',
          },
        ];

    if (existingIdx !== -1) {
      const current = products[existingIdx];
      const updatedProduct: Product = {
        ...current,
        code: cleanCode,
        name: cleanName,
        category: cleanCategory || (isVehicle ? 'Xe EcoBike' : 'Phụ kiện EcoBike'),
        productGroup: payload.productGroup,
        vehicleType: resolvedVehicleType,
        frameSpec: isVehicle ? cleanFrame : undefined,
        batterySpec: isVehicle ? cleanBattery : undefined,
        price: payload.price,
        warrantyMonths: Math.max(0, payload.warrantyMonths || 12),
        specs:
          cleanSpecs ||
          (isVehicle ? `${cleanFrame} · ${cleanBattery}` : 'Phụ kiện chính hãng EcoBike'),
        description:
          payload.description?.trim() ||
          current.description ||
          `${cleanName} phân phối chính hãng tại chuỗi cửa hàng EcoBike.`,
        technicalSpecs: builtTechnicalSpecs,
      };
      products[existingIdx] = updatedProduct;
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      return { success: true, product: updatedProduct, isNew: false };
    }

    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      code: cleanCode,
      name: cleanName,
      category: cleanCategory || (isVehicle ? 'Xe EcoBike' : 'Phụ kiện EcoBike'),
      productGroup: payload.productGroup,
      vehicleType: resolvedVehicleType,
      frameSpec: isVehicle ? cleanFrame : undefined,
      batterySpec: isVehicle ? cleanBattery : undefined,
      price: payload.price,
      stock: 0,
      status: 'OUT_OF_STOCK',
      warrantyMonths: Math.max(0, payload.warrantyMonths || 12),
      specs:
        cleanSpecs ||
        (isVehicle ? `${cleanFrame} · ${cleanBattery}` : 'Phụ kiện chính hãng EcoBike'),
      description:
        payload.description?.trim() ||
        `${cleanName} phân phối chính hãng tại chuỗi cửa hàng EcoBike.`,
      technicalSpecs: builtTechnicalSpecs,
    };

    const updatedList = [...products, newProduct];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updatedList));
    return { success: true, product: newProduct, isNew: true };
  },

  // =========================================================================
  // UC27: NHẬP HÀNG & KIỂM TRA QC (ĐẠT + KHÔNG ĐẠT + CHỜ = TỔNG NHẬN, CỘNG TỒN KHẢ DỤNG CHO ĐẠT QC)
  // =========================================================================
  getInboundQcReceipts(): InboundQcReceiptRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.INBOUND_QC_RECEIPTS);
    if (!raw) return INITIAL_INBOUND_QC_RECEIPTS;
    try {
      const parsed: InboundQcReceiptRecord[] = JSON.parse(raw);
      const missing = INITIAL_INBOUND_QC_RECEIPTS.filter(
        (seed) => !parsed.some((item) => item.id === seed.id)
      );
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        localStorage.setItem(STORAGE_KEYS.INBOUND_QC_RECEIPTS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_INBOUND_QC_RECEIPTS;
    }
  },

  createInboundQcReceipt(payload: {
    productCode: string;
    supplierName: string;
    receivedQty: number;
    passedQty: number;
    failedQty: number;
    pendingQty: number;
    note?: string;
  }): { success: boolean; receipt?: InboundQcReceiptRecord; product?: Product; error?: string } {
    const cleanCode = payload.productCode.trim().toUpperCase();
    const products = this.getProducts();
    const prod = products.find((p) => p.code.toUpperCase() === cleanCode);
    if (!prod) {
      return { success: false, error: 'Vui lòng chọn mã sản phẩm (SKU) cần nhập kho.' };
    }

    const { receivedQty, passedQty, failedQty, pendingQty } = payload;
    if (
      isNaN(receivedQty) ||
      receivedQty <= 0 ||
      isNaN(passedQty) ||
      passedQty < 0 ||
      isNaN(failedQty) ||
      failedQty < 0 ||
      isNaN(pendingQty) ||
      pendingQty < 0
    ) {
      return {
        success: false,
        error: 'Số lượng nhận phải > 0 và các số lượng QC không được âm.',
      };
    }

    const sumQc = passedQty + failedQty + pendingQty;
    if (sumQc !== receivedQty) {
      return {
        success: false,
        error: `Sai lệch số lượng QC: Đạt QC (${passedQty}) + Không đạt QC (${failedQty}) + Chờ QC (${pendingQty}) = ${sumQc}, phải bằng đúng Tổng số lượng nhận (${receivedQty})!`,
      };
    }

    const stockBefore = prod.stock;
    const stockAfter = stockBefore + passedQty;

    // Tự động cộng tồn khả dụng chỉ cho số lượng Đạt QC (passedQty)
    const updatedProducts = this.updateProductStock(prod.code, stockAfter);
    const updatedProduct = updatedProducts.find((p) => p.code === prod.code) || prod;

    const receipts = this.getInboundQcReceipts();
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();

    const newReceipt: InboundQcReceiptRecord = {
      id: `QC-IN-2026-${101 + receipts.length}`,
      productCode: prod.code,
      productName: prod.name,
      supplierName: payload.supplierName.trim() || 'Nhà máy Lắp ráp EcoBike Việt Nam',
      receivedQty,
      passedQty,
      failedQty,
      pendingQty,
      stockBefore,
      stockAfter,
      note:
        payload.note?.trim() ||
        `Nhập kho lô ${receivedQty} SP: +${passedQty} Đạt QC vào tồn khả dụng, ${failedQty} Không đạt, ${pendingQty} Chờ QC`,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_warehouse (WAREHOUSE_STAFF)',
    };

    const updatedReceipts = [newReceipt, ...receipts];
    localStorage.setItem(STORAGE_KEYS.INBOUND_QC_RECEIPTS, JSON.stringify(updatedReceipts));

    // Nếu sản phẩm là XE (VEHICLE) và có số lượng Đạt QC > 0, tự động sinh thêm 1 số khung AVAILABLE mẫu để test UC28 thuận tiện
    if (prod.vehicleType !== 'ACCESSORY' && passedQty > 0) {
      const units = this.getVehicleUnits();
      const autoFrame = `VU-${prod.code}-QC${101 + units.length}`;
      const newUnit: VehicleUnitRecord = {
        frameNumber: autoFrame,
        productCode: prod.code,
        productName: prod.name,
        vehicleType: prod.vehicleType,
        status: 'AVAILABLE',
        warehouseLocation: `Kho Tổng · Lô ${newReceipt.id}`,
        updatedAt: timestamp,
      };
      localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify([newUnit, ...units]));
    }

    return { success: true, receipt: newReceipt, product: updatedProduct };
  },

  // =========================================================================
  // UC28: GIỮ HÀNG / XUẤT KHO (CHỌN ĐƠN ĐÃ XÁC NHẬN, CHỌN SỐ KHUNG VEHICLE_UNIT AVAILABLE ĐỂ GÁN & XUẤT KHO)
  // =========================================================================
  getVehicleUnits(): VehicleUnitRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.VEHICLE_UNITS);
    if (!raw) return INITIAL_VEHICLE_UNITS;
    try {
      const parsed: VehicleUnitRecord[] = JSON.parse(raw);
      const missing = INITIAL_VEHICLE_UNITS.filter(
        (seed) =>
          !parsed.some((item) => item.frameNumber.toUpperCase() === seed.frameNumber.toUpperCase())
      );
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_VEHICLE_UNITS;
    }
  },

  createVehicleUnit(payload: {
    productCode: string;
    frameNumber: string;
    warehouseLocation?: string;
  }): { success: boolean; unit?: VehicleUnitRecord; error?: string } {
    const cleanFrame = payload.frameNumber.trim().toUpperCase();
    if (!cleanFrame || cleanFrame.length < 4) {
      return { success: false, error: 'Số khung (vehicle_unit) phải có ít nhất 4 ký tự.' };
    }
    const prod = this.getProducts().find(
      (p) => p.code.toUpperCase() === payload.productCode.trim().toUpperCase()
    );
    if (!prod) {
      return { success: false, error: 'Không tìm thấy mã sản phẩm để tạo số khung.' };
    }
    const units = this.getVehicleUnits();
    if (units.some((u) => u.frameNumber.toUpperCase() === cleanFrame)) {
      return { success: false, error: `Số khung ${cleanFrame} đã tồn tại trong kho.` };
    }
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newUnit: VehicleUnitRecord = {
      frameNumber: cleanFrame,
      productCode: prod.code,
      productName: prod.name,
      vehicleType: prod.vehicleType,
      status: 'AVAILABLE',
      warehouseLocation: payload.warehouseLocation?.trim() || 'Kho Tổng Q7 · Kệ A1',
      updatedAt: timestamp,
    };

    const updated = [newUnit, ...units];
    localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify(updated));
    return { success: true, unit: newUnit };
  },

  getOutboundIssues(): OutboundIssueRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.OUTBOUND_ISSUES);
    if (!raw) return INITIAL_OUTBOUND_ISSUES;
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_OUTBOUND_ISSUES;
    }
  },

  assignAndIssueVehicleUnit(payload: {
    orderId: string;
    frameNumber: string;
    actionType: 'RESERVE_ONLY' | 'ISSUE_OUTBOUND';
  }): {
    success: boolean;
    issue?: OutboundIssueRecord;
    unit?: VehicleUnitRecord;
    order?: OrderRecord;
    error?: string;
  } {
    const cleanOrderId = payload.orderId.trim();
    const cleanFrame = payload.frameNumber.trim().toUpperCase();

    if (!cleanOrderId) {
      return { success: false, error: 'Vui lòng chọn đơn hàng đã xác nhận để giữ hàng / xuất kho.' };
    }
    if (!cleanFrame) {
      return {
        success: false,
        error: 'Vui lòng chọn một số khung xe (vehicle_unit) đang ở trạng thái AVAILABLE.',
      };
    }

    const orders = this.getOrders();
    const orderIdx = orders.findIndex((o) => o.id.toUpperCase() === cleanOrderId.toUpperCase());
    if (orderIdx === -1) {
      return { success: false, error: `Không tìm thấy đơn hàng ${cleanOrderId}.` };
    }
    const targetOrder = orders[orderIdx];

    const units = this.getVehicleUnits();
    const unitIdx = units.findIndex((u) => u.frameNumber.toUpperCase() === cleanFrame);
    if (unitIdx === -1) {
      return { success: false, error: `Không tìm thấy số khung ${cleanFrame} trong kho.` };
    }
    const targetUnit = units[unitIdx];

    if (
      targetUnit.status !== 'AVAILABLE' &&
      !(targetUnit.status === 'RESERVED' && targetUnit.assignedOrderId === targetOrder.id)
    ) {
      return {
        success: false,
        error: `Số khung ${targetUnit.frameNumber} hiện đang ở trạng thái ${targetUnit.status}, không thể gán mới.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const currentUser = this.getCurrentUser();

    const nextUnitStatus: VehicleUnitStatus =
      payload.actionType === 'RESERVE_ONLY' ? 'RESERVED' : 'ISSUED';
    const updatedUnit: VehicleUnitRecord = {
      ...targetUnit,
      status: nextUnitStatus,
      assignedOrderId: targetOrder.id,
      warehouseLocation:
        nextUnitStatus === 'ISSUED'
          ? `Đã xuất kho cho đơn ${targetOrder.id}`
          : `Đang giữ hàng (RESERVED) cho đơn ${targetOrder.id}`,
      updatedAt: timestamp,
    };
    units[unitIdx] = updatedUnit;
    localStorage.setItem(STORAGE_KEYS.VEHICLE_UNITS, JSON.stringify(units));

    const nextOrderStatus: OrderStatus =
      payload.actionType === 'ISSUE_OUTBOUND'
        ? 'SHIPPING'
        : targetOrder.status === 'PLACED'
        ? 'CONFIRMED'
        : targetOrder.status;

    const updatedOrder: OrderRecord = {
      ...targetOrder,
      status: nextOrderStatus,
      shippingStatus: payload.actionType === 'ISSUE_OUTBOUND' ? 'IN_TRANSIT' : 'PACKING',
    };
    orders[orderIdx] = updatedOrder;
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));

    // Nếu xuất kho (ISSUE_OUTBOUND), trừ 1 tồn kho sản phẩm tương ứng và đồng bộ sang sổ bảo hành số khung (UC18)
    if (payload.actionType === 'ISSUE_OUTBOUND') {
      const prod = this.getProducts().find((p) => p.code === targetUnit.productCode);
      if (prod && prod.stock > 0) {
        this.updateProductStock(prod.code, prod.stock - 1);
      }

      const frames = this.getWarrantyFrames();
      if (!frames.some((f) => f.frameNumber.toUpperCase() === targetUnit.frameNumber.toUpperCase())) {
        const newWarrantyFrame: WarrantyFrameRecord = {
          frameNumber: targetUnit.frameNumber,
          productCode: targetUnit.productCode,
          productName: targetUnit.productName,
          vehicleType: targetUnit.vehicleType,
          orderId: targetOrder.id,
          customerUsername: targetOrder.customerUsername || 'demo_user',
          customerName: targetOrder.customerName,
          customerPhone: targetOrder.customerPhone,
          purchaseDate: timestamp.split(' ')[0],
          vehicleWarrantyMonths: prod ? prod.warrantyMonths : 24,
          vehicleWarrantyUntil: `2029-11-26 (${prod ? prod.warrantyMonths : 24} tháng)`,
          vehicleWarrantyStatus: 'ACTIVE',
          batteryWarrantyMonths: targetUnit.vehicleType === 'BICYCLE' ? 0 : 24,
          batteryWarrantyUntil:
            targetUnit.vehicleType === 'BICYCLE'
              ? 'Không áp dụng (Xe đạp cơ học)'
              : '2028-11-26 (24 tháng · Pin chính hãng)',
          batteryWarrantyStatus:
            targetUnit.vehicleType === 'BICYCLE' ? 'NOT_APPLICABLE' : 'ACTIVE',
          policyVersion: 'DEMO-V1',
          policySummary:
            'Chính sách DEMO-V1: Kích hoạt tự động khi xuất kho và gán số khung (vehicle_unit) tại phân hệ Kho hàng.',
        };
        localStorage.setItem(
          STORAGE_KEYS.WARRANTY_FRAMES,
          JSON.stringify([newWarrantyFrame, ...frames])
        );
      }
    }

    const issues = this.getOutboundIssues();
    const newIssue: OutboundIssueRecord = {
      id: `OUT-2026-${101 + issues.length}`,
      orderId: targetOrder.id,
      customerName: targetOrder.customerName,
      productCode: targetUnit.productCode,
      productName: targetUnit.productName,
      frameNumber: targetUnit.frameNumber,
      actionType: payload.actionType,
      unitStatusAfter: nextUnitStatus,
      orderStatusAfter: nextOrderStatus,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_warehouse (WAREHOUSE_STAFF)',
    };

    localStorage.setItem(STORAGE_KEYS.OUTBOUND_ISSUES, JSON.stringify([newIssue, ...issues]));
    return {
      success: true,
      issue: newIssue,
      unit: updatedUnit,
      order: updatedOrder,
    };
  },

  // =========================================================================
  // UC30: KIỂM KÊ KHO (NHẬP SỐ LƯỢNG KIỂM ĐẾM THỰC TẾ, TỰ TÍNH CHÊNH LỆCH, LƯU PHIẾU KIỂM KÊ - KHÔNG TỰ SỬA TỒN NGAY)
  // =========================================================================
  getStocktakeReceipts(): StocktakeReceiptRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STOCKTAKE_RECEIPTS);
      return raw ? JSON.parse(raw) : INITIAL_STOCKTAKE_RECEIPTS;
    } catch {
      return INITIAL_STOCKTAKE_RECEIPTS;
    }
  },

  createStocktakeReceipt(payload: {
    actualCounts: Record<string, number>;
    note: string;
  }): {
    success: boolean;
    error?: string;
    receipt?: StocktakeReceiptRecord;
  } {
    const products = this.getProducts();
    const lines: StocktakeItemLine[] = [];

    for (const prod of products) {
      const rawActual = payload.actualCounts[prod.code];
      const actualCount =
        rawActual !== undefined && !isNaN(Number(rawActual))
          ? Math.floor(Number(rawActual))
          : prod.stock;

      if (actualCount < 0) {
        return {
          success: false,
          error: `Số lượng kiểm đếm thực tế của SKU ${prod.code} không được là số âm.`,
        };
      }

      lines.push({
        productCode: prod.code,
        productName: prod.name,
        systemStock: prod.stock,
        actualCount,
        variance: actualCount - prod.stock,
      });
    }

    const totalSystemStock = lines.reduce((sum, item) => sum + item.systemStock, 0);
    const totalActualCount = lines.reduce((sum, item) => sum + item.actualCount, 0);
    const totalVariance = totalActualCount - totalSystemStock;
    const mismatchedSkuCount = lines.filter((item) => item.variance !== 0).length;

    // QUAN TRỌNG (UC30): Chỉ lưu phiếu kiểm kê kèm cột Chênh lệch, KHÔNG tự sửa tồn kho hệ thống ngay
    const receipts = this.getStocktakeReceipts();
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newReceipt: StocktakeReceiptRecord = {
      id: `KK-2026-${101 + receipts.length}`,
      note:
        payload.note.trim() ||
        'Phiếu kiểm kê kho định kỳ (Đã ghi nhận chênh lệch · Giữ nguyên tồn hệ thống chờ phê duyệt điều chỉnh)',
      items: lines,
      totalSystemStock,
      totalActualCount,
      totalVariance,
      mismatchedSkuCount,
      status: 'SAVED_NO_AUTO_ADJUST',
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_warehouse (WAREHOUSE_STAFF)',
    };

    localStorage.setItem(
      STORAGE_KEYS.STOCKTAKE_RECEIPTS,
      JSON.stringify([newReceipt, ...receipts])
    );

    return {
      success: true,
      receipt: newReceipt,
    };
  },

  // =========================================================================
  // UC31: LẬP ĐƠN ĐẶT HÀNG NHẬP (PO) - CHỌN NCC, SKU, SL, ĐƠN GIÁ NHẬP, TỰ TÍNH TỔNG TIỀN & GỬI DUYỆT
  // =========================================================================
  getPurchaseOrders(): PurchaseOrderRecord[] {
    this.init();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PURCHASE_ORDERS);
      if (!raw) return INITIAL_PURCHASE_ORDERS;
      const parsed: PurchaseOrderRecord[] = JSON.parse(raw);
      const missingSeeds = INITIAL_PURCHASE_ORDERS.filter(
        (seed) => !parsed.some((p) => p.id === seed.id)
      );
      if (missingSeeds.length > 0) {
        const merged = [...parsed, ...missingSeeds];
        localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_PURCHASE_ORDERS;
    }
  },

  createPurchaseOrder(payload: {
    supplierName: string;
    productCode: string;
    quantity: number;
    unitCost: number;
    note?: string;
  }): {
    success: boolean;
    error?: string;
    po?: PurchaseOrderRecord;
  } {
    const cleanSupplier = payload.supplierName.trim();
    if (!cleanSupplier) {
      return {
        success: false,
        error: 'Vui lòng chọn hoặc nhập tên Nhà cung cấp (Supplier).',
      };
    }

    const prod = this.getProducts().find((p) => p.code === payload.productCode);
    if (!prod) {
      return {
        success: false,
        error: 'Không tìm thấy mã SKU sản phẩm để lập đơn đặt hàng nhập (PO).',
      };
    }

    const qty = Math.floor(Number(payload.quantity));
    if (isNaN(qty) || qty <= 0) {
      return {
        success: false,
        error: 'Số lượng đặt nhập phải là số nguyên lớn hơn 0.',
      };
    }

    const cost = Math.floor(Number(payload.unitCost));
    if (isNaN(cost) || cost <= 0) {
      return {
        success: false,
        error: 'Đơn giá nhập phải lớn hơn 0 đ.',
      };
    }

    const totalCost = qty * cost;
    const pos = this.getPurchaseOrders();
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newPo: PurchaseOrderRecord = {
      id: `PO-2026-${101 + pos.length}`,
      supplierName: cleanSupplier,
      productCode: prod.code,
      productName: prod.name,
      quantity: qty,
      unitCost: cost,
      totalCost,
      status: 'PENDING_APPROVAL',
      note:
        (payload.note || '').trim() ||
        `Đặt nhập bổ sung tồn kho cho mã ${prod.code} (${prod.name}) — Đã gửi Quản lý/Chủ cửa hàng phê duyệt`,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_warehouse (WAREHOUSE_STAFF)',
    };

    localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify([newPo, ...pos]));

    // Đồng bộ tạo luôn 1 vận đơn INBOUND tương ứng trong bảng Theo dõi vận chuyển (UC32) để tiện theo dõi
    const shipments = this.getShipments();
    const newInboundShipment: ShipmentTrackingRecord = {
      id: `SHP-IN-${201 + shipments.length}`,
      direction: 'INBOUND',
      referenceCode: newPo.id,
      partnerOrCustomer: newPo.supplierName,
      productSummary: `${newPo.productName} (${newPo.productCode} x ${newPo.quantity})`,
      carrierName: 'EcoBike Logistics — Xe tải chuyến Bắc - Nam',
      routeSummary: `${newPo.supplierName} → Kho Tổng EcoBike Q7`,
      status: 'IN_TRANSIT',
      updatedAt: timestamp,
    };
    localStorage.setItem(
      STORAGE_KEYS.SHIPMENTS,
      JSON.stringify([newInboundShipment, ...shipments])
    );

    return {
      success: true,
      po: newPo,
    };
  },

  // =========================================================================
  // UC32: THEO DÕI VẬN CHUYỂN (TÁCH RÕ INBOUND NHẬP & OUTBOUND GIAO KHÁCH, NÚT CẬP NHẬT DELIVERED)
  // =========================================================================
  getShipments(): ShipmentTrackingRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SHIPMENTS);
      return raw ? JSON.parse(raw) : INITIAL_SHIPMENTS;
    } catch {
      return INITIAL_SHIPMENTS;
    }
  },

  markShipmentDelivered(shipmentId: string): {
    success: boolean;
    error?: string;
    shipment?: ShipmentTrackingRecord;
  } {
    const shipments = this.getShipments();
    const idx = shipments.findIndex((s) => s.id === shipmentId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy mã vận đơn ${shipmentId}.`,
      };
    }

    const target = shipments[idx];
    if (target.status === 'DELIVERED') {
      return {
        success: false,
        error: `Vận đơn ${shipmentId} đã ở trạng thái DELIVERED.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;

    const updatedShipment: ShipmentTrackingRecord = {
      ...target,
      status: 'DELIVERED',
      updatedAt: timestamp,
      deliveredAt: timestamp,
    };
    shipments[idx] = updatedShipment;
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(shipments));

    // Nếu là vận đơn OUTBOUND giao khách (tham chiếu mã đơn hàng), đồng bộ trạng thái đơn hàng sang DELIVERED
    if (target.direction === 'OUTBOUND') {
      const orders = this.getOrders();
      const ordIdx = orders.findIndex(
        (o) =>
          o.id.toUpperCase() === target.referenceCode.toUpperCase() ||
          (target.referenceCode.toUpperCase() === 'ORD101' && o.id === 'HD-2026-0101')
      );
      if (ordIdx !== -1) {
        orders[ordIdx] = {
          ...orders[ordIdx],
          status: 'DELIVERED',
          shippingStatus: 'DELIVERED',
        };
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      }
    }

    return {
      success: true,
      shipment: updatedShipment,
    };
  },

  // =========================================================================
  // UC33: TIẾP NHẬN YÊU CẦU BẢO HÀNH (NÚT TIẾP NHẬN XE & GHI TÌNH TRẠNG BAN ĐẦU)
  // =========================================================================
  receiveWarrantyVehicle(payload: {
    requestId: string;
    initialCondition: string;
  }): {
    success: boolean;
    error?: string;
    request?: WarrantyRequestRecord;
  } {
    const cleanCond = payload.initialCondition.trim();
    if (!cleanCond || cleanCond.length < 5) {
      return {
        success: false,
        error: 'Vui lòng ghi rõ tình trạng xe ban đầu khi tiếp nhận (tối thiểu 5 ký tự).',
      };
    }

    const requests = this.getWarrantyRequests();
    const idx = requests.findIndex((r) => r.id.toUpperCase() === payload.requestId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu yêu cầu bảo hành ${payload.requestId}.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const updatedReq: WarrantyRequestRecord = {
      ...requests[idx],
      vehicleReceived: true,
      initialCondition: cleanCond,
      receivedAt: timestamp,
      receivedBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_tech (TECHNICIAN)',
      status: requests[idx].status === 'RECEIVED' ? 'IN_PROGRESS' : requests[idx].status,
      eligibilityConclusion: requests[idx].eligibilityConclusion || 'PENDING_CHECK',
    };

    requests[idx] = updatedReq;
    localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(requests));

    return {
      success: true,
      request: updatedReq,
    };
  },

  // =========================================================================
  // UC34: KIỂM TRA ĐIỀU KIỆN BẢO HÀNH (NHẬP BẰNG CHỨNG KỸ THUẬT, CHỌN ELIGIBLE HOẶC INELIGIBLE)
  // =========================================================================
  evaluateWarrantyEligibility(payload: {
    requestId: string;
    technicalEvidence: string;
    conclusion: 'ELIGIBLE' | 'INELIGIBLE';
  }): {
    success: boolean;
    error?: string;
    request?: WarrantyRequestRecord;
  } {
    const cleanEvidence = payload.technicalEvidence.trim();
    if (!cleanEvidence || cleanEvidence.length < 5) {
      return {
        success: false,
        error: 'Vui lòng nhập bằng chứng kỹ thuật kiểm tra thực tế (tối thiểu 5 ký tự).',
      };
    }

    const requests = this.getWarrantyRequests();
    const idx = requests.findIndex((r) => r.id.toUpperCase() === payload.requestId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu yêu cầu bảo hành ${payload.requestId}.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const updatedReq: WarrantyRequestRecord = {
      ...requests[idx],
      vehicleReceived: true,
      initialCondition:
        requests[idx].initialCondition ||
        'Đã tiếp nhận xe tại xưởng kỹ thuật để đo kiểm điều kiện bảo hành.',
      technicalEvidence: cleanEvidence,
      eligibilityConclusion: payload.conclusion,
      checkedAt: timestamp,
      checkedBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_tech (TECHNICIAN)',
      status: 'IN_PROGRESS',
    };

    requests[idx] = updatedReq;
    localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(requests));

    return {
      success: true,
      request: updatedReq,
    };
  },

  // =========================================================================
  // UC35: LẬP & XỬ LÝ PHIẾU SỬA CHỮA (CÓ SẴN REP001; SỬA DỊCH VỤ BẮT BUỘC TÍCH "KHÁCH ĐÃ ĐỒNG Ý BÁO GIÁ" MỚI ĐƯỢC BẤM BẮT ĐẦU SỬA)
  // =========================================================================
  getRepairTickets(): RepairTicketRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.REPAIR_TICKETS);
    if (!raw) return INITIAL_REPAIR_TICKETS;
    try {
      const parsed: RepairTicketRecord[] = JSON.parse(raw);
      const missingSeeds = INITIAL_REPAIR_TICKETS.filter(
        (seed) => !parsed.some((r) => r.id.toUpperCase() === seed.id.toUpperCase())
      );
      if (missingSeeds.length > 0) {
        const merged = [...missingSeeds, ...parsed];
        localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    } catch {
      return INITIAL_REPAIR_TICKETS;
    }
  },

  createRepairTicket(payload: {
    warrantyRequestId?: string;
    repairType: RepairServiceType;
    frameNumber: string;
    productCode: string;
    customerName: string;
    customerPhone: string;
    issueSummary: string;
    quotedAmount: number;
    customerQuoteApproved: boolean;
  }): {
    success: boolean;
    error?: string;
    ticket?: RepairTicketRecord;
  } {
    const cleanIssue = payload.issueSummary.trim();
    if (!cleanIssue || cleanIssue.length < 5) {
      return {
        success: false,
        error: 'Vui lòng nhập nội dung hạng mục cần sửa chữa (tối thiểu 5 ký tự).',
      };
    }

    const prod =
      this.getProducts().find((p) => p.code === payload.productCode) || this.getProducts()[0];
    const tickets = this.getRepairTickets();
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const nextNum = tickets.length + 1;
    const newId = `REP${String(nextNum).padStart(3, '0')}`;
    const isWarranty = payload.repairType === 'WARRANTY_REPAIR';
    const cleanQuote = isWarranty ? 0 : Math.max(0, Math.floor(Number(payload.quotedAmount) || 0));

    const newTicket: RepairTicketRecord = {
      id: newId,
      warrantyRequestId: payload.warrantyRequestId || undefined,
      repairType: payload.repairType,
      frameNumber: payload.frameNumber.trim().toUpperCase() || 'DEMO-FRAME-002',
      productCode: prod ? prod.code : payload.productCode,
      productName: prod ? prod.name : 'Xe EcoBike chính hãng',
      customerName: payload.customerName.trim() || 'Nguyễn Minh Khách',
      customerPhone: payload.customerPhone.trim() || '0901234501',
      issueSummary: cleanIssue,
      quotedAmount: cleanQuote,
      customerQuoteApproved: isWarranty ? true : Boolean(payload.customerQuoteApproved),
      milestone: 'RECEIVED',
      technicalNote: isWarranty
        ? 'Phiếu sửa chữa bảo hành miễn phí (Đã đủ điều kiện ELIGIBLE).'
        : `Phiếu sửa chữa dịch vụ (Báo giá: ${cleanQuote.toLocaleString('vi-VN')}đ).`,
      oldPartSerial: '',
      newPartSerial: '',
      partTransactions: [],
      progressLogs: [
        {
          id: `LOG-${newId}-1`,
          milestone: 'RECEIVED',
          technicalNote: isWarranty
            ? `Lập phiếu sửa chữa bảo hành ${newId} (Mốc: RECEIVED).`
            : `Lập phiếu sửa chữa dịch vụ ${newId} — Báo giá: ${cleanQuote.toLocaleString('vi-VN')}đ.`,
          updatedAt: timestamp,
          updatedBy: currentUser
            ? `${currentUser.username} (${currentUser.role})`
            : 'demo_tech (TECHNICIAN)',
        },
      ],
      createdAt: timestamp,
      updatedAt: timestamp,
      assignedTechnician: currentUser
        ? `${currentUser.fullName} (${currentUser.username})`
        : 'Lê Hoàng Kỹ Thuật (demo_tech)',
    };

    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify([newTicket, ...tickets]));

    // Nếu tạo từ phiếu yêu cầu bảo hành (WR), liên kết mã phiếu sửa vào WR
    if (payload.warrantyRequestId) {
      const requests = this.getWarrantyRequests();
      const reqIdx = requests.findIndex(
        (r) => r.id.toUpperCase() === payload.warrantyRequestId!.toUpperCase()
      );
      if (reqIdx !== -1) {
        requests[reqIdx] = {
          ...requests[reqIdx],
          linkedRepairId: newTicket.id,
          status: 'IN_PROGRESS',
        };
        localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(requests));
      }
    }

    return {
      success: true,
      ticket: newTicket,
    };
  },

  updateRepairQuoteApproval(payload: {
    ticketId: string;
    customerQuoteApproved: boolean;
    quotedAmount?: number;
  }): {
    success: boolean;
    error?: string;
    ticket?: RepairTicketRecord;
  } {
    const tickets = this.getRepairTickets();
    const idx = tickets.findIndex((t) => t.id.toUpperCase() === payload.ticketId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu sửa chữa ${payload.ticketId}.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;

    const updated: RepairTicketRecord = {
      ...tickets[idx],
      customerQuoteApproved: payload.customerQuoteApproved,
      quotedAmount:
        payload.quotedAmount !== undefined
          ? Math.max(0, Math.floor(Number(payload.quotedAmount) || 0))
          : tickets[idx].quotedAmount,
      updatedAt: timestamp,
    };

    tickets[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(tickets));

    return {
      success: true,
      ticket: updated,
    };
  },

  startRepairTicket(payload: {
    ticketId: string;
    customerQuoteApproved: boolean;
  }): {
    success: boolean;
    error?: string;
    ticket?: RepairTicketRecord;
  } {
    const tickets = this.getRepairTickets();
    const idx = tickets.findIndex((t) => t.id.toUpperCase() === payload.ticketId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu sửa chữa ${payload.ticketId}.`,
      };
    }

    const target = tickets[idx];
    // UC35: Nếu sửa dịch vụ (không bảo hành) thì bắt buộc tích "Khách đã đồng ý báo giá" mới được bấm Bắt đầu sửa
    if (target.repairType === 'SERVICE_REPAIR' && !payload.customerQuoteApproved) {
      return {
        success: false,
        error:
          'Phiếu sửa dịch vụ (ngoài bảo hành) bắt buộc phải tích xác nhận "Khách đã đồng ý báo giá" trước khi bấm Bắt đầu sửa!',
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newLog: RepairProgressLog = {
      id: `LOG-${target.id}-${target.progressLogs.length + 1}`,
      milestone: 'IN_PROGRESS',
      technicalNote:
        target.repairType === 'SERVICE_REPAIR'
          ? `Khách hàng đã đồng ý báo giá (${target.quotedAmount.toLocaleString('vi-VN')}đ). Bắt đầu sửa chữa (RECEIVED → IN_PROGRESS).`
          : 'Bắt đầu tiến hành sửa chữa bảo hành miễn phí (RECEIVED → IN_PROGRESS).',
      oldPartSerial: target.oldPartSerial,
      newPartSerial: target.newPartSerial,
      updatedAt: timestamp,
      updatedBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_tech (TECHNICIAN)',
    };

    const updated: RepairTicketRecord = {
      ...target,
      customerQuoteApproved: true,
      milestone: 'IN_PROGRESS',
      technicalNote: newLog.technicalNote,
      progressLogs: [newLog, ...target.progressLogs],
      updatedAt: timestamp,
    };

    tickets[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(tickets));

    return {
      success: true,
      ticket: updated,
    };
  },

  // =========================================================================
  // UC36: XUẤT / HOÀN PHỤ TÙNG SỬA CHỮA (CHỌN PHỤ TÙNG VD: MÁ PHANH PK004 VÀ SỐ LƯỢNG ĐỂ XUẤT DÙNG HOẶC HOÀN KHO CHO PHIẾU SỬA)
  // =========================================================================
  processRepairPartTransaction(payload: {
    ticketId: string;
    partCode: string;
    actionType: 'ISSUE_PART' | 'RETURN_PART';
    quantity: number;
  }): {
    success: boolean;
    error?: string;
    ticket?: RepairTicketRecord;
    partStockAfter?: number;
  } {
    const tickets = this.getRepairTickets();
    const idx = tickets.findIndex((t) => t.id.toUpperCase() === payload.ticketId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu sửa chữa ${payload.ticketId}.`,
      };
    }

    const qty = Math.floor(Number(payload.quantity));
    if (isNaN(qty) || qty <= 0) {
      return {
        success: false,
        error: 'Số lượng phụ tùng xuất / hoàn phải là số nguyên lớn hơn 0.',
      };
    }

    const prod = this.getProducts().find((p) => p.code === payload.partCode);
    if (!prod) {
      return {
        success: false,
        error: `Không tìm thấy mã phụ tùng ${payload.partCode} trong kho.`,
      };
    }

    const targetTicket = tickets[idx];

    if (payload.actionType === 'ISSUE_PART') {
      if (prod.stock < qty) {
        return {
          success: false,
          error: `Tồn kho phụ tùng ${prod.code} (${prod.name}) hiện chỉ còn ${prod.stock}, không đủ để xuất ${qty}.`,
        };
      }
    } else {
      // RETURN_PART: Kiểm tra tổng số lượng đã xuất của phụ tùng này trên phiếu sửa
      const issuedSoFar = targetTicket.partTransactions
        .filter((pt) => pt.partCode === prod.code && pt.actionType === 'ISSUE_PART')
        .reduce((sum, pt) => sum + pt.quantity, 0);
      const returnedSoFar = targetTicket.partTransactions
        .filter((pt) => pt.partCode === prod.code && pt.actionType === 'RETURN_PART')
        .reduce((sum, pt) => sum + pt.quantity, 0);
      const netIssued = issuedSoFar - returnedSoFar;

      if (qty > netIssued) {
        return {
          success: false,
          error: `Phiếu ${targetTicket.id} hiện chỉ đang giữ ${netIssued} đơn vị phụ tùng ${prod.code}. Không thể hoàn kho vượt quá số đã xuất (${qty} > ${netIssued}).`,
        };
      }
    }

    const nextStock =
      payload.actionType === 'ISSUE_PART' ? prod.stock - qty : prod.stock + qty;
    this.updateProductStock(prod.code, nextStock);

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newTx: RepairPartTransaction = {
      id: `PT-2026-${101 + targetTicket.partTransactions.length + Math.floor(Math.random() * 90)}`,
      partCode: prod.code,
      partName: prod.name,
      actionType: payload.actionType,
      quantity: qty,
      unitPrice: prod.price,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_tech (TECHNICIAN)',
    };

    const updatedTicket: RepairTicketRecord = {
      ...targetTicket,
      partTransactions: [newTx, ...targetTicket.partTransactions],
      updatedAt: timestamp,
    };

    tickets[idx] = updatedTicket;
    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(tickets));

    return {
      success: true,
      ticket: updatedTicket,
      partStockAfter: nextStock,
    };
  },

  // =========================================================================
  // UC37: CẬP NHẬT TIẾN ĐỘ SỬA CHỮA (RECEIVED -> IN_PROGRESS -> QC_DONE -> READY -> DELIVERED KÈM GHI CHÚ KỸ THUẬT & SERIAL LINH KIỆN CŨ/MỚI)
  // =========================================================================
  updateRepairMilestone(payload: {
    ticketId: string;
    nextMilestone: RepairMilestoneStatus;
    technicalNote: string;
    oldPartSerial: string;
    newPartSerial: string;
  }): {
    success: boolean;
    error?: string;
    ticket?: RepairTicketRecord;
  } {
    const tickets = this.getRepairTickets();
    const idx = tickets.findIndex((t) => t.id.toUpperCase() === payload.ticketId.toUpperCase());
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu sửa chữa ${payload.ticketId}.`,
      };
    }

    const target = tickets[idx];
    // Kiểm tra quy tắc UC35 nếu chuyển từ RECEIVED lên các bước sửa chữa đối với phiếu dịch vụ
    if (
      target.repairType === 'SERVICE_REPAIR' &&
      !target.customerQuoteApproved &&
      payload.nextMilestone !== 'RECEIVED'
    ) {
      return {
        success: false,
        error:
          'Phiếu sửa dịch vụ (ngoài bảo hành) bắt buộc phải tích "Khách đã đồng ý báo giá" trước khi chuyển tiến độ sửa chữa!',
      };
    }

    const cleanNote = payload.technicalNote.trim();
    if (!cleanNote || cleanNote.length < 3) {
      return {
        success: false,
        error: 'Vui lòng nhập ghi chú kỹ thuật cho mốc tiến độ sửa chữa.',
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const cleanOldSerial = payload.oldPartSerial.trim().toUpperCase();
    const cleanNewSerial = payload.newPartSerial.trim().toUpperCase();

    const newLog: RepairProgressLog = {
      id: `LOG-${target.id}-${target.progressLogs.length + 1}`,
      milestone: payload.nextMilestone,
      technicalNote: cleanNote,
      oldPartSerial: cleanOldSerial,
      newPartSerial: cleanNewSerial,
      updatedAt: timestamp,
      updatedBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_tech (TECHNICIAN)',
    };

    const updatedTicket: RepairTicketRecord = {
      ...target,
      milestone: payload.nextMilestone,
      technicalNote: cleanNote,
      oldPartSerial: cleanOldSerial || target.oldPartSerial,
      newPartSerial: cleanNewSerial || target.newPartSerial,
      progressLogs: [newLog, ...target.progressLogs],
      updatedAt: timestamp,
    };

    tickets[idx] = updatedTicket;
    localStorage.setItem(STORAGE_KEYS.REPAIR_TICKETS, JSON.stringify(tickets));

    // Nếu mốc tiến độ là DELIVERED và phiếu sửa có liên kết với WR, cập nhật WR sang COMPLETED
    if (payload.nextMilestone === 'DELIVERED' && target.warrantyRequestId) {
      const requests = this.getWarrantyRequests();
      const reqIdx = requests.findIndex(
        (r) => r.id.toUpperCase() === target.warrantyRequestId!.toUpperCase()
      );
      if (reqIdx !== -1) {
        requests[reqIdx] = {
          ...requests[reqIdx],
          status: 'COMPLETED',
        };
        localStorage.setItem(STORAGE_KEYS.WARRANTY_REQUESTS, JSON.stringify(requests));
      }
    }

    return {
      success: true,
      ticket: updatedTicket,
    };
  },

  // =========================================================================
  // UC39: ĐỐI SOÁT GIAO DỊCH THANH TOÁN (SỐ TIỀN KỲ VỌNG VS SỐ TIỀN CỔNG TT/NGÂN HÀNG -> MATCHED | MISMATCH + CHÊNH LỆCH)
  // =========================================================================
  getPaymentReconciliations(): PaymentReconciliationRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.PAYMENT_RECONCILIATIONS);
    if (!raw) return INITIAL_PAYMENT_RECONCILIATIONS;
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_PAYMENT_RECONCILIATIONS;
    }
  },

  createPaymentReconciliation(payload: {
    referenceCode: string;
    paymentChannel: string;
    expectedAmount: number;
    actualGatewayAmount: number;
    note?: string;
  }): {
    success: boolean;
    error?: string;
    record?: PaymentReconciliationRecord;
  } {
    const cleanRef = payload.referenceCode.trim();
    if (!cleanRef) {
      return {
        success: false,
        error: 'Vui lòng chọn hoặc nhập mã tham chiếu giao dịch (Mã đơn hàng / Mã hóa đơn).',
      };
    }

    const expected = Math.floor(Number(payload.expectedAmount));
    const actual = Math.floor(Number(payload.actualGatewayAmount));

    if (isNaN(expected) || expected < 0) {
      return {
        success: false,
        error: 'Số tiền kỳ vọng không hợp lệ (phải >= 0).',
      };
    }
    if (isNaN(actual) || actual < 0) {
      return {
        success: false,
        error: 'Số tiền cổng thanh toán / ngân hàng thực nhận không hợp lệ (phải >= 0).',
      };
    }

    const discrepancyAmount = actual - expected;
    const status: ReconciliationStatus = discrepancyAmount === 0 ? 'MATCHED' : 'MISMATCH';

    const list = this.getPaymentReconciliations();
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const defaultNote =
      status === 'MATCHED'
        ? 'Đối soát tự động: Số tiền ngân hàng/cổng TT khớp 100% với số tiền kỳ vọng (Chênh lệch = 0đ).'
        : `Phát hiện lệch đối soát (${
            discrepancyAmount > 0
              ? `Thừa +${discrepancyAmount.toLocaleString('vi-VN')}đ`
              : `Thiếu ${discrepancyAmount.toLocaleString('vi-VN')}đ`
          }) giữa kỳ vọng và thực nhận.`;

    const newRec: PaymentReconciliationRecord = {
      id: `REC-2026-${101 + list.length}`,
      referenceCode: cleanRef,
      paymentChannel:
        payload.paymentChannel.trim() || 'Chuyển khoản Ngân hàng Vietcombank (VietQR)',
      expectedAmount: expected,
      actualGatewayAmount: actual,
      discrepancyAmount,
      status,
      note: (payload.note || '').trim() || defaultNote,
      reconciledAt: timestamp,
      reconciledBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_accountant (ACCOUNTANT)',
    };

    localStorage.setItem(
      STORAGE_KEYS.PAYMENT_RECONCILIATIONS,
      JSON.stringify([newRec, ...list])
    );

    return {
      success: true,
      record: newRec,
    };
  },

  // =========================================================================
  // UC40: QUẢN LÝ & ĐỐI SOÁT CÔNG NỢ (NHÀ CUNG CẤP & KHÁCH HÀNG, TỰ TÍNH DƯ NỢ = TỔNG - ĐÃ TRẢ)
  // =========================================================================
  getDebtLedger(): DebtLedgerRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.DEBT_LEDGER);
    if (!raw) return INITIAL_DEBT_LEDGER;
    try {
      const parsed: DebtLedgerRecord[] = JSON.parse(raw);
      return parsed.map((d) => {
        const computedRemaining = Math.max(0, d.totalAmount - d.paidAmount);
        return {
          ...d,
          remainingDebt: computedRemaining,
          status: computedRemaining === 0 ? 'SETTLED' : 'OPEN',
        };
      });
    } catch {
      return INITIAL_DEBT_LEDGER;
    }
  },

  // =========================================================================
  // UC41: THANH TOÁN CHO NHÀ CUNG CẤP (VALIDATE <= DƯ NỢ, GIẢM DƯ NỢ & GHI THÊM 1 DÒNG CHI OUT VÀO SỔ QUỸ)
  // =========================================================================
  getCashbookEntries(): CashbookEntryRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.CASHBOOK_ENTRIES);
    if (!raw) return INITIAL_CASHBOOK_ENTRIES;
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_CASHBOOK_ENTRIES;
    }
  },

  paySupplierDebt(payload: {
    debtId: string;
    payAmount: number;
    note?: string;
  }): {
    success: boolean;
    error?: string;
    debt?: DebtLedgerRecord;
    cashbookEntry?: CashbookEntryRecord;
  } {
    const ledger = this.getDebtLedger();
    const idx = ledger.findIndex((d) => d.id === payload.debtId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy khoản công nợ ${payload.debtId}.`,
      };
    }

    const target = ledger[idx];
    if (target.partnerType !== 'SUPPLIER') {
      return {
        success: false,
        error: 'Chức năng này chỉ áp dụng thanh toán cho các khoản công nợ Nhà cung cấp (SUPPLIER).',
      };
    }

    const currentRemaining = Math.max(0, target.totalAmount - target.paidAmount);
    if (currentRemaining <= 0) {
      return {
        success: false,
        error: `Khoản công nợ ${target.id} (${target.partnerName}) đã tất toán hết (Dư nợ = 0đ).`,
      };
    }

    const amount = Math.floor(Number(payload.payAmount));
    if (isNaN(amount) || amount <= 0) {
      return {
        success: false,
        error: 'Số tiền thanh toán cho Nhà cung cấp phải lớn hơn 0đ.',
      };
    }

    if (amount > currentRemaining) {
      return {
        success: false,
        error: `Số tiền trả (${amount.toLocaleString('vi-VN')}đ) vượt quá dư nợ hiện tại của Nhà cung cấp (${currentRemaining.toLocaleString('vi-VN')}đ). Vui lòng nhập số tiền <= ${currentRemaining.toLocaleString('vi-VN')}đ!`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newPaidAmount = target.paidAmount + amount;
    const newRemainingDebt = Math.max(0, target.totalAmount - newPaidAmount);

    const updatedDebt: DebtLedgerRecord = {
      ...target,
      paidAmount: newPaidAmount,
      remainingDebt: newRemainingDebt,
      updatedAt: timestamp,
      status: newRemainingDebt === 0 ? 'SETTLED' : 'OPEN',
    };

    ledger[idx] = updatedDebt;
    localStorage.setItem(STORAGE_KEYS.DEBT_LEDGER, JSON.stringify(ledger));

    // Tự động ghi thêm 1 dòng chi (OUT) vào sổ quỹ (Cashbook)
    const cashbook = this.getCashbookEntries();
    const newCashbookOut: CashbookEntryRecord = {
      id: `CB-2026-${101 + cashbook.length}`,
      direction: 'OUT',
      category: 'Chi thanh toán công nợ Nhà cung cấp',
      referenceId: `${updatedDebt.id} (${updatedDebt.referenceDoc.split(' ')[0]})`,
      partnerName: updatedDebt.partnerName,
      amount,
      note:
        (payload.note || '').trim() ||
        `Thanh toán công nợ cho NCC ${updatedDebt.partnerName}. Dư nợ giảm từ ${currentRemaining.toLocaleString(
          'vi-VN'
        )}đ → ${newRemainingDebt.toLocaleString('vi-VN')}đ.`,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_accountant (ACCOUNTANT)',
    };

    localStorage.setItem(
      STORAGE_KEYS.CASHBOOK_ENTRIES,
      JSON.stringify([newCashbookOut, ...cashbook])
    );

    return {
      success: true,
      debt: updatedDebt,
      cashbookEntry: newCashbookOut,
    };
  },

  // =========================================================================
  // UC42: XỬ LÝ HOÀN TIỀN (ĐƠN HỦY / ĐỔI TRẢ ĐỦ ĐIỀU KIỆN, VALIDATE <= SỐ TIỀN ĐÃ THU, PENDING -> SUCCESS)
  // =========================================================================
  getRefundTransactions(): RefundTransactionRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.REFUND_TRANSACTIONS);
    const list: RefundTransactionRecord[] = raw ? JSON.parse(raw) : INITIAL_REFUND_TRANSACTIONS;

    // Tự động đồng bộ thêm các đơn hàng vừa bị hủy (CANCELLED, đã PAID) hoặc đổi trả (RETURN_REQUESTED) từ Storefront nếu chưa có trong danh sách hoàn tiền
    const orders = this.getOrders();
    let changed = false;
    orders.forEach((ord) => {
      const isCancelledPaid = ord.status === 'CANCELLED' && ord.paymentStatus === 'PAID';
      const isReturnOrder = ord.status === 'RETURN_REQUESTED';
      if ((isCancelledPaid || isReturnOrder) && !list.some((r) => r.orderId === ord.id)) {
        list.unshift({
          id: `RF-2026-${101 + list.length}`,
          orderId: ord.id,
          requestRefId: isReturnOrder
            ? `RET-${ord.id} (Yêu cầu đổi trả đơn đã thanh toán)`
            : `CANCEL-${ord.id} (Đơn hủy đã thanh toán)`,
          refundType: isReturnOrder ? 'RETURN_ORDER' : 'CANCEL_ORDER',
          customerName: ord.customerName,
          customerPhone: ord.customerPhone,
          productSummary: ord.items.map((i) => `${i.productName} x${i.quantity}`).join(', '),
          reason: ord.returnReason || ord.cancelReason || 'Khách hàng yêu cầu hủy/đổi trả đơn hàng đủ điều kiện.',
          collectedAmount: ord.total,
          refundAmount: ord.total,
          refundMethod: 'Chuyển khoản ngân hàng (VietQR / Napas 247)',
          status: 'ELIGIBLE',
          requestedAt: ord.returnRequestedAt || ord.cancelRequestedAt || ord.createdAt,
        });
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(STORAGE_KEYS.REFUND_TRANSACTIONS, JSON.stringify(list));
    }
    return list;
  },

  createOrCompleteRefundOrder(payload: {
    refundId: string;
    refundAmount: number;
    refundMethod?: string;
    targetStatus: 'PENDING' | 'SUCCESS';
  }): {
    success: boolean;
    error?: string;
    refund?: RefundTransactionRecord;
    cashbookEntry?: CashbookEntryRecord;
  } {
    const list = this.getRefundTransactions();
    const idx = list.findIndex((r) => r.id === payload.refundId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy hồ sơ hoàn tiền ${payload.refundId}.`,
      };
    }

    const current = list[idx];
    if (current.status === 'SUCCESS') {
      return {
        success: false,
        error: `Lệnh hoàn tiền ${current.id} đã hoàn tất (SUCCESS) trước đó.`,
      };
    }

    const amount = Math.floor(Number(payload.refundAmount));
    if (isNaN(amount) || amount <= 0) {
      return {
        success: false,
        error: 'Số tiền hoàn trả phải lớn hơn 0đ.',
      };
    }

    if (amount > current.collectedAmount) {
      return {
        success: false,
        error: `Số tiền hoàn (${amount.toLocaleString(
          'vi-VN'
        )}đ) không được vượt quá số tiền thực tế đã thu của đơn hàng (${current.collectedAmount.toLocaleString(
          'vi-VN'
        )}đ)!`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const actor = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_accountant (ACCOUNTANT)';

    const updated: RefundTransactionRecord = {
      ...current,
      refundAmount: amount,
      refundMethod: (payload.refundMethod || current.refundMethod).trim(),
      status: payload.targetStatus,
      processedAt: timestamp,
      processedBy: actor,
    };

    list[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.REFUND_TRANSACTIONS, JSON.stringify(list));

    let createdCashbook: CashbookEntryRecord | undefined;
    // Khi lệnh hoàn tiền chuyển sang SUCCESS, tự động ghi 1 dòng chi (OUT) vào Sổ quỹ
    if (payload.targetStatus === 'SUCCESS') {
      const cashbook = this.getCashbookEntries();
      createdCashbook = {
        id: `CB-2026-${101 + cashbook.length}`,
        direction: 'OUT',
        category: 'Chi hoàn tiền đơn hủy / đổi trả cho khách hàng',
        referenceId: `${updated.id} (${updated.orderId})`,
        partnerName: updated.customerName,
        amount,
        note: `Hoàn tiền (${updated.refundType}) cho khách ${updated.customerName} qua ${updated.refundMethod}.`,
        createdAt: timestamp,
        createdBy: actor,
        hasSupportingDoc: true,
        operationKey: `OP-REFUND-${updated.id}`,
      };
      localStorage.setItem(
        STORAGE_KEYS.CASHBOOK_ENTRIES,
        JSON.stringify([createdCashbook, ...cashbook])
      );
    }

    return {
      success: true,
      refund: updated,
      cashbookEntry: createdCashbook,
    };
  },

  // =========================================================================
  // UC43: QUẢN LÝ THU CHI / SỔ QUỸ (THÊM PHIẾU THU/CHI THỦ CÔNG BẮT BUỘC TÍCH "CÓ CHỨNG TỪ" & MÃ GIAO DỊCH DUY NHẤT operationKey)
  // =========================================================================
  createManualCashbookEntry(payload: {
    direction: CashbookDirection;
    category: string;
    referenceId: string;
    partnerName: string;
    amount: number;
    note: string;
    hasSupportingDoc: boolean;
    operationKey: string;
  }): {
    success: boolean;
    error?: string;
    entry?: CashbookEntryRecord;
  } {
    if (!payload.hasSupportingDoc) {
      return {
        success: false,
        error:
          'Bắt buộc phải tích xác nhận "Có chứng từ gốc hợp lệ (Hóa đơn / Phiếu thu-chi / Ủy nhiệm chi)" trước khi ghi Sổ quỹ!',
      };
    }

    const cleanOpKey = (payload.operationKey || '').trim().toUpperCase();
    if (!cleanOpKey) {
      return {
        success: false,
        error: 'Vui lòng nhập Mã giao dịch duy nhất (operationKey) để chống hạch toán trùng lặp!',
      };
    }

    const entries = this.getCashbookEntries();
    const duplicate = entries.find(
      (e) => (e.operationKey || '').trim().toUpperCase() === cleanOpKey
    );
    if (duplicate) {
      return {
        success: false,
        error: `Mã giao dịch operationKey "${cleanOpKey}" đã tồn tại trên bút toán ${duplicate.id}! Vui lòng nhập mã giao dịch duy nhất khác.`,
      };
    }

    const amount = Math.floor(Number(payload.amount));
    if (isNaN(amount) || amount <= 0) {
      return {
        success: false,
        error: 'Số tiền phiếu thu / chi phải lớn hơn 0đ.',
      };
    }

    const cleanPartner = (payload.partnerName || '').trim();
    if (!cleanPartner) {
      return {
        success: false,
        error: 'Vui lòng nhập Tên đối tượng nộp / nhận tiền.',
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const newEntry: CashbookEntryRecord = {
      id: `CB-2026-${101 + entries.length}`,
      direction: payload.direction,
      category:
        (payload.category || '').trim() ||
        (payload.direction === 'IN' ? 'Phiếu thu tiền thủ công' : 'Phiếu chi tiền thủ công'),
      referenceId: (payload.referenceId || '').trim() || cleanOpKey,
      partnerName: cleanPartner,
      amount,
      note:
        (payload.note || '').trim() ||
        `Lập phiếu ${payload.direction === 'IN' ? 'Thu' : 'Chi'} thủ công có chứng từ đính kèm (operationKey: ${cleanOpKey})`,
      createdAt: timestamp,
      createdBy: currentUser
        ? `${currentUser.username} (${currentUser.role})`
        : 'demo_accountant (ACCOUNTANT)',
      hasSupportingDoc: true,
      operationKey: cleanOpKey,
    };

    localStorage.setItem(
      STORAGE_KEYS.CASHBOOK_ENTRIES,
      JSON.stringify([newEntry, ...entries])
    );

    return {
      success: true,
      entry: newEntry,
    };
  },

  // =========================================================================
  // UC46: QUẢN LÝ NHÂN VIÊN (DANH SÁCH NHÂN VIÊN, SỬA BỘ PHẬN VÀ TRẠNG THÁI LÀM VIỆC ACTIVE / INACTIVE)
  // =========================================================================
  updateStaffAccountByManager(payload: {
    accountId: string;
    department: string;
    isActive: boolean;
  }): {
    success: boolean;
    error?: string;
    account?: DemoAccount;
  } {
    const cleanDept = (payload.department || '').trim();
    if (!cleanDept) {
      return {
        success: false,
        error: 'Vui lòng chọn hoặc nhập Bộ phận công tác của nhân viên.',
      };
    }

    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === payload.accountId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy hồ sơ nhân viên (${payload.accountId}).`,
      };
    }

    const updatedAccount: DemoAccount = {
      ...accounts[idx],
      department: cleanDept,
      isActive: Boolean(payload.isActive),
    };

    accounts[idx] = updatedAccount;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

    const current = this.getCurrentUser();
    if (current && current.id === updatedAccount.id) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updatedAccount));
    }

    return {
      success: true,
      account: updatedAccount,
    };
  },

  // =========================================================================
  // UC47: QUẢN LÝ NHÀ CUNG CẤP (BẢNG DANH SÁCH NCC, FORM THÊM/SỬA MÃ VÀ TÊN NCC)
  // =========================================================================
  getSuppliers(): SupplierRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.SUPPLIERS);
    if (!raw) return INITIAL_SUPPLIERS;
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_SUPPLIERS;
    }
  },

  saveSupplierByManager(payload: {
    editingId?: string | null;
    code: string;
    name: string;
    contactPhone?: string;
    categorySummary?: string;
  }): {
    success: boolean;
    error?: string;
    supplier?: SupplierRecord;
    isNew?: boolean;
  } {
    const cleanCode = (payload.code || '').trim().toUpperCase();
    const cleanName = (payload.name || '').trim();

    if (!cleanCode) {
      return {
        success: false,
        error: 'Vui lòng nhập Mã Nhà cung cấp (VD: NCC-ECO-01).',
      };
    }
    if (!cleanName) {
      return {
        success: false,
        error: 'Vui lòng nhập Tên Nhà cung cấp.',
      };
    }

    const suppliers = this.getSuppliers();
    const duplicate = suppliers.find(
      (s) => s.code.toUpperCase() === cleanCode && s.id !== payload.editingId
    );
    if (duplicate) {
      return {
        success: false,
        error: `Mã Nhà cung cấp "${cleanCode}" đã tồn tại (${duplicate.name}). Vui lòng dùng mã NCC khác!`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;

    if (payload.editingId) {
      const idx = suppliers.findIndex((s) => s.id === payload.editingId);
      if (idx === -1) {
        return {
          success: false,
          error: 'Không tìm thấy Nhà cung cấp cần chỉnh sửa.',
        };
      }
      const updatedSupplier: SupplierRecord = {
        ...suppliers[idx],
        code: cleanCode,
        name: cleanName,
        contactPhone: (payload.contactPhone || suppliers[idx].contactPhone || '02438889999').trim(),
        categorySummary:
          (payload.categorySummary || suppliers[idx].categorySummary || 'Xe đạp điện & Phụ tùng chính hãng').trim(),
        updatedAt: timestamp,
      };
      suppliers[idx] = updatedSupplier;
      localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers));
      return {
        success: true,
        supplier: updatedSupplier,
        isNew: false,
      };
    }

    const newSupplier: SupplierRecord = {
      id: `SUP-${101 + suppliers.length}`,
      code: cleanCode,
      name: cleanName,
      contactPhone: (payload.contactPhone || '02438889999').trim(),
      categorySummary:
        (payload.categorySummary || 'Cung ứng xe đạp, xe điện & linh kiện chính hãng').trim(),
      updatedAt: timestamp,
    };

    localStorage.setItem(
      STORAGE_KEYS.SUPPLIERS,
      JSON.stringify([newSupplier, ...suppliers])
    );

    return {
      success: true,
      supplier: newSupplier,
      isNew: true,
    };
  },

  // =========================================================================
  // UC48: QUẢN LÝ CHÍNH SÁCH KHUYẾN MÃI (TẠO/SỬA MÃ GIẢM GIÁ PERCENTAGE <= 100% HOẶC FIXED, LUÔN TẮT CỘNG DỒN)
  // =========================================================================
  savePromotionPolicyByManager(payload: {
    editingCode?: string | null;
    code: string;
    type: 'PERCENT' | 'FIXED';
    value: number;
    maxDiscount?: number;
    minOrderValue?: number;
    description: string;
    active: boolean;
  }): {
    success: boolean;
    error?: string;
    promotion?: Promotion;
    isNew?: boolean;
  } {
    const cleanCode = (payload.code || '').trim().toUpperCase();
    if (!cleanCode || /[\s,+;&]/.test(cleanCode)) {
      return {
        success: false,
        error: 'Mã giảm giá không hợp lệ (viết liền không dấu, không chứa khoảng trắng hoặc ký tự nối).',
      };
    }

    const val = Number(payload.value);
    if (isNaN(val) || val <= 0) {
      return {
        success: false,
        error: 'Giá trị giảm giá phải lớn hơn 0.',
      };
    }

    if (payload.type === 'PERCENT' && val > 100) {
      return {
        success: false,
        error: 'Loại giảm theo phần trăm (PERCENTAGE) bắt buộc phải có giá trị <= 100%!',
      };
    }

    const promos = this.getPromotions();
    const isEditing = Boolean(payload.editingCode);
    const duplicate = promos.find(
      (p) =>
        p.code.toUpperCase() === cleanCode &&
        (!isEditing || p.code.toUpperCase() !== (payload.editingCode || '').toUpperCase())
    );
    if (duplicate) {
      return {
        success: false,
        error: `Mã khuyến mãi "${cleanCode}" đã tồn tại. Vui lòng chọn mã đó để sửa hoặc đặt mã mới!`,
      };
    }

    const minOrder =
      payload.minOrderValue !== undefined && Number(payload.minOrderValue) > 0
        ? Math.floor(Number(payload.minOrderValue))
        : 0;
    const maxDisc =
      payload.type === 'PERCENT' &&
      payload.maxDiscount !== undefined &&
      Number(payload.maxDiscount) > 0
        ? Math.floor(Number(payload.maxDiscount))
        : undefined;

    const autoDesc =
      (payload.description || '').trim() ||
      (payload.type === 'PERCENT'
        ? `Giảm ${val}%${maxDisc ? ` (tối đa ${maxDisc.toLocaleString('vi-VN')}đ)` : ''}${
            minOrder ? ` cho đơn từ ${minOrder.toLocaleString('vi-VN')}đ` : ''
          } [Không cộng dồn]`
        : `Giảm trực tiếp ${val.toLocaleString('vi-VN')}đ${
            minOrder ? ` cho đơn từ ${minOrder.toLocaleString('vi-VN')}đ` : ''
          } [Không cộng dồn]`);

    const savedPromo: Promotion = {
      code: cleanCode,
      type: payload.type,
      value: payload.type === 'PERCENT' ? Number(val) : Math.floor(val),
      maxDiscount: maxDisc,
      minOrderValue: minOrder,
      description: autoDesc,
      active: Boolean(payload.active),
      stackable: false, // Luôn tắt cộng dồn theo quy định UC48
    };

    if (isEditing && payload.editingCode) {
      const idx = promos.findIndex(
        (p) => p.code.toUpperCase() === payload.editingCode!.toUpperCase()
      );
      if (idx !== -1) {
        promos[idx] = savedPromo;
        localStorage.setItem(STORAGE_KEYS.PROMOTIONS, JSON.stringify(promos));
        return {
          success: true,
          promotion: savedPromo,
          isNew: false,
        };
      }
    }

    const updated = [savedPromo, ...promos];
    localStorage.setItem(STORAGE_KEYS.PROMOTIONS, JSON.stringify(updated));
    return {
      success: true,
      promotion: savedPromo,
      isNew: true,
    };
  },

  // =========================================================================
  // UC49: QUẢN LÝ PHẢN HỒI / KHIẾU NẠI (PHÂN CÔNG NHÂN VIÊN XỬ LÝ & NHẮN TIN PHẢN HỒI APPEND-ONLY)
  // =========================================================================
  assignFeedbackStaffByManager(payload: {
    feedbackId: string;
    staffUsername: string;
    status?: 'SUBMITTED' | 'RESOLVED';
  }): {
    success: boolean;
    error?: string;
    feedback?: FeedbackRecord;
  } {
    const feedbacks = this.getFeedbacks();
    const idx = feedbacks.findIndex((f) => f.id === payload.feedbackId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu phản hồi/khiếu nại ${payload.feedbackId}.`,
      };
    }

    const staffAcc = this.getAccounts().find((a) => a.username === payload.staffUsername);
    if (!staffAcc) {
      return {
        success: false,
        error: 'Vui lòng chọn nhân viên phụ trách xử lý hợp lệ.',
      };
    }

    const updated: FeedbackRecord = {
      ...feedbacks[idx],
      assignedStaffUsername: staffAcc.username,
      assignedStaffName: `${staffAcc.fullName} (${staffAcc.department})`,
      status: payload.status || feedbacks[idx].status,
    };

    feedbacks[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(feedbacks));

    return {
      success: true,
      feedback: updated,
    };
  },

  appendFeedbackReplyMessage(payload: {
    feedbackId: string;
    message: string;
    markResolved?: boolean;
  }): {
    success: boolean;
    error?: string;
    feedback?: FeedbackRecord;
  } {
    const cleanMsg = (payload.message || '').trim();
    if (!cleanMsg) {
      return {
        success: false,
        error: 'Vui lòng nhập nội dung tin nhắn phản hồi (không được để trống).',
      };
    }

    const feedbacks = this.getFeedbacks();
    const idx = feedbacks.findIndex((f) => f.id === payload.feedbackId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu phản hồi/khiếu nại ${payload.feedbackId}.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();

    const currentReplies = Array.isArray(feedbacks[idx].replies)
      ? feedbacks[idx].replies!
      : [];

    const newReply: FeedbackReplyMessage = {
      id: `MSG-${feedbacks[idx].id}-${currentReplies.length + 1}`,
      senderName: currentUser
        ? `${currentUser.fullName} (${currentUser.username})`
        : 'Đặng Quốc Quản Lý (demo_manager)',
      senderRole: currentUser ? currentUser.role : 'MANAGER',
      message: cleanMsg,
      createdAt: timestamp,
    };

    // Append-only: Chỉ nối thêm tin nhắn mới vào cuối danh sách, tuyệt đối không ghi đè hay xóa các tin nhắn cũ
    const updated: FeedbackRecord = {
      ...feedbacks[idx],
      replies: [...currentReplies, newReply],
      status: payload.markResolved ? 'RESOLVED' : feedbacks[idx].status,
    };

    feedbacks[idx] = updated;
    localStorage.setItem(STORAGE_KEYS.FEEDBACKS, JSON.stringify(feedbacks));

    return {
      success: true,
      feedback: updated,
    };
  },

  // =========================================================================
  // UC50: DUYỆT ĐƠN NHẬP THÔNG THƯỜNG (PO CHỜ DUYỆT <= 50.000.000Đ, CHẶN NẾU TỰ DUYỆT ĐƠN CỦA MÌNH)
  // =========================================================================
  reviewNormalPurchaseOrderByManager(payload: {
    poId: string;
    decision: 'APPROVED' | 'REJECTED';
    reviewReason?: string;
  }): {
    success: boolean;
    error?: string;
    po?: PurchaseOrderRecord;
  } {
    const pos = this.getPurchaseOrders();
    const idx = pos.findIndex((p) => p.id === payload.poId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy đơn đặt hàng nhập ${payload.poId}.`,
      };
    }

    const target = pos[idx];
    if (target.status !== 'PENDING_APPROVAL') {
      return {
        success: false,
        error: `Đơn nhập ${target.id} đã được xử lý trước đó (Trạng thái: ${target.status}).`,
      };
    }

    // Kiểm tra hạn mức đơn nhập thông thường <= 50.000.000đ
    if (target.totalCost > 50000000) {
      return {
        success: false,
        error: `Đơn nhập ${target.id} có tổng tiền ${target.totalCost.toLocaleString(
          'vi-VN'
        )}đ (> 50.000.000đ), vượt hạn mức duyệt thông thường của MANAGER!`,
      };
    }

    // Kiểm tra quy tắc phân tách nhiệm vụ (SoD): Chặn nếu người duyệt trùng với người lập đơn
    const currentUser = this.getCurrentUser();
    const reviewerUsername = currentUser ? currentUser.username.toLowerCase() : 'demo_manager';
    const creatorLower = (target.createdBy || '').toLowerCase();

    if (creatorLower.includes(reviewerUsername)) {
      return {
        success: false,
        error: `CHẶN TỰ DUYỆT (Kiểm soát nội bộ): Đơn ${target.id} do chính tài khoản "${reviewerUsername}" lập (${target.createdBy}). Người lập đơn không được phép tự duyệt hoặc từ chối đơn của chính mình!`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const reviewerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_manager (MANAGER)';

    const updatedPo: PurchaseOrderRecord = {
      ...target,
      status: payload.decision,
      reviewedAt: timestamp,
      reviewedBy: reviewerLabel,
      reviewReason:
        (payload.reviewReason || '').trim() ||
        (payload.decision === 'APPROVED'
          ? 'Đã duyệt đơn đặt hàng nhập thông thường (<= 50.000.000đ).'
          : 'Từ chối đơn đặt hàng nhập do chưa cân đối định mức tồn kho.'),
    };

    pos[idx] = updatedPo;
    localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify(pos));

    return {
      success: true,
      po: updatedPo,
    };
  },

  // =========================================================================
  // UC51: DUYỆT ĐỔI TRẢ THÔNG THƯỜNG (PHIẾU ĐỔI TRẢ TRONG CHÍNH SÁCH, NÚT DUYỆT/TỪ CHỐI KÈM LÝ DO)
  // =========================================================================
  reviewNormalReturnByManager(payload: {
    returnId: string;
    decision: 'APPROVED' | 'REJECTED';
    decisionReason: string;
  }): {
    success: boolean;
    error?: string;
    receipt?: ReturnReceiptRecord;
  } {
    const cleanReason = (payload.decisionReason || '').trim();
    if (!cleanReason) {
      return {
        success: false,
        error: 'Vui lòng nhập Lý do Duyệt / Từ chối phiếu đổi trả (bắt buộc)!',
      };
    }

    const receipts = this.getReturnReceipts();
    const idx = receipts.findIndex((r) => r.id === payload.returnId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy phiếu yêu cầu đổi trả ${payload.returnId}.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const reviewerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_manager (MANAGER)';

    const updatedReceipt: ReturnReceiptRecord = {
      ...receipts[idx],
      withinPolicy: receipts[idx].withinPolicy !== false,
      managerApprovalStatus: payload.decision,
      managerDecisionReason: cleanReason,
      managerReviewedAt: timestamp,
      managerReviewedBy: reviewerLabel,
    };

    receipts[idx] = updatedReceipt;
    localStorage.setItem(STORAGE_KEYS.RETURN_RECEIPTS, JSON.stringify(receipts));

    return {
      success: true,
      receipt: updatedReceipt,
    };
  },

  // =========================================================================
  // UC55: QUYẾT ĐỊNH GIÁ / CHÍNH SÁCH BÁN (CHỌN SKU, GIÁ MỚI >= 0, NGÀY ÁP DỤNG TƯƠNG LAI -> LƯU LỊCH SỬ GIÁ CHỜ HIỆU LỰC)
  // =========================================================================
  getPriceDecisions(): PricePolicyDecisionRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.PRICE_DECISIONS);
    if (!raw) return INITIAL_PRICE_DECISIONS;
    try {
      const parsed: PricePolicyDecisionRecord[] = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PRICE_DECISIONS;
    } catch {
      return INITIAL_PRICE_DECISIONS;
    }
  },

  createOwnerPriceDecision(payload: {
    productCode: string;
    newPrice: number;
    effectiveDate: string;
    policyNote?: string;
  }): {
    success: boolean;
    error?: string;
    decision?: PricePolicyDecisionRecord;
  } {
    const cleanCode = (payload.productCode || '').trim().toUpperCase();
    const products = this.getProducts();
    const prod = products.find((p) => p.code.toUpperCase() === cleanCode);
    if (!prod) {
      return {
        success: false,
        error: 'Vui lòng chọn mã SKU sản phẩm hợp lệ.',
      };
    }

    if (typeof payload.newPrice !== 'number' || isNaN(payload.newPrice) || payload.newPrice < 0) {
      return {
        success: false,
        error: 'Giá bán mới bắt buộc phải là số hợp lệ lớn hơn hoặc bằng 0 (>= 0đ)!',
      };
    }

    const cleanDate = (payload.effectiveDate || '').trim();
    const todayStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    if (!cleanDate || cleanDate <= todayStr) {
      return {
        success: false,
        error: `Ngày áp dụng (${cleanDate || 'Trống'}) bắt buộc phải là ngày trong tương lai (> ngày hiện tại ${todayStr})!`,
      };
    }

    const decisions = this.getPriceDecisions();
    const now = new Date();
    const timestamp = `${todayStr} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const ownerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_owner (OWNER)';

    const newDecision: PricePolicyDecisionRecord = {
      id: `PRC-2026-${101 + decisions.length}`,
      productCode: prod.code,
      productName: prod.name,
      oldPrice: prod.price,
      newPrice: Math.round(payload.newPrice),
      effectiveDate: cleanDate,
      policyNote:
        (payload.policyNote || '').trim() ||
        `Quyết định điều chỉnh giá bán niêm yết SKU ${prod.code} chờ hiệu lực từ ngày ${cleanDate}.`,
      status: 'PENDING_EFFECTIVE',
      createdAt: timestamp,
      decidedBy: ownerLabel,
    };

    const nextList = [newDecision, ...decisions];
    localStorage.setItem(STORAGE_KEYS.PRICE_DECISIONS, JSON.stringify(nextList));

    return {
      success: true,
      decision: newDecision,
    };
  },

  // =========================================================================
  // UC56: DUYỆT GIẢM GIÁ VƯỢT MỨC (CHỈ CHO DUYỆT KHI ĐƠN CHƯA THANH TOÁN - UNPAID)
  // =========================================================================
  getOwnerDiscountExceptions(): OwnerDiscountExceptionRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.OWNER_DISCOUNT_EXCEPTIONS);
    const orders = this.getOrders();
    let list: OwnerDiscountExceptionRecord[] = INITIAL_OWNER_DISCOUNT_EXCEPTIONS;
    if (raw) {
      try {
        const parsed: OwnerDiscountExceptionRecord[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(parsed.map((item) => item.id));
          const missingSeeds = INITIAL_OWNER_DISCOUNT_EXCEPTIONS.filter((s) => !existingIds.has(s.id));
          list = [...parsed, ...missingSeeds];
        }
      } catch {
        list = INITIAL_OWNER_DISCOUNT_EXCEPTIONS;
      }
    }
    // Đồng bộ trạng thái thanh toán thực tế từ bảng đơn hàng nếu mã đơn tồn tại
    return list.map((item) => {
      const matchedOrder = orders.find((o) => o.id === item.orderId);
      if (matchedOrder) {
        return {
          ...item,
          paymentStatus: matchedOrder.paymentStatus === 'PAID' ? 'PAID' : 'UNPAID',
        };
      }
      return item;
    });
  },

  reviewOwnerDiscountException(payload: {
    exceptionId: string;
    decision: 'APPROVED' | 'REJECTED';
    ownerNote?: string;
  }): {
    success: boolean;
    error?: string;
    record?: OwnerDiscountExceptionRecord;
  } {
    const list = this.getOwnerDiscountExceptions();
    const idx = list.findIndex((item) => item.id === payload.exceptionId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy yêu cầu duyệt giảm giá vượt mức ${payload.exceptionId}.`,
      };
    }

    const target = list[idx];
    if (target.status !== 'PENDING_OWNER') {
      return {
        success: false,
        error: `Yêu cầu ${target.id} đã được xử lý trước đó (${target.status}).`,
      };
    }

    // Quy tắc bắt buộc UC56: Chỉ cho phép DUYỆT (APPROVED) khi đơn hàng CHƯA THANH TOÁN (UNPAID)
    if (payload.decision === 'APPROVED' && target.paymentStatus !== 'UNPAID') {
      return {
        success: false,
        error: `CHẶN PHÊ DUYỆT: Đơn hàng ${target.orderId} đã ở trạng thái ĐÃ THANH TOÁN (${target.paymentStatus}). Hệ thống chỉ cho phép duyệt giảm giá vượt mức khi đơn hàng CHƯA THANH TOÁN (UNPAID)!`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const ownerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_owner (OWNER)';

    const updatedRecord: OwnerDiscountExceptionRecord = {
      ...target,
      status: payload.decision,
      ownerNote:
        (payload.ownerNote || '').trim() ||
        (payload.decision === 'APPROVED'
          ? `Owner phê duyệt giảm giá vượt mức thêm ${target.requestedExtraDiscount.toLocaleString('vi-VN')}đ cho đơn chưa thanh toán ${target.orderId}.`
          : `Owner từ chối giảm giá vượt mức cho đơn ${target.orderId}.`),
      reviewedAt: timestamp,
      reviewedBy: ownerLabel,
    };

    list[idx] = updatedRecord;
    localStorage.setItem(STORAGE_KEYS.OWNER_DISCOUNT_EXCEPTIONS, JSON.stringify(list));

    // Nếu duyệt thành công và đơn hàng có trong bảng orders (UNPAID), cập nhật luôn số tiền giảm và tổng thanh toán
    if (payload.decision === 'APPROVED') {
      const orders = this.getOrders();
      const ordIdx = orders.findIndex((o) => o.id === target.orderId);
      if (ordIdx !== -1 && orders[ordIdx].paymentStatus === 'UNPAID') {
        const ord = orders[ordIdx];
        const newDiscount = ord.discountAmount + target.requestedExtraDiscount;
        orders[ordIdx] = {
          ...ord,
          discountAmount: newDiscount,
          total: Math.max(0, ord.subtotal - newDiscount),
        };
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      }
    }

    return {
      success: true,
      record: updatedRecord,
    };
  },

  // =========================================================================
  // UC57: DUYỆT NGOẠI LỆ ĐỔI TRẢ / BẢO HÀNH (BẮT BUỘC CÓ BẰNG CHỨNG KỸ THUẬT)
  // =========================================================================
  getOwnerPolicyExceptions(): OwnerPolicyExceptionRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.OWNER_POLICY_EXCEPTIONS);
    if (!raw) return INITIAL_OWNER_POLICY_EXCEPTIONS;
    try {
      const parsed: OwnerPolicyExceptionRecord[] = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_OWNER_POLICY_EXCEPTIONS;
      const existingIds = new Set(parsed.map((item) => item.id));
      const missingSeeds = INITIAL_OWNER_POLICY_EXCEPTIONS.filter((s) => !existingIds.has(s.id));
      return [...parsed, ...missingSeeds];
    } catch {
      return INITIAL_OWNER_POLICY_EXCEPTIONS;
    }
  },

  reviewOwnerPolicyException(payload: {
    exceptionId: string;
    decision: 'APPROVED' | 'REJECTED';
    technicalEvidence: string;
    ownerDecisionNote?: string;
  }): {
    success: boolean;
    error?: string;
    record?: OwnerPolicyExceptionRecord;
  } {
    const list = this.getOwnerPolicyExceptions();
    const idx = list.findIndex((item) => item.id === payload.exceptionId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy hồ sơ ngoại lệ đổi trả/bảo hành ${payload.exceptionId}.`,
      };
    }

    const target = list[idx];
    if (target.status !== 'PENDING_OWNER') {
      return {
        success: false,
        error: `Hồ sơ ngoại lệ ${target.id} đã được xử lý trước đó (${target.status}).`,
      };
    }

    const cleanEvidence = (payload.technicalEvidence !== undefined
      ? payload.technicalEvidence
      : target.technicalEvidence || ''
    ).trim();

    // Quy tắc bắt buộc UC57: Phải có bằng chứng kỹ thuật (technicalEvidence) mới được xử lý duyệt ngoại lệ
    if (!cleanEvidence) {
      return {
        success: false,
        error: `CHẶN PHÊ DUYỆT NGOẠI LỆ: Hồ sơ ${target.id} chưa có Bằng chứng kỹ thuật (Technical Evidence)! Bắt buộc phải nhập/đính kèm biên bản bằng chứng kỹ thuật trước khi phê duyệt.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const ownerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_owner (OWNER)';

    const updatedRecord: OwnerPolicyExceptionRecord = {
      ...target,
      technicalEvidence: cleanEvidence,
      status: payload.decision,
      ownerDecisionNote:
        (payload.ownerDecisionNote || '').trim() ||
        (payload.decision === 'APPROVED'
          ? 'Owner đồng ý phê duyệt ngoại lệ đổi trả/bảo hành căn cứ trên bằng chứng kỹ thuật đã xác thực.'
          : 'Owner từ chối yêu cầu ngoại lệ đổi trả/bảo hành.'),
      reviewedAt: timestamp,
      reviewedBy: ownerLabel,
    };

    list[idx] = updatedRecord;
    localStorage.setItem(STORAGE_KEYS.OWNER_POLICY_EXCEPTIONS, JSON.stringify(list));

    return {
      success: true,
      record: updatedRecord,
    };
  },

  // =========================================================================
  // UC58: DUYỆT ĐƠN NHẬP GIÁ TRỊ LỚN (> 50.000.000Đ) DÀNH CHO OWNER
  // =========================================================================
  reviewLargePurchaseOrderByOwner(payload: {
    poId: string;
    decision: 'APPROVED' | 'REJECTED';
    reviewReason?: string;
  }): {
    success: boolean;
    error?: string;
    po?: PurchaseOrderRecord;
  } {
    const pos = this.getPurchaseOrders();
    const idx = pos.findIndex((p) => p.id === payload.poId);
    if (idx === -1) {
      return {
        success: false,
        error: `Không tìm thấy đơn đặt hàng nhập ${payload.poId}.`,
      };
    }

    const target = pos[idx];
    if (target.status !== 'PENDING_APPROVAL') {
      return {
        success: false,
        error: `Đơn đặt hàng nhập ${target.id} đã được xử lý trước đó (${target.status}).`,
      };
    }

    if (target.totalCost <= 50000000) {
      return {
        success: false,
        error: `Đơn nhập ${target.id} có giá trị ${target.totalCost.toLocaleString('vi-VN')}đ (<= 50.000.000đ) thuộc thẩm quyền duyệt thông thường của Manager.`,
      };
    }

    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const ownerLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_owner (OWNER)';

    const updatedPo: PurchaseOrderRecord = {
      ...target,
      status: payload.decision,
      reviewedAt: timestamp,
      reviewedBy: ownerLabel,
      reviewReason:
        (payload.reviewReason || '').trim() ||
        (payload.decision === 'APPROVED'
          ? 'Owner phê duyệt đơn đặt hàng nhập giá trị lớn (> 50.000.000đ).'
          : 'Owner từ chối đơn đặt hàng nhập giá trị lớn do cần tối ưu dòng tiền.'),
    };

    pos[idx] = updatedPo;
    localStorage.setItem(STORAGE_KEYS.PURCHASE_ORDERS, JSON.stringify(pos));

    return {
      success: true,
      po: updatedPo,
    };
  },

  // =========================================================================
  // UC64: XEM NHẬT KÝ HỆ THỐNG (BẢNG AUDIT_LOGS CHỈ ĐỌC - READ-ONLY)
  // =========================================================================
  getAuditLogs(): AuditLogRecord[] {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    if (!raw) return INITIAL_AUDIT_LOGS;
    try {
      const parsed: AuditLogRecord[] = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_AUDIT_LOGS;
      const existingIds = new Set(parsed.map((item) => item.id));
      const missingSeeds = INITIAL_AUDIT_LOGS.filter((s) => !existingIds.has(s.id));
      return [...parsed, ...missingSeeds];
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  },

  appendAuditLog(payload: {
    action: AuditLogActionType;
    targetEntity: string;
    details: string;
    actorUsername?: string;
    actorRole?: string;
  }): AuditLogRecord {
    const logs = this.getAuditLogs();
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 8)}`;
    const currentUser = this.getCurrentUser();
    const actorUsername = payload.actorUsername || (currentUser ? currentUser.username : 'demo_admin');
    const actorRole = payload.actorRole || (currentUser ? currentUser.role : 'ADMIN');

    const seq = logs.length + 1;
    const newLog: AuditLogRecord = {
      id: `AUD-2026-${String(seq).padStart(3, '0')}`,
      timestamp,
      action: payload.action,
      actorUsername,
      actorRole,
      targetEntity: payload.targetEntity,
      ipAddress: '10.128.0.10',
      details: payload.details,
      immutableHash: `SHA256:${Math.random().toString(16).slice(2, 12)}${seq.toString(16).padStart(4, '0')}`,
    };

    const nextLogs = [newLog, ...logs];
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(nextLogs));
    return newLog;
  },

  // =========================================================================
  // UC60: TẠO TÀI KHOẢN NHÂN SỰ (CHỌN ĐÚNG 1 ROLE NỘI BỘ, CHẶN CUSTOMER/ACCOUNT_USER, MẬT KHẨU TẠM MẠNH, BẬT CỜ BẮT BUỘC ĐỔI MK)
  // =========================================================================
  createStaffAccountByAdmin(payload: {
    username: string;
    fullName?: string;
    role: string;
    tempPassword: string;
    mustChangePassword: boolean;
    linkedEmployeeCode?: string;
    email?: string;
    phone?: string;
  }): {
    success: boolean;
    error?: string;
    account?: DemoAccount;
  } {
    const cleanUsername = (payload.username || '').trim();
    if (!cleanUsername || cleanUsername.length < 3) {
      return {
        success: false,
        error: 'Username nhân sự bắt buộc phải có từ 3 ký tự trở lên (không chứa khoảng trắng).',
      };
    }
    if (/\s/.test(cleanUsername)) {
      return {
        success: false,
        error: 'Username không được chứa khoảng trắng.',
      };
    }

    const allowedInternalRoles: InternalStaffRole[] = [
      'SALES_STAFF',
      'WAREHOUSE_STAFF',
      'TECHNICIAN',
      'ACCOUNTANT',
      'MANAGER',
      'OWNER',
      'ADMIN',
    ];

    if (
      !payload.role ||
      payload.role === 'CUSTOMER' ||
      payload.role === 'ACCOUNT_USER' ||
      !allowedInternalRoles.includes(payload.role as InternalStaffRole)
    ) {
      return {
        success: false,
        error:
          'Lỗi phân quyền: Phải chọn đúng 1 vai trò nhân sự nội bộ cụ thể (Tuyệt đối không được chọn ACCOUNT_USER hoặc CUSTOMER)!',
      };
    }

    const pwdCheck = this.validatePassword(payload.tempPassword || '');
    if (!pwdCheck.isValid) {
      return {
        success: false,
        error:
          'Mật khẩu tạm chưa đủ mạnh: Bắt buộc từ 8–64 ký tự, bao gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt (VD: Staff@2026!).',
      };
    }

    if (!payload.mustChangePassword) {
      return {
        success: false,
        error:
          'Quy định bảo mật: Bắt buộc phải bật cờ "Bắt buộc đổi mật khẩu ở lần đăng nhập đầu tiên" khi tạo tài khoản nhân sự mới!',
      };
    }

    const accounts = this.getAccounts();
    if (accounts.some((a) => a.username.toLowerCase() === cleanUsername.toLowerCase())) {
      return {
        success: false,
        error: `Tài khoản "${cleanUsername}" đã tồn tại trong hệ thống. Vui lòng nhập username khác.`,
      };
    }

    const roleMeta: Record<InternalStaffRole, { label: string; dept: string }> = {
      SALES_STAFF: { label: 'Nhân viên Bán hàng / POS', dept: 'Bán hàng / POS' },
      WAREHOUSE_STAFF: { label: 'Nhân viên Kho hàng', dept: 'Kho hàng' },
      TECHNICIAN: { label: 'Kỹ thuật viên Bảo hành', dept: 'Bảo hành / Sửa chữa' },
      ACCOUNTANT: { label: 'Kế toán viên', dept: 'Kế toán' },
      MANAGER: { label: 'Cửa hàng trưởng (Manager)', dept: 'Quản lý Cửa hàng' },
      OWNER: { label: 'Chủ doanh nghiệp (Owner)', dept: 'Owner' },
      ADMIN: { label: 'Quản trị viên Hệ thống', dept: 'IT / Quản trị Hệ thống' },
    };

    const chosenRole = payload.role as InternalStaffRole;
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const cleanEmpCode = (payload.linkedEmployeeCode || '').trim() || `EMP-${cleanUsername.toUpperCase()}`;

    const newAcc: DemoAccount = {
      id: `acc_staff_${Date.now()}`,
      username: cleanUsername,
      password: payload.tempPassword,
      fullName: (payload.fullName || '').trim() || `Nhân sự ${cleanUsername}`,
      role: chosenRole,
      roleLabel: roleMeta[chosenRole].label,
      department: roleMeta[chosenRole].dept,
      email: (payload.email || '').trim() || `${cleanUsername.toLowerCase()}@ecobike.vn`,
      phone: (payload.phone || '').trim() || '0909888777',
      isActive: true,
      isLocked: false,
      mustChangePassword: true,
      linkedEmployeeCode: cleanEmpCode,
      createdAt: timestamp,
    };

    const nextAccounts = [...accounts, newAcc];
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(nextAccounts));

    this.appendAuditLog({
      action: 'STAFF_ACCOUNT_CREATED',
      targetEntity: `USER: ${newAcc.username} (${newAcc.role})`,
      details: `Tạo tài khoản nhân sự "${newAcc.username}" liên kết hồ sơ nhân viên [${cleanEmpCode}], gán vai trò [${newAcc.role}], mật khẩu khởi tạo mạnh và bật cờ mustChangePassword = true.`,
    });

    return {
      success: true,
      account: newAcc,
    };
  },

  assignAccountRoleByAdmin(payload: {
    accountId: string;
    newRole: InternalStaffRole;
  }): {
    success: boolean;
    error?: string;
    account?: DemoAccount;
  } {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === payload.accountId);
    if (idx === -1) {
      return {
        success: false,
        error: 'Không tìm thấy tài khoản cần gán lại vai trò.',
      };
    }

    const target = accounts[idx];
    if (target.role === 'CUSTOMER') {
      return {
        success: false,
        error: 'Không được gán vai trò nhân sự nội bộ trực tiếp cho tài khoản Khách hàng (CUSTOMER).',
      };
    }

    if (target.role === 'ADMIN' && payload.newRole !== 'ADMIN') {
      const activeAdmins = accounts.filter(
        (a) => a.role === 'ADMIN' && a.isLocked !== true && a.isActive !== false
      );
      if (activeAdmins.length <= 1) {
        return {
          success: false,
          error: `Chặn hạ quyền Admin cuối cùng: Tài khoản "${target.username}" là ADMIN đang hoạt động cuối cùng trong hệ thống!`,
        };
      }
    }

    const roleMeta: Record<InternalStaffRole, { label: string; dept: string }> = {
      SALES_STAFF: { label: 'Nhân viên Bán hàng / POS', dept: 'Bán hàng / POS' },
      WAREHOUSE_STAFF: { label: 'Nhân viên Kho hàng', dept: 'Kho hàng' },
      TECHNICIAN: { label: 'Kỹ thuật viên Bảo hành', dept: 'Bảo hành / Sửa chữa' },
      ACCOUNTANT: { label: 'Kế toán viên', dept: 'Kế toán' },
      MANAGER: { label: 'Cửa hàng trưởng (Manager)', dept: 'Quản lý Cửa hàng' },
      OWNER: { label: 'Chủ doanh nghiệp (Owner)', dept: 'Owner' },
      ADMIN: { label: 'Quản trị viên Hệ thống', dept: 'IT / Quản trị Hệ thống' },
    };

    const prevRole = target.role;
    const updatedAcc: DemoAccount = {
      ...target,
      role: payload.newRole,
      roleLabel: roleMeta[payload.newRole].label,
      department: roleMeta[payload.newRole].dept,
    };

    accounts[idx] = updatedAcc;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

    this.appendAuditLog({
      action: 'PERMISSION_MATRIX_UPDATED',
      targetEntity: `USER: ${updatedAcc.username}`,
      details: `Gán vai trò cho tài khoản "${updatedAcc.username}": từ [${prevRole}] sang [${payload.newRole}].`,
    });

    return {
      success: true,
      account: updatedAcc,
    };
  },

  // =========================================================================
  // UC61: PHÂN QUYỀN (MA TRẬN ROLE – PERMISSION, CẢNH BÁO CHU TRÌNH KẾ THỪA HOẶC CHƯA CÓ DUYỆT ĐỘC LẬP)
  // =========================================================================
  getRolePermissionMatrix(): RolePermissionMatrixState {
    this.init();
    const raw = localStorage.getItem(STORAGE_KEYS.ROLE_PERMISSION_MATRIX);
    if (!raw) return INITIAL_ROLE_PERMISSION_MATRIX;
    try {
      const parsed: RolePermissionMatrixState = JSON.parse(raw);
      if (!parsed || !parsed.permissionsByRole || !parsed.inheritsFrom) {
        return INITIAL_ROLE_PERMISSION_MATRIX;
      }
      return parsed;
    } catch {
      return INITIAL_ROLE_PERMISSION_MATRIX;
    }
  },

  analyzeRolePermissionMatrix(matrix: RolePermissionMatrixState): {
    hasInheritanceCycle: boolean;
    cycleWarnings: string[];
    sodWarnings: string[];
    effectivePermissions: Record<InternalStaffRole, PermissionCode[]>;
  } {
    const roles: InternalStaffRole[] = [
      'SALES_STAFF',
      'WAREHOUSE_STAFF',
      'TECHNICIAN',
      'ACCOUNTANT',
      'MANAGER',
      'OWNER',
      'ADMIN',
    ];

    const cycleWarnings: string[] = [];
    let hasInheritanceCycle = false;

    // 1. Kiểm tra chu trình kế thừa (Role Inheritance Cycle Detection)
    for (const startRole of roles) {
      const visited: InternalStaffRole[] = [startRole];
      let curr = matrix.inheritsFrom[startRole];
      while (curr) {
        if (visited.includes(curr)) {
          hasInheritanceCycle = true;
          const cycleStartIdx = visited.indexOf(curr);
          const cyclePath = [...visited.slice(cycleStartIdx), curr].join(' → ');
          const warningText = `Phát hiện chu trình kế thừa vai trò (Inheritance Cycle): [${cyclePath}]. Các vai trò không được kế thừa vòng tròn lẫn nhau!`;
          if (!cycleWarnings.includes(warningText)) {
            cycleWarnings.push(warningText);
          }
          break;
        }
        visited.push(curr);
        curr = matrix.inheritsFrom[curr];
      }
    }

    // 2. Tính tập quyền hiệu lực (trực tiếp + kế thừa an toàn) của từng vai trò
    const effectivePermissions: Record<InternalStaffRole, PermissionCode[]> = {
      SALES_STAFF: [],
      WAREHOUSE_STAFF: [],
      TECHNICIAN: [],
      ACCOUNTANT: [],
      MANAGER: [],
      OWNER: [],
      ADMIN: [],
    };

    for (const r of roles) {
      const permSet = new Set<PermissionCode>(matrix.permissionsByRole[r] || []);
      const seenRoles = new Set<InternalStaffRole>([r]);
      let parent = matrix.inheritsFrom[r];
      while (parent && !seenRoles.has(parent)) {
        seenRoles.add(parent);
        (matrix.permissionsByRole[parent] || []).forEach((p) => permSet.add(p));
        parent = matrix.inheritsFrom[parent];
      }
      effectivePermissions[r] = Array.from(permSet);
    }

    // 3. Kiểm tra nguyên tắc Duyệt độc lập (Independent Approval / Segregation of Duties - SoD)
    const sodWarnings: string[] = [];

    // 3a. Kiểm tra nếu một vai trò vừa có quyền Lập đề xuất vừa có quyền Phê duyệt tương ứng (tự lập tự duyệt)
    for (const r of roles) {
      const perms = effectivePermissions[r];
      if (perms.includes('PO_CREATE') && (perms.includes('PO_APPROVE_NORMAL') || perms.includes('PO_APPROVE_LARGE'))) {
        sodWarnings.push(
          `Vi phạm Duyệt độc lập (Đơn nhập PO): Vai trò [${r}] vừa có quyền Lập đơn nhập (PO_CREATE) vừa có quyền Duyệt đơn nhập (PO_APPROVE), gây rủi ro tự lập tự duyệt!`
        );
      }
      if (
        (r === 'SALES_STAFF' || r === 'WAREHOUSE_STAFF' || r === 'TECHNICIAN') &&
        perms.includes('RETURN_INTAKE') &&
        perms.includes('RETURN_APPROVE')
      ) {
        sodWarnings.push(
          `Vi phạm Duyệt độc lập (Đổi trả): Nhân sự thực thi [${r}] vừa có quyền Tiếp nhận đổi trả (RETURN_INTAKE) vừa có quyền Phê duyệt đổi trả (RETURN_APPROVE)!`
        );
      }
      if (
        (r === 'SALES_STAFF' || r === 'WAREHOUSE_STAFF' || r === 'TECHNICIAN') &&
        perms.includes('POS_CREATE_ORDER') &&
        perms.includes('ORDER_APPROVE_DISCOUNT')
      ) {
        sodWarnings.push(
          `Vi phạm Duyệt độc lập (Giảm giá vượt mức): Nhân sự [${r}] vừa lập đơn bán hàng (POS_CREATE_ORDER) vừa được quyền tự duyệt giảm giá vượt mức (ORDER_APPROVE_DISCOUNT)!`
        );
      }
    }

    // 3b. Kiểm tra nếu một nghiệp vụ cần phê duyệt nhưng chưa có bất kỳ vai trò nào nắm quyền duyệt độc lập
    const approvalChecks: {
      createPerm: PermissionCode;
      approvePerm: PermissionCode;
      label: string;
    }[] = [
      {
        createPerm: 'PO_CREATE',
        approvePerm: 'PO_APPROVE_NORMAL',
        label: 'Duyệt đơn đặt hàng nhập thông thường (PO_APPROVE_NORMAL)',
      },
      {
        createPerm: 'PO_CREATE',
        approvePerm: 'PO_APPROVE_LARGE',
        label: 'Duyệt đơn đặt hàng nhập giá trị lớn > 50tr (PO_APPROVE_LARGE)',
      },
      {
        createPerm: 'RETURN_INTAKE',
        approvePerm: 'RETURN_APPROVE',
        label: 'Duyệt phiếu đổi trả (RETURN_APPROVE)',
      },
      {
        createPerm: 'POS_CREATE_ORDER',
        approvePerm: 'ORDER_APPROVE_DISCOUNT',
        label: 'Duyệt giảm giá vượt mức (ORDER_APPROVE_DISCOUNT)',
      },
    ];

    for (const chk of approvalChecks) {
      const independentApprovers = roles.filter((r) => {
        const perms = effectivePermissions[r];
        return perms.includes(chk.approvePerm) && !perms.includes(chk.createPerm);
      });
      const anyApprovers = roles.filter((r) => effectivePermissions[r].includes(chk.approvePerm));

      if (anyApprovers.length === 0) {
        sodWarnings.push(
          `Chưa có vai trò duyệt độc lập: Quyền [${chk.label}] hiện đang bị TẮT ở tất cả các vai trò, khiến quy trình bị tắc nghẽn không có người phê duyệt!`
        );
      } else if (independentApprovers.length === 0) {
        sodWarnings.push(
          `Thiếu người duyệt độc lập cho [${chk.label}]: Tất cả vai trò giữ quyền duyệt (${anyApprovers.join(
            ', '
          )}) đều đang giữ luôn quyền lập [${chk.createPerm}]!`
        );
      }
    }

    return {
      hasInheritanceCycle,
      cycleWarnings,
      sodWarnings,
      effectivePermissions,
    };
  },

  saveRolePermissionMatrixByAdmin(matrix: RolePermissionMatrixState): {
    success: boolean;
    matrix: RolePermissionMatrixState;
    analysis: {
      hasInheritanceCycle: boolean;
      cycleWarnings: string[];
      sodWarnings: string[];
    };
  } {
    const now = new Date();
    const timestamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    const currentUser = this.getCurrentUser();
    const adminLabel = currentUser
      ? `${currentUser.username} (${currentUser.role})`
      : 'demo_admin (ADMIN)';

    const updatedMatrix: RolePermissionMatrixState = {
      ...matrix,
      updatedAt: timestamp,
      updatedBy: adminLabel,
    };

    localStorage.setItem(STORAGE_KEYS.ROLE_PERMISSION_MATRIX, JSON.stringify(updatedMatrix));
    const analysis = this.analyzeRolePermissionMatrix(updatedMatrix);

    this.appendAuditLog({
      action: 'PERMISSION_MATRIX_UPDATED',
      targetEntity: 'RBAC_MATRIX_V1',
      details: `Cập nhật Ma trận Role–Permission (Cảnh báo chu trình: ${analysis.cycleWarnings.length}, Cảnh báo duyệt độc lập: ${analysis.sodWarnings.length}).`,
    });

    return {
      success: true,
      matrix: updatedMatrix,
      analysis: {
        hasInheritanceCycle: analysis.hasInheritanceCycle,
        cycleWarnings: analysis.cycleWarnings,
        sodWarnings: analysis.sodWarnings,
      },
    };
  },

  // =========================================================================
  // UC62: KHÓA / MỞ KHÓA TÀI KHOẢN (CHẶN TỰ KHÓA HOẶC KHÓA ADMIN CUỐI CÙNG)
  // =========================================================================
  toggleAccountLockByAdmin(accountId: string): {
    success: boolean;
    error?: string;
    account?: DemoAccount;
  } {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === accountId);
    if (idx === -1) {
      return {
        success: false,
        error: 'Không tìm thấy tài khoản cần khóa / mở khóa.',
      };
    }

    const target = accounts[idx];
    const currentlyLocked = target.isLocked === true || target.isActive === false;
    const willLock = !currentlyLocked;

    const currentUser = this.getCurrentUser();
    const activeAdminUsername =
      currentUser && currentUser.role === 'ADMIN' ? currentUser.username : 'demo_admin';

    // Nếu thao tác là KHÓA (willLock === true), kiểm tra 2 quy tắc bảo vệ hệ thống UC62:
    if (willLock) {
      // 1. Chặn tự khóa tài khoản đang đăng nhập
      if (
        (currentUser && target.username.toLowerCase() === currentUser.username.toLowerCase()) ||
        target.username.toLowerCase() === activeAdminUsername.toLowerCase()
      ) {
        return {
          success: false,
          error: `CHẶN TỰ KHÓA: Bạn đang đăng nhập bằng tài khoản "${target.username}". Hệ thống không cho phép quản trị viên tự khóa tài khoản của chính mình!`,
        };
      }

      // 2. Chặn khóa Admin hoạt động cuối cùng
      if (target.role === 'ADMIN') {
        const activeAdmins = accounts.filter(
          (a) => a.role === 'ADMIN' && a.isLocked !== true && a.isActive !== false
        );
        if (activeAdmins.length <= 1) {
          return {
            success: false,
            error: `CHẶN KHÓA ADMIN CUỐI CÙNG: Tài khoản "${target.username}" là ADMIN đang hoạt động cuối cùng trong hệ thống. Bắt buộc phải duy trì ít nhất 1 tài khoản ADMIN hoạt động!`,
          };
        }
      }
    }

    const updatedAcc: DemoAccount = {
      ...target,
      isLocked: willLock,
      isActive: !willLock,
    };

    accounts[idx] = updatedAcc;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

    this.appendAuditLog({
      action: willLock ? 'ACCOUNT_LOCKED' : 'ACCOUNT_UNLOCKED',
      targetEntity: `USER: ${updatedAcc.username} (${updatedAcc.role})`,
      details: willLock
        ? `Khóa tài khoản "${updatedAcc.username}" (Trạng thái chuyển sang LOCKED).`
        : `Mở khóa tài khoản "${updatedAcc.username}" (Trạng thái chuyển sang ACTIVE).`,
    });

    return {
      success: true,
      account: updatedAcc,
    };
  },

  // =========================================================================
  // UC63: ĐẶT LẠI MẬT KHẨU TÀI KHOẢN (RESET MẬT KHẨU TẠM MẠNH & BẬT CỜ BẮT BUỘC ĐỔI MẬT KHẨU)
  // =========================================================================
  resetAccountTempPasswordByAdmin(payload: {
    accountId: string;
    tempPassword: string;
  }): {
    success: boolean;
    error?: string;
    account?: DemoAccount;
  } {
    const accounts = this.getAccounts();
    const idx = accounts.findIndex((a) => a.id === payload.accountId);
    if (idx === -1) {
      return {
        success: false,
        error: 'Không tìm thấy tài khoản cần đặt lại mật khẩu tạm.',
      };
    }

    const pwdCheck = this.validatePassword(payload.tempPassword || '');
    if (!pwdCheck.isValid) {
      return {
        success: false,
        error:
          'Mật khẩu tạm mới chưa đạt chuẩn bảo mật: Phải từ 8–64 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt (VD: Reset@2026!).',
      };
    }

    const updatedAcc: DemoAccount = {
      ...accounts[idx],
      password: payload.tempPassword,
      mustChangePassword: true,
    };

    accounts[idx] = updatedAcc;
    localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));

    this.appendAuditLog({
      action: 'PASSWORD_RESET_BY_ADMIN',
      targetEntity: `USER: ${updatedAcc.username} (${updatedAcc.role})`,
      details: `Quản trị viên đặt lại mật khẩu tạm mới cho tài khoản "${updatedAcc.username}" và bật cờ bắt buộc đổi mật khẩu (mustChangePassword = true).`,
    });

    return {
      success: true,
      account: updatedAcc,
    };
  },
};

