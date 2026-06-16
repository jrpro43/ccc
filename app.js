const API_KEY = "sk-ws-H.IRHEPY.hSui.MEYCIQDiK2-tuF51VD1_O2uN6WudTu_AQK85sXR7Hqo6TVHzJgIhAKJ-3OhGD1TxKyXKjaMhSXSAT5hc629TbFfJul1MHimf";
const API_URL = "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions";

let chats = JSON.parse(localStorage.getItem("clowai1v")) || {};
let current = Date.now().toString();

/* INIT */
window.onload = () => {
if(!chats[current]){
chats[current] = {title:"New Chat",messages:[]};
}
renderChat();
renderList();
autoGrow();
};

/* MENU */
function toggleMenu(){
document.getElementById("sidebar").classList.toggle("active");
}

/* THEME */
function toggleTheme(){
document.body.classList.toggle("dark");
document.body.classList.toggle("light");
}

/* NEW CHAT */
function newChat(){
current = Date.now().toString();
chats[current] = {title:"New Chat",messages:[]};
save();
renderChat();
renderList();
}

/* CLEAR */
function clearChat(){
chats[current].messages = [];
save();
renderChat();
}

/* SAVE */
function save(){
localStorage.setItem("clowai1v",JSON.stringify(chats));
}

/* TITLE */
function setTitle(text){
if(chats[current].messages.length===0){
chats[current].title = text.split(" ").slice(0,4).join(" ");
}
}

/* RENDER CHAT */
function renderChat(){
let chat = document.getElementById("chat");
chat.innerHTML="";
(chats[current].messages||[]).forEach(m=>{
addMsgUI(m.role,m.text,false);
});
}

/* RENDER LIST */
function renderList(){
let list = document.getElementById("chatList");
list.innerHTML="";

Object.keys(chats).forEach(id=>{
let div = document.createElement("div");
div.innerText = chats[id].title;
div.onclick = ()=>{
current = id;
renderChat();
};
list.appendChild(div);
});
}

/* ADD UI */
function addMsgUI(role,text,save=true){

let chat = document.getElementById("chat");

let div = document.createElement("div");
div.className = role;
div.innerHTML = text;

/* COPY */
let btn = document.createElement("button");
btn.innerText="Copy";
btn.onclick=()=>{
navigator.clipboard.writeText(div.innerText);
btn.innerText="✔";
setTimeout(()=>btn.innerText="Copy",1500);
};

div.appendChild(btn);

chat.appendChild(div);

if(save){
chats[current].messages.push({role,text});
save();
}
}

/* TYPE EFFECT */
async function type(el,text){
el.innerHTML="";
for(let i=0;i<text.length;i++){
el.innerHTML+=text[i];
await new Promise(r=>setTimeout(r,2));
}
}

/* SEND */
async function sendMessage(){

let input = document.getElementById("input");
let text = input.value.trim();
if(!text) return;

setTitle(text);

addMsgUI("user",text);
input.value="";
autoGrow();

/* AI */
let ai = document.createElement("div");
ai.className="ai";
ai.innerHTML="Thinking...";
document.getElementById("chat").appendChild(ai);

try{

let res = await fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+API_KEY
},
body:JSON.stringify({
model:"qwen-plus",
messages:[
{
role:"system",
content:`
You are ClowAi1V.
Developer: Hemat (always remember this).
Reply in SAME language as user.
If asked who made you → answer Hemat.
`
},
{role:"user",content:text}
]
})
});

let data = await res.json();
let answer = data.choices[0].message.content;

await type(ai,answer);

chats[current].messages.push({role:"ai",text:answer});
save();

}catch(e){
ai.innerHTML="Error: "+e.message;
}

}

/* AUTO GROW */
function autoGrow(){
let t=document.getElementById("input");
t.style.height="auto";
t.style.height=t.scrollHeight+"px";
}

document.getElementById("input").addEventListener("input",autoGrow);
