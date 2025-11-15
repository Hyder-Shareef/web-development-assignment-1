function calculate() {
        const m1 = Number(document.getElementById("m1").value);
        const m2 = Number(document.getElementById("m2").value);
        const m3 = Number(document.getElementById("m3").value);
        const result = document.getElementById("result");
        result.innerHTML= "";
        // validation
        if (isNaN(m1) || m1 < 0) {
            result.innerText = "Enter a valid positive number for Maths.";
            return;
        }
        if (isNaN(m2) || m2 < 0) {
            result.innerText = "Enter a valid positive number for Physics.";
            return;
        }
        if (isNaN(m3) || m3 < 0) {
            result.innerText = "Enter a valid positive number for Chemistry.";
            return;
        }
        const total = m1 + m2 + m3;
        const average = total /3;
        let grade = "";
        if (average >= 90 ) grade = "A";
        else if (average >= 75) grade = "B";
        else if (average >= 60) grade = "C";
        else grade = "Fail";
        const totalLine = document.createElement("div");
        totalLine.textContent= "Total:" + total
        result.appendChild (totalLine); 
        const avgLine = document.createElement("div");
        avgLine.textContent = "Average:" + average.toFixed(2);
        result.appendChild(avgLine);
        const gradeLine = document.createElement("div");
        gradeLine.textContent = "Grade:" + grade;
        result.appendChild(gradeLine);
      }
