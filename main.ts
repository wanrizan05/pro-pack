let auto = 0
let score = 0
basic.forever(function () {
    for (let index = 0; index < 5; index++) {
        if (Math.randomBoolean()) {
            auto = randint(0, 10)
            basic.showNumber(randint(0, 10))
            basic.clearScreen()
        } else if (Math.randomBoolean()) {
            auto = randint(0, 10)
            basic.showNumber(randint(0, 10))
            basic.clearScreen()
        } else if (Math.randomBoolean()) {
            auto = randint(0, 10)
            basic.showNumber(randint(0, 10))
            basic.clearScreen()
        } else if (Math.randomBoolean()) {
            auto = randint(0, 10)
            basic.showNumber(randint(0, 10))
            basic.clearScreen()
        }
    }
    score = randint(0, 10)
    basic.showNumber(randint(score, 1000))
    basic.clearScreen()
})
