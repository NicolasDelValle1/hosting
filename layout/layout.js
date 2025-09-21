function toggleMenu() {
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".overlay");
    const content = document.querySelector(".content");

    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
    content.classList.toggle("sidebar-active");
}