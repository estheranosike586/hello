const mobilemenu = document.getElementById('menu-top');

const navlink = document.querySelector('.nav-links');

mobilemenu.addEventListener('click', ()=>{
    navlink.classList.toggle('active');
});