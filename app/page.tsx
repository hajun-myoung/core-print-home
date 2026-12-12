import type { Metadata } from "next";
import Image from "next/image";
import { More, Navigation, PrintComparison } from "./controls";

export const metadata: Metadata = {
  title: "CorePrint | 잉크와 토너를 아끼는 가상 프린터",
  description: "기존 프린터로 평소처럼 인쇄하세요. CorePrint가 글자의 윤곽과 가는 획을 살리면서 잉크와 토너가 닿는 면적을 줄입니다.",
};

const email = "fe.dev.denver@gmail.com";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <section id="top" className="hero">
          <h1>CorePrint</h1>
          <p>선명함은 그대로. 잉크와 토너는 더 적게.</p>
          <div className="actions">
            <More label="가상 프린터 알아보기" title="잉크와 토너를 아끼는 가상 프린터">
              <p>CorePrint는 PC에 설치하는 인쇄 소프트웨어입니다. 인쇄 창에서 CorePrint를 선택하면 문서를 최적화해 기존 프린터로 보냅니다.</p>
              <p>한글 문서부터 PDF, 웹페이지까지. 글꼴을 바꾸거나 프린터의 농도를 낮출 필요가 없습니다.</p>
              <p>현재 무인 프린트카페에서 출력 품질과 기기 호환성을 확인하고 있습니다. 도입 전에는 사용 중인 프린터와 PC 환경을 먼저 점검합니다.</p>
            </More>
            <a className="button outline" href="#contact">도입 문의</a>
          </div>
          <Image className="printer" src="/printer.webp" width={1536} height={1024}
            alt="흰색 프린터에서 푸른 물결 무늬가 인쇄된 종이가 나오는 모습" unoptimized preload />
        </section>

        <section id="technology" className="engine">
          <h2>COREGEN</h2>
          <p>글자의 윤곽은 살리고, 안쪽만 비우는 기술.</p>
          <div className="actions">
            <More label="적용 전후 비교하기" title="같은 윤곽, 달라진 안쪽">
              <p>COREGEN 엔진은 글자와 이미지, 도형을 구분합니다. 외곽선과 가는 획은 그대로 두고 넓은 면 안쪽에만 불규칙한 빈 공간을 만듭니다.</p>
              <PrintComparison />
            </More>
          </div>
        </section>

        <div className="tiles">
          <section id="product" className="tile workflow">
            <h2>평소처럼 인쇄하세요.</h2>
            <p>프린터 교체 없이 PC에 설치만 하면 끝.</p>
            <More label="사용 방법 보기" title="인쇄할 때 CorePrint를 선택하세요.">
              <ol>
                <li><b>PC에 설치합니다.</b> CorePrint를 가상 프린터로 등록합니다. 사용 중인 프린터와 드라이버는 그대로 둡니다.</li>
                <li><b>문서에서 인쇄 창을 엽니다.</b> 한글, PDF 뷰어, 웹 브라우저에서 Ctrl + P를 누르고 프린터 목록에서 CorePrint를 선택합니다.</li>
                <li><b>기존 프린터에서 받아 보세요.</b> COREGEN이 문서를 처리해 프린터로 보냅니다. CorePrint는 처리한 장수와 인쇄 면적을 기록합니다.</li>
              </ol>
            </More>
            <Image src="/keys.webp" alt="Ctrl 키와 P 키" width={1536} height={1024} unoptimized />
          </section>

          <section id="validation" className="tile results">
            <h2>인쇄 면적의 차이.</h2>
            <p>내부 시험에서 30% 이상 감소.<sup><a href="#note" aria-label="시험 조건 보기">1</a></sup></p>
            <More label="시험 결과 보기" title="문서에 따라 달라지는 인쇄 면적">
              <p>2026년 10월 내부 시험에서 화면상 인쇄 면적은 30% 이상 줄었고, 겉보기 선예도(SQF) 손실은 5% 이내였습니다. 프린터 4종에서 실제 출력물도 대조했습니다.</p>
              <p>12월에 글자와 도형을 따로 시험한 결과입니다. 가는 획이 많은 한글 본문은 비울 수 있는 면적이 작습니다.</p>
              <table>
                <caption>COREGEN 내부 시험 · 600 dpi · 2026년 12월</caption>
                <thead><tr><th scope="col">시험 대상</th><th scope="col">인쇄 면적 감소율</th></tr></thead>
                <tbody>
                  <tr><th scope="row">한글 본문 · 10pt 고딕</th><td>24.4%</td></tr>
                  <tr><th scope="row">한글 본문 · 12pt 명조</th><td>23.4%</td></tr>
                  <tr><th scope="row">영문 본문 · 11pt</th><td>29.8%</td></tr>
                  <tr><th scope="row">한글 제목 · 24pt 굵은 고딕</th><td>30.2%</td></tr>
                  <tr><th scope="row">원과 채운 사각형</th><td>29.9%</td></tr>
                  <tr><th scope="row">표의 가는 선</th><td>0.2%</td></tr>
                </tbody>
              </table>
              <p>이 수치는 화면에서 측정한 면적의 변화입니다. 실제 토너 사용량은 현장에서 교체 주기를 통해 별도로 검증할 예정입니다.</p>
            </More>
            <Image src="/coverage.webp" alt="" width={1536} height={1024} unoptimized />
          </section>
        </div>

        <section id="business" className="info">
          <h2>도입 전 궁금한 점</h2>
          <details>
            <summary>지금 어디에서 사용하고 있나요?</summary>
            <p>2026년 11월부터 전북대 인근 무인 프린트카페의 PC 2대에 설치해 1년간 실증을 진행하고 있습니다. 현장에서 출력 속도와 기기별 호환성을 확인하고 있습니다.</p>
          </details>
          <details>
            <summary>우리 사무실 프린터도 사용할 수 있나요?</summary>
            <p>기존 장비와 드라이버를 그대로 사용하도록 설계했습니다. PC 운영체제와 프린터 기종에 따라 지원 여부가 달라질 수 있어, 도입 전에 모델명과 운영체제 버전을 확인합니다.</p>
          </details>
          <details>
            <summary>실제 절감액과 이용료는 어떻게 계산하나요?</summary>
            <p>처리한 장수와 인쇄 면적을 기록하고 토너 교체 주기를 비교합니다. 초기 1~2개월은 무상으로 측정하고, 월 이용료는 측정한 절감액의 절반 이내로 책정할 계획입니다. 최종 요금과 조건은 실증 결과에 따라 달라질 수 있습니다.</p>
          </details>
          <details>
            <summary>중요한 문서는 원본 그대로 인쇄할 수 있나요?</summary>
            <p>네. 인쇄 창에서 사용하던 프린터를 직접 선택하면 CorePrint의 처리 과정을 거치지 않고 원본을 출력할 수 있습니다.</p>
          </details>
        </section>

        <section id="contact" className="inquiry">
          <h2>CorePrint 도입 문의</h2>
          <p>프린터 모델과 월 출력량을 알려주세요.<br />실증 방법을 안내해 드립니다.</p>
          <a className="button" href={`mailto:${email}?subject=CorePrint%20도입%20문의`}>이메일로 문의하기</a>
          <a className="email" href={`mailto:${email}`}>{email}</a>
        </section>
      </main>

      <footer>
        <p id="note">1. 2026년 10월 CorePrint 내부 시험. ISO/IEC 19752 및 24711 기준 시험 페이지로 측정한 화면상 인쇄 면적 감소율입니다. 실제 잉크·토너 절감률은 문서 구성과 출력 환경에 따라 달라지며, 현장 검증 중입니다.</p>
        <section id="team">
          <h2>팀 기합</h2>
          <div><b>명하준</b>대표 · 엔진 및 가상 프린터 개발</div>
          <div><b>김재현</b>실증 운영 · 조달 · 파트너십</div>
          <div><b>안시우</b>패턴 연구 · 측정 설계 · 성능 검증</div>
        </section>
        <div className="copyright">© 2026 CorePrint<a href="#top">맨 위로 ↑</a></div>
      </footer>
    </>
  );
}
