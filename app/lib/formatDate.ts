// formatDate.ts
// Hàm tiện ích dùng chung để format ngày tháng
export function formatDate(date: Date): string {
  return date.toLocaleDateString('vi-VN');
}
