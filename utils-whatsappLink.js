// Arma un link de WhatsApp con el mensaje ya escrito, para que el participante
// confirme su numero o comparta su participacion con un solo clic.
function whatsappLink(phone, message) {
  const cleanPhone = phone.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

module.exports = whatsappLink;
