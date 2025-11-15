function Sum() {
      let n = document.getElementById('numbers').value;
      if (n < 1) {
        document.getElementById('result').innerText = "invalid input.";
        return;
      }
      
      let sum=0

      for(let i=0 ; i<=n ; i+=1){
        sum+=i;

      }
      document.getElementById('result').innerText = `Sum is ${sum}`;
      
    }