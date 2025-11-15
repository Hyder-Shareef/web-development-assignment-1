

      function printPattern() {
    const n = document.getElementById("number").value;
    const result = document.getElementById("result");
    result.innerHTML = "";  

   
    if (isNaN(n) || n < 1) {
    document.getElementById("result").innerText = "Enter a valid positive number.";
    return;
            }

    // print the star pattern
    for (let i = 1; i <= n; i++) {
        const line = document.createElement("div");
        let stars = "";

        for (let j = 1; j <= i; j++) {
            stars += "* ";
        }

        line.textContent = stars;
        result.appendChild(line);
    }
}













      