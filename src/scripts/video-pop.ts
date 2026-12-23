// Pop-up player for the process flywheel's play button, loaded on its first click (see ui.ts).
// Built from the walkthrough video already on the page (styles in sections/flywheel.css); without
// JavaScript the button is a plain link to that video.
const play = document.querySelector<HTMLAnchorElement>('.fw-play')!;
const clip = document.querySelector<HTMLVideoElement>(`${play.hash} video`);
let pop: HTMLDialogElement | undefined;
let video: HTMLVideoElement;
const open = () => {
  if (!clip) return void (location.hash = play.hash);
  if (!pop) {
    pop = document.createElement('dialog');
    pop.className = 'fw-pop';
    pop.setAttribute('aria-label', clip.getAttribute('aria-label') || 'Video');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'fw-pop__close';
    close.setAttribute('aria-label', 'Close video');
    close.textContent = '×';
    video = clip.cloneNode(true) as HTMLVideoElement;
    video.preload = 'auto';
    pop.append(close, video);
    close.onclick = () => pop!.close();
    pop.onclick = (click) => click.target === pop && pop.close();
    pop.onclose = () => video.pause();
    // A play that was still buffering when the pop-up closed must not start afterwards.
    video.onplay = () => pop!.open || video.pause();
    document.body.append(pop);
  }
  clip.pause();
  pop.showModal();
  video.play().catch(() => {});
};
// This file runs once: open now for the first click, then handle every later click here.
play.addEventListener('click', open);
open();
