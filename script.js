function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value.trim();

  if (!email) {
    alert("দয়া করে ইমেইল বা ফোন নম্বর লিখো।");
    return false;
  }
  if (!pass) {
    alert("পাসওয়ার্ড লিখো।");
    return false;
  }

  // এখানে তোমার চাওয়া লেখা দেখাবে
  alert("‎The link to activate your account has expired.");
  return false;
}