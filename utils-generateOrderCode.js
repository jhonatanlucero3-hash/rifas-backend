function generateOrderCode() {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `RF-${random}`;
}

module.exports = generateOrderCode;
