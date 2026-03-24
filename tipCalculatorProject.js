const totalbill  =  document.querySelector('.totalBill');
const totalTip  =   document.querySelector('.tipPercentBill');
const deleteValues   =  document.querySelector('.Delete');

let percentTip = document.querySelector('.tip');
let totalValue = document.querySelector('.total');


function updateTotal(){
  const bill = Number(totalbill.value) || 0 ;
  const tip  = Number(totalTip.value) || 0 ;

    totalValue.textContent =  bill + tip ;
    percentTip.textContent  = ( tip / bill) *100 + '%'

}

function deleteAllVal(){

   
     totalbill.value = '';
     totalTip.value = '';
     totalValue.textContent = 0;
    percentTip.textContent = 0 ;
}



totalTip.addEventListener('input',updateTotal);
totalbill.addEventListener('input',updateTotal);
deleteValues.addEventListener('click',deleteAllVal);