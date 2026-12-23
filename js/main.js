$(document).ready(function() {

    // Fade-in effect
    $(".content").hide().fadeIn(600);

    // Collapse all EE sections on load
    $(".ee-section .content").hide();

    // Toggle behavior
    $(".toggle").on("click", function() {
        $(this).next(".content").slideToggle(300);
    });

});
