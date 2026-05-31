// COMMON JS
// const hello =()=>{
//     console.log('hello')
// }
// const hellow2 = (name)=>{
//     console.log(`name is ${name}`)
// }
// module.exports = {hello,hellow2};
//ES6 MODULES Export
export const hello =()=>{
    console.log('hello')
}
export const hellow2 = (name)=>{
    console.log(`name is ${name}`)
}
const harry = ()=>{
    console.log('hello ' + 'harry')
}
export default  harry;