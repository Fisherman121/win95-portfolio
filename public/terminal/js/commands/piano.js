const asciiPiano = `+-+---+---+-+-+---+---+---+-+-+---+---+-+
| | C | D | | | F | G | A | | | C | D | |
| | # | # | | | # | # | # | | | # | # | |
| |   |   | | |   |   |   | | |   |   | |
| | q | w | | | r | t |y/z| | | i | o | |
| +---+---+ | +---+---+---+ | +---+---+ |
|   |   |   |   |   |   |   |   |   |   |
| C | D | E | F | G | A | B | C | D | E |
|   |   |   |   |   |   |   |   |   |   |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 0 |
+---+---+---+---+---+---+---+---+---+---+
      < Press keys to play notes. >      
      
Star Wars (Main Theme):   1 5 4-3-2 8 5 4-3-2 8 5 4-3-4-2
Star Wars (Force Theme):  36 7 8-9-8 3 3-6 7 8 3 8 6 0 9
Happy Birthday:           112143 112154 1186432 zz6454
Avengers Theme:           2 22 65 4 3 2, 22 67 5 6
Twinkle Twinkle:          1 1 5 5 6 6 5, 4 4 3 3 2 2 1
Harry Potter:             36 876 09 7 6 875 z3
Shrek Intro (All Star):   r i-zztrr 7-zzttrr izztrrtw
Country Roads:            123 312 321 356 6553 2123 211 121
Despacito:
  8 7 63 3333 6666 6564 4444 66667 8 5 5555 888 99 7 8 7 6 3
Disney's Up Theme:
  4643 4632 2421 265 265 4-2 4543 3531 8-0-8-7
USSR Anthem:
  8 58 567 336 545 11 2 234 456 789
  550 989 558 767 336 545 118 7650`

terminal.addCommand("piano", async function(args) {
    // notes are synthesised in the browser (C4 = 261.63 Hz), no sound files needed
    const noteOrder = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B",
        "C2", "C2#", "D2", "D2#", "E2", "F2"]
    const audio = new (window.AudioContext || window.webkitAudioContext)()
    function playNote(note) {
        const freq = 261.63 * Math.pow(2, noteOrder.indexOf(note) / 12)
        const now = audio.currentTime, gain = audio.createGain()
        gain.gain.setValueAtTime(0.0001, now)
        gain.gain.exponentialRampToValueAtTime(0.35, now + 0.01)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6)
        gain.connect(audio.destination)
        for (const [mult, type, vol] of [[1, "triangle", 1], [2, "sine", 0.3], [3, "sine", 0.12]]) {
            const osc = audio.createOscillator(), g = audio.createGain()
            osc.type = type; osc.frequency.value = freq * mult; g.gain.value = vol
            osc.connect(g); g.connect(gain); osc.start(now); osc.stop(now + 1.7)
        }
    }

    const keysToNotes = {
        "1": "C", "q": "C#", "2": "D", "w": "D#", "3": "E",
        "4": "F", "r": "F#", "5": "G", "t": "G#", "6": "A",
        "z": "A#", "y": "A#", "7": "B", "8": "C2", "i": "C2#", "9": "D2",
        "o": "D2#", "0": "E2",
    }

    let running = true
    terminal.onInterrupt(() => running = false)

    terminal.printLine(asciiPiano)
    terminal.scroll()

    terminal.document.addEventListener("keydown", function(event) {
        if (!running) return
        if (event.repeat) return
        if (event.key in keysToNotes) {
            // play even if already playing
            if (audio.state === "suspended") audio.resume()
            playNote(keysToNotes[event.key])
        }
    })

    while (running) {
        await sleep(100)
    }
    audio.close()
}, {
    description: "play a piano with your keyboard"
})