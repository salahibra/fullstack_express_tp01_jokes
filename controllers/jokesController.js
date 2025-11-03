

const url = "http://web.gregory-bourguin.fr/download/node/jokes.json";
async function fetchJokes() {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}


module.exports.listJokes = async (req, res) => {
    const jokes = await fetchJokes();
    res.render('pages/joke-list', { jokes: jokes });
};
module.exports.randomJoke = async (req, res) => {
    const jokes = await fetchJokes();
    const randomIndex = Math.floor(Math.random() * jokes.length);
    const randomJoke = jokes[randomIndex];
    console.log(randomJoke);
    res.render('pages/random-joke', { joke: randomJoke });
}