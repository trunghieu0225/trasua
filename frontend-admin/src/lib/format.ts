export function formatVnd(amount: number): string {
  return `${Math.round(amount || 0).toLocaleString('vi-VN')} ₫`;
}

export function formatDateTime(iso?: string): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('vi-VN');
  } catch {
    return iso;
  }
}

export const ORDER_STATUS_MAP: Record<string, { label: string; badge: string }> = {
  pending: { label: 'Chờ xác nhận', badge: 'bg-amber-100 text-amber-800' },
  confirmed: { label: 'Đã xác nhận', badge: 'bg-sky-100 text-sky-800' },
  preparing: { label: 'Đang pha chế', badge: 'bg-indigo-100 text-indigo-800' },
  shipping: { label: 'Đang giao', badge: 'bg-purple-100 text-purple-800' },
  completed: { label: 'Hoàn thành', badge: 'bg-emerald-100 text-emerald-800' },
  cancelled: { label: 'Đã hủy', badge: 'bg-rose-100 text-rose-800' },
};

export function exportToCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };
  const csvLines = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))];
  const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
