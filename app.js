const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/transform', (req, res) => {
    const inputString = req.body.sentence;
    const words = inputString.split(' ');
    const unique_words = [...new Set(words.map(word =>word.toLowerCase( )))];
    if (typeof inputString !== 'string') {
        return res.status(400).json({ error: 'Invalid input, expected a string.' });
    }
    else {
        const transformedSentence = words.reverse().join(' ');
        return res.json({word_count: words.length, 
            unique_words: unique_words,
            reversed_sentence: transformedSentence
        });
    }
}
);

const PORT =  3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
