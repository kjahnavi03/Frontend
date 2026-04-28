let input = document.querySelector('#input');
let  btn = document.querySelector('#btn');
let list = document.querySelector('#list');

btn.addEventListener('click',(ele)=>{
    let li = document.createElement('li');
    list.appendChild(li);
    let inputData = input.value;
    li.innerHTML=`${inputData} <button class="delete">Delete</button> <button class="complete">Completed</button>`;

    li.querySelector(".delete").addEventListener("click",()=>{
        li.remove();
    })

    li.querySelector(".complete").addEventListener("click",()=>{
        li.inputData.style.textDecoration="line-through";
    })
})