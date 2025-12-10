function changeText() {
    // Thay đổi nội dung thẻ h1
    document.getElementById("title").innerHTML = "Nội dung đã thay đổi!";

    // Lấy tất cả p có class description
    let elements = document.getElementsByClassName("description");

    // Thêm style highlight vào từng p
    for(let i = 0; i < elements.length; i++) {
        elements[i].classList.add("highlight");
    }
}
