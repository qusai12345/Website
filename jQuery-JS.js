jQuery(document).ready(function(){

    //Events Handlers
    jQuery(".box-close").click(function(){
        jQuery(this).parents(".box").slideUp();
    });

    jQuery(".answer").hide();

    jQuery(".question").click(function(){
        jQuery(this).next(".answer").slideToggle();
    });

    jQuery(".faq .question").addClass("pointer");

    //اضافة اكواد html
    jQuery(".question").append('<span class="icon"> >> </span>')

    //تحميل صفحة خارجية من دون تحديث او تاب اخرا
    jQuery("#more").click(function(){
        jQuery("#place-holder").load("Media_Query.html #qu");
        return false;
    });
   
});
