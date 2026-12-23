// Pop-up player for the process flywheel's play button, loaded on its first click (see ui.ts).
// It always plays the project walkthrough (styles in sections/flywheel.css); without JavaScript the
// button is a plain link to the walkthrough's section.
import { videos } from '../data/videos';

const play = document.querySelector<HTMLAnchorElement>('.fw-play')!;
const clip = videos.walkthrough;
let pop: HTMLDialogElement | undefined;
let video: HTMLVideoElement;
const open = () => {
  if (!pop) {
    pop = document.createElement('dialog');
    pop.className = 'fw-pop';
    pop.setAttribute('aria-label', clip.name);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'fw-pop__close';
    close.setAttribute('aria-label', 'Close video');
    close.textContent = '×';
    video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.poster = clip.poster;
    for (const [src, type] of [
      [clip.av1, 'video/mp4; codecs="av01.0.08M.08, mp4a.40.2"'],
      [clip.mp4, 'video/mp4'],
    ]) {
      const source = document.createElement('source');
      source.src = src;
      source.type = type;
      video.append(source);
    }
    pop.append(close, video);
    close.onclick = () => pop!.close();
    pop.onclick = (click) => click.target === pop && pop.close();
    pop.onclose = () => video.pause();
    // A play that was still buffering when the pop-up closed must not start afterwards.
    video.onplay = () => pop!.open || video.pause();
    document.body.append(pop);
  }
  for (const other of document.querySelectorAll('video')) if (other !== video) other.pause();
  pop.showModal();
  video.play().catch(() => {});
};
// This file runs once: open now for the first click, then handle every later click here.
play.addEventListener('click', open);
open();
