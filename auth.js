import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { auth } from "./firebaseConfig.js";

const registerForm = document.querySelector("#register-form .auth-form");
const loginForm = document.querySelector("#login-form .auth-form");
const googleBtn = document.getElementById("btn-google-login");

const redirect = () => {
  window.location.href = "index.html";
};

const handleRegister = async (e) => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const password = e.target.password.value.trim();
  const confirmPassword = e.target["confirm-password"].value.trim();
  if (name.length <= 1) {
    console.log("Tên không hợp lệ");
    return;
  }
  if (!/^0\d{9}$/.test(phone)) {
    console.log("Nhập sai số điện thoại ");
    return;
  }
  if (password !== confirmPassword) {
    console.log("Mật khẩu không khớp, vui lòng thử lại");
    return;
  }
  if (password.length < 6) {
    console.log("Mật khẩu phải dài tối thiểu 6 ký tự");
    return;
  }
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const user = userCredential.user;

    await updateProfile(user, {
      displayName: name,
    });

    alert("Đăng ký thành công");

    redirect();
  } catch (error) {
    alert(error.message);
  }
};

const handleLogin = async (e) => {
  e.preventDefault();

  const email = e.target.email.value.trim();
  const password = e.target.password.value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);

    alert("Đăng nhập thành công");

    redirect();
  } catch (error) {
    alert(error.message);
  }
};

const handleGoogleLogin = async () => {
  const provider = new GoogleAuthProvider();

  try {
    await signInWithPopup(auth, provider);

    redirect();
  } catch (error) {
    alert(error.message);
  }
};

if (registerForm) {
  registerForm.addEventListener("submit", handleRegister);
}

if (loginForm) {
  loginForm.addEventListener("submit", handleLogin);
}

if (googleBtn) {
  googleBtn.addEventListener("click", handleGoogleLogin);
}
