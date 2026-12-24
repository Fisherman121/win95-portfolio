const changePromptCode = `from js import terminalPrompt
input = terminalPrompt
__builtins__.input = terminalPrompt`

// Python runs on Pyodide, the same copy the Code Runner app uses (served from this site).
const PYODIDE_BASE = new URL("../coderun/pyodide/", terminal.window.location.href).href
const PYODIDE_PACKAGES = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/"

async function load() {
    const { loadPyodide } = await import(PYODIDE_BASE + "pyodide.mjs")
    terminal.modules.pyscript.pyodide = await loadPyodide({
        indexURL: PYODIDE_BASE,
        packageBaseUrl: PYODIDE_PACKAGES,
        stdout: (msg) => terminal.printLine(msg),
        stderr: (msg) => terminal.printError(msg),
    })
    terminal.window.terminalPrompt = prompt
    globalThis.terminalPrompt = prompt
    terminal.modules.pyscript.pyodide.runPython(changePromptCode)
    terminal.modules.pyscript.hasLoaded = true
}


terminal.modules.pyscript = {
    hasLoaded: false,
    load,
    pyodide: null,
    script: null,
    link: null
}