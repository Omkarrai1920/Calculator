let result=document.getElementById('result');
let button=document.querySelectorAll('.button');
button.forEach(button=>{
    button.addEventListener('click',()=>{
        let value=button.textContent;
        if(value==='AC'){
            result.value=" ";
        }
        else if(value==='C'){
            result.value=result.value.slice(0,-1);
        }
        else if(value==='='|| value==='En'){
            result.value=eval(result.value);
        }
        else{
            result.value+=value;
        }
    });
});