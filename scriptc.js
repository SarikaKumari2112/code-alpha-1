let currentIndex = 0;
const images = Array.from(document.querySelectorAll('.gallery img'));

function openLightbox(imgElement){
    const lightbox=document.getElementById("lightbox");
    const lightboxImg=document.getElementById("lightbox-img");
    currentIndex=images.indexOf(imgElement);
    lightboxImg.src=imgElement.src;
    lightboxImg.style.display="flex";
}
function closeLightbox(){
    document.getElementById("lightbox").style.display="none";
}

function showImage(index){
    const lightboxImg=document.getElementById("lightbox-img");
    if(index>=images.length)currentIndex=0;
    else if(index<0)currentIndex=images.length-1;
    else currentIndex=index;
    lightboxImg.src=images[currentIndex].src;
}

function nextImage(event){
    event.stopPropagation();
    showImage(currentIndex+1);
}

function prevImage(event){
    event.stopPropagation();
    showImage(currentIndex-1);
}

function filterImages(category){
    
    const cards=document.querySelectorAll(".image-card");
    cards.forEach(card=>{
        if(category=="all"|| card.classList.contains(category)){
            card.style.display="block";
        }else{
            card.style.display="none";
        }
    });

}