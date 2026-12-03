// ------------------------------------hoisting------------------------------

// console.log(a)

// var a = 3
// console.log(a)
// show()
// function show(){
//     console.log("hyee student")
// }

// console.log(show1)
// var show1=()=>{
//     console.log("hyee bruhhh")
// }
// show1()

// -----------------------------------------------------------------

// tdz

// -----------------------------------------------------------------

// lacical scope

// let data = "hyeee"

// function parent(){
//     let data = "nisha"
//     function child (){
//     let data = "tanya"
//         console.log(data)
//     }
//     child()
// }
// parent()

// -------------------------------------------
// closours

// problem without closer 
// let cunt = 0

// function cunter(){
//     let cunt = 0
//     cunt = cunt + 1
//     console.log(cunt)
// }

// cunter()
// cunter()
// cunter()

// -------------------------------------------------------------------------
// solution with closer 

function parent(){
        let cunt = 0
    function cunter (){
        cunt = cunt + 1
        console.log(cunt)
    }
    return cunter

}
res = parent()
res()
res()
res()

console.dir(res)

// -------------------------------------------------------------------------

