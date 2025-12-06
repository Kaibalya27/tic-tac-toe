let start=document.querySelector('#start');
let b=document.querySelectorAll('.box');
let t=document.createElement('h1');
t.style.marginTop="10px";
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
start.onclick=()=>{
    win=false;
    t.innerText='';
    count=0;
    b.forEach((i)=>{
        i.innerText='';
        
    })
}
let a=0;
let win=false
let count=0
b.forEach((i)=>{
    i.addEventListener('click',()=>{
        if(i.innerText!=''||win)
            return;
        if(a==0){
            i.innerText='X'
            i.style.color='blue'
        }
        else{
            i.innerText='O'
            i.style.color='red'
        }
        a=(a+1)%2;
        for (let j of winPatterns) {
            if((b[j[0]].innerText=='X'&&b[j[1]].innerText=='X'&&b[j[2]].innerText=='X')||(b[j[0]].innerText=='O'&&b[j[1]].innerText=='O'&&b[j[2]].innerText=='O')){
                let text="Hurray "+b[j[0]].innerText+ ' wins';
                t.innerText=text;
                t.style.color='red'
                document.body.append(t);
                win=true;
            }
        }
        count++;
        if(count==9 && !win){
            t.innerText="Draw";
            t.style.color='black'
            document.body.append(t);
        }
        
    })

})