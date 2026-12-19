import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Quiz } from "../components/site";

const qs = Array.from({ length: 10 }, (_, i) => ({
  q: `سؤال ${i + 1}`,
  options: ["صح", "غلط"],
  answer: 0,
  explain: "تفسير الإجابة الصحيحة",
}));

function answerQuestion(index: number, correct: boolean) {
  const group = screen.getByRole("group", { name: `سؤال ${index + 1}` });
  fireEvent.click(within(group).getByRole("button", { name: correct ? "صح" : "غلط" }));
}

afterEach(cleanup);

describe("Quiz final score", () => {
  it("hides the score until all ten questions have answers", () => {
    render(<Quiz qs={qs} />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    for (let i = 0; i < 9; i++) answerQuestion(i, true);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    answerQuestion(9, false);
    expect(within(screen.getByRole("status")).getByText("9 من 10")).toBeInTheDocument();
  });

  it.each([
    { score: 0, mood: "تيكو بتشجعك تحاولي تاني" },
    { score: 4, mood: "تيكو بتشجعك تحاولي تاني" },
    { score: 5, mood: "تيكو مبتسمة" },
    { score: 7, mood: "تيكو مبتسمة" },
    { score: 8, mood: "تيكو فرحانة جدًا" },
    { score: 10, mood: "تيكو فرحانة جدًا" },
  ])("shows $score out of ten with the matching expression", ({ score, mood }) => {
    render(<Quiz qs={qs} />);
    for (let i = 0; i < 10; i++) answerQuestion(i, i < score);
    const result = within(screen.getByRole("status"));
    expect(result.getByText(`${score} من 10`)).toBeInTheDocument();
    expect(result.getByRole("img", { name: mood })).toBeInTheDocument();
  });

  it("updates the score and expression when an answer changes without counting twice", () => {
    render(<Quiz qs={qs} />);
    for (let i = 0; i < 10; i++) answerQuestion(i, i < 7);
    answerQuestion(7, true);
    answerQuestion(7, true);
    const result = within(screen.getByRole("status"));
    expect(result.getByText("8 من 10")).toBeInTheDocument();
    expect(result.getByRole("img", { name: "تيكو فرحانة جدًا" })).toBeInTheDocument();
  });
});