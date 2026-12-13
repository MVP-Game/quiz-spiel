
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getDynamicQuestion } from "@/lib/dynamicQuestions";

export default function Home() {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const id = Number(cardNumber);

    if (
      !/^\d{1,3}$/.test(cardNumber) ||
      !Number.isInteger(id) ||
      id < 1 ||
      id > 300
    ) {
      setError(
        "Bitte gib eine Kartennummer zwischen 001 und 300 ein."
      );
      return;
    }

    if (!getDynamicQuestion(id)) {
      setError(
        "Das ist eine statische Quizkarte. Die Antwort steht auf der Kartenrückseite."
      );
      return;
    }

    router.push(`/q/${id}`);
  }

  return (
    <main className="min-h-screen bg-[#F5F4ED] text-[#163D30]">
      <header className="relative overflow-hidden border-b-4 border-[#B39743] bg-[#163D30] px-6 py-12 text-center text-[#F5F4ED]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
          viewBox="0 0 400 150"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <rect x="10" y="10" width="380" height="130" />
          <line x1="200" y1="10" x2="200" y2="140" />
          <circle cx="200" cy="75" r="35" />
          <rect x="10" y="35" width="65" height="80" />
          <rect x="325" y="35" width="65" height="80" />
        </svg>

        <div className="relative">
          <h1
            className="text-4xl sm:text-5xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            <span className="italic">Wer wird </span>
            <span className="font-bold">MVP?</span>
          </h1>

          <p className="mt-3 text-xs uppercase tracking-[0.3em]">
            Das Fußballquiz
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-md px-5 py-12">
        <div className="rounded-2xl border border-[#B39743]/40 bg-white p-7 shadow-sm">
          <h2 className="text-center text-2xl font-bold">
            Kartenabfrage
          </h2>

          <p className="mt-3 text-center text-sm leading-relaxed text-gray-600">
            Gib die Nummer deiner dynamischen Quizkarte ein,
            um die aktuelle Antwort abzurufen.
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <label
              htmlFor="cardNumber"
              className="mb-2 block text-sm font-semibold"
            >
              Kartennummer
            </label>

            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              maxLength={3}
              placeholder="004"
              value={cardNumber}
              onChange={(event) => {
                setCardNumber(
                  event.target.value.replace(/\D/g, "")
                );
                setError("");
              }}
              className="w-full rounded-xl border-2 border-[#B39743]/50 bg-[#F5F4ED] px-4 py-4 text-center text-4xl font-bold tracking-widest outline-none focus:border-[#163D30]"
            />

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-[#163D30] px-5 py-4 font-semibold text-white transition-colors hover:bg-[#245441]"
            >
              Karte aufrufen
            </button>
          </form>
        </div>

        <footer className="mt-8 text-center text-xs tracking-wide text-gray-500">
          Wer wird MVP? · Das Fußballquiz
        </footer>
      </section>
    </main>
  );
}
