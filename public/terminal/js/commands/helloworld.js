terminal.addCommand("helloworld", async function() {
    const welcomeLineFuncs = [
        () => terminal.print("████████ ███████ ██████  ███    ███                             "),
        () => terminal.print("   ██    ██      ██   ██ ████  ████                             "),
        () => terminal.print("   ██    █████   ██████  ██ ████ ██                             "),
        () => terminal.print("   ██    ██      ██   ██ ██  ██  ██                             "),
        () => terminal.print("   ██    ███████ ██   ██ ██      ██                             "),
        () => terminal.print("                                                                "),
        () => terminal.print(`A command line with ${Object.keys(terminal.allCommands).length - 1} tools and games.`.padEnd(64)),
        () => {
            terminal.print("Type ")
            terminal.printCommand("help", "help", undefined, false)
            terminal.print(" to see what you can do.".padEnd(55))
        },
        () => terminal.print("                                                                "),
    ]

    let size = {
        x: 0,
        y: welcomeLineFuncs.length
    }

    for (let i = 0; i < size.y; i++) {

        welcomeLineFuncs[i]()
        
        for (let j = 0; j < size.x; j++) {
            let x = (j / size.x - 0.5) * 2
            let y = (i / size.y - 0.5) * 2
            if (x*x + y*y > 1) {
                terminal.print("                                                                ")
            } else {
                let angle = Math.atan2(y, x) / Math.PI * 180
                let hue = Math.round(angle)
                let lightness = Math.round(90 - (x*x + y*y) * 90)
                terminal.print("#", Color.hsl(hue / 360, 1, lightness / 100))
            }
        }
        terminal.addLineBreak()
    }
}, {
    description: "display the hello-world text",
    rawArgMode: true,
})