$(document).ready(function() {

    $('#mobile_btn').on('click', function () {

        $('#mobile_menu').toggleClass('active')
        $('#mobile_btn').find('i').toggleClass('fa-x')
    })
    const sections = $('section')
    const navItems = $('.nav_item')

    $(Window).on('scroll', function () {
    })

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    }) 
    
    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    })  

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    }) 
   ScrollReveal().reveal('.feedback', {
        origin: 'rigth',
        duration: 1000,
        distance: '20%'
    })  
       
})

const header = $('header') 

    let activeSectionIndex = 0
    const scroolPosition =$(window).scroolTop() - header.outerHeigth()

    if (scroolPosition <= 0) {
        header.css('box-shadow', 'none')
    } else {
         header.css('box-shadow, 5px 1px 5px rgba 0, 0, 0, 0.1')
    }

    sections.each(function(i) {
        const section = $(this)
        const sectionTop = section.offset().top - 96
        const sectionBotton = sectionTop + outerHeight()

        if (scroolPosition >= sectionTop && scroolPosition< sectionBotton) {
            activeSectionIndex = i
            return false
        }
    })

    navItems.removeClass('active')
    $(navItems[activeSectionIndex].addClass('active'))
