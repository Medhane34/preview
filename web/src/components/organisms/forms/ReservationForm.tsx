"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/atoms/Button";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { SelectField, TextAreaField, TextField } from "@/components/atoms/Field";
import { PlaceholderMark } from "@/components/atoms/PlaceholderMark";
import { reservation, reservationTimes, site } from "@/lib/content/home";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent";

interface Summary {
  name: string;
  party: string;
  date: string;
  time: string;
}

/** The five details the host actually needs; the rest is optional. */
const REQUIRED = ["name", "contact", "date", "time", "party"] as const;

function todayISO() {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function formatDate(iso: string) {
  if (!iso) return "";
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
  }).format(date);
}

function fieldError(key: string, value: string) {
  switch (key) {
    case "name":
      return value.trim().length < 2 ? "Please tell us who the table is for." : undefined;
    case "contact":
      return value.trim().length < 5
        ? "Add a phone number or email so we can confirm."
        : undefined;
    case "date":
      return value ? undefined : "Choose a date.";
    case "time":
      return value ? undefined : "Choose a time.";
    case "party":
      return value ? undefined : "How many guests?";
    default:
      return undefined;
  }
}

/**
 * Reservation request — a preview form. It validates, shows a sending state, then
 * confirms with a local-only success card; nothing leaves the browser.
 *
 * Compressed inline: the two optional fields stay behind a disclosure so the form is
 * five details long on a phone, without moving the table request into a dialog.
 */
export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState<Summary | null>(null);

  const [optionalOpen, setOptionalOpen] = useState(false);
  const [filled, setFilled] = useState(0);
  const successRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  // The earliest bookable date is set on the node rather than in state: the server
  // renders a static page, so a render-time "today" would go stale by morning. Keyed
  // on status so the minimum comes back when the form is reused after a request.
  useEffect(() => {
    if (status !== "idle") return;
    const input = document.getElementById("date");
    if (input instanceof HTMLInputElement) input.min = todayISO();
  }, [status]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function check(key: string, value: string) {
    const message = fieldError(key, value);
    setErrors((previous) => {
      const next = { ...previous };
      if (message) next[key] = message;
      else delete next[key];
      return next;
    });
  }

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    setFilled(
      REQUIRED.filter((key) => String(data.get(key) ?? "").trim().length > 0).length,
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const next: Record<string, string> = {};
    REQUIRED.forEach((key) => {
      const message = fieldError(key, value(key));
      if (message) next[key] = message;
    });

    setErrors(next);

    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSummary({ name: value("name"), party: value("party"), date: value("date"), time: value("time") });
    setStatus("sending");
    timer.current = window.setTimeout(() => setStatus("sent"), 700);
  }

  function reset() {
    setStatus("idle");
    setErrors({});
    setSummary(null);
    setFilled(0);
  }

  if (status === "sent") {
    return (
      <motion.div
        ref={successRef}
        tabIndex={-1}
        role="status"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-card border border-line bg-paper p-6 shadow-hairline sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Eyebrow tone="muted">{reservation.eyebrow}</Eyebrow>
          <PlaceholderMark />
        </div>
        <h3 className="mt-3 font-display text-[1.5rem] leading-tight tracking-[-0.015em]">
          {reservation.successTitle}
        </h3>
        <p className="mt-3 max-w-md font-sans text-[0.88rem] leading-relaxed text-ink/70">
          {reservation.successBody}
        </p>

        {summary ? (
          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-5 font-sans text-[0.85rem]">
            {[
              { label: "Name", value: summary.name },
              { label: "Guests", value: summary.party },
              { label: "Date", value: formatDate(summary.date) },
              { label: "Time", value: summary.time, tabular: true },
            ].map((row, index) => (
              <motion.div
                key={row.label}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                  delay: reduce ? 0 : 0.15 + index * 0.06,
                }}
              >
                <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                  {row.label}
                </dt>
                <dd className={cn("mt-1 text-ink", row.tabular && "tabular-nums")}>{row.value}</dd>
              </motion.div>
            ))}
          </dl>
        ) : null}

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={site.phoneHref} size="lg">
            {reservation.callCta}
          </Button>
          <Button onClick={reset} variant="outline" size="lg">
            {reservation.successReset}
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-paper p-5 shadow-hairline sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <Eyebrow tone="muted">{reservation.eyebrow}</Eyebrow>
        <PlaceholderMark />
      </div>
      <h3 className="mt-3 font-display text-[1.5rem] leading-tight tracking-[-0.015em]">
        {reservation.formTitle}
      </h3>
      <p className="mt-2 max-w-sm font-sans text-[0.82rem] leading-relaxed text-muted">
        {reservation.formNote}
      </p>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {REQUIRED.map((key, index) => (
            <span
              key={key}
              className={cn(
                "h-[3px] flex-1 rounded-full transition-colors duration-500 ease-editorial",
                index < filled ? "bg-cobalt" : "bg-line",
              )}
            />
          ))}
        </div>
        <p className="shrink-0 font-sans text-[0.6rem] uppercase tracking-[0.14em] text-muted">
          {filled} of {REQUIRED.length} {reservation.progressLabel}
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        onInput={handleInput}
        aria-busy={status === "sending"}
        className="mt-6 grid gap-5 sm:grid-cols-2"
      >
        <TextField
          id="name"
          name="name"
          label={reservation.fields.name}
          placeholder={reservation.placeholders.name}
          autoComplete="name"
          required
          error={errors.name}
          onBlur={(event) => check("name", event.currentTarget.value)}
          className="sm:col-span-2"
        />

        <TextField
          id="contact"
          name="contact"
          label={reservation.fields.contact}
          placeholder={reservation.placeholders.contact}
          hint={reservation.hints.contact}
          autoComplete="tel"
          required
          error={errors.contact}
          onBlur={(event) => check("contact", event.currentTarget.value)}
          className="sm:col-span-2"
        />

        <TextField
          id="date"
          name="date"
          type="date"
          label={reservation.fields.date}
          required
          error={errors.date}
          onBlur={(event) => check("date", event.currentTarget.value)}
        />

        <SelectField
          id="time"
          name="time"
          label={reservation.fields.time}
          required
          error={errors.time}
          onBlur={(event) => check("time", event.currentTarget.value)}
          defaultValue=""
        >
          <option value="">Select a time</option>
          {reservationTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="party"
          name="party"
          label={reservation.fields.party}
          required
          error={errors.party}
          onBlur={(event) => check("party", event.currentTarget.value)}
          defaultValue=""
        >
          <option value="">Select party size</option>
          {reservation.partySizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </SelectField>

        <button
          type="button"
          aria-expanded={optionalOpen}
          aria-controls="reservation-optional"
          onClick={() => setOptionalOpen((open) => !open)}
          className="flex items-center justify-between gap-4 border-t border-line pt-4 text-left font-sans text-[0.78rem] text-muted transition-colors hover:text-ink sm:col-span-2"
        >
          <span>
            {optionalOpen ? reservation.optionalHide : reservation.optionalToggle}
            <span className="ml-2 normal-case tracking-[0.04em] text-muted/60">optional</span>
          </span>
          <span aria-hidden="true" className="text-[1rem] leading-none">
            {optionalOpen ? "−" : "+"}
          </span>
        </button>

        {/*
         * Class-based visibility, not the `hidden` attribute: Tailwind's display
         * utilities outrank the UA `[hidden]` rule, so the fields would stay visible.
         * Staying mounted keeps anything already typed when the panel is closed.
         */}
        <div
          id="reservation-optional"
          className={cn(
            "gap-5 sm:col-span-2 sm:grid-cols-2",
            optionalOpen ? "grid" : "hidden",
          )}
        >
          <SelectField
            id="occasion"
            name="occasion"
            label={reservation.fields.occasion}
            optional
            defaultValue=""
          >
            {reservation.occasions.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </SelectField>

          <TextAreaField
            id="notes"
            name="notes"
            label={reservation.fields.notes}
            placeholder={reservation.placeholders.notes}
            optional
            rows={3}
            className="sm:col-span-2"
          />
        </div>

        <div className="flex flex-col gap-4 border-t border-line pt-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[15rem] font-sans text-[0.72rem] leading-snug text-muted">
            {reservation.disclaimer}
          </p>
          <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
            {status === "sending" ? reservation.sending : reservation.submit}
          </Button>
        </div>
        <p role="status" className="sr-only">
          {status === "sending" ? reservation.sending : ""}
        </p>
      </form>
    </div>
  );
}
