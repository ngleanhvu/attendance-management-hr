export const formatCurrency = (value?: number | string) => {
  if (value == null || value === "") return "-";
  const num = Number(value);
  if (isNaN(num)) return "-";

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatNumber = (value?: number | string) => {
  if (value == null || value === "") return "-";
  const num = Number(value);
  if (isNaN(num)) return "-";

  return new Intl.NumberFormat("vi-VN").format(num);
};

export const formatDate = (value?: string) => {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("vi-VN");
};
