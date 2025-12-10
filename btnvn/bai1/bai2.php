<?php
$message = "";
$color = "";

if (isset($_POST["submit"])) {
    $username = trim($_POST["username"]);
    $password = trim($_POST["password"]);

    if ($username === "" || $password === "") {
        $message = "Vui lòng nhập đầy đủ username và password!";
        $color = "red";
    } else {
        $message = "Validate thành công!";
        $color = "green";
    }
}
?>

<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>Đăng nhập</title>
    <style>
        .msg {
            margin-top: 10px;
            font-weight: bold;
        }
    </style>
</head>
<body>

<h2>Đăng nhập</h2>

<form method="POST" action="">
    <label>Username:</label><br>
    <input type="text" name="username"><br><br>

    <label>Password:</label><br>
    <input type="password" name="password"><br><br>

    <button type="submit" name="submit">Đăng nhập</button>
</form>

<?php if ($message != ""): ?>
    <div class="msg" style="color: <?= $color ?>;">
        <?= $message ?>
    </div>
<?php endif; ?>

</body>
</html>
