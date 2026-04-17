document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.flair-carousel').forEach(function(carousel){
        var cards=carousel.querySelectorAll('.flair-testi-card');
        var prev=carousel.querySelector('.flair-carousel-prev');
        var next=carousel.querySelector('.flair-carousel-next');
        if(!cards.length||cards.length<=1)return;
        var current=0;
        function show(i){
            cards.forEach(function(c){c.classList.remove('is-active');c.style.opacity='0';c.style.transform='translateX(20px)';c.style.transition='none';});
            cards[i].style.display='block';
            setTimeout(function(){cards[i].style.opacity='1';cards[i].style.transform='translateX(0)';cards[i].style.transition='opacity 0.5s ease, transform 0.5s ease';cards[i].classList.add('is-active');},10);
            cards.forEach(function(c,idx){if(idx!==i)c.style.display='none';});
        }
        cards.forEach(function(c,idx){if(idx!==0)c.style.display='none';});
        if(prev)prev.addEventListener('click',function(){current=current===0?cards.length-1:current-1;show(current);});
        if(next)next.addEventListener('click',function(){current=current===cards.length-1?0:current+1;show(current);});
        setInterval(function(){current=current===cards.length-1?0:current+1;show(current);},6000);
    });
});
