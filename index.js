//string number boolean
let name1 ="john";
let age = 30;
let name2="jane";
name1="jan smith";

console.log("name: " , name1);
console.log("age: " , age);
console.log("name1 + name2:",name1 +" " +name2);
/**
 ==เท่ากับ
 !=ไม่เท่ากับ
 >
 <
 >=
 <=
 */

let a = 10;
let b = 20;
let total = a + b;
console.log("total: ", total);
console.log("a == b: ", a == b);
/**condition */
if(a > b){
    console.log("a มากกว่า b");
}
else if(a < b){
    console.log("a น้อยกว่า b");
}
else{
    console.log("a เท่ากับ b");
}

let scrore = 85;
if(scrore >= 90){
    console.log("A")
}else if(scrore >= 80){
    console.log("B")
}else if(scrore >= 70){
    console.log("C")
}else if(scrore >= 60){
    console.log("D")
}else{
    console.log("F")}