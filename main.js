// Start ScrollingView
let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let main = document.querySelector('.main');
let logo = document.getElementById('logo');

window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    boat.style.left = value * 3 + 'px';
    boat.style.top = value + 'px';
    moon.style.top = value * 2 + 'px';
    mountains3.style.top = value  + 'px';
    mountains4.style.top = value / 3  + 'px';
    river.style.top = value  + 'px';
    logo.style.fontSize = value + 'px';
    if(scrollY >= 133){    
        logo.style.fontSize = 133 + 'px';
        if(scrollY >= 367){
            logo.style.display = 'none'; 
        }else{
            logo.style.display = 'block'; 
        }
       
    } if(scrollY >= 200){
        main.style.background = 'linear-gradient(#074f64,#15010f)';
    }else if(scrollY < 200){ 
        main.style.background = 'linear-gradient(#1f041a,#15010f)';
    }

}
// End ScrollingView

function goToCards(){
  window.scrollTo({ top: 1700, behavior: "smooth" });
}