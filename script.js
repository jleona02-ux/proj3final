$(function(){
  var $jittery = $('.jittery'),
      aText    = $jittery.text().split(''),
      letters = '';
  
  for(var i = 0; i < aText.length; i++){
    letters += '<span>'+aText[i]+'</span>';
  }
  
  $jittery.empty().append(letters);
  
  $.each($('span', $jittery), function(i){
    $(this).css('animation-delay', '-'+i+'200ms');
  });
});
const images = [
  "teapot1loop.png",
  "teapot2loop.png",
  "teapot3loop.png",
  "teapot4loop.png",
  "teapot5loop.png",
];

const background = document.getElementById("tealoop");
const img = background.querySelector("img");

let i = 1;
const changeImage = () => {
  img.src = images[i];
  i = (i + 1) % images.length;
};

// change image every 5 seconds
setInterval(changeImage, 5000); 
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}