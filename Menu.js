//JavaScript use =>>  jQuery.
//This code jQuery.

$(function(){
    $(".close-btn").click(function(){
        $(".menu").toggleClass("menu-open");
        $(this).toggleClass("open-btn")
    });
});

$('ul#father>li').hover(function(){
    $(this).find('ul#son').show(200);
},function(){
    $(this).find('ul#son').hide(200);
});