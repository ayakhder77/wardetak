const bouquetSelect = document.getElementById("bouquetSelect");
const quantityInput = document.getElementById("quantity");
const orderForm = document.getElementById("orderForm");
const confirmBox = document.getElementById("confirmBox");

const previewImg = document.getElementById("previewImg");
const previewName = document.getElementById("previewName");
const previewUnitPrice = document.getElementById("previewUnitPrice");

const summaryQty = document.getElementById("summaryQty");
const subtotalText = document.getElementById("subtotalText");
const deliveryText = document.getElementById("deliveryText");
const totalText = document.getElementById("totalText");

const DELIVERY_FEE = 40;

function updateSummary() {
  const selectedOption = bouquetSelect.options[bouquetSelect.selectedIndex];
  const unitPrice = Number(selectedOption.value);
  const fullLabel = selectedOption.textContent.split(" (")[0];
  const imgSrc = selectedOption.getAttribute("data-img");

  let qty = Number(quantityInput.value);
  if (!qty || qty < 1) {
    qty = 1;
    quantityInput.value = 1;
  }

  const subtotal = unitPrice * qty;
  const total = subtotal + DELIVERY_FEE;

  previewName.textContent = fullLabel;
  previewUnitPrice.textContent = `${unitPrice} EGP للبوكيه`;
  if (imgSrc) {
    previewImg.src = imgSrc;
  }

  summaryQty.textContent = qty;
  subtotalText.textContent = `${subtotal} EGP`;
  deliveryText.textContent = `${DELIVERY_FEE} EGP`;
  totalText.textContent = `${total} EGP`;
}

bouquetSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const giftNote = document.getElementById("giftNote").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;

  const selectedOption = bouquetSelect.options[bouquetSelect.selectedIndex];
  const bouquetName = selectedOption.textContent.split(" (")[0];
  const qty = Number(quantityInput.value) || 1;
  const total = Number(selectedOption.value) * qty + DELIVERY_FEE;

  if (!customerName || !phone || !address) {
    confirmBox.style.display = "block";
    confirmBox.style.backgroundColor = "#fff3f3";
    confirmBox.style.borderColor = "#f1b5b5";
    confirmBox.style.color = "#8a1c1c";
    confirmBox.innerHTML = "من فضلك كمّلي الاسم ورقم الهاتف والعنوان الأول.";
    return;
  }

  const orderNumber = "WRD-" + Math.floor(1000 + Math.random() * 9000);

  confirmBox.style.display = "block";
  confirmBox.style.backgroundColor = "#f4fbf6";
  confirmBox.style.borderColor = "#b7e1c4";
  confirmBox.style.color = "#1f5c34";
  confirmBox.innerHTML = `
    <strong>تم تأكيد طلبك بنجاح!</strong><br />
    رقم الطلب: <strong>${orderNumber}</strong><br />
    العميلة: ${customerName} — البوكيه: ${bouquetName} (الكمية: ${qty})<br />
    طريقة الدفع: ${paymentMethod} — الإجمالي: <strong>${total} EGP</strong>
    ${giftNote ? `<br />رسالة الكارت: "${giftNote}"` : ""}
  `;
});

updateSummary();