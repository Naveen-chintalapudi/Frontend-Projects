var inpuTag=document.getElementById('passTag');
var mouth=document.getElementById('mouth');
var face=document.getElementById('face');
var mouthBlend=document.getElementById('mouthBlend');
var leftEyeContainer=document.getElementById('leftEyeBall');
var rightEyeContainer=document.getElementById("rightEyeBall");


inpuTag.addEventListener('input' ,function(){
    var inpVal=inpuTag.value;
    var inpValLen=inpVal.length;
    if(inpValLen==0){
        console.log('def Exp');
        mouth.style.alignItems='start'
        face.style.backgroundColor='yellow'
        mouthBlend.style.backgroundColor='yellow'
        face.style.boxShadow='0.5vw 0.5vw 0.5vw black, inset -0.5vw -0.5vw 2vw rgb(170,130,0)'
        face.style.animation='none'
        leftEyeContainer.style.left='0vw'
        rightEyeContainer.style.left='0vw'
        leftEyeContainer.style.top='0vw'
        rightEyeContainer.style.top='0vw'


    }
    else if(inpValLen>0 && inpValLen<=10){

        console.log('sad and anger exp');
        mouth.style.alignItems='end'
        face.style.backgroundColor='red'
        mouthBlend.style.backgroundColor='red'
        face.style.boxShadow='0.5vw 0.5vw 0.5vw black, inset -0.5vw -0.5vw 2vw darkred'
        face.style.animation='sadAnimation 80ms ease-in-out 0s 6 alternate'
        // face.style.animation='none'
        leftEyeContainer.style.left='-1vw'
        rightEyeContainer.style.left='-1vw'
        leftEyeContainer.style.top='2vw'
        rightEyeContainer.style.top='2vw'
        mouthBlend.style.display='block'
        mouth.style.transform='scale(1)'


    }
    else if(inpValLen>10 && inpValLen<=25){
        mouth.style.alignItems='start'
        face.style.backgroundColor='yellow'
        mouthBlend.style.display='none'
        face.style.boxShadow='0.5vw 0.5vw 0.5vw black, inset -0.5vw -0.5vw 2vw rgb(170,130,0)'

        face.style.animation='none'
        // face.style.animation='none'
        leftEyeContainer.style.left='0vw'
        rightEyeContainer.style.left='0vw'
        leftEyeContainer.style.top='2vw'
        rightEyeContainer.style.top='2vw'
        // mouthBlend.style.display='block'
        // mouth.style.transform='scale(1)'



    }
    else if( inpValLen>25 && inpValLen<=35){
        mouth.style.alignItems='start'
        mouth.style.transform='scale(0.5)'
        face.style.backgroundColor='yellow'
        mouthBlend.style.display='none'
        face.style.boxShadow='0.5vw 0.5vw 0.5vw black, inset -0.5vw -0.5vw 2vw rgb(170,130,0)'
        face.style.animation='none'
        leftEyeContainer.style.left='1vw'
        rightEyeContainer.style.left='1vw'
        leftEyeContainer.style.top='2vw'
        rightEyeContainer.style.top='2vw'

    }
    else{
        mouth.style.alignItems='start'
        // face.style.backgroundColor='yellow'
        mouthBlend.style.display='block'
        mouth.style.transform='scale(1)'
        face.style.backgroundColor='yellow'
        mouthBlend.style.backgroundColor='yellow'
        face.style.boxShadow='0.5vw 0.5vw 0.5vw black, inset -0.5vw -0.5vw 2vw rgb(170,130,0)'
        face.style.animation='none'
        leftEyeContainer.style.left='0vw'
        rightEyeContainer.style.left='0vw'
        leftEyeContainer.style.top='0vw'
        rightEyeContainer.style.top='0vw'
    }
})