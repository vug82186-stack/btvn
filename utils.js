// Viết các hàm tiện ích dùng chung cho dự án
export const redirect = (target = "index", delay = 1000) => {
  setTimeout(() => {
    window.location.href = `${target}.html`;
  }, delay);
};

export const logger = (msg, status = "info") => {
  if (status == "success") return `[PASS] ${msg}`;
  if (status == "fail") return `[FAIL] ${msg}`;
  return `[INFO] ${msg}`;
};
