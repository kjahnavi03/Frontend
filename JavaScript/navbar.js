let container = document.createElement("div");
container.classList.add("container");
document.body.appendChild(container);

// fetch("https://fakestoreapi.com/products/category/electronics")
//     .then(res => res.json())
//     .then(data => {
//         data.forEach(product => {
//             let card = document.createElement("div");
//             card.classList.add("card");

//             card.innerHTML = `
//                 <img src="${product.image}" alt="">
//                 <h4>${product.title}</h4>
//                 <p>$${product.price}</p>
//             `;

//             container.appendChild(card);
//         });
//     })
//     .catch(err => console.log(err));

    async function fetchData() {
        let data = await fetch("https://fakestoreapi.com/products/category/electronics");
        let jsonData = await data.json();

        jsonData.forEach((ele)=>{
            let div = document.createElement('div');
            let img = document.createElement('img');
            let h2 = document.createElement('h2');

            img.src = ele.image;
            h2.textContent=ele.title;

            div.appendChild(img);
            div.appendChild(h2);
            container.appendChild(div);
        });
        
    }
fetchData();

let btn = document.getElementsByTagName('button');
btn.addEventListener('click',()=>{
    document.body.style.background="black";
})