import express from "express";

const app = express();

app.get("/", (req, res) => {
    console.log("GET /");
    res.send("Hello Pawan");
});

app.get("/api/jokes", (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "JavaScript Relationship",
            content: "Why did JavaScript break up with HTML? Because it found CSS more attractive!"
        },
        {
            id: 2,
            title: "Programmer's Diet",
            content: "Why do programmers prefer dark mode? Because light attracts bugs."
        },
        {
            id: 3,
            title: "Debugging",
            content: "Debugging: Being the detective in a crime movie where you're also the murderer."
        },
        {
            id: 4,
            title: "Backend Developer",
            content: "A backend developer walks into a bar... and orders an API."
        },
        {
            id: 5,
            title: "Infinite Loop",
            content: "I would tell you a joke about recursion, but first let me tell you a joke about recursion."
        }
    ];

    res.send(jokes);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});