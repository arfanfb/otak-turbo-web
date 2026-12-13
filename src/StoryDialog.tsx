import { useLayoutEffect, useRef } from 'react';
import type { Episode } from './catalog';
import { quizzes } from './catalog';

function VideoPanel({ episode }: { episode: Episode }) {
  return <>
    <video controls playsInline autoPlay preload="metadata" src={episode.file} poster={episode.poster} />
    <details><summary>Lihat pembahasan</summary><p>{episode.solution}</p></details>
    <p className="credit">Musik <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100844">“Cipher” oleh Kevin MacLeod</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cuplikan dipotong dan volumenya disesuaikan.</p>
  </>;
}

export function StoryDialog({ story, onDismiss }: { story: Episode; onDismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const quiz = quizzes.find(item => item.episode === story.number);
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
        <div id="modal-body"><VideoPanel episode={story} />
          {quiz && <a className="textlink" href={'#' + quiz.id} onClick={() => ref.current?.close()}>Coba kuis Episode {story.number} →</a>}
        </div>
      </div>
    </dialog>
  );
}
