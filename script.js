const celsius= document.querySelector("#celsius")
const fahrenheit= document.querySelector("#fahrenheit")
const kelvin= document.querySelector("#kelvin")
const Btn= document.querySelector(".Btn")


function computeTemp(event){
    const currValue= Number(event.target.value) ;

    switch (event.target.id) {
        case "celsius":
            kelvin.value=(currValue + 273.32).toFixed(2)
            fahrenheit.value= (currValue * 1.8 + 32).toFixed(2)
            break;
        case "fahrenheit":
            celsius.value=((currValue-32)/1.8).toFixed(2)
            kelvin.value=((currValue-32)/1.8 + 273.32).toFixed(2)
            break;
        case "kelvin":
            celsius.value=(currValue - 273.32).toFixed(2)
            fahrenheit.value=((currValue- 273.32)* 1.8 +32).toFixed(2)
        default:
            break;
    }
}

Btn.onclick= function(){
    celsius.value= this.ariaPlaceholder
    kelvin.value=this.ariaPlaceholder
    fahrenheit.value=this.ariaPlaceholder
}