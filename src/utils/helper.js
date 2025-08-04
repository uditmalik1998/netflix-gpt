export const loginFormValidate = (email, password, isLoginForm) => {

    // if (!isLoginForm) {
    //     const isNameValid = /^[a-zA-Z ]{2,30}$/.test(name);
    //     if (!isNameValid) return "Please Enter a Valid Name";
    // }
    const isEmailValid = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
    const isPasswordValid = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/.test(password);

    if (!isEmailValid) return "Please Enter a Valid Email";
    if (!isPasswordValid) return "Please Enter a Valid Password";

    return null;
}