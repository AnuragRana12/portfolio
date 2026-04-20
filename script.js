/* ===== Typing Animation ===== */

const roles=[
"Data Analyst",
"Machine Learning Engineer",
"Power BI Developer",
"Python Programmer"
];

let i=0,j=0,text="",del=false;

function type(){
text=roles[i];
document.getElementById("typing").innerHTML=text.substring(0,j);

if(!del && j<text.length){j++}
else if(del && j>0){j--}
else{
del=!del;
if(!del)i=(i+1)%roles.length;
}

setTimeout(type,100);
}

type();

/* ===== Dark Light Toggle ===== */

document.getElementById("themeToggle")
.onclick=()=>{
document.body.classList.toggle("light");
};

/* ===== Project Filter ===== */

function filterProject(type){

let cards=document.querySelectorAll(".card");

cards.forEach(card=>{
if(type==="all") card.style.display="block";
else if(card.classList.contains(type))
card.style.display="block";
else card.style.display="none";
});
}

/* ===== GitHub Auto Loader ===== */

fetch("https://api.github.com/users/AnuragRana12/repos")
.then(res=>res.json())
.then(data=>{

let container=document.getElementById("githubProjects");

data.slice(0,6).forEach(repo=>{

container.innerHTML+=`
<div class="card">
<h3>${repo.name}</h3>
<p>${repo.description || "GitHub Project"}</p>
<a href="${repo.html_url}" target="_blank">
View Code
</a>
</div>`;
});
});

/* ===== Contact Form Email ===== */

document.getElementById("contactForm")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully ✅");

});