let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
let editIndex = -1;

const contentBox = document.getElementById("content");
const counter = document.getElementById("counter");

contentBox.addEventListener("input", () => {
    counter.innerText =
    contentBox.value.length + " Characters";
});

displayBlogs();

function saveBlog() {

    const title =
    document.getElementById("title").value;

    const content =
    document.getElementById("content").value;

    if(title==="" || content===""){
        alert("Please fill all fields");
        return;
    }

    const blog = {
        title,
        content,
        date:new Date().toLocaleString()
    };

    if(editIndex === -1){
        blogs.unshift(blog);
    }
    else{
        blogs[editIndex]=blog;
        editIndex=-1;
    }

    localStorage.setItem(
    "blogs",
    JSON.stringify(blogs));

    document.getElementById("title").value="";
    document.getElementById("content").value="";
    counter.innerText="0 Characters";

    displayBlogs();
}

function displayBlogs(){

    let output="";

    blogs.forEach((blog,index)=>{

        output += `
        <div class="blog-card">

        <h3>${blog.title}</h3>

        <p>${blog.content}</p>

        <div class="date">
        ${blog.date}
        </div>

        <div class="actions">

        <button class="edit-btn"
        onclick="editBlog(${index})">
        Edit
        </button>

        <button class="delete-btn"
        onclick="deleteBlog(${index})">
        Delete
        </button>

        </div>

        </div>
        `;
    });

    document.getElementById("blogs").innerHTML = output;
}

function deleteBlog(index){

    if(confirm("Delete this blog?")){

        blogs.splice(index,1);

        localStorage.setItem(
        "blogs",
        JSON.stringify(blogs));

        displayBlogs();
    }
}

function editBlog(index){

    document.getElementById("title").value =
    blogs[index].title;

    document.getElementById("content").value =
    blogs[index].content;

    editIndex=index;

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

function searchBlogs(){

    let search =
    document.getElementById("search")
    .value.toLowerCase();

    let cards =
    document.querySelectorAll(".blog-card");

    cards.forEach(card=>{

        let text =
        card.innerText.toLowerCase();

        if(text.includes(search)){
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }
    });
}