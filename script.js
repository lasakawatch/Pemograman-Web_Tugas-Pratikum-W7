document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    const nim = document.querySelector('input[name="nim"]').value;
    const nimError = document.getElementById('nimError');
    if (!nim) {
        nimError.style.display = 'block';
        isValid = false;
    } else {
        nimError.style.display = 'none';
    }

    const nama = document.querySelector('input[name="nama"]').value;
    const namaError = document.getElementById('namaError');
    if (!nama) {
        namaError.style.display = 'block';
        isValid = false;
    } else {
        namaError.style.display = 'none';
    }

    if (isValid) {
        alert('Form berhasil disubmit!');
    }
});

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('darkMode', isDark);
});
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-theme');
}
const hobiCheckboxes = document.querySelectorAll('input[name="hobi"]');
hobiCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const checkedHobbies = document.querySelectorAll('input[name="hobi"]:checked');
        if (checkedHobbies.length > 2) {
            this.checked = false;
            alert('Anda hanya dapat memilih 2 hobi!');
        }
    });
});