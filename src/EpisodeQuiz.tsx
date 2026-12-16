import { useEffect, useRef, useState } from 'react';
import type { Quiz } from './catalog';

type QuizPanelData = Pick<Quiz, 'id' | 'title' | 'topic' | 'questions'>;

export function EpisodeQuiz({ quiz }: { quiz: Quiz }) {
  return <QuizPanel quiz={quiz} label={`Kuis Episode ${quiz.episode} / TIU CPNS`} />;
}

export function QuizPanel({ quiz, label }: { quiz: QuizPanelData; label: string }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const question = quiz.questions[index];
  const choice = answers[index];
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus();
      moveFocus.current = false;
    }
  }, [index]);

  function goTo(next: number) {
    moveFocus.current = true;
    setIndex(next);
  }

  return <section className="quiz-section" id={quiz.id} aria-labelledby={quiz.id + '-title'} tabIndex={-1}>
    <div className="wrap quiz-layout">
      <div className="quiz-intro">
        <div className="eyebrow section-kicker"><i /> {label}</div>
        <h2 id={quiz.id + '-title'}>{quiz.title}</h2>
        <p>{quiz.topic}</p>
      </div>
      <div className="quiz-sheet">
        {question ? <>
          <div className="eyebrow section-kicker">Soal {index + 1} dari {quiz.questions.length}</div>
          <h3 ref={heading} tabIndex={-1}>{question.text}</h3>
          <div className="answers" role="group" aria-label="Pilihan jawaban">
            {question.choices.map((option, n) => <button key={option} disabled={choice !== undefined}
              aria-pressed={choice === option} onClick={() => setAnswers([...answers, option])}>
              <b aria-hidden="true">{String.fromCharCode(65 + n)}</b> {option}
            </button>)}
          </div>
          <div role="status">{choice !== undefined && <p className="feedback">
            <strong>{choice === question.answer ? 'Betul!' : 'Jawaban yang tepat: ' + question.answer + '.'}</strong> {question.explanation}
          </p>}</div>
          {choice !== undefined && <button className="primary" onClick={() => goTo(index + 1)}>
            {index + 1 === quiz.questions.length ? 'Lihat skor' : 'Soal berikutnya'} →
          </button>}
        </> : <>
          <div className="eyebrow section-kicker">Hasil latihan</div>
          <h3 ref={heading} tabIndex={-1}>{answers.filter((value, i) => value === quiz.questions[i].answer).length} dari {quiz.questions.length} jawaban benar.</h3>
          <button className="primary" onClick={() => { setAnswers([]); goTo(0); }}>Ulangi kuis</button>
        </>}
      </div>
    </div>
  </section>;
}
