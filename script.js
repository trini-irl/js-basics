function rps(user, computer) {
    if (user === computer) return "draw";

    if (user === "rock" && computer === "scissor")
        return "user";

    if (user === "scissor" && computer === "paper")
        return "user";

    if (user === "paper" && computer === "rock")
        return "user";

    return "computer";
}

console.log(rps("scissor","rock"));

function play(userChoice) {
    let choices = ["rock", "paper","scissor"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];

    let winner = rps(userChoice, computerChoice);

    document.getElementById("result").innerText =
        `You: ${userChoice} | Computer: ${computerChoice} | Winner: ${winner}`;
}
