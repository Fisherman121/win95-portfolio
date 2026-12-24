terminal.addCommand("name-gen", async function(args) {
    await terminal.modules.load("window", terminal)
    let terminalWindow = terminal.modules.window.make({
        iframeUrl: terminal.baseUrl + "apps/names/",
        name: "Name Generator",
        fullscreen: args.f
    })
    terminal.onInterrupt(() => {
        terminalWindow.close()
    })
}, {
    description: "start a name generator",
    args: {"?f=fullscreen:b": "Open in fullscreen mode"}
})