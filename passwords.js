
// alert(`Hii !! 👋
// I am Aritro , I am a web learner. This is my small demo practice project. In the future, I want to become a good developer.
// Please pray for me.
// Thank you! 🙏🙏`
// );




const passwordInput = document.getElementById('password_input');
passwordInput.addEventListener('input', () => {
    const passwordValue = passwordInput.value;
    const length = passwordValue.length;

    const character = document.getElementById('character');
    const upperCase = document.getElementById('Upper_case');
    const lowerCase = document.getElementById('lower_case');
    const anyNumber = document.getElementById('any_number');
    const specialCharacter = document.getElementById('special_Character');
    const strengthType = document.getElementById('Strength_type');

    // Length
    if (length >= 8 && length <= 15) {
        character.style.color = 'green';
    } else {
        character.style.color = 'red';
    }

    // Uppercase
    if (/[A-Z]/.test(passwordValue)) {
        upperCase.style.color = 'green';
    } else {
        upperCase.style.color = 'red';
    }

    // Lowercase
    if (/[a-z]/.test(passwordValue)) {
        lowerCase.style.color = 'green';
    } else {
        lowerCase.style.color = 'red';
    }

    // Number
    if (/[0-9]/.test(passwordValue)) {
        anyNumber.style.color = 'green';
    } else {
        anyNumber.style.color = 'red';
    }

    // Special character
    if (/[!@#$%^&*]/.test(passwordValue)) {
        specialCharacter.style.color = 'green';
    } else {
        specialCharacter.style.color = 'red';
    }


    //  if empty
    if (passwordValue === '') {
        specialCharacter.style.color = 'white';
        anyNumber.style.color = 'white';
        lowerCase.style.color = 'white';
        upperCase.style.color = 'white'
        character.style.color = 'white';
    }


    // strengthType (Ai Help me this part  )
    let passedChecks = 0;
    if (length >= 8 && length <= 15) { passedChecks++ };
    if (/[A-Z]/.test(passwordValue)) { passedChecks++ };
    if (/[a-z]/.test(passwordValue)) { passedChecks++ };
    if (/[0-9]/.test(passwordValue)) { passedChecks++ };
    if (/[!@#$%^&*]/.test(passwordValue)) { passedChecks++ };


    if (passedChecks === 0) {
        strengthType.textContent = '';
        strengthType.className = '';
    }
    else if (passedChecks <= 2) {
        strengthType.textContent = 'Weak';
        strengthType.className = 'bg-red-500 text-center text-xl text-white  rounded font-bold ';
    } else if (passedChecks === 3 || passedChecks === 4) {
        strengthType.textContent = 'Medium';
        strengthType.className = 'bg-yellow-500 text-center text-xl font-bold text-white  rounded';
    } else if (passedChecks === 5) {
        strengthType.textContent = 'Strong';
        strengthType.className = 'bg-green-500 text-center font-bold text-xl text-white  rounded';

    }




});

// show and hide btn
const passwordShowHideBtn = document.getElementById('show_hide_btn')
function showHide() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text'
        passwordShowHideBtn.innerHTML = `
         <i class="fa-regular fa-eye"></i>
         `
    }
    else {
        passwordInput.type = 'password'
        passwordShowHideBtn.innerHTML = `   <i class="fa-solid fa-eye-slash"></i>`
    }
}