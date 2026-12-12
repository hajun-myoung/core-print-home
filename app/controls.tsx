"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }

    function dismiss(event: Event) {
      if (event.target instanceof Element && !event.target.closest("header")) setOpen(false);
    }

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header>
      <div className="bar" onClickCapture={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <a href="#top" className="brand" aria-label="CorePrint 홈">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="m12 1 11 5.6-11 5.6L1 6.6zM1 12l3.3-1.7 7.7 3.9 7.7-3.9L23 12l-11 5.6zM1 17.4l3.3-1.7 7.7 3.9 7.7-3.9 3.3 1.7L12 23z"/>
          </svg>
          CorePrint
        </a>
        <button ref={toggle} type="button" className="menu" aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d={open ? "M4 4L16 16M16 4L4 16" : "M2 7H18M2 13H18"} stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
        <nav id="sections" aria-label="주요 메뉴" className={open ? "expanded" : ""}>
          <a href="#top">제품 소개</a>
          <a href="#technology">핵심 기술</a>
          <a href="#product">사용 방법</a>
          <a href="#validation">성능 검증</a>
          <a href="#business">도입 안내</a>
          <a href="#team">팀 소개</a>
        </nav>
        <a className="contact" href="#contact">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <rect x="1.5" y="3.5" width="17" height="13" rx="2.25"/>
            <path d="m2.2 5 7 5.3q.8.6 1.6 0l7-5.3"/>
          </svg>
          도입 문의
        </a>
      </div>
    </header>
  );
}

export function More({ label, title, children }: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  return (
    <>
      <button type="button" className="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>{label}</button>
      {/* eslint-disable-next-line react/no-unknown-property -- Native dialog light dismissal, supported by React 19. */}
      <dialog closedby="any" ref={dialog} aria-labelledby={id}>
        <form method="dialog"><button aria-label="닫기">×</button></form>
        <h3 id={id}>{title}</h3>
        {children}
      </dialog>
    </>
  );
}

export function PrintComparison() {
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div className="preview" aria-hidden="true">
        <strong style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>인쇄</strong>
        <strong className="pattern" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>인쇄</strong>
        <span style={{ left: `${position}%` }} />
      </div>
      <input type="range" aria-label="원본과 COREGEN 적용 예시 비교"
        aria-valuetext={`원본 ${position}%, 적용 예시 ${100 - position}%`}
        value={position} onChange={(event) => setPosition(Number(event.target.value))}/>
      <div className="labels"><span>원본</span><span>COREGEN 적용 예시</span></div>
      <figcaption>슬라이더를 움직여 글자 안쪽을 비교해 보세요. 원리를 보여주기 위해 패턴을 확대한 개념도입니다.</figcaption>
    </figure>
  );
}
