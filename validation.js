const pwdInput = document.getElementById("passwordInput");
const messageBox = document.getElementById("pwdMessage");

pwdInput.onfocus = function () {
  messageBox.style.visibility = "visible";
};

pwdInput.onblur = function () {
  messageBox.style.visibility = "hidden";
};

function formv() {
  const user = document.forms["form1"]["username"].value.trim();
  const pass = document.forms["form1"]["password"].value;

  const userError = document.getElementById("userError");
  const passError = document.getElementById("passError");
  const successMsg = document.getElementById("successMsg");

  userError.innerHTML = "";
  passError.innerHTML = "";
  successMsg.innerHTML = "";

  if (user === "") {
    userError.innerHTML = "Please enter username";
    return false;
  }

  const hasMinLength = pass.length >= 8;
  const hasUpper = /[A-Z]/.test(pass);
  const hasLower = /[a-z]/.test(pass);
  const hasNumber = /[0-9]/.test(pass);
  const hasSpecial = /[!@#$%^&*]/.test(pass);

  if (!hasMinLength || !hasUpper || !hasLower || !hasNumber || !hasSpecial) {
    passError.innerHTML = "Password does not meet all requirements";
    return false;
  }

  successMsg.innerHTML = "Account validated successfully";
  setTimeout(() => {
        window.location.href = "Flowers/flowers.html";
    }, 800);
  return false;
}