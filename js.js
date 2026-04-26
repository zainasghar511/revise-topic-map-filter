const mobiles = [
{brand:"Samsung",model:"S23",price:200000,camera:"50MP"},
{brand:"Apple",model:"i phone 15",price:150000,camera:"48MP"},
{brand:"Xiaomi",model:"Redmi Note 12",price:50000,camera:"108MP"},
{brand:"Samsung",model:"A54",price:200000,camera:"50MP"},
{brand:"Google",model:"Pixels 8",price:180000,camera:"12MP"},
]
const inputsearch = document.querySelector("input")
const searchbtn = document.querySelector(".button")
const underbtn = document.querySelector(".btn")
const div = document.querySelector("#main")
const totalbtn = document.querySelector(".total")
const display = document.querySelector(".displayd")
const discountinput = document.querySelector(".dis")
const discountbtn = document.querySelector(".discount")
const h3 = document.querySelector("h3")


 function displaymobile(dataarray){
    div.innerHTML="";
    dataarray.map((mobile)=>{
        const Card = document.createElement("div")
        Card.style.border ="1px solid #ccc"
        Card.style.padding ="10px"
        Card.style.margin ="10px"
 Card.innerHTML = `
 <h3>${mobile.brand}.${mobile.model}</h3>
  <p>Price:${mobile.price}</p>
  <p>Camera:${mobile.camera}</p>
  `;
  div.appendChild(Card)
    })
 }
inputsearch.addEventListener("input",(e)=>{
const val = e.target.value.toLowerCase();
const filter = mobiles.filter((item)=>{
    return item.brand.toLowerCase().includes(val);
})
displaymobile(filter)
})
underbtn.addEventListener("click",()=>{
    const cheep = mobiles.filter((item)=>{
        return item.price <150000;
    });
    displaymobile(cheep)
})
searchbtn.addEventListener("click",()=>{
    displaymobile(mobiles);
})
;
totalbtn.addEventListener("click",()=>{
const totalbill = mobiles.reduce((gullak,item)=>{
    return gullak+item.price
},0)
display.innerText ="pkr"+totalbill
})
discountbtn.addEventListener("click",()=>{
 const total = mobiles.reduce((gullak,item)=>
    gullak+item.price,0);
    const userprcent = document.querySelector(".dis").value;
    const discountamount = (total *userprcent)/100;
    const final = total - discountamount;
    discountinput.innerText =`
    Final Bill after ${userprcent}%off:Pkr${final}`;
    h3.innerText = "After discount"+final
 })


























// const button = document.querySelector(".button")
// const data = document.querySelector("#main")
// const input = document.querySelector("input")
// const btn = document.querySelector(".btn")
// const post=[
//   {  user:"Ali",
//     content:"coding iss life",
//     like :25,
//     tags : ["#javascript","#web"]
//   },
//    {  user:"Zain",
//     content:"Learning.map()",
//     like :50,
//     tags : ["#coding","#web"]
//   },
//    {  user:"Hamza",
//     content:"Textile",
//     like :55,
//     tags : ["Desgin","#web"]
//   }
// ]

// function display(arraydiplay){
//     data.innerHTML="";
//     arraydiplay.map((item)=>{
//             const card = document.createElement("div")
//     if(item.like>30){
//         card.style.color = "red"
//         card.style.border = "2px solid red"
//     }
// card.innerHTML =`
// <h2>Name;${item.user}</h2>
// <p>${item.content}</p>
// <small>like:${item.like}</small>
// <div>Tags:${item.tags.join("")}</div>`;

//     data.appendChild(card)
//     })
// }
// button.addEventListener("click",()=>{
//     if(button.innerText==="hide"){
//         data.innerHTML="";
//         button.innerText = "show my fide"
//     }else{
//         display(post);
//         button.innerText="hide"
//     }
// })
//  input.addEventListener("click",(e)=>{
//     const val = e.target.value.toLowerCase();
//     const filter = post.filter((item)=>{
//         return item.user.toLowerCase().includes(val);
//     })
// ;
// display(filter);

//  button.innerText="hide"
//  });










