import React, { useState } from "react";

function App() {
  // PAGE CONTROLLER
  const [page, setPage] = useState("login");

  // LOGIN STATES
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginErrorUser, setLoginErrorUser] = useState("");
  const [loginErrorPass, setLoginErrorPass] = useState("");

  // INSCRIPTION STATES
  const [name, setName] = useState("");
  const [passIns, setPassIns] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");
  const [ville, setVille] = useState("Casablanca");
  const [genre, setGenre] = useState("");
  const [loisirs, setLoisirs] = useState([]);
  const [photo, setPhoto] = useState(null);

  // -----------------------------------
  //            LOGIN HANDLER
  // -----------------------------------
  const handleLogin = (e) => {
    e.preventDefault();

    setLoginErrorUser("");
    setLoginErrorPass("");

    const trueUser = "user1";
    const truePass = "12345";

    if (username !== trueUser) {
      setLoginErrorUser("Votre identifiant est incorrect.");
      return;
    }
    if (password !== truePass) {
      setLoginErrorPass("Votre mot de passe est incorrect.");
      return;
    }

    setPage("accueil");
  };

  // -----------------------------------
  //         INSCRIPTION HANDLER
  // -----------------------------------
  const handleLoisir = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setLoisirs([...loisirs, value]);
    } else {
      setLoisirs(loisirs.filter((l) => l !== value));
    }
  };

  const handleInscription = (e) => {
    e.preventDefault();
    setPage("inscription_success");
  };

  // -----------------------------------
  //              PAGES
  // -----------------------------------

  // ---------------- LOGIN PAGE ----------------
  if (page === "login") {
    return (
      <div style={{ width: "350px", margin: "40px auto", padding: "30px", border: "1px solid #ccc" }}>
        <h2>Connexion</h2>

        <form onSubmit={handleLogin}>
          <label>L’identifiant</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
          {loginErrorUser && <p style={{ color: "red" }}>{loginErrorUser}</p>}

          <label>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
          {loginErrorPass && <p style={{ color: "red" }}>{loginErrorPass}</p>}

          <button
            type="submit"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "10px",
              background: "#00c389",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Se connecter
          </button>
        </form>

        <p style={{ marginTop: "20px" }}>
          Pas de compte ?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => setPage("inscription")}
          >
            S'inscrire
          </span>
        </p>
      </div>
    );
  }

  // ---------------- INSCRIPTION PAGE ----------------
  if (page === "inscription") {
    return (
      <div style={{ width: "450px", margin: "40px auto", padding: "40px", border: "1px solid #ccc" }}>
        <h1>Inscription</h1>

        <form onSubmit={handleInscription}>
          <label>L'identifiant</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
          />

          <label>Mot de passe</label>
          <input
            type="password"
            value={passIns}
            onChange={(e) => setPassIns(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
          />

          <label>Date de naissance</label>
          <input
            type="date"
            value={dateNaissance}
            onChange={(e) => setDateNaissance(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
          />

          <label>Ville</label>
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "12px" }}
          >
            <option>Casablanca</option>
            <option>Rabat</option>
            <option>Marrakech</option>
            <option>Tanger</option>
          </select>

          <label>Genre</label><br />
          <input type="radio" name="genre" value="Homme" onChange={(e) => setGenre(e.target.value)} /> Homme
          <input type="radio" name="genre" value="Femme" onChange={(e) => setGenre(e.target.value)} style={{ marginLeft: "15px" }} /> Femme

          <br /><br />

          <label>Loisirs</label><br />
          <input type="checkbox" value="Sport" onChange={handleLoisir} /> Sport
          <input type="checkbox" value="Lecture" onChange={handleLoisir} style={{ marginLeft: "10px" }} /> Lecture
          <input type="checkbox" value="Musique" onChange={handleLoisir} style={{ marginLeft: "10px" }} /> Musique

          <br /><br />

          <label>Photo</label><br />
          <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />

          <br /><br />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#00c389",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            S'inscrire
          </button>
        </form>
      </div>
    );
  }

  // ---------------- INSCRIPTION SUCCESS PAGE ----------------
  if (page === "inscription_success") {
    return (
      <div style={{ padding: "40px", fontSize: "20px" }}>
        <h2>Inscription réussie</h2>
        <p>
          Je suis <strong>{name}</strong> né le <strong>{dateNaissance}</strong> à{" "}
          <strong>{ville}</strong> et mes loisirs sont :{" "}
          <strong>{loisirs.join(", ")}</strong>.
        </p>

        <button
          onClick={() => setPage("login")}
          style={{
            padding: "10px 20px",
            background: "#00c389",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            marginTop: "20px",
          }}
        >
          Retour à la connexion
        </button>
      </div>
    );
  }

  // ---------------- ACCUEIL PAGE ----------------
  if (page === "accueil") {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <div
          style={{ cursor: "pointer", fontSize: "22px", marginBottom: "20px" }}
          onClick={() => setPage("login")}
        >
          ← Déconnexion
        </div>

        <h1>Accueil</h1>
        <p>Bonjour {username} !</p>
      </div>
    );
  }
}

export default App;
