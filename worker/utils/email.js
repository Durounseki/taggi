const formatCurrency = (amount) => {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);
};

const groupItems = (tags) => {
  const map = new Map();
  tags.forEach((tag) => {
    const count = map.get(tag.productName) || 0;
    map.set(tag.productName, count + 1);
  });
  return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
};

export const sendOrderConfirmation = async (
  order,
  allocatedTags,
  resendApiKey,
  senderEmail,
  replyTo
) => {
  const { id, total, paymentMethod, guestEmail } = order;
  const shortId = id.slice(-6).toUpperCase();
  const formattedTotal = formatCurrency(total);

  const isTransfer = paymentMethod === "TRANSFER";
  const isCodi = paymentMethod === "CODI";
  const isPending = isTransfer || isCodi;
  console.log("alocated tags", allocatedTags);
  const activeTags = allocatedTags.filter((t) => t.status === "UNCLAIMED");
  const preorderTags = allocatedTags.filter((t) => t.status === "PREORDER");
  console.log("active tags", activeTags);
  console.log("preorderTags", preorderTags);

  const activeItems = groupItems(activeTags);
  const preorderItems = groupItems(preorderTags);

  const subject = isPending
    ? `Confirmación de Pedido #${shortId} - Pendiente de Pago`
    : `¡Tu pedido Taggi #${shortId} está confirmado!`;

  const addressHtml = `
  <div style="margin-bottom: 24px; padding: 12px; background-color: #f9fafb; border-radius: 6px;">
    <h3 style="margin-top:0; font-size:14px; text-transform: uppercase; color: #6b7280;">Dirección de Envío</h3>
    <p style="margin: 0;"><strong>${order.shippingName}</strong></p>
    <p style="margin: 0;">${order.shippingAddress}</p>
    <p style="margin: 0;">${order.shippingCity}, ${order.shippingState} ${order.shippingZip}</p>
    <p style="margin: 0;">Tel: ${order.shippingPhone}</p>
  </div>
`;

  let paymentInstructions = "";

  if (!isPending) {
    paymentInstructions = `
      <div style="background-color: #d1fae5; border: 1px solid #10b981; color: #065f46; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 8px 0;">✅ Pago Recibido</h3>
        <p style="margin: 0;">Hemos recibido tu pago correctamente. Estamos preparando tus placas y te notificaremos cuando sean enviadas.</p>
      </div>
    `;
  } else {
    paymentInstructions += `
      <div style="background-color: #fef3c7; border: 1px solid #f59e0b; color: #92400e; padding: 16px; border-radius: 8px; margin-bottom: 24px;">
        <h3 style="margin: 0 0 8px 0;">⏳ Pago Pendiente</h3>
        <p style="margin: 0;">Tu pedido ha sido reservado por <strong>24 horas</strong>.</p>
        <p style="margin: 8px 0;">Por favor realiza el pago de <strong>${formattedTotal}</strong> para completar tu compra.</p>
        <hr style="border: 0; border-top: 1px solid #f59e0b; margin: 16px 0;" />
    `;
    if (isTransfer) {
      paymentInstructions += `
        <p style="margin: 0 0 4px 0;"><strong>Banco:</strong> BBVA</p>
        <p style="margin: 0 0 4px 0;"><strong>Beneficiario:</strong> Taggi Pet ID</p>
        <p style="margin: 0 0 4px 0;"><strong>CLABE:</strong> 012 345 67890123456 7</p>
        <p style="margin: 0 0 4px 0;"><strong>Referencia/Concepto:</strong> ${shortId}</p>
      `;
    } else if (isCodi) {
      paymentInstructions += `
        <p style="margin: 0 0 8px 0;"><strong>Instrucciones CoDi:</strong></p>
        <ol style="margin: 0; padding-left: 20px;">
          <li>Abre la app de tu banco.</li>
          <li>Ve a la sección <strong>CoDi / Cobros Digitales</strong>.</li>
          <li>Selecciona <strong>Pagar</strong> y escanea el código QR que se mostró al finalizar tu compra.</li>
          <li>Confirma el monto de <strong>${formattedTotal}</strong>.</li>
        </ol>
        <p style="font-size: 0.9em; margin-top: 12px;"><em>¿No guardaste el código QR? Responde a este correo y te lo enviaremos nuevamente.</em></p>
      `;
    }
    paymentInstructions += `
        <hr style="border: 0; border-top: 1px solid #f59e0b; margin: 16px 0;" />
        <p style="margin: 0; font-weight: bold;">IMPORTANTE:</p>
        <p style="margin: 4px 0 0 0;">Envía tu comprobante de pago o captura de pantalla a <a href="mailto:pagos@taggi.mx" style="color: #92400e;">pagos@taggi.mx</a> indicando tu número de orden <strong>#${shortId}</strong>.</p>
      </div>
    `;
  }

  let itemsHtml = "";

  if (activeItems.length > 0) {
    itemsHtml += `<h3 style="margin-bottom:10px; border-bottom: 1px solid #eee; padding-bottom:5px;">📦 Envío Inmediato</h3>`;
    itemsHtml += `<ul style="list-style: none; padding: 0; margin: 0 0 20px 0;">`;
    itemsHtml += activeItems
      .map(
        (item) => `
      <li style="padding: 8px 0; border-bottom: 1px solid #f3f4f6;">
        <span style="font-weight: bold;">${item.count}x</span> ${item.name}
      </li>
    `
      )
      .join("");
    itemsHtml += `</ul>`;
  }

  if (preorderItems.length > 0) {
    itemsHtml += `<h3 style="margin-bottom:10px; border-bottom: 1px solid #eee; padding-bottom:5px; color: #c2410c;">📅 Sobre Pedido (Pre-orden)</h3>`;
    itemsHtml += `<div style="background-color: #fff7ed; padding: 10px; border-radius: 6px; border: 1px solid #fdba74;">`;
    itemsHtml += `<p style="margin-top:0; font-size: 0.9em; color: #9a3412;">Estos artículos están en producción y se enviarán en cuanto estén disponibles.</p>`;
    itemsHtml += `<ul style="list-style: none; padding: 0; margin: 0;">`;
    itemsHtml += preorderItems
      .map(
        (item) => `
      <li style="padding: 8px 0; border-bottom: 1px dashed #fdba74;">
        <span style="font-weight: bold;">${item.count}x</span> ${item.name}
      </li>
    `
      )
      .join("");
    itemsHtml += `</ul></div>`;
  }

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.5; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .footer { font-size: 12px; color: #666; text-align: center; margin-top: 40px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #2563eb; margin: 0;">Taggi</h1>
        </div>

        <p>Hola,</p>
        <p>Gracias por tu compra. Aquí están los detalles de tu orden <strong>#${shortId}</strong>.</p>

        ${paymentInstructions}

        ${addressHtml}

        <h3>Resumen del Pedido</h3>
        <ul style="list-style: none; padding: 0; margin: 0;">
          ${itemsHtml}
        </ul>
        
        <div style="margin-top: 24px; text-align: right;">
          <p style="font-size: 1.25em; font-weight: bold;">Total: ${formattedTotal}</p>
        </div>

        <div class="footer">
          <p>¿Tienes dudas? Responde a este correo.</p>
          <p>&copy; ${new Date().getFullYear()} Taggi Pet ID. Todos los derechos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  console.log(itemsHtml);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: senderEmail,
        to: guestEmail,
        reply_to: replyTo,
        subject: subject,
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Resend API Error:", errorData);
    } else {
      console.log(`Email sent successfully to ${guestEmail}`);
    }
  } catch (error) {
    console.error("Network Error sending email:", error);
  }
};
