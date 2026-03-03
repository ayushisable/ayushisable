 const form =document.querySelector('form');
 
 form.addEventListener('submit',function(e){
    e.preventDefault();
    const height  = parseInt(document.querySelector('#height').value);
    const width  = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('.results');
    const condition  = document.querySelector('.conditin');

    if(height ===''||height<0|| isNaN(height)){
        result.innerHTML=`Please give a valid height ${height}`;
    }
    else if(width ===''||width<0|| isNaN(width)){
        result.innerHTML=`Please give a valid width ${width}`;
    }
    else{
        const bmi = (width/((height*height)/10000)).toFixed(2);
        result.innerHTML =`<span>${bmi}</span>`; 
            
         if(bmi<18.6){
            condition.innerHTML =`<span> you are under weight ${bmi}</span>`;
                   }
          else if(bmi>18.6 && bmi <24.9){
                      condition.innerHTML =`<span> your weight is normal weight ${bmi}</span>`;
                             }
          else   {
              condition.innerHTML =`<span> your are over weight  ${bmi}</span>`;
                     }  
                     
                    
    }


 })
 