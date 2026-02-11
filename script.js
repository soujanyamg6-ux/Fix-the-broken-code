let count = 0;

function increase() {
    count = count + 1;
    document.getElementById("count").innerText = count;  // Fixed ID
}

function decrease() {
    count = count - 1;
    document.getElementById("count").innerText = count;  // Fixed consistency
}
