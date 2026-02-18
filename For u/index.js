let input = "";
function goToPage(no) {
    window.location.href = 'index.html';
}
function goToNo(no) {
    window.location.href = 'no.html';
}
function goToPin(pin) {
    window.location.href = 'pin.html';
}

const correctCode = "02152026";

function press(num) {
    const display = document.getElementById("display");

    // Prevent typing more than 8 digits
    if (input.length >= 8) return;

    input += num;
    display.innerText = input;

    // When 8 digits are entered, check
    if (input.length === 8) {
        if (input === correctCode) {
            window.location.href = "dashboard.html";
        } else {
             // Show WRONG message
            display.innerText = "Try again my babi";

            // Clear after 1 second
            setTimeout(() => {
                input = "";
                display.innerText = "";
            }, 1000);
        }
    }
}

