function showMessage() {
    const messages = [
        "BATCH 2023-2026",
        "Your legacy will continue 🔥",
        "Best of luck for your future ",
        "Students of B.COM CA You are irreplaceable 💫"
    ];

    const random = Math.floor(Math.random() * messages.length);
    document.getElementById("message").innerText = messages[random];
}
