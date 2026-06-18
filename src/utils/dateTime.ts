export const formatDate = (iso: string): string => {
  const datePart = iso.split("T")[0];
  const [y, m, day] = datePart.split("-");
  return `${day}/${m}/${y}`;
};

export const formatTime = (iso: string): string => {
  if (!iso) return "";
  const timePart = iso.includes("T") ? iso.split("T")[1] : iso;
  return timePart.substring(0, 5);
};

export const isoToDateInput = (iso: string): string => iso.split("T")[0];
