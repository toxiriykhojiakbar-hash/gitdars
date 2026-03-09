const getuser = async () => {
    let user = await fetch("http://localhost:3000/products")
    let result = await user.json()
    renderUser(result)

    console.log(result);
    
}
getuser()
function renderUser(data) {
    let wrapper = document.querySelector(".wrapper")

    data.forEach((e) => {
        let card = document.createElement("div")
        card.classList = "card"
        card.innerHTML = `
        <div class="w-[200px] p-5 bg-blue-600 rounded-[15px]">
        <img class="w-[120px] h-[100px]" src="${e.image}">
        <h2 class="text-green-500"><span class="font-bold">Title:</span>${e.title}</h2>
        <h2 class="text-yellow-400"><span class="font-bold">Price:</span>${e.oldPrice}</h2>
        <h2 class="text-green-500"><span class="font-bold">Rating:</span>${e.reviews}</h2>
        <h2 class="text-yellow-500"><span class="font-bold">Description:</span>${e.description.slice(0,20)}</h2>
        </div>
        `

        wrapper.append(card)
    })
}


const search = document.getElementById("search")

search.addEventListener("input", async () => {
    let user = await fetch("http://localhost:3000/products")
    let data = await user.json()
    let filtered = data.filter((item) =>
        item.title.toLowerCase().includes(search.value.toLowerCase())
)

    document.querySelector(".wrapper").innerHTML = ""
    renderUser(filtered)

})


const swiper = new Swiper(".mySwiper", {
  slidesPerView: "auto",
  spaceBetween: 20,
  loop: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});




