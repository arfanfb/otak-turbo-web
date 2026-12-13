import { useLayoutEffect, useRef, useState } from 'react';
import type { Episode, Quiz, Story } from './catalog';

function QuizPanel({ quiz }: { quiz: Quiz }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const feedback = answer === null ? '' : answer === quiz.correct ? quiz.explanation : quiz.hint;
  return <>
    <p>{quiz.question}</p>
    <div className="answers">
      {quiz.answers.map((choice, index) => (
        <button key={choice} aria-pressed={answer === index} onClick={() => setAnswer(index)}>{choice}</button>
      ))}
    </div>
    <p className="feedback" role="status">{feedback}</p>
  </>;
}

function VideoPanel({ episode }: { episode: Episode }) {
  return <>
    <video controls playsInline autoPlay preload="metadata" src={episode.file} poster={episode.poster} />
    <details><summary>Lihat pembahasan</summary><p>{episode.solution}</p></details>
    <p className="credit">Musik <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100844">“Cipher” oleh Kevin MacLeod</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cuplikan dipotong dan volumenya disesuaikan.</p>
  </>;
}

export function StoryDialog({ story, onDismiss }: { story: Story; onDismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog id="viewer" ref={ref} aria-labelledby="modal-title" onClose={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="modal-inner">
        <div className="modal-head">
          <span id="modal-label" className="eyebrow">{story.label} / TIU CPNS</span>
          <button className="close" aria-label="Tutup" onClick={() => ref.current?.close()}>×</button>
        </div>
        <h2 id="modal-title">{story.title}</h2>
        <div id="modal-body">{story.kind === 'episode' ? <VideoPanel episode={story} /> : <QuizPanel quiz={story} />}</div>
      </div>
    </dialog>
  );
}
