let colors = ['red', 'hot pink','skyblue','purple','lightgreen','brown',
     'beign','peach','yellow','orange','aqua','blue','voilet',
    'maroon','indigo','olive','cyan'];
let heading = document.getElementById('heading');
let para = document.getElementById('para');
    function changecolor(){
         let random =   Math.floor(Math.random() * colors.length);
        document.body.style.backgroundColor = colors[random];
    }
      function textchanger(){
         let random = Math.floor(Math.random() * colors.length);
         heading.style.color= colors[random];
         para.style.color= colors[random];
      }