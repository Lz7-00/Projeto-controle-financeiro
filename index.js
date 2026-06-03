function onChangeEmail() {
    toggleButtonsDisable();
    toggleEmailerrors();
}
 
function onChangePassword() {
    toggleButtonsDisable();
    togglePasswordErros();
}

function isEmailValid() {
    const email = form.email().value;

    if (!email) {
        return false;
    }

    return validateEmail(email);
}

function toggleEmailerrors() {
    const email = form.email().value;

    if (!email) {
        form.emailRequiredError().style.display = "block";
    } else {
        form.emailRequiredError().style.display = "none";
    }

    if (validateEmail(email)) {
        form.emailIValidError().style.display = "none";
    } else {
        form.emailIValidError().style.display = "block";
    }
}

function togglePasswordErros() {
    const password = form.password().value;

    if (!password) {
        form.passwordRequiredError().style.display = "block";
    } else {
        form.passwordRequiredError().style.display = "none";
    }
}

function toggleButtonsDisable () {
    const emailValid = isEmailValid();
    form.recoverpassword().disabled = !emailValid;
    
    const passwordValid = isPasswordValid();
    form.recoverpassword().disabled = !emailValid;
    form.loginButton().disabled = !emailValid || !passwordValid;
}

function isPasswordValid() {
    const password = form.password().value;

    if (!password) {
        return false;
    }

    return true;
}
function login() {
    window.location.href ="home/home.html";
}

function register() {
    window.location.href = "register/register.html";
}

const form = {
    email: () => document.getElementById("email"),
    emailIValidError: () => document.getElementById("email-invalid-error"),
    emailRequiredError: () => document.getElementById("email-required-error"),
    loginButton: () => document.getElementById("login-button"),
    password: () => document.getElementById("password"),
    passwordRequiredError: () => document.getElementById("password-required-error"),
    recoverpassword: () => document.getElementById("recover-password-button"),
}
