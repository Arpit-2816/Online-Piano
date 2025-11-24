var h1=document.querySelector("h1")
var main=document.querySelector("main")
var keys=document.querySelectorAll(".a")



var audio=[
    {
        aud:"1",
        tune:'./64.mp3'
    },
     {
        aud:"2",
        tune:'./65.mp3'
    },{
        aud:"3",
        tune:'./metro-hi-final.mp3'
    },
     {
        aud:"4",
        tune:'./65.mp3'
    },{
        aud:"5",
        tune:'./64.mp3'
    },
     {
        aud:"6",
        tune:'./65.mp3'
    },{
        aud:"7",
        tune:'./64.mp3'
   },
     {
        aud:"8",
        tune:'./metro-hi-final.mp3'
    },{
        aud:"9",
        tune:'./64.mp3'
    },
     {
        aud:"0",
        tune:'./65.mp3'
    },
    {
        aud:"a",
        tune:'./24.mp3'
    },
    {
        aud:"b",
        tune:'./29.mp3'
    },
    {
        aud:"c",
        tune:'./36.mp3'
    },
     {
        aud:"d",
        tune:'./41.mp3'
    },
     {
        aud:"e",
        tune:'./48.mp3'
    },
     {
        aud:"f",
        tune:'./53.mp3'
    },
     {
        aud:"g",
        tune:'./60.mp3'
    },
     {
        aud:"h",
        tune:'./69.mp3'
    },
     {
        aud:"i",
        tune:'./72.mp3'
    },
     {
        aud:"j",
        tune:'./77.mp3'
    },
     {
        aud:"k",
        tune:'./79.mp3'
    },
     {
        aud:"l",
        tune:'./84.mp3'
    },
     {
        aud:"m",
        tune:'./96.mp3'
    },
     {
        aud:"n",
        tune:'./metro-hi-final.mp3'
    },
     {
        aud:"o",
        tune:'./65.mp3'
    },
     {
        aud:"p",
        tune:'./metro-hi-final.mp3'
    },
     {
        aud:"q",
        tune:'./96.mp3'
    },
     {
        aud:"r",
        tune:'./65.mp3'
    },
     {
        aud:"s",
        tune:'./24.mp3'
    },
     {
        aud:"t",
        tune:'./53.mp3'
    },
     {
        aud:"u",
        tune:'./24.mp3'
    },
     {
        aud:"v",
        tune:'./96.mp3'
    },
     {
        aud:"w",
        tune:'./metro-low-final.mp3'
    },
     {
        aud:"x",
        tune:'./24.mp3'
    },
     {
        aud:"y",
        tune:'./69.mp3'
    },
     {
        aud:"z",
        tune:"./84.mp3"
    },
     {
        aud:"-",
        tune:"./84.mp3"
    },
     {
        aud:"=",
        tune:'./metro-low-final.mp3'
    }
]

keys.forEach(function(key){
    key.addEventListener("click",function(){

 let press=key.textContent.toLowerCase()
 h1.textContent="Now Playing...🎵"+   press
 
  audio.forEach(function(event){
    if(event.aud===press){
             
    var song=new Audio(event.tune)
    song.play()
        
    }     
 })
 
})

})
