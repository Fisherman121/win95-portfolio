// jokes are kept here, so the command works without any outside service
const JOKES = [
    ["Why do programmers prefer dark mode?", "Because light attracts bugs."],
    ["How many programmers does it take to change a light bulb?", "None. That's a hardware problem."],
    ["Why did the developer go broke?", "Because he used up all his cache."],
    ["What's a computer's favourite snack?", "Microchips."],
    ["Why was the computer cold?", "It left its Windows open."],
    ["Why do Java developers wear glasses?", "Because they don't C#."],
    ["What do you call 8 hobbits?", "A hobbyte."],
    ["Why did the database administrator leave his wife?", "She had one-to-many relationships."],
    ["What is a programmer's favourite place to hang out?", "The Foo Bar."],
    ["Why did the function stop calling?", "It had too many arguments."],
    ["How do you comfort a JavaScript bug?", "You console it."],
    ["Why was the JavaScript developer sad?", "Because he didn't Node how to Express himself."],
    ["What did the router say to the doctor?", "It hurts when IP."],
    ["Why can't you trust an atom?", "Because they make up everything."],
    ["Why did the scarecrow win an award?", "Because he was outstanding in his field."],
    ["What do you call a fake noodle?", "An impasta."],
    ["Why don't skeletons fight each other?", "They don't have the guts."],
    ["What did the ocean say to the beach?", "Nothing, it just waved."],
    ["Why did the bicycle fall over?", "It was two-tired."],
    ["What do you call a bear with no teeth?", "A gummy bear."],
    ["Why did the math book look sad?", "It had too many problems."],
    ["Why do cows wear bells?", "Because their horns don't work."],
    ["There are 10 kinds of people in the world.", "Those who understand binary and those who don't."],
    ["A SQL query walks into a bar, walks up to two tables and asks...", "\"Can I join you?\""],
    ["Why do Python programmers prefer snake_case?", "Because it's easier to read than ThisIsHardToRead."],
    ["What's the object-oriented way to become wealthy?", "Inheritance."],
    ["Why was the keyboard always tired?", "It had two shifts."],
    ["Knock knock. Who's there? Recursion.", "Knock knock. Who's there? Recursion..."],
]

terminal.addCommand("joke", async function(args) {
    const [setup, punchline] = JOKES[Math.floor(Math.random() * JOKES.length)]
    terminal.printLine(setup)
    await sleep(2500)
    terminal.printLine(punchline)
}, {
    description: "tell a joke",
})
