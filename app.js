const loginForm = document.querySelector("#login-form");
const loginInput = document.querySelector("#login-form input");
const greeting = document.querySelector("#greeting");
const HIDDEN_CLASSNAME = "hidden"
const USERNAME_KEY = "username"

function onLoginBtnSubmit(event) {
    event.preventDefault();
    loginForm.classList.add(HIDDEN_CLASSNAME)
    const username = loginInput.value;
    localStorage.setItem(USERNAME_KEY, username)
    paintGreeting(username);
}

function paintGreeting(username) {  /* 반복이 되기에 함수로 줄여줌.*/
    greeting.innerText = `hello ${username}`;
    greeting.classList.remove(HIDDEN_CLASSNAME)
}

const savedUserName = localStorage.getItem(USERNAME_KEY); 
/*최초에 Username이 LocalStorage에  저장되 있는지 확인하고*/ 
if (savedUserName === null) {
    loginForm.classList.remove(HIDDEN_CLASSNAME); 
    /*저장되어 있지 않고, LocalStorage에 없다면 Hidden을 지우고*/ 
    loginForm.addEventListener("submit", onLoginBtnSubmit);
    /* 그다음에 정상적인 loginForm의 이벤트를 감지하는 로직을 스탠바이 한다.*/ 
} else {
    paintGreeting(savedUserName)
    loginForm.classList.add(HIDDEN_CLASSNAME);
}