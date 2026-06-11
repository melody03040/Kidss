function checkTask(){

let tasks =
document.querySelectorAll(
'input[type="checkbox"]'
);

let total = 0;

tasks.forEach(task => {
if(task.checked){
total++;
}
});

document.getElementById(
"stars"
).innerText = total;

if(total === tasks.length){

alert(
"🎉 恭喜！全部任務完成！"
);

}

}