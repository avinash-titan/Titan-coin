function registerUser() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name && email) {
        alert(`Thank you, ${name}! You have successfully registered for Titan-Coin updates.`);
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
    } else {
        alert('Please fill in all fields.');
    }
}
