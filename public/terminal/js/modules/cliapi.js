// get/set/push/pull keep their data in this browser's local storage (there is no shared server).
class CliApi {

    static KEY_REGEX = /^[a-zA-Z\_\-][a-zA-Z\_\-0-9\#\~]*$/

    static store(kind) {
        try { return JSON.parse(localStorage.getItem("terminal-" + kind) || "{}") } catch { return {} }
    }

    static keep(kind, data) {
        localStorage.setItem("terminal-" + kind, JSON.stringify(data))
    }

    static async get(name) {
        let value = this.store("values")[name]
        return value === undefined ? "" : value
    }

    static async set(name, value) {
        let values = this.store("values")
        values[name] = String(value)
        this.keep("values", values)
    }

    static async pullFile(name) {
        let content = this.store("files")[name]
        return content === undefined ? "undefined" : content
    }

    static async pushFile(name, content) {
        let files = this.store("files")
        files[name] = content
        try {
            this.keep("files", files)
            return {ok: true}
        } catch (e) {
            return {ok: false, error: "not enough storage space in this browser"}
        }
    }

}

terminal.modules.cliapi = CliApi
