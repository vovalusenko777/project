function toggleNav() {
    var wrapper = document.getElementById("wrapper");
    var header  = document.getElementById("header");
    var main  = document.getElementById("main");
    
    if (header.style.display === "block") {
        header.style.display = "none";
        main.classList.remove('main-active');
    } else {
        header.style.display = "block";
        main.classList.add('main-active');
    }
}
