// let 8identifier = 12; not allow

// let _identifier = 12; // allow

// let $identifier = 12; // allow
// let identifier8 = 12; // allow

// let identifier-8 = 12; not allow

// var vs let scopes in JavaScript
// var is function-scoped, while let is block-scoped

// var a = 10; 
// {
//     a = 20 ; 
//     console.log(a);;
// }
// console.log(a);
// var a = 10; 
// var a =30;
// {
//     let a = 39;
//   let  b = 20 ; 
//     console.log(a);;
// }
// console.log(a);
// console.log(a)
// var a = 390;
// console.log(a);
// console.log(a);
// const a = 12;
// let hello;
// hello = 23;
// console.log(hello);
// let a = 19;
// {
//     let a = 38;
//     console.log(a);
// }
// console.log(a);
// var b = 23;
// var b = 24;
// {
//     console.log(b);
// }
// console.log(b)
// let b=23;
// {
//     let a = 25;
//     let aa = 243;
// console.log(a)
// }
// console.log(a);
// let a;
// {
//     a = 434;
//     console.log(a)

// }
// console.log(a);
// Data Types
// let a = BigInt(25) + BigInt(23);
// console.log(typeof a)
// Object in js
// const items = {
//     "name":"ak",
//     "age":'23'
// }
// console.log(items['name'])
// Stores data in key-value pair
// let person = {
//   name: "John",
//   age: 25
// };
// person['email'] = 'aanand@gmail.com'
// person ={}
// // console.log(person)

// let a = 20**2;
// console.log(a)
// console.log(true && false);
// console.log(true || false)
// let a = 10;
// a -=2
// console.log(a)
// multiplication assignment operator
// let x =2;
// x *=2;
// console.log(x);
// division assignment operator
// let x = 22;
// x /=2;
// console.log(x)
// modulus assignment operator
// let m = 22;
// m %=3;
// let m =  3;
// m %= 2;
// console.log(m);
// let a = 2;
// let post = a++;
// console.log(post);
// const con = prompt('hello')
// console.log(com)
//  let stringValue  = "hello"
// const typeCasting = Number.parseInt(stringValue);
// console.log(typeof typeCasting)

// let key = 'hind'
// switch (key) {
//     case 'value':
//         console.log('value')
//         break;
// case 'in':
//     console.log('in');
//     break;
//     case 'hind':
//         console.log('hind');
//         break;
//     default:
//         console.warn('not run');
//         break;
// }

// let prom = prompt('helo')
// if(prom >=18 && prom<=30){
//     alert('You allow')
// }else{
//     alert('not allow')
// }
// let age= prompt('What is your age?')
// switch(age){
//     case '20':
//         console.log('age is 20')
//         break;
//     case '24':
//         console.log('age is 24');
//         break;
//     default:
//         alert('warning');
//         break;
// }
// let age = prompt("Enter");
// if(age %2==0 || age %3==0){
//     console.log('two or three')
// }else{
//     alert('hellow')
// }
// let age = prompt('Enter age')
// console.log(age>=18 ?'you can':'note')

// 1 Enisilize value
// 2 Check conditon 
// 3 Increament
// for(let i = 0;i<5;i++){
// console.log(i);
// }
// let sum = 0;
// let value = prompt("Enter num")
// for(let i=0;i<=value;i++){
//     console.log(`${i} * ${i}`,'=',i*i);
// }
// console.log('out of for ', sum);
// let obj ={
//     Name:'ak',
//     Email:'ak@gmai.com'
// }
// for(let a in obj){
//     console.log(obj[a]);
// }
// let a ='aanand';
// for(ak of a){
//     console.log(ak)
// }
// let a =prompt('Enter count ');
// let key = 0 ;
// while(key<a){
//     console.log(key);
//     document.querySelector('body').innerHTML +="Hello"
//     key++;
// }
// while(true){
//     console.log('hell')
// }
// let value = prompt('Enter age')
// do{
//     console.log('please fill the detials')
// }while(value>=18){
//     console.log("hellow");
// }
// let value = prompt('Enter');
// let key = 0;
// do {
//     console.log(value)
//     key++;
// } while (key < value)

// let name = document.getElementById('name')
// function average(a,b){
//     console.log(a,b)
//   return  (a+b/2)
// }
// console.log(average(2,3))
// let funnk = (a,b )=>{
//     console.log(a)
//    return (a+b)/2
// }
// console.log(funnk(2,3));
// const funck =()=>{
// return console.log('hell');
// }
// funck()

// let marks = {
//     name: 'ak',
//     email: 'aanand@gmial.com',
//     age: '23'
// }
// console.log(marks['name'])
// for (let a = 0; a < Object.keys(marks).length; a++) {
//     console.log(Object.keys(marks)[a],marks[Object.keys(marks)[a]])
// }
// for(let key in marks){
//     console.log(marks[key])
// }
// let fruits = "Apple";

// for (let fruit of fruits) {
//   console.log(fruit);
// }

// let items = 'here is value';
// for (let key in items){
//   console.log(key)
// }
// let  value = 'aka';
// for(let data of value){
//   console.log(data)
// }
// let mapp = new Map();
// mapp.set('name','ak')
// console.log(mapp.get('name'))
// let maps = new Map();
// maps.set('name','aanand')
// maps.set('age',23)

// for(const key of maps.values()){
//   console.log(key);
// }
// let objj = { name: 'ak', age: 23, email: 'aanand@gmail.com', profile: { propname: 'annukush' } };
// for (const key in objj) {
//     console.log(objj)
// }
// let newLunch = ['ak','success'];
// for(let index of newLunch){
//   console.log(index)
// }
// let con = 'aanand';
// console.log( con[0])
// let name1 = 'Aanand';
// let name2 = 'Annu';
//  console.log(`${name1} is ${name2}`)
// Escape Sequence Charactors
// let  char = 'It\"s';
// console.log(char)
// let up = 'Aanand';
// console.log(up.toUpperCase())
// console.log(up.toLowerCase())
// const arr = [10, 20, 30, 40, 50];
// console.log(arr.slice(2))
// console.log(arr.slice(2,-1))
// console.log(arr.slice(1,2))
// console.log(arr.slice(2,4))
// let name ="Success like success"+' and';
// console.log(name.replace('Succ','Becc'))
// console.log(name.concat(' is parmanent','but not only','so in our life'))
// console.log(name.trim())
// console.log(name.includes('like'))
// console.log(name.startsWith('Success'))
// console.log(name.endsWith('and'))
// console.log(name.indexOf('s'))
// convert string to arrary
// let arr1 = 'Power full'
// console.log(arr1.split(' '))
// let text = "JavaScript is programing language for web applications";

// let data = `word ${text.includes('is')?'YES':'NO'} present in the line`
// console.log(data);
// String are emmutable
// let money = "please give me 1000";
// let extract_amount_value =money.slice(15);
// console.log(extract_amount_value)
// let arr1= [23,34,23,12];
// console.log(arr1.push(22),arr1);
// console.log(arr1.pop(1))
// console.log(arr1.unshift(0))
// console.log(arr1.shift())
// console.log(arr1)
// console.log(arr1.splice(1,1))
// console.log(arr1)
// Arrary
// let array = [23,false,null, 'success'];
// console.log(array[7])
// console.log(array.length) 
// console.log(array[4]=33) ;//Added new value to the arrary
// console.log(array[0]=1);//Change value to the arrary
// for(let a = 0;a<array.length;a++){
//     console.log(array[a])
// }
// Arrary methodes
// console.log( array.toString())
// console.log( array.join(' and '))
// console.log(array)
// console.log(array.pop()) 
//  console.log(array.push('aanand'))
//  console.log(array.shift())
//  console.log(array.unshift('new'))
//  console.log(array)
// let obj = 
//     {
//     name:'ak',
//     age:'23',
//     email:'aanandkush@gmail.com',
//     priority:{
//         high:'high',
//         low:'low',
//         medium:'medium'
//     }
// }
// for(const key in obj){
//     if(Object.hasOwn(obj,key)){
//         console.log(obj,key)
//     }
//     console.log(obj,key)
// }
// let arrary =[2,4,3]
// console.log(arrary.length)
// delete arrary[1]
// console.log(arrary)
// let a = [39,99,76,88]
// let b = [2,3232,3,2]
//  let arrrarycon = a.concat(b)
//  console.log(arrrarycon)
// let comp = (a,b)=>{
//     return a-b
// }
// a.sort(comp)
// console.log(a)
// console.log(a.reverse())
// let b= a.splice(1,2,22,33)
// console.log(a)
// console.log(b)
// console.log(a.splice(2,3));
// let arr = [10, 20, 30, 40];
// arr.splice(3, 0,45);
// console.log(arr);
// for(let i =0; i<arr.length;i++){
//     console.log(arr[i])
// }
// arr.forEach((e)=>{
//     console.log(e*e)
// })
// let arr = 'hello';
// let value = Array.from(arr);
// console.log(value)
// let arr = Array.from({length:5})
// console.log(arr)
// let arr = Array.from([1,2,3],x=>x*2)
// console.log(arr)

// let strg= 'Hello';
// let arr =Array.from(strg);
// console.log(arr);
// MAP
let array = [3, 5, 6, 7];
// let value = array.map((value,index,arr)=>{
//     return index
// })
// console.log(value)
// let arr = array.map((value)=>value)
// console.log(arr)
// let fil = array.filter((num)=>num >3)
// console.log(fil)
// let nums = [1, 2, 3, 4];

// let result = nums.reduce((acc, num) => {
//   return acc + num;
// }, 0);

// console.log(result);
// let value = prompt("Enter age");
// a = Number.parseInt(value);
// array.push(a)
// console.log(array)
// Untile 0 
// let add = [1,2]
// let getValue;
// do{
//   getValue =prompt('Enter nomber')

// }while(Number.parseInt(getValue)!==0){
// console.log(getValue,'Hello winner')
// }
// let add =[10,30,49,23];
// let filter = add.filter((value)=>value%10==0)
// console.log(filter)
let multiply = [1, 2, 3, 4, 5];
// let getMultiplyValue = multiply.map((value)=>value*value);
// console.log(getMultiplyValue);
// let factor = multiply.reduce((val1,val2)=>{
//   return val1*val2
// })
// console.log(factor)
// let random = Math.random();
// console.log(random)
// console.assert(2>1)
// console.warn('Hellow warn');
// console.info('console info');
// console.error('error clg')
// console.clear()
// const obj = {name:"aanand",email:'aanand@kush',age:23};
// console.table(obj)
// const rep = "obj"
// console.time(rep);
// console.timeEnd(rep)
// alert('hello world')
// let a =  prompt('Enter value here.','2');
// let conf = confirm('Please choose one')
// if(conf){
//     document.write(a)
// }else{
//     document.write('please select yes')
// }
// console.log(window)
// console.log(document.body);
// document.write('ewer')
// document.body.style.background ='black'
// location.href ='https://business.in/'
// location.href = 'https://www.google.com/'
// console.log(screen.width);
// console.log(screen.height);
// window.open("https://www.bike.com/", "NewWindow", "width=500,height=500");
// let newWindow = window.open("https://www.example.com/", "NewWindow", "width=500,height=500");
// newWindow.resizeTo(1200, 300);
// console.log(navigator.userAgent); 
// console.log(navigator.language);
// let al = prompt('Enter your age');
// age = Number.parseInt(al);
// let again = true
// const check = (age) => {
//     return age >= 18 ? true : false
// }
// while (cheker)
//     if (check(age)) {
//         alert('yes');
//     } else {
//         alert('no');
//         confirm('Do you want to play again;')
//     }
// let str = 'welcome';
// for(const value of str){
//     console.log(value)
// }
// let playAgain = true;
// let ageChecker = (age) => {
//     return age > 18 ? true : false
// }
// while (playAgain) {
//     let getUserValue = prompt('Enter your age');
//     getUserValueCheck = Number.parseInt(getUserValue);
//     if(getUserValueCheck<0){
//         console.error("Please enter valid date");
//         break;
//     }
//     if (ageChecker(getUserValueCheck)) {
//         document.write('Congrates');
//     } else {
//         alert('Aleart you are not eligible');
//     }
//     playAgain = confirm('Would you like to play again')
// }
// let value = prompt('Enter age:');
// document.body.style.background = value;


/////////////////////////////////////
// document.getElementsByClassName('cls')[1].style.color = 'red'
// let parent = document.getElementById("parent");
// console.log(parent.children);
// console.log(parent.firstElementChild)
// console.log(parent)
/////////////////////////////////////
// console.log(document.body.firstChild) //#text
// console.log(document.body.lastChild) //#text
// console.log(document.body.childNodes) //#text
// let arr = document.body.childNodes;
// let value =Array.from(arr);
// console.log(value)
// #33
// $0
// $1
// next sibling/right & left sibling
// $0.nextSibling
// let arr = [{
//     name: 'hello',
//     email: 'email@gmial.com'
// }, {
//     name: 'hello',
//     email: 'email@gmial.com'
// }
// ]
// console.log(IndexArray)
// let a = document.body.firstChild;
// let b = document.body.firstElementChild;
// console.log(a)
// function changeColor(){
//   document.body.firstElementChild.style.color = 'red'
// }
//Table navigation 
//Searching the dom
// let dom = document.querySelectorAll('.cls')
// dom[0].style.color = 'blue'
// dom[1].style.color = 'red'
// dom.style.color = 'red'
// console.log(document.getElementsByTagName('h2')[0])
// console.log(document.getElementsByName('helo'))
// matches,closest,contains
// let match =document.getElementById('parent')
// console.log(match.matches('.power'))
// let spn= document.getElementById('spn')
// spn = spn.closest('.my')
// console.log(spn)
// | Method       | Purpose                          |
// | ------------ | -------------------------------- |
// | `matches()`  | Checks current element selector  |
// | `closest()`  | Finds nearest matching parent    |
// | `contains()` | Checks parent-child relationship |
// 38
// let getTag = document.getElementsByTagName('h3');
// (Array.from(getTag)).forEach((element)=>{
//     element.style.color = 'red'
// })
// let user = prompt('Enter s,w,g')
// let rndms = Math.floor(Math.random() * 3)
// let cpuI = ['S', 'W', 'G'][rndms]
// const matchs = (cpu, usr)=>{
//     if (cpu ===usr) {
//         return 'Nobody';
//     } else if (cpu === 'S' && usr === 'G') {
//         return 'USER';
//     } else if (cpu === 'G' && usr === 'W') {
//         return 'USER'
//     }
//      else if (cpu === 'G' && usr === 'S') {
//         return 'CPU'
//     }
//      else if (cpu === 'W' && usr === 'S') {
//         return 'USER'
//     }
//      else if (cpu === 'W' && usr === 'G') {
//         return 'CPU'
//     }
// }
// let result = matchs(cpuI,user);
// document.write(`CPU :${cpuI} <br>  User:${user} <br> Winner is :${result}`);
// let x = document.getElementsByTagName('h2')[0]
// console.log(x);
// console.log(document.body.firstChild.nodeName)
// console.log(document.body.firstElementChild.nodeName)
// let a = document.getElementById('parent').innerHTML
// let a = document.getElementById('parent').outerHTML
// let a = document.getElementById('parent').firstChild.nodeName
// let a = document.getElementById('parent').firstElementChild.nodeName
// let a = document.getElementById('parent').firstChild.nodeValue
// let a = document.getElementById('parent').textContent
// hidden

// let a = document.getElementById('parent').hasAttribute('id')
// let a = document.getElementById('parent').getAttribute('class')
// console.log(a)
// document.getElementById('parent').setAttribute('style','color:pink')
// document.getElementById('parent').removeAttribute('munna')
// document.getElementById('parent').remove()
// let val = document.getElementById('parent').attributes;
// HTML Insertion Methods
// console.log(val)
// let a = document.getElementById('parent');
// a.innerHTML = a.innerHTML + `<h2 style="color:blue">WELCOM DOM INSERTION</h2>`
// let div = document.createElement('div')
// div.innerHTML = `<h2> Hello Created Element</h2>`
// a.appendChild(div)
// a.append(div)
// a.prepend(div)
// a.before(div)
// a.after(div)
// a.replaceWith(div)
// insertAdjacentHTML, insertAdjacentElement and insertAdjacentText
// let a = document.getElementById('cls')
// a.insertAdjacentHTML('beforebegin','<div>beforebegin</div>')
// a.insertAdjacentHTML('beforeend','<div>beforeend</div>')
// a.insertAdjacentHTML('afterbegin','<div>afterbegin</div>')
// a.insertAdjacentHTML('afterend','<div>afterend</div>')
// a.remove()
// Class name and Classlist
// a.classList.remove('red')
// a.classList.add('red')
// function changeColor() {
//     console.log(a.classList.contains('red'))
//     a.classList.toggle('red');
//     console.log(a.className)
// }
// let timerId = setTimeout(() => {
//     alert('Welcome back')
// }, 2000);
// let b = prompt('Enter')
// if ('n' == b) {
//     clearTimeout(timerId);
// }
// let sum = (a, b) => {
//     console.log("Yes you can" + (a + b))
// }
// setTimeout(sum,2000,1,2);
// setInterval(() => {
//     console.log('Welcome')
// },2000);

// let helo = document.getElementsByClassName("cls")[1];
// helo.onclick= ()=> {
//     alert("hellow")
// }
// let al1 = function(){
//     alert("Helo Event Listener 1")
// }
// let al2 = function(e){
//     console.log(e)
//     // console.log(e.target)
//     // console.log(e.currentTarget)
//     console.log(e.clientX,e.clientY)
//     alert("Helo Event Listener 2")
// }
// let condition = prompt('Mange the event')
// helo.addEventListener('click',al1)
// helo.addEventListener('click',al2)
// if('no'==condition){
// helo.removeEventListener('click',al1);
// }

// helo.onclick =()=>{
//     let url ='https://google.com'
// let win = window.open(url,"",'width:400px,height:400px,scrollbars=yes,resizeable=yes');
// win.focus()
// }
// let url = 'https://jsonplaceholder.typicode.com/todos/1'
// const fetchHandler = async (url) => {
//     let fetching =await fetch(url);
//     fetching = await fetching.json();
//     let div = document.createElement('H2')
//     div.innerHTML =fetching.title;
//     helo.innerHTML+=  div.innerHTML
//     console.log(fetching)
// }
// setInterval( function () {
//     fetchHandler(url)
// }, 1000)
// setInterval(function () {
//     let getbulb = document.querySelector('.bulb');
//     getbulb.classList.toggle('on')
// },500)
// let date = new Date();
// let sec = date.getSeconds();
// let hour = date.getHours();
// let min = date.getMinutes();
// let dates = date.getDate();
// let dates = date.getMilliseconds();
// console.log(dates)
// console.log(hour)
// console.log(min)
// setInterval(()=>{
//     let prints = document.querySelector('.cls');
//     prints.innerHTML = sec;
// console.log(sec)
// },1000)

// Introduction to Callbacks
// let URL ='https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js';
// function loadingScript(url,callBcacks){
// let script = document.createElement('script')
// script.src = url;
// script.onload = function(){
//     console.log('Url',url)
//     callBcacks('workinng',url);
// }
// script.onerror = function(){
//     callBcacks(new Error('url correct please'))
// }
// callBcacks(url);
// document.body.appendChild(script);
// }
//  function Hellow(error,url){
//     if(error){
//         console.log(error,url)

//     }
// }
// loadingScript(URL,Hellow)

// Callback Hell & Pyramid of Doom 
// Pyramid of Doom
// Problem is hell: pura ki pura control pakda dete he
// let prom = new Promise(function(resolve,reject){
//     // alert('Hello');
//     resolve(56)
// })

// console.log("Hello 1")
// setTimeout(() => {
//     console.log("Hello 2")
// }, 1000);
// console.log("Hello 3")
// console.log(prom)
// let prom1 = new Promise((resolve, reject) => {
//     console.log("Promise pending");
//     setTimeout(() => {
//         console.log("I am promise and i am resolve");
//         resolve(true)

//     }, 2000);
// })
// let prom2 = new Promise((resolve, reject) => {
//     console.log("Promise pending err");
//     setTimeout(() => {
//         console.log("I am promise and i am rejected");
//         reject(new Error("I am error"))
//     }, 2000);
// })
// prom1.then((resulte) => {
//     console.log(resulte)
// })
// prom2.then((error) => {
//     console.log(error)
// }).catch((error) => {
//     console.log("err:",error)
// })
// let prom = new Promise((resolve,err)=>{
//     console.log(resolve(true))
//     setTimeout(()=>{resolve(true)},2000)
// })
// prom.then((result)=>{
//     console.log(result)
// }).catch((err)=>{console.log(err)})
// Promise chaining .then()
// let p1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("Resolve after 2 sec");
//         resolve(56)
//     },2000)
// })

// p1.then((value)=>{
//     console.log(value)
//     let p2 = new Promise((resolve,reject)=>{
//        setTimeout(()=>{resolve("Promise 2")},2000)
//     })
//     return p2;
// }).then((resolve)=>{
//     console.log(resolve,"We are done")
//     return 23;
// }).then((value)=>console.log(value))

// let loadingScript = (url) => {
//     return new Promise((resolve, reject) => {
//         let script = document.createElement('link')
//         script.href = url;
//         script.rel = 'stylesheet';
//         document.head.appendChild(script)
//         script.onload = () => {
//             resolve(1)
//         }
//         script.onerror = () => {
//         reject(0)
//         }
//     })
// }
// let p1 = loadingScript('https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css')
// p1.then((resolve, reject) => {
//     console.log(resolve)
// }).catch((err)=>console.log(err))

// Attaching multiple Handlers in Promise
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve(1)
//     }, 2000);
// })
// p1.then((value) => {
//     console.log(value)
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(4)
//         }, 4000);
//     })
// }).then((value)=>console.log(value))

// p1.then((value) => {
//     console.log("Congratulation")
// })
//Promise API
// 10 API ka wait karne ke bad kuch perform karna ho 
// let p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('Value 1')
//         // reject(new Error('error nam'))
//     }, 1000);
// })
// let p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('Value 2')
//         // reject(new Error('error nam'))
//     }, 2000);
// })
// let p3 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve('Value 3')
//         // reject(new Error('error nam'))
//     }, 3000);
// })
// p1.then((value)=>{
//     console.log(value)
// })
// p2.then((value)=>{
//     console.log(value)
// })
// p3.then((value)=>{
//     console.log(value)
// })
// all promise resolve hone ke bad hi print honge sabhi value
// let allPromise = Promise.all([p1, p2, p3])

// allSettled status value ,reason ke sath array deth he[]
// let allPromise = Promise.allSettled([p1, p2, p3])

// race show first promise with error
// let allPromise = Promise.race([p1, p2, p3])

//anay show first resolved not (not rejected) promise value F
// if all reject shows AggregateError
// let allPromise = Promise.any([p1, p2, p3])

// let allPromise = Promise.resolve(6)
// let allPromise = Promise.reject(new Error('hey'))

// allPromise.then((value) => {
//     console.log(value)
// }).catch((error) => {
//     console.log(error)
// })
// async and await
// jaha par await he baha rukte rukte kam hoga
// async function harry() {

//     let delhiWeather = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve('21 Deg')
//         }, 2000);
//     })
//     let bangloreWeather = new Promise((resolve, reject) => {
//         setTimeout(() => { resolve('33 Deg') }, 3000)
//     })
//     // delhiWeather.then(alert)
//     // bangloreWeather.then(alert)
//     console.log('Delhi weather fetching please wait...')
//     let delhiWead = await delhiWeather;
//     console.log('Delhi weather fetched:' + delhiWead)

//     console.log('Fetching Banglore weather pleawe wait...')
//     let bangloreWead = await bangloreWeather;
//     console.log('Banglore weather fetched:' + bangloreWead)
//     return [delhiWead, bangloreWead]
// }
// const cherry = async () => {
//     console.log("Hey i am cheary and i am not wait")
// }
// const main1 =async () => {
//     console.log("Welcome to weather control room")
//     let wead =await harry();
//     let chr =await cherry();
// }
// main1()
//Error handling try catch
//script mat roko console me error de do chahe
// setTimeout(() => {
//     console.log("Hacking wifi... Please wait....")
// }, 1000)

// try {
//     console.log(rahul)
// } catch (error) {
//     console.log(error)
// }
//schedule hone ke bad try catch not work
// try {
//     setTimeout(()=>{
//         console.log(first)
//     },1000)
// } catch (error) {
//     console.log('valle valle')
// }

// setTimeout(() => {
//     console.log("Fetching username and password... Please wait....")
// }, 2000)
// setTimeout(() => {
//     console.log("Hacking Rahul's facebook id... Please wait....")
// }, 3000)
// setTimeout(() => {
//     console.log("Username and password of Rahul (+91 9372364722) fetched... Please wait....");
// }, 4000)
// try{
//     // harry
//     // throw new ReferenceError("Hari in not define")
//     let age = prompt('Enter age:')
//     age = Number.parseInt(age);

//     if(age>120){
//         throw new ReferenceError("This is provabily not true");

//     }
// }catch(error){
//     console.log(error.name)
//     console.log(error.message)
//     console.log(error.stack)
// }

// const f = () => {
//     try {
//         // console.log(first)
//         console.log('program run successfully')
//     } catch (error) {
//         console.log(a)
//         console.log(error);
//     } finally {
//         // used for clean up 
//         console.log('I am good boy')
//     }
// }
// f();
// console.log('end');
// function test() {
//   try {
//     return "Try";
//   } finally {
//     console.log("Finally");
//   }
// }

// console.log(test());
// setInterval(() => {
//     let timeContainer = document.querySelector('#time')
//     console.log(timeContainer)
//     let time = new Date();
//     timeContainer.innerHTML = time;
// }, 1000);
// fetch API
// fetch("https://api.open-meteo.com/v1/forecast?latitude=23.2599&longitude=77.4126&current_weather=true")
//   .then(res => res.json())
//   .then(data => console.log(data));
// let p = fetch('https://wttr.in/Bhopal?format=j1');
// p.then((response) => {
//     // console.log(response.ok)
//     // console.log(response.status)
//     console.log(response.headers)
//     // return response.json()
// }).then((reposnce) => {
//     // console.log(reposnce?.weather[0]['avgtempC'])
//     console.log(reposnce)
// })
// Post request with fetch API
// let options = {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json'
//     },
//     body: JSON.stringify({
//         title: 'foo',
//         body: 'bar',
//         userId: '1'
//     })
// }
// fetch('https://jsonplaceholder.typicode.com/posts', options)
//     .then(response => response.json())
//     .then(json => console.log(json))
// let createTodo = async (todo) => {
//     let options = {
//     method: 'POST',
//     headers: {
//         'Content-Type': 'application/json'
//     },
//     body: JSON.stringify(todo)
// }
//     let fetching = await fetch('https://jsonplaceholder.typicode.com/posts', options);
//     let data =await fetching.json();
//     console.log(data)
// }
// let mainFunc = async()=>{
//     let todo  ={
//         title: 'foo',
//         body: 'bar',
//         userId: '1'
//     }
//     let todor = await createTodo(todo)
// }
// mainFunc();
// let getTodo = async(id)=>{
//     let responce = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
//     let data =await responce.json();
//     return console.log(data);
// }
// getTodo(5);
// Cookies in js
// alert(document.cookie)
// cookies saparate by ; semi colon
// data store karne ke liye,if key same so value will be updated
// cookie me bar bar beja jayega
// not assign one more key
// NOTE:4KD se jada data nahi in key=value
// exact number is browser dependent
// console.log(document.cookie)
// document.cookie = 'name=ak';
// sets
// document.cookie = 'name2=annu';
// console.log(document.cookie)
// document.cookie = 'name=aanandkushwaha'
// let key = prompt('Please enter key')
// let value = prompt('Please enter value of key')
// document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
// console.log(document.cookie);
// let a =decodeURIComponent('A%3B%3B')
// console.log(a)
// Local storage & related methods
// not send to server with each Request
//data servive,full page refresh,full browser restart
// let key = prompt('Enter key')
// let value = prompt('Enter value')
// localStorage.setItem(key,value)
// console.log(`The value at ${key} is ${localStorage.getItem(key)} saved in local storage`)
// if(key == 'red' || key =='blue'){
//     localStorage.removeItem(key)
// }
// if(key==0){
//     localStorage.clear();
// }
// // console.log(localStorage.length)
// console.log(localStorage.key(1))
// SessionStorage & related method
// exists only in current tab 
// sessionStorage.setItem('name','ak');
// console.log(sessionStorage.getItem('name'))
// // sessionStorage.clear()
// // sessionStorage.removeItem('name')
// window.onstorage = ()=>{
//     alert('changed')
// }
// let data = fetch('https://jsonplaceholder.typicode.com/users')
// data.then((response) => {
//     return response.json();
// }).then((data) => {
//     let items = ""
//     for (item in data) {
//         console.log(data)
//         items += `
//         <div class="card" style="width: 18rem;">
//   <img class="card-img-top" alt="...">

//   <div class="card-body">
//     <h5 class="card-title">${data[item].name}</h5>

//     <p class="card-text">${data[item].username}</p>

//     <p class="card-text">${data[item].email}</p>

//     <p class="card-text">
//       ${data[item].address.street},
//       ${data[item].address.city}
//     </p>

//     <a href="#" class="btn btn-primary">
//       ${data[item].website}
//     </a>
//   </div>
// </div>
//         `
//     }
//     document.getElementById('cardData').innerHTML =items;
// })
// let hackWord = [
//     'Please wait...',
//     'Hacking password...',
//     'Password hacked',
//     'Name hacking...',
//     'Name hacked',
//     'Profile hacking progress...',
//     'Profile hacked',
// ]
// const sleep = async (seconds) => {
//     return new Promise((resolve, reject) => {
//         setInterval(() => { resolve(true) }, seconds * 1000)
//     })
// }
// const showhack = async (message) => {
//     let time =document.getElementById('hack')
//     await sleep(2);
//     console.log(time)
//     time.innerHTML = time.innerHTML+ message +"</br>"
// }
// (async () => {
//     for (let i = 0; i < hackWord.length; i++){
//         await showhack(hackWord[i]); 

//     };
// })();
// Introduction to Object Oriented Programming
// The 4 Pillars of OOP
// Prototype _proto_
// let a= {
//     name2:'ak',
//     email:'ak@gmailc.om',
//     run:()=>{
//         alert('self run')
//     }
// }
// let p = {
//     run:()=>{
//         alert('run')
//     },
//     name:'mindfull'
// }
// a.__proto__ = p;
// a.run()
// console.log(a.name)
// Class in Object :ticket form
// class RailwayForm{
//     submit(){
//         alert(this.name +" Your form is submitted for train number :"+this.trainNo)
//     }
//     cancel(){
//         alert(this.name+" This form is cancelled for train number :"+this.trainNo)
//     }
//     fill(givenname,trainNo){
//         this.name = givenname
//         this.trainNo = trainNo
//         console.log(this.name,this.trainNo)
//     }
// }
// let harryForm = new RailwayForm();
// harryForm.fill('Harray',23424)
// let rohanForm1 = new RailwayForm();
// let rohanForm2 = new RailwayForm();
// rohanForm1.fill('Rohan1',23423)
// rohanForm2.fill('Rohan2',34533)
// harryForm.submit();
// rohanForm1.submit();
// rohanForm2.submit();
// rohanForm1.cancel();
// Cunstructure in JS: always call
// class RailwayForm {
//     constructor(givenname, trainNo) {
//         console.log("consturcture called : " + givenname, trainNo)
//         this.name = givenname
//         this.trainNo = trainNo
//     }
//     submit() {
//         alert(this.name + " Your form is submitted for train number :" + this.trainNo)
//     }
//     cancel() {
//         alert(this.name + " This form is cancelled for train number :" + this.trainNo)
//     }

// }
// let harryForm = new RailwayForm("Harry", 23423);
// let rohanForm1 = new RailwayForm('rohan 1',43488);
// let rohanForm2 = new RailwayForm('rohan 2',34543);
// class RailwayForm {
//     constructor(givenname, trainNo, address) {
//         console.log("consturcture called : " + givenname, trainNo)
//         this.name = givenname
//         this.trainNo = trainNo
//         this.address = address
//     }
//     submit() {
//         alert(this.name + " Your form is submitted for train number :" + this.trainNo)
//     }
//     preview() {
//         alert( "Full preview =>" +this.name + this.trainNo + this.address)
//     }
//     cancel() {
//         alert(this.name + " This form is cancelled for train number :" + this.trainNo);
//         this.trainNo = 0
//     }

// }
// let harryForm = new RailwayForm("Harry", 23423, '23,Pacific Ocean 53443');
// harryForm.preview()
// harryForm.submit()
// harryForm.cancel()
// harryForm.preview()
// Inharitance & extends js
// class Animal {
//     constructor(name, color) {
//         this.name = name
//         this.color = color
//     }
//     run(){
//         console.log(this.name+ ' is running')
//     }
//     shout(){
//         console.log(this.name+ ' is shouting')
//     }
// }
// class Monkey extends Animal{
//     eatBanana(){
//         console.log(this.name+' is eating banana')
//     }
//     hide(){
//         console.log(`${this.name} is hide`)
//     }
// }
// let ani = new Animal('Ele','black')
// let m = new Monkey('Chimpu','orange')
// ani.run()
// m.shout();
// m.hide()
// ani.hide()
//SUPER KEYWORDD
// Programmer class me employee class ko use kar saku isliye super

// class Employee{
//     // ye Programmer cls me use loga
//     // constructor(name){
//     //     console.log(`${name} Employee constructure is here`);
//     //     this.name  = name;
//     // }
//     login(){
//         console.log(`Employee has logged in `)
//     }
//     loginOut(){
//         console.log(`Employee has logged out`)
//     }
//     requestLeaves(leaves){
//         console.log(`Employee has requested ${leaves+1} leaves -Auto approved`)
//     }
// }
// class Programmer extends Employee{
//     // agar parent me he constructure to yaha automaticaly ban jatahe 
//     // constructor(name){ 
//     //     // super(name)
//     //     console.log(`${name} Programmer constructur called`)
//     // }
//     requestCoffee(x){
//         console.log(`Employee has requested ${x} coffees`)
//     }
//     requestleaves(count){
//         console.log(count)
//         super.requestLeaves(count)
//         console.log('One extra is granted')
//     }
// }
// let empe = new Programmer('AANAND')
// empe.login();
// empe.requestleaves(2)
// Static methods
// The static keyword is used to create:
// Class-level properties and methods
// class Animal {
//     constructor(name) {
//         this.name = Animal.capitalize(name);
//     }
//     walk() {
//         console.log('Animal ' + this.name + ' is walking')
//     }
//     static capitalize(name) {
//         return name.charAt(0).toUpperCase() + name.substr(1, name.length)
//     }
// }
// j = new Animal('jjck')
// j.walk();
// console.log(j.capitalize('sdfsd')) this dosent work
// class MathUtils {
//   static add(a, b) {
//     return a + b;
//   }
// }
// console.log(MathUtils.add(2, 3));
// getters,setters and instanceof operator in js
// class Animal {
//     constructor(name){
//         this._name = name
//     }
//     fly(){
//         console.log("Mai ud raha hu")
//     }
//     get name(){
//         return this._name
//     } 
//     set name(newName){
//         return this._name = newName
//     }
// }
// class Rabbit extends Animal{
//     eatCarrot(){
//         console.log("Eat carrot")
//     }
// }

// let a = new Rabbit('Luci');
// // a.fly()
// console.log(a.name)
// a.name = 'jack'
// console.log(a.name)
// let b = 12;
// // console.log(a instanceof Animal)
// // console.log(b instanceof Animal)
// console.log(a instanceof Rabbit)
// console.log(a instanceof Animal)
// class Complex{
//     constructor(num,imagine){
//         this.real = num;
//         this.imagine = imagine
//     }
//     add(num){
//        this.real = this.real + num.real
//        this.imagine = this.imagine + num.imagine
//     }
//     get real(){
//         return this._real
//     }
//     set real(newReal){
//         this._real = newReal
//     }
//     get imagine(){
//         return this._imagine
//     }
//     set imagine(newImage){
//         this._imagine = newImage
//     }
// }
// let a = new Complex(2,3);
// a.real = 10
// a.imagine = 20
// console.log(a.real,a.imagine)

// let a= new Complex(2,4);
// let b = new Complex(6,4)
// a.add(b)
// console.log(a)
// console.log(a.real,a.imagine)
// class Human {
//     constructor(name,favfood){
//         this.name = name;
//         this.favfood= favfood
//     }
//     walk(){
//         console.log(`${this.name} : Human is walking`)
//     }
// }
// class Student extends Human{
//     walk(){
//         console.log(`${this.name} Student is walking`)
//     }
// }
// let o  = new Student('Annu')
// o.walk()
// console.log(o instanceof Human)
// let todoTitle = document.getElementById('title')
// let todoDesc = document.getElementById('desc')
// let submitBtn = document.getElementById('submit')
// let deleteBtn = document.getElementById('delete')
// let todolist = document.getElementById('todo')
// submitBtn.addEventListener('click', () => {

//     console.log(todoTitle.value)
//     localStorage.setItem('todo',JSON.stringify([todoTitle.value,todoDesc.value]));
//     todolist.innerHTML =`
//     <h2>${todoTitle.value}</h2>
//     ,<p>${todoDesc.value}</p>
//     `
//     todoTitle.value =''
//     todoDesc.value = ''
// })

// deleteBtn.addEventListener('click', () => {

//     localStorage.removeItem('todo')
//      todolist.innerHTML =''
// })
// IIFE Immidiatly involked function expretion
// async await 
// let a = ()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             resolve(23)
//         }, 2000);
//     })
// }
// ( async()=>{
//     let awats = await a()
//     console.log(awats)
//     let awaits2 = await a()
//     console.log(awaits2)
//     let awat3 = await a()
//     console.log(awat3)
// })()
// Destructuring assignment and Spred Operater
// let arr = [3, 5, 4, 9, 7, 3, 1]
// let [a, b,...rest] = arr;
// console.log(a,b,rest);
// let [a, , ,...rest] = arr;
// console.log(a,rest)
// let { a, b } = { a: 23, b: 54 }
// console.log(a, b)
// Spreed operation
// let arr1 = [3, 5, 1];
// // let obj1 = {...arr1}
// // console.log(obj1)
// function add(a, b, c) {
//     return a + b + c
// }
// console.log(add(...arr1))
// let obj2 ={
//     name:'aanand',
//     email:'aanand@gmail.com'
// }
// console.log({...obj2,name:'ak'})
// console.log({name:'ak',...obj2})
// Local global and scope in js
// let have block scope
// {let a =23;}
// console.log(a)
// function ax(){
//     let a = 9;
//     console.log(a);
// }
// console.log(a)
// ax()
// Hoisting in js
// hames declaration hoist hote he initialization nahi
// console.log(a)
// greet()
// function greet(){
//     console.log('Good morning guys')
// }
// // var a = 9;
// // let a = 9;
// const a = 9;
// console.log(a)

// function expretion and class expretions are not hoisted
// hello()
// const hello =()=>{
//     console.log('Hello word')
// }
// {
//     const a = 23;
//     console.log(a)
// }
// const a = 34;
// console.log(a)
// closures in js
// message = 'good evening'
// function hello1() {
//     let message = 'good morning out'
//     {
//         let message = 'good morning'
//         console.log('In the block ' + message)
//     }
//     // lexical invorionment
//     console.log('Out the block '+message);
//     let c = function hellow2(){
//         console.log('Hellow c'+ message)
//     }
//     message ='uth jao'
//     return c
// }
// c = hello1()
// c()
// function returnFunc() {
//     let x = () => {
//         let a1 = 1;
//         console.log(a1)
//         let y = () => {
//             // let a1 = 2;
//             console.log(a1)
//             let z = () => {
//                 // let a1 = 3;
//                 console.log(a1)
//             }
//             z()
//         }
//         a1= 999
//         y()
//     }
// return x
// }
// let a = returnFunc()
// a()
// const hello = ()=>console.log('Hello');console.log('first')
// const hello = (name,greeting) =>console.log('Hello',name,greeting);
// hello('ak','good morning')
// const x = {
//     name:'ak',
//     role:'js developer',
//     show:function(){
//         console.log(`This dev name is ${this.name}\nrole is ${this.role}`)
//     }
// }
// x.show()
// const a = (text)=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve(text)
//         })
//     })
// }
// (async()=>{
//     let wait= await a('hellow');
//     console.log(wait)
//     let wait2 = await a('world');
//     console.log(wait2)
// })()
// let arr = [2,3,5,6];
// function printArr(a,b,c){
//     return a+b+c
// }
// console.log(printArr(...arr))
// function simple(p,r,t){
//     return p*r*t/100;
// }
// console.log(simple(100,2,1))
// class Password {
//     custructor() {
//         console.log('welcome to password genarator')
//         this.pass = ''
//     }
//     generate(passLength) {
//         let char = 'abcdefghijklmnopqrstuvwxyz';
//         let speacial = "~@#$%^&*()_+:";
//         let nums = '1234567890';
//         let a = 0;
//         if (passLength < 3) {
//             console.log('pass should be greater then 3')
//         } else {
//             debugger
//             while (a < passLength) {
//                 this.pass += char[Math.floor(Math.random() * char.length)]
//                 this.pass += speacial[Math.floor(Math.random() * speacial.length)]
//                 this.pass += nums[Math.floor(Math.random() * nums.length)]
//                 a += 3
//             }
//             this.pass = this.pass.substr(0, passLength)
//             return this.pass;
//         }
//     }

// }
// let p = new Password()
// console.log(p.generate(4))
// let pay  = new Audio('melody.wav');
// setInterval(()=>{
//     pay.play();
// },2000)
// js on the server
// NPM
// node dekhega package.json ke andar or sahi dependensi install kar dega
// Yarn package manager;
// modules in js

// const regex = /very/g;
// const name = 'harry is very very good person is very good boy'
// console.log(name.replace(regex,'VERY'))
// Single threaded
// non bloacking
// asynchronouce
// concurrent language
// function playing() {
//     let pay = new Audio('melody.wav');
//     pay.play();

// }
// setTimeout(() => {
//     playing()
//     console.log('playing audio')
// }, 2000);
// PDF web app node js