// Lấy form
const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Ngăn form submit mặc định

    // Lấy giá trị input
    const hoten = document.getElementById("hoten").value.trim();
    const sdt = document.getElementById("sdt").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();
    const diachi = document.getElementById("chondiachi").value.trim();

    // Kiểm tra dữ liệu
    if (!hoten || !sdt || !email || !password || !confirmPassword || !diachi) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (password !== confirmPassword) {
        alert("Mật khẩu và xác nhận mật khẩu không trùng khớp!");
        return;
    }

    // Nếu tất cả hợp lệ
    alert("Đăng ký thành công!");
    form.reset(); // Xóa dữ liệu sau khi đăng ký
});
