const form=document.querySelector('form')
const bill=document.querySelector('#billamount')
const tip=document.querySelector("#tipamount")
const button=document.querySelector('#calculate')
const clear=document.querySelector('#refresh')
const span=document.querySelector('span')


form.addEventListener('submit',(e)=>{
      e.preventDefault();

})
button.addEventListener('click',()=>{
      let billvalue=0
      let tipvalue=0
      billvalue=parseInt(bill.value)
      tipvalue=parseInt(tip.value)
      if(!billvalue || !tipvalue){
            alert('please enter the value')
      }
      let percent=parseFloat((billvalue*tipvalue)/100)
      span.innerText=percent+billvalue
})
clear.addEventListener('click',function(){
      form.reset()
      span.innerText=""
})