//logo modal
const navLog = document.getElementById('navLogo');
const logoModal = document.getElementById('logoModal');
const closeLogoModal = document.getElementById('closeLogoModal');
navLogo.addEventListener('click', () => {
    logoModal.classList.add('active');
});
// close button X in the modal
closeLogoModal.addEventListener('click', () => {
    logoModal.classList.remove('active');
});
// close when clicking outside the box
logoModal.addEventListener('click', (e) => {
    if (e.target === logoModal) {
        logoModal.classList.remove('active');
    }
})