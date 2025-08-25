import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
    const [characters, setCharacters] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
    axios
        .get("https://rickandmortyapi.com/api/character")
        .then(res => setCharacters(res.data.results))
        .catch(err => setError(err.message));
}, []);

if (error) return <p style={{ color: "red", padding: "16px" }}>Error: {error}</p>;

    return (
    <div className="cards-container">
    {characters.map((c) => (
        <div key={c.id} className="card">
        <img src={c.image} alt={c.name} />
        <div className="card-info">
            <h2>{c.name}</h2>
            <p>{c.species} - {c.status}</p>
        </div>
        </div>
    ))}
    </div>
);
}

export default Home;
