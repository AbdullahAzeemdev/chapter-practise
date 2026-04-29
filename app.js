// console.log("ma chala")

let Name = document.getElementById("name");
let email = document.getElementById("email");
function submitHandler(e){
    //  console.log("submit",e)
     e.preventDefault()
//      console.log(userName.value)
//      console.log(useremail.value)

     if(!email.value.trim()  || !Name.value.trim() ){
        console.log("feild are required")
        Swal.fire({
           icon: "error",
           title: "Oops...",
           text: "feild are required!",
//   footer: "<a href=\"#\">Why do I have this issue?</a>"
                });
     }else{
        console.log("fom submit")
     }

}



// let age = 12;

let expand = document.getElementById("expand")
let para = document.getElementById("paragrahp")


let text = para.innerText;
let shortText = text.slice(0,20) + "...";

para.innerText = shortText;

expand.addEventListener("click",function(){
    if(para.innerText == shortText){
        para.innerText = text;
        expand.innerText = "see less";
    }else{
        para.innerText = shortText;
        expand.innerText = "see more";
    }
})







let image = document.getElementById("image");

// image.addEventListener("mouseover",function(){
//     image.classList.add("hidden");
// })

// image.addEventListener("mouseout",function(){
//   image.classList.remove("hidden");
// })

// let image = document.getElementById("image");

image.addEventListener("mouseover",function(){
    image.src="https://images.unsplash.com/photo-1469474968028-56623f02e42e";
    image.style.width="20%"
}) ;

image.addEventListener("mouseout",function(){
    image.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ4ZCmArZWdoKj9ISW0Am9wHG7EuJTBHvYYw&s";
})