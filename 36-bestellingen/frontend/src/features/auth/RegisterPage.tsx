import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import TextField from "../../shared/TextField";
import { useAuth } from "./useAuth";

function RegisterPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (password.length < 8) {
      setPasswordError("Kies een wachtwoord van minstens 8 tekens.");
      return;
    }

    setPasswordError(undefined);
    setIsSubmitting(true);

    try {
      await auth.register({ fullName, email, password });
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Registreren is mislukt.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Registreren</h1>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        {errorMessage !== null && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {errorMessage}
          </p>
        )}
        <TextField
          label="Voornaam en naam"
          name="fullName"
          autoComplete="name"
          value={fullName}
          onChange={setFullName}
        />
        <TextField
          label="E-mailadres"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
        />
        <TextField
          label="Wachtwoord (minstens 8 tekens)"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          error={passwordError}
          onChange={setPassword}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isSubmitting ? "Bezig met registreren..." : "Account aanmaken"}
        </button>
        <p className="text-sm text-slate-600">
          Al een account?{" "}
          <Link
            to="/aanmelden"
            className="font-medium text-indigo-600 hover:underline"
          >
            Meld je aan
          </Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
