let SearchOpen = document.getElementById('searchOpen');
let removeSearch = document.getElementById('removeSearch');
let searchInput = document.querySelector('.searchInput');
searchInput.style.display = 'none';
SearchOpen.addEventListener('click', () => {
    if (searchInput.style.display == 'none') {
        searchInput.style.display = 'flex';
    }
})

removeSearch.addEventListener('click', () => {
    if (searchInput.style.display == 'flex') {
        searchInput.style.display = 'none';
    } else {
        searchInput.style.display = 'flex';
    }
})


let posts = [{
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/1.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/2.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/3.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/4.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/5.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/6.jpg',
        label: "cookies"
    },
    {
        title: "Browny Cookies",
        desc: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore laudantium tempora ea expedita consequatur dolores doloribus, numquam sit odio eveniet non fugit. Repellat molestiae deserunt expedita ea nemo, repellendus quisquam!",
        link: "https://google.com/",
        bgImg: './img/7.jpg',
        label: "cookies"
    }
];

let currentSlide = 0;
let showSlide = (slideIndex) => {
    let slide = posts[slideIndex];
    document.querySelector('.bannerTitle').textContent = slide.title;
    document.querySelector('.bannerPara').textContent = slide.desc;
    document.querySelector('.bannerBtn').href = slide.link;
    document.querySelector('.bannerImg').style.background= `url('${slide.bgImg}') no-repeat center center / cover`;
}
showSlide(currentSlide)

let BannerPosts = document.querySelector('.bannerCards');

let BannerPostsCards = () => {
    let updatesSlider = () => {
        BannerPosts.innerHTML = ``;
        for (let i = currentSlide; i < currentSlide + 6; i++) {
            let post = posts[i % posts.length];
            let postElement = document.createElement('a');
            postElement.classList.add('banner-Card');
            postElement.classList.add('flex');
            postElement.href = `${post.link}`;
            postElement.innerHTML = `
                <img src="${post.bgImg}" />
                    <div class="bCardInfo">
                        <span>${post.label}</span>
                        <h3>${post.title}</h3>
                    </div>
            `
            BannerPosts.appendChild(postElement);
        }
    }

    let LeftBtn=document.getElementById('sLeft')
    let RightBtn=document.getElementById('sRight')


    LeftBtn.addEventListener('click',()=>{
        currentSlide=(currentSlide - 6 + posts.length) % posts.length;
        updatesSlider()
        showSlide(currentSlide)
    })

    RightBtn.addEventListener('click',()=>{
        currentSlide=(currentSlide + 6) % posts.length;
        updatesSlider()
        showSlide(currentSlide)
    })

    updatesSlider()
};
BannerPostsCards();

let nextSlide=()=>{
    currentSlide=(currentSlide+1)% posts.length;
    showSlide(currentSlide);
    BannerPostsCards(currentSlide);
}

setInterval(nextSlide,3000)