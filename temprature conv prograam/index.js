 const myButton = document.getElementById("myButton");
      const cToF = document.getElementById("cToF");
      const fToC = document.getElementById("fToC");

      const Result = document.getElementById("Result");

      myButton.onclick = function () {
        let myInput = document.getElementById("myInput").value;
        myInput = Number(myInput);
        if (cToF.checked) {
          let result = myInput * 1.8 + 32;

          Result.textContent = `The Result:  ${result} °F`;

         
        } else if (fToC.checked) {
          result = (myInput - 32) / 1.8;
          result = Math.floor(result);
          Result.textContent = `The Result: ${result} °C`;
        } else {
          Result.textContent = "Please enter a number an check a radio";
        }
      };