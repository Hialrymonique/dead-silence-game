import { useState } from "react";
import { loginAccount, registerAccount } from "./SaveSystem";
import "./login.css";

export default function Login({ onLogin, notice = "" }) {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const session = isSignup
        ? await registerAccount(username, password)
        : await loginAccount(username, password);

      await onLogin(session);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-screen">
      <section className="login-identity">
        <h1>DEAD SILENCE</h1>

        <div className="game-info">
          <h2>About the Game</h2>
          <p>
            Dead Silence is a detective mystery visual novel
            set inside a mysterious mansion. Investigate a
            family tragedy, talk to the suspects, and make
            decisions that will determine how the story ends.
          </p>
          <p>
            Every choice matters. Can you uncover the truth
            behind the family's dark secret?
          </p>
        </div>
      </section>

      <form className="login-box" onSubmit={handleSubmit}>
        <div className="login-form-heading">
          <h2>{isSignup ? "Create Account" : "Login"}</h2>
        </div>

        <div className="login-field">
          <label htmlFor="login-username">USERNAME</label>
          <input
            id="login-username"
            type="text"
            placeholder="Enter username"
            autoComplete="username"
            minLength={3}
            maxLength={24}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        <div className="login-field">
          <label htmlFor="login-password">PASSWORD</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            minLength={8}
            maxLength={128}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            required
          />
        </div>

        {(error || notice) && (
          <p className="error-message" role="alert">
            {error || notice}
          </p>
        )}

        <button type="submit" className="login-submit" disabled={isSubmitting}>
          {isSubmitting
            ? "PLEASE WAIT..."
            : isSignup
              ? "CREATE ACCOUNT"
              : "ACCESS THE CASE"}
        </button>

        <div className="login-switch">
          <p>
            {isSignup
              ? "Already have an account?"
              : "New to the investigation?"}
          </p>

          <button
            type="button"
            className="switch-button"
            onClick={() => {
              setIsSignup(!isSignup);
              setError("");
            }}
          >
            {isSignup ? "RETURN TO LOGIN" : "CREATE AN ACCOUNT"}
          </button>
        </div>
      </form>
    </main>
  );
}