function upDate(previewPic) {
    // Bước 3a & 3b: Kiểm tra sự kiện và in thông tin alt, src của ảnh ra Console
    console.log("Sự kiện di chuột vào ảnh đã kích hoạt!");
    console.log("Alt:", previewPic.alt);
    console.log("Src:", previewPic.src);

    // Lấy phần tử div có id="image"
    let displayDiv = document.getElementById("image");

    // Bước 3c: Thay đổi văn bản thành thuộc tính alt của ảnh đang trỏ chuột
    displayDiv.innerHTML = previewPic.alt;

    // Bước 3e: Thay đổi ảnh nền thành đường dẫn src của ảnh đang trỏ chuột
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    // Lấy phần tử div có id="image"
    let displayDiv = document.getElementById("image");

    // Bước 4a: Đưa background-image về giá trị rỗng ban đầu
    displayDiv.style.backgroundImage = "url('')";

    // Bước 4b: Khôi phục đoạn văn bản mặc định ban đầu
    displayDiv.innerHTML = "Hover over an image below to display here.";
}