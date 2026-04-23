function calculateAge() {
    const dobInput = document.getElementById("dob").value;

    if (!dobInput) {
        document.getElementById("result").textContent = "Please select a date.";
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();

    // Adjust if birthday hasn't occurred yet this year
    const hasHadBirthday =
        today.getMonth() > dob.getMonth() ||
        (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());

    if (!hasHadBirthday) {
        age--;
    }

    document.getElementById("result").textContent = "Your age is: " + age;
}
