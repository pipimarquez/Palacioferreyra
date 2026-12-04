import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isValidEmail, isValidPassword, setUser } from "../lib/auth";
import { asset } from "../lib/asset";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [authError, setAuthError] = useState(false);

  const passwordHint = submitted && password.length > 0 && !isValidPassword(password);
  const emailBad = submitted && !isValidEmail(email);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setAuthError(false);

    if (!isValidEmail(email) || !isValidPassword(password)) {
      setAuthError(true);
      return;
    }

    // Demo: any valid-format credentials work; reject only the classic wrong pair.
    if (email.trim().toLowerCase() === "error@demo.com") {
      setAuthError(true);
      return;
    }

    setUser({ email: email.trim() });
    navigate("/");
  }

  return (
    <div className="page">
      <h1 className="page-title">Entrar a mi cuenta</h1>
      <form className="form-stack" onSubmit={onSubmit} noValidate>
        <label className="field">
          <span className="field__label">Correo electrónico</span>
          <div className={`field__control${emailBad || authError ? " field__control--error" : ""}`}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>
        </label>

        <label className="field">
          <span className="field__label">Contraseña</span>
          <div
            className={`field__control${passwordHint || authError ? " field__control--error" : ""}`}
          >
            <img src={asset("/assets/lock.svg")} alt="" width={16} height={16} />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              className="field__icon-btn"
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              onClick={() => setShowPassword((v) => !v)}
            >
              <img src={asset("/assets/visibility.svg")} alt="" width={16} height={16} />
            </button>
          </div>
          {passwordHint && (
            <span className="field__hint">
              Debe contener al menos una minúscula, una mayúsculas y un número
            </span>
          )}
        </label>

        {authError && <div className="alert">Contraseña o correo incorrecto</div>}

        <button className="btn btn--primary btn--block" type="submit">
          Ingresar
        </button>
        <a className="link" href="#olvidaste">
          ¿Olvidaste tu contraseña?
        </a>
      </form>

      <div className="auth-extra">
        <h2>¿Aún no eres miembro?</h2>
        <Link className="btn btn--dark btn--block" to="/comprar">
          Registrarse
        </Link>
        <p style={{ fontSize: 13, lineHeight: 1.45, color: "rgba(12,26,30,.7)" }}>
          Demo: usá cualquier correo válido y una contraseña con mayúscula, minúscula y número
          (ej. <code>Museo123</code>). Para forzar error usá <code>error@demo.com</code>.
        </p>
      </div>
    </div>
  );
}
