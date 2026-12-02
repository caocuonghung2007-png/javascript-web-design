function upDate(previewPic) {
    console.log("Triggered upDate for:", previewPic.alt);
    const displayBox = document.getElementById("image");
    displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
    displayBox.innerHTML = previewPic.alt;
}

function unDo() {
    console.log("Triggered unDo");
    const displayBox = document.getElementById("image");
    displayBox.style.backgroundImage = "url('')";
    displayBox.innerHTML = "Hover over or focus on an image below to display here.";
}

function addTabFocus() {
    console.log("Page loaded: adding tabindex attributes to all preview images.");
    const images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}