let num=5;
let string=""
for(let i = 0; i<num; i++){
    for(let j=0; j<i; j++){
   string += " ";}
   for(let l=1; l<num-i;l++){
       string += "* ";
   }

   string +="\n"
}

console.log(string);