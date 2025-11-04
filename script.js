const images=[
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7stvvpajx8Ox_3sIDm0d9VR-Sat7QmvBHRg&s",
    "https://images.squarespace-cdn.com/content/v1/5f5dd6517a64f425925bad92/a2c88bcf-0946-4cb0-9535-7022b98f81c0/ZZZR1956-scaled-2.",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUR48ye0TOO1oggMVkiKU4Qy9qB7jtcx0msQ&s"
]
let i=0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(() => {
    i++;
    if(i>=images.length){

        i=0;
    }
    slide.src=images[i];



},3000);