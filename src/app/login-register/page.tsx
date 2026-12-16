"use client";

import { useState, type FormEvent } from "react";

type FormMode = "sign-in" | "register";

export default function LoginRegisterPage() {
  const [mode, setMode] = useState<FormMode>("sign-in");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  function switchMode(nextMode: FormMode) {
    setMode(nextMode);
    setMessage("");
    setPasswordError("");
  }

  function submitRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!String(formData.get("username") ?? "").trim()) {
      setMessage("Escribe un nombre de usuario.");
      return;
    }
    const password = String(formData.get("password") ?? "");
    const confirmation = String(formData.get("confirm-password") ?? "");
    if (!password || !confirmation) {
      setPasswordError("Escribe la contraseña dos veces.");
      setMessage("");
      return;
    }
    if (password !== confirmation) {
      setPasswordError("Las contraseñas no coinciden. Vuelve a escribirlas.");
      setMessage("");
      return;
    }
    setPasswordError("");
    setMessage("Account creation is not connected yet.");
  }

  function submitSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Sign in is not connected yet.");
  }

  return (
    <div className="shop-scene auth-scene">
      <header className="auth-heading" aria-labelledby="auth-title">
        <h1 id="auth-title">Login or Register</h1>
        <p>Acceso para familias. Las cuentas todavía no están disponibles.</p>
        <p>Puedes jugar sin cuenta. Tu progreso y tus estrellas se guardan en este navegador. Cuando las cuentas estén disponibles, podrás usarlas para conservarlos al cambiar de dispositivo.</p>
      </header>

      <section className="shop-window auth-window" aria-label="Login or register form">

        <div className="shop-filters auth-switcher" aria-label="Choose a form">
          <button type="button" className={`shop-filter ${mode === "sign-in" ? "is-selected" : ""}`} aria-pressed={mode === "sign-in"} onClick={() => switchMode("sign-in")}>Sign In / Iniciar sesión</button>
          <button type="button" className={`shop-filter ${mode === "register" ? "is-selected" : ""}`} aria-pressed={mode === "register"} onClick={() => switchMode("register")}>Register / Registrarse</button>
        </div>

        {mode === "sign-in" ? (
          <form className="auth-form" onSubmit={submitSignIn} aria-label="Sign In / Iniciar sesión">
            <label className="auth-field">User Name / Nombre de usuario<input autoComplete="username" name="sign-in-username" type="text" required value={username} onChange={(event) => setUsername(event.target.value)} /></label>
            <label className="auth-field">Password / Contraseña<input autoComplete="current-password" name="password" type="password" required /></label>
            <button className="shop-buy-button auth-submit" type="submit">Log In / Iniciar sesión</button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={submitRegister} aria-label="Register / Registrarse" noValidate>
            <label className="auth-field">User Name / Nombre de usuario<input autoComplete="username" name="username" type="text" required /></label>
            <label className="auth-field">Crea una contraseña<input autoComplete="new-password" name="password" type="password" required onChange={() => setPasswordError("")} /></label>
            <label className="auth-field">Repite la contraseña<input autoComplete="new-password" name="confirm-password" type="password" required aria-invalid={Boolean(passwordError)} aria-describedby={passwordError ? "confirm-password-error" : undefined} onChange={() => setPasswordError("")} /></label>
            {passwordError && <p className="auth-error" id="confirm-password-error" role="alert">{passwordError}</p>}
            <button className="shop-buy-button auth-submit" type="submit">Create Account / Crear cuenta</button>
          </form>
        )}
        <p className="auth-feedback" aria-live="polite">{message}</p>
      </section>
    </div>
  );
}
