import { useState } from "react";
import { supabase } from "./lib/supabase";

function App() {
  const [ca, setCa] = useState("");

  const enregistrer = async () => {
    const { error } = await supabase
      .from("jours")
      .insert([
        {
          date_jour: new Date().toISOString().split("T")[0],
          ca: Number(ca),
        },
      ]);

    if (error) {
      console.error(error);
      alert(JSON.stringify(error));
    } else {
      alert("CA enregistré !");
      setCa("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">
        Napoléon Sky Bar
      </h1>

      <input
        type="number"
        placeholder="CA du jour"
        value={ca}
        onChange={(e) => setCa(e.target.value)}
        className="p-3 rounded text-black w-64"
      />

      <button
        onClick={enregistrer}
        className="bg-amber-500 px-6 py-3 rounded font-bold"
      >
        Enregistrer
      </button>
    </div>
  );
}

export default App;