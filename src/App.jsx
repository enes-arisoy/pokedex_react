import axios from "axios";
import { useEffect, useState } from "react";
import Pokecard from "./components/pokecard/pokecard";

export default function App() {
  const [team1, setTeam1] = useState([]);
  const [team2, setTeam2] = useState([]);
  const [winner, setWinner] = useState(null);
  const [exp1, setExp1] = useState(0);
  const [exp2, setExp2] = useState(0);

  useEffect(() => {
    const fetchPokemon = async () => {
      const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=20");
      const results = res.data.results;

      const detailedData = await Promise.all(
        results.map(async (poke) => {
          const detail = await axios.get(poke.url);
          return detail.data;
        })
      );

      const shuffled = [...detailedData].sort(() => 0.5 - Math.random());

      const group1 = shuffled.slice(0, 5);
      const group2 = shuffled.slice(5, 10);

      const totalExp1 = group1.reduce((acc, p) => acc + p.base_experience, 0);
      const totalExp2 = group2.reduce((acc, p) => acc + p.base_experience, 0);

      setTeam1(group1);
      setTeam2(group2);
      setExp1(totalExp1);
      setExp2(totalExp2);

      if (totalExp1 > totalExp2) {
        setWinner("team1");
      } else {
        setWinner("team2");
      }
    };

    fetchPokemon();
  }, []);

  // 🔹 BURASI DOĞRU YER
  const winningTeam = winner === "team1" ? team1 : team2;
  const losingTeam = winner === "team1" ? team2 : team1;

  const winningScore = winner === "team1" ? exp1 : exp2;
  const losingScore = winner === "team1" ? exp2 : exp1;

  return (
    <div>
      <h1>⚔️ Pokemon Battle</h1>

      <h2 style={{ color: "green" }}>🏆 Winner Player</h2>
      <span>Score: {winningScore}</span>
      <div className="pokeContainer">
        {winningTeam.map((poke) => (
          <Pokecard key={poke.id} poke={poke} />
        ))}
      </div>

      <h2 style={{ color: "red" }}>❌ Loser Player</h2>
      <span>Score: {losingScore}</span>
      <div className="pokeContainer">
        {losingTeam.map((poke) => (
          <Pokecard key={poke.id} poke={poke} />
        ))}
      </div>
    </div>
  );
}