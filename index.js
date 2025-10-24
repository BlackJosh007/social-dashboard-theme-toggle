const toggleBtn = document.getElementById('toggle');
const circle = document.querySelector('.circle');
toggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('DarkTheme');
    circle.classList.toggle('active');
})