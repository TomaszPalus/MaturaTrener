"use client";

import { useState } from "react";
import { questions } from "@/data/questions";

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const question = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  function handleAnswer(index: number) {
    if (index === question.correct) {
      setScore(score + 1);
    }

    if (isLastQuestion) {
      alert(`Twój wynik: ${score + (index === question.correct ? 1 : 0)} / ${questions.length}`);
      return;
    }

    setCurrentQuestion(currentQuestion + 1);
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">
        Test diagnostyczny
      </h1>

      <p className="text-gray-500 mb-8">
        Pytanie {currentQuestion + 1} z {questions.length}
      </p>

      <p className="text-xl mb-6">
        {question.question}
      </p>

      <div className="flex flex-col gap-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className="border p-3 rounded text-left hover:bg-gray-100 hover:text-black transition"
          >
            {answer}
          </button>
        ))}
      </div>
    </main>
  );
}