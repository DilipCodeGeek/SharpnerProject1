// Write your code below:
function handleFormSubmit(event) {
    event.preventDefault();

    const username = event.target.username.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;

    const userObject = {
        username: username,
        email: email,
        phone: phone
    };

    localStorage.setItem(email, JSON.stringify(userObject));

    getUsersFromLocalStorage();
}

function getUsersFromLocalStorage() {
    const userList = document.querySelector('ul');
    userList.innerHTML = '';

    for (let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);
        const user = JSON.parse(localStorage.getItem(key));

        const listItem = document.createElement('li');
        const userInfo = document.createTextNode(
            `${user.username}${user.email}${user.phone}`
        );

        listItem.appendChild(userInfo);
        userList.appendChild(listItem);

    }
}




module.exports = handleFormSubmit;