terminal.addCommand("pull", async function(args) {
    if (terminal.fileExists(args.file))
        throw new Error("file already exists in folder")

    if (!terminal.isValidFileName(args.file))
        throw new Error("invalid file name")
    await terminal.modules.load("cliapi", terminal)
    let content = await terminal.modules.cliapi.pullFile(args.file)
    if (content == "undefined") {
        throw new Error("no file with that name was saved with push")
    }

    try {
        let file = TerminalFile.fromObject(JSON.parse(content)).setName(args.file)
        terminal.currDirectory.addChild(file)
        terminal.printSuccess("got the file back")
    } catch (e) {
        console.error(e)
        throw new Error("pulled file is not a valid file")
    }
}, {
    description: "get back a file saved with push",
    args: {
        "file": "file to pull"
    }
})