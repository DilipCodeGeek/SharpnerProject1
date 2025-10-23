// Write your code below 
function handleFormSubmit(event) {
    event.preventDefault();

    const userName = event.target.username.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;

    localStorage.setItem('username', userName);
    localStorage.setItem('email', email);
    localStorage.setItem('phone', phone);
}

module.exports = handleFormSubmit;