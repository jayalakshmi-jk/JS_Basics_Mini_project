// // Mini Project: Student performance manager
let btn = document.getElementById("btn");
let result = document.querySelector(".result p");

btn.addEventListener("click", () => {
  let names = document.getElementById("name").value;
  let m1 = Number(document.getElementById("m1").value);
  let m2 = Number(document.getElementById("m2").value);
  let m3 = Number(document.getElementById("m3").value);
  let m4 = Number(document.getElementById("m4").value);
  let m5 = Number(document.getElementById("m5").value);
  // console.log(names);

  let marks = [m1, m2, m3, m4, m5];


  let err = marks.some(e => e<0 || e>100)

  if(names === "" || err){
    result.innerHTML = `<p style="color:red"> Please input valid name and mark!!</p>`
    return;
  }

  let total = marks.reduce((acc, m) => acc + m, 0);
  let avg = total / marks.length;
  let grade;
  if (avg >= 90) {
    grade = "A";
  } else if (avg >= 80) {
    grade = "B";
  } else if (avg >= 70) {
    grade = "C";
  } else if (avg >= 60) {
    grade = "D";
  } else {
    grade = "FAIL!!";
  }

  result.innerHTML = `
    <div class="row">
    <span  class="label">Student Name: </span>
    <span class="value">${names}</span> 
    </div>

    <div class="row">
   <span class="label">Marks:</span> 
   <span class="value">${marks.map((i) => i)}</span>
   </div>

   <div class="row">
  <span class="label">Total: </span>
  <span class="value">${total}</span> 
  </div>

  <div class="row">
  <span class="label">Average: </span>
  <span class="value">${avg}</span> 
  </div>

  <div class="row">
  <span class="label">Grade:</span>
  <span class="value">${grade}</span> 
  </div>`;
});


let reset=document.getElementById("reset-btn")

reset.addEventListener("click",()=>{
//  document.getElementsByTagName("input").value=""
 
  result.innerHTML=""

})
