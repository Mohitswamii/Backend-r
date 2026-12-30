//const express = require('express')

import express from 'express' // == Module  (asynchronus kaam krta hai  )

const app = express();

app.get('/' ,(req,res) => {
    res.send('Server is Ready ');

})

// get a lost of 5 joke 

// app.get('/jokes', (req, res) => {
//     const jokes = [
//         { id: 1, joke: "Why did the computer go to the doctor? Because it had a virus!" },
//         { id: 2, joke: "Why was the JavaScript developer sad? Because he didn't know how to null his feelings." },
//         { id: 3, joke: "Why do programmers prefer dark mode? Because light attracts bugs!" },
//         { id: 4, joke: "Why did the developer go broke? Because he used up all his cache!" },
//         { id: 5, joke: "Why do Java developers wear glasses? Because they can't C#!" }
//     ];

//     res.send(jokes);
// });

app.get('/api/jokes', (req, res) => {
    const jokes = [
        { id: 1, joke: "Why did the computer go to the doctor? Because it had a virus!" },
        { id: 2, joke: "Why was the JavaScript developer sad? Because he didn't know how to null his feelings." },
        { id: 3, joke: "Why do programmers prefer dark mode? Because light attracts bugs!" },
        { id: 4, joke: "Why did the developer go broke? Because he used up all his cache!" },
        { id: 5, joke: "Why do Java developers wear glasses? Because they can't C#!" }
    ];

    res.send(jokes);
});




const port = process.env.PORT || 3000;


app.listen(port ,() => {
    console.log(`Server is running at ${port}`)
})

