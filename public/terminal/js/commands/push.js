terminal.addCommand("push", async function(args) {
    if (!terminal.isValidFileName(args.file))
        throw new Error("invalid file name")
    let file = terminal.getFile(args.file)
    let content = JSON.stringify(file.toObject())

    await terminal.modules.load("cliapi", terminal)
    let result = await terminal.modules.cliapi.pushFile(file.name, content)
    if (result.ok) {
        terminal.printSuccess("saved a copy of the file")
    } else {
        throw new Error(result.error)
    }
}, {
    description: "save a copy of a file in this browser",
    args: {
        "file:f": "file to push"
    }
})