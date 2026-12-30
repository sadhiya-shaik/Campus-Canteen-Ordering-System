const text = document.getElementById("typewriter")

const typewriter = new Typewriter(text,{
    loop:true,
    delay:75,
    deleteSpeed:40,
    cursor:" "
})
typewriter.typeString("WELCOME TO RGUKT CANTEEN!")
typewriter.pauseFor(1000)
typewriter.deleteAll()
typewriter.typeString("Order your fav food..")
typewriter.pauseFor(1000)
typewriter.deleteAll()
typewriter.start()

particlesJS("particles-js", {

    particles: {
        number: {
            value: 60
        },

        color: {
            value: "#111111"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        move: {
            enable: true,
            speed: 2
        }
    }

});

VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 5,
    speed: 400,
    glare: true,
    "max-glare": 0.2
});