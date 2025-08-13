function ascending(){let getNumbers = document.getElementById('input').value;
    console.log(getNumbers);
    getNumbers = getNumbers.split(' ');
    console.log(getNumbers);
   
    let finalResult = getNumbers.sort((a,b)=> a - b);
    console.log(finalResult);
    let display = document.getElementById('display');
   
for(let i = 0;i  < finalResult.length;i++){let li = document.createElement('li');
    let liContent = document.createTextNode(finalResult[i]);
    li.style.listStyle = 'none';
    li.style.paddingTop = '10px';
    li.appendChild(liContent);
    display.appendChild(li)
}

}