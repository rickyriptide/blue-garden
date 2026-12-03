let slider = tns({
    container : ".my-slider",
    "slideBy" : 1,
    "speed" : 400,
    "nav" : false,
    controlsContainer : ".controls",
    prevButton : ".previous",
    nextButton : ".next",
    responsive : {
        1024: {
            items: 8,
            gutter: 20
        },
        768: {
            items: 6,
            gutter: 20
        },
        402: {
            items: 4,
            gutter: 20
        }
    }
})