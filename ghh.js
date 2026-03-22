var popuplay=document.querySelector(".popoverlay")
var popupbox=document.querySelector(".box")
var popup=document.getElementById("popup")
popup.addEventListener("click",function(){
    popuplay.style.display="block"
    popupbox.style.display="block"
})

var cancelbook=document.getElementById("cancelpopup")

cancelbook.addEventListener("click",function(event){
    event.preventDefault()
    popuplay.style.display="none"
    popupbox.style.display="none"
})

//contain,addpopup,one,two,three

var cointa=document.querySelector(".mainn")
var addbook=document.getElementById("addpopup")
var booktitleinput=document.getElementById("one")
var authorinput=document.getElementById("two")
var descripinput=document.getElementById("three")


addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","contain")
    div.innerHTML=`<h2>${booktitleinput.value}</h2>
    <h5>${authorinput.value}</h5><p>${descripinput.value}</p><button onclick="four(event)">cancel</button>`  
    cointa.append(div)
    popuplay.style.display="none"
    popupbox.style.display="none"
    
})
function four(event){

    event.target.parentElement.remove()
}