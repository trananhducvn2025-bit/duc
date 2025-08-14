document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let subject = document.getElementById("subject");
    let message = document.getElementById("message");
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let subjectError = document.getElementById("subjectError");
    let messageError = document.getElementById("messageError");
    [name, email, subject, message].forEach(input => input.classList.remove("error"));
    [nameError, emailError, subjectError, messageError].forEach(err => err.textContent = "");

    let isValid = true;
    if (name.value.trim() === "") {
        nameError.textContent = "Vui lòng nhập họ và tên.";
        name.classList.add("error");
        isValid = false;
    }
    if (email.value.trim() === "") {
        emailError.textContent = "Vui lòng nhập email.";
        email.classList.add("error");
        isValid = false;
    } else if (!email.value.includes("@")) {
        emailError.textContent = "Email phải chứa ký tự @.";
        email.classList.add("error");
        isValid = false;
    }
    if (subject.value.trim() === "") {
        subjectError.textContent = "Vui lòng nhập chủ đề.";
        subject.classList.add("error");
        isValid = false;
    }
    if (message.value.trim() === "") {
        messageError.textContent = "Vui lòng nhập nội dung tin nhắn.";
        message.classList.add("error");
        isValid = false;
    }
     if (isFormValid) {
    alert("Đăng ký thành công!");
    }
});
