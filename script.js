async function translateText(){



let text =
document.getElementById("text").value;



let from =
document.getElementById("from").value;



let to =
document.getElementById("to").value;



let output =
document.getElementById("output");



if(text.trim()==""){


output.innerHTML="Write something first";


return;


}



output.innerHTML="⏳ Translating...";



try{


let response = await fetch(

`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`

);



let data = await response.json();



output.innerHTML =

data.responseData.translatedText;



}


catch{


output.innerHTML="❌ Translation error";


}



}





function swap(){


let from =
document.getElementById("from");

let to =
document.getElementById("to");



let temp=from.value;


from.value=to.value;


to.value=temp;



}





function countText(){


let text =
document.getElementById("text").value;


document.getElementById("count").innerHTML =

text.length;


}




function copyText(){


let text =
document.getElementById("output").innerText;



navigator.clipboard.writeText(text);



alert("Copied ✅");


}