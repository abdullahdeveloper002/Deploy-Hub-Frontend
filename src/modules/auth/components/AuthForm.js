"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, CircleAlert, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import GithubButton from "@/modules/auth/components/GithubButton";
import { githubLoginHref } from "@/modules/github/lib/github";
import Alert from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { inputStyles } from "@/shared/components/ui/input";
import { apiRequest } from "@/shared/lib/api-client";

const MIN_PASSWORD = 8;

const MODES = {
  login: {
    endpoint: "/api/auth/login",
    submitLabel: "Log in",
    pendingLabel: "Logging in…",
    switchText: "Don't have an account?",
    switchLabel: "Sign up",
    switchHref: "/signup",
  },
  signup: {
    endpoint: "/api/auth/signup",
    submitLabel: "Create account",
    pendingLabel: "Creating account…",
    switchText: "Already have an account?",
    switchLabel: "Log in",
    switchHref: "/login",
  },
};

export default function AuthForm({ mode, redirectTo = "/dashboard", initialError = "" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState(initialError);
  const [fieldErrors, setFieldErrors] = useState({});
  const [password, setPassword] = useState("");
  const copy = MODES[mode];
  const isSignup = mode === "signup";

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));

    setPending(true);
    setMessage("");
    setFieldErrors({});

    try {
      await apiRequest(copy.endpoint, { method: "POST", body: values });
      router.replace(redirectTo);
      router.refresh();
    } catch (err) {
      setMessage(err.message);
      setFieldErrors(err.fields ?? {});
      setPending(false);
    }
  }

  // Once a field is edited, its old server error no longer applies.
  function clearError(name) {
    if (fieldErrors[name]) setFieldErrors(({ [name]: _, ...rest }) => rest);
  }

  return (
    <div className="flex flex-col gap-4 [@media(max-height:640px)]:gap-3">
      {message && <Alert>{message}</Alert>}

      <GithubButton href={githubLoginHref(redirectTo)} />

      <div className="flex items-center gap-3 text-xs text-fg-subtle">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
        {isSignup && (
          <Field
            label="Name"
            name="name"
            icon={<UserRound />}
            autoComplete="name"
            placeholder="Ada Lovelace"
            errors={fieldErrors.name}
            onEdit={() => clearError("name")}
          />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          icon={<Mail />}
          autoComplete="email"
          placeholder="you@example.com"
          errors={fieldErrors.email}
          onEdit={() => clearError("email")}
        />
        <PasswordField
          autoComplete={isSignup ? "new-password" : "current-password"}
          value={password}
          onChange={(value) => {
            setPassword(value);
            clearError("password");
          }}
          errors={fieldErrors.password}
          showRule={isSignup}
        />

        <Button type="submit" variant="primary" size="lg" disabled={pending} className="group mt-1.5 w-full">
          {pending ? (
            <>
              <LoaderCircle className="animate-spin" />
              {copy.pendingLabel}
            </>
          ) : (
            <>
              {copy.submitLabel}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-fg-muted">
        {copy.switchText}{" "}
        <Link
          href={copy.switchHref}
          className="rounded-full font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground"
        >
          {copy.switchLabel}
        </Link>
      </p>
    </div>
  );
}

// A labelled input with an icon on the left and its error (or hint) below.
function Field({ label, name, type = "text", icon, autoComplete, placeholder, errors, onEdit }) {
  const errorId = `${name}-error`;
  const hasError = errors?.length > 0;

  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor={name} className="font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 flex -translate-y-1/2 text-fg-subtle">{icon}</span>
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          onChange={onEdit}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          // Same height as the buttons.
          className={inputStyles("h-11! pl-10")}
        />
      </div>
      {hasError && <FieldError id={errorId}>{errors[0]}</FieldError>}
    </div>
  );
}

// Password with a show/hide button. On sign up it also shows the length rule,
// which turns green once it's met.
function PasswordField({ autoComplete, value, onChange, errors, showRule }) {
  const [visible, setVisible] = useState(false);
  const hasError = errors?.length > 0;
  const longEnough = value.length >= MIN_PASSWORD;

  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <label htmlFor="password" className="font-medium text-foreground">
        Password
      </label>
      <div className="relative">
        <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-subtle" />
        <input
          id="password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={showRule ? "Create a password" : "Your password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={hasError}
          aria-describedby={hasError ? "password-error" : showRule ? "password-rule" : undefined}
          className={inputStyles("h-11! px-10")}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-fg-subtle transition-colors hover:bg-muted hover:text-foreground"
        >
          {visible ? <EyeOff /> : <Eye />}
        </button>
      </div>
      {hasError ? (
        <FieldError id="password-error">{errors[0]}</FieldError>
      ) : (
        showRule && (
          <p
            id="password-rule"
            className={`flex items-center gap-1.5 text-xs transition-colors ${longEnough ? "text-success" : "text-fg-subtle"}`}
          >
            <Check className={`size-3.5 transition-opacity ${longEnough ? "opacity-100" : "opacity-40"}`} />
            At least {MIN_PASSWORD} characters
          </p>
        )
      )}
    </div>
  );
}

function FieldError({ id, children }) {
  return (
    <p id={id} className="flex items-center gap-1.5 text-xs text-danger">
      <CircleAlert className="size-3.5" />
      {children}
    </p>
  );
}
