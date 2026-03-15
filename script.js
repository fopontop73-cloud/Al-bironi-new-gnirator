const bank = {

names:["أحمد","سلمى","مريم","حسن","ليلى"],

jobs:["طبيب","مهندس","معلم","ممرضة","صيدلي"],

cars:["تويوتا","نيسان","كيا","هيونداي","فولكس"],

drinks:["قهوة","شاي","عصير","حليب","ماء"],

fruits:["تفاح","موز","برتقال","عنب","مانجو"]

};



function pickCategories(size){

const keys = Object.keys(bank);

return shuffle(keys).slice(0,size);

}



function shuffle(arr){

return arr.sort(()=>Math.random()-0.5);

}



function buildSolution(categories,size){

let solution=[];

for(let i=0;i<size;i++){

let row={};

categories.forEach(cat=>{
row[cat]=bank[cat][i];
});

solution.push(row);

}

return shuffle(solution);

}



function clueDirect(a,b){

return `${a} هو ${b}`;

}



function clueOwnership(a,b){

return `${a} صاحب ${b}`;

}



function clueNegative(a,b){

return `${a} ليس ${b}`;

}



function clueNeighbor(a,b){

return `${a} بجوار ${b}`;

}



function generateClues(solution,categories,difficulty){

let clues=[];

let size=solution.length;

solution.forEach(row=>{

let name=row.names;

if(row.jobs) clues.push(clueDirect(name,row.jobs));

if(row.cars) clues.push(clueOwnership(name,row.cars));

if(row.drinks) clues.push(`${name} يفضل ${row.drinks}`);

if(row.fruits) clues.push(`${name} يحب ${row.fruits}`);

});

if(difficulty==="hard"){

let a=solution[0].names;

let b=solution[1].names;

clues.push(clueNeighbor(a,b));

}

return shuffle(clues).slice(0,size+1);

}



function buildQuestion(solution){

let row=solution[Math.floor(Math.random()*solution.length)];

return `من هو صاحب "${row.cars}" ؟`;

}



function generatePuzzle(){

let size=parseInt(document.getElementById("size").value);

let difficulty=document.getElementById("difficulty").value;

let categories=pickCategories(size);

if(!categories.includes("names")) categories[0]="names";

let solution=buildSolution(categories,size);

let clues=generateClues(solution,categories,difficulty);

let question=buildQuestion(solution);

display(categories,clues,question);

}



function display(categories,clues,question){

let g=document.getElementById("groups");

g.innerHTML="";

categories.forEach(c=>{
g.innerHTML+=`<div>- ${translate(c)}</div>`;
});

let c=document.getElementById("clues");

c.innerHTML="";

clues.forEach((cl,i)=>{
c.innerHTML+=`<div>${i+1}) ${cl}</div>`;
});

document.getElementById("question").innerHTML=question;

}



function translate(key){

const map={
names:"الأسماء",
jobs:"المهن",
cars:"السيارات",
drinks:"المشروب المفضل",
fruits:"الفاكهة المفضلة"
};

return map[key];

}