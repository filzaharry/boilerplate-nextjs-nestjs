export interface Entry {
  id: number;
  uuid: string;
  userId?: number;
  storeId?: number;
  flowDataId?: number;
  mediaId?: number;
  validateById?: number;
  invalidReasonId?: number;
  approvedById?: number;
  couponId: string;
  coupon: string;
  sender: string;
  id_number: string;
  id_number_admin: string;
  ktp_name_admin: string;
  name: string;
  tglLahir: string;
  hp: string;
  city: string;
  invalid_reason_admin: string;
  invalidReasonAdminId?: number;
  message: string;
  purchase_no: string;
  approve_reason: string;
  purchase_no_admin: string;
  purchase_amount: number;
  purchase_amount_admin: number;
  is_valid: number;
  is_valid_admin?: number;
  is_approved: number; // 1 -> approved, 2 -> rejected
  approvedById_admin: number;
  is_approved_admin: number;
  totalCoupon: number;
  totalPoint: number;
  totalUpload: number;
  totalReminder: number;
  status: number; // 0 -> inactive, 1 -> active
  purchase_date?: string;
  purchase_date_admin?: string;
  validation_date_store?: string;
  validation_date_admin?: string;
  approved_date?: string;
  rcvd_time?: string;
  is_deleted: number;
  deleted_at?: string;
  createdById?: number;
  updatedById?: number;
  deletedById?: number;
  created_at: string;
  updated_at: string;
  submission_step: string;
  retryCount: number;
  fullname: string;
  birthdate?: string;
  gender: string;
  address?: string;
  age?: number;
  regency?: string;
  province_ktp?: string;
  regency_ktp?: string;
  district_ktp?: string;
  identity?: string;
  email?: string;
}

export interface EntryQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  is_approved?: string;
  start_date?: string;
  end_date?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    last_page: number;
    limit: number;
  };
}
