// Question number-2
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter your number: ', (input) => {
    if(input % 2 == 0) console.log("Even");
    else console.log("Odd");
    rl.close();
});

// Question Number-3
let a = [2, 1, 3, 4, 8, 9, 6, 7, 5 ,10];
a.sort((a, b) => a-b);
console.log(a);

// Question Number-4
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter your year: ', (input) => {
    if(input%400 == 0) console.log(`${input} is leep year`);
    else if(input%4 == 0 && input%100 != 0) console.log(`${input} is leep year`);
    else console.log(`${input} is not leep year`);
    rl.close();
});

// Question Number-5
let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let x = a.filter(i => i%3 == 0 || i%5 == 0);
console.log(x);

Question Number-6
let friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];
let mx = 0, j = 0;
for(let i = 0; i < friends.length; i++)
{
    if(friends[i].length > mx) j = i, mx = friends[i].length;
}
console.log(friends[j]);


// Question Number-7
let numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
let set = new Set();
for(let i = 0; i < numbers.length; i++) set.add(numbers[i]);
console.log(set);

// Question Number-8
let numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
let mx = Math.max(...numbers);
console.log(mx);

// Question Number-9
function monthlySaving(a, n)
{
    if(a[0] == null) return "invalid input";

    let sum  = 0;
    for(let i = 0; i < a.length; i++)
    {
        if(a[i] >= 3000) sum += a[i]-(a[i]*0.2);
        else sum += a[i];
    }
    let ans = sum-n;
    if(ans < 0) return "earn more"
    return ans;
}