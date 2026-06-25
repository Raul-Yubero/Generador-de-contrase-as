document.addEventListener("DOMContentLoaded", () => {

    const lenInput = document.getElementById("len");
    const passwordBox = document.getElementById("password");
    const uppercaseCheckbox = document.getElementById("upercase");
    const lowercaseCheckbox = document.getElementById("lowercase");
    const numbersCheckbox = document.getElementById("numbers");
    const symbolsCheckbox = document.getElementById("simbols");

    const generateBtn = document.querySelector(".generate-btn");
    const copyBtn = document.querySelector(".copy-btn");

    const securityFill = document.getElementById("security-fill");
    const securityText = document.getElementById("security-text");

    const copyMessage = document.getElementById("copy-message");

    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#~$%&/()=";


    function generatePassword() {

        let length = parseInt(lenInput.value);

        if (length < 5) length = 5;
        if (length > 50) length = 50;

        lenInput.value = length;

        let availableChars = "";
        let password = "";

        if (uppercaseCheckbox.checked)
            availableChars += uppercaseChars;

        if (lowercaseCheckbox.checked)
            availableChars += lowercaseChars;

        if (numbersCheckbox.checked)
            availableChars += numberChars;

        if (symbolsCheckbox.checked)
            availableChars += symbolChars;

        if (availableChars.length === 0) {
            passwordBox.textContent = "Selecciona al menos una opción";
            resetSecurity();
            return;
        }

        for (let i = 0; i < length; i++) {

            const randomIndex = Math.floor(Math.random() * availableChars.length);

            password += availableChars[randomIndex];
        }

        animatePassword(password);

        updateSecurity(length);
    }


    function animatePassword(finalPassword) {

        let counter = 0;

        const chars = uppercaseChars + lowercaseChars + numberChars + symbolChars;

        passwordBox.classList.add("generating");

        const interval = setInterval(() => {

            let fakePassword = "";

            for (let i = 0; i < finalPassword.length; i++) {

                fakePassword += chars[Math.floor(Math.random() * chars.length)];
            }

            passwordBox.textContent = fakePassword;

            counter++;

            if (counter >= 10) {

                clearInterval(interval);

                passwordBox.textContent = finalPassword;

                passwordBox.classList.remove("generating");
            }

        }, 50);

    }


    function updateSecurity(length) {

        if (length >= 5 && length <= 10) {

            securityFill.style.width = "33%";
            securityFill.style.backgroundColor = "#ef4444";
            securityText.textContent = "🔴 Contraseña floja";

        }

        else if (length >= 11 && length <= 20) {

            securityFill.style.width = "66%";
            securityFill.style.backgroundColor = "#f97316";
            securityText.textContent = "🟠 Seguridad media";

        }

        else {

            securityFill.style.width = "100%";
            securityFill.style.backgroundColor = "#22c55e";
            securityText.textContent = "🟢 Contraseña segura";

        }

    }


    function resetSecurity() {

        securityFill.style.width = "0%";
        securityFill.style.backgroundColor = "transparent";
        securityText.textContent = "Seguridad";

    }


    function copyPassword() {

        const password = passwordBox.textContent;

        if (
            password === "" ||
            password === "Selecciona al menos una opción"
        ) {
            return;
        }

        navigator.clipboard.writeText(password);

        copyMessage.classList.add("show");

        setTimeout(() => {

            copyMessage.classList.remove("show");

        }, 2000);

    }


    generateBtn.addEventListener("click", generatePassword);

    copyBtn.addEventListener("click", copyPassword);


    generatePassword();

});