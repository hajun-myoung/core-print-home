import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CorePrint | 더 적게 쓰고, 그대로 선명하게",
  description:
    "기존 프린터와 업무 흐름은 그대로 유지하면서 잉크와 토너 사용량을 줄이는 출력 최적화 소프트웨어",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="site-header-contents">
          <a className="brand" href="#top" aria-label="CorePrint 홈">
            CORE<span>PRINT</span>
          </a>
          <nav aria-label="주요 메뉴">
            <a href="#technology">기술</a>
            <a href="#product">제품</a>
            <a href="#business">도입</a>
            <a href="#team">팀</a>
          </nav>
          <a className="header-cta" href="mailto:fe.dev.denver@gmail.com">
            도입 문의
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">PRINT SMARTER, WASTE LESS</p>
          <h1>
            더 적게 쓰고,
            <br />
            <span>그대로 선명하게.</span>
          </h1>
          <p className="hero-description">
            CorePrint는 출력 데이터의 내부만 정교하게 바꿉니다.
            <br className="desktop-break" /> 기존 프린터와 업무 흐름은 그대로,
            잉크와 토너 낭비만 줄이세요.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="mailto:fe.dev.denver@gmail.com">
              테스트베드 문의
            </a>
            <a className="text-button" href="#technology">
              기술 알아보기 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="CorePrint 출력 최적화 원리">
          <div className="paper paper-original">
            <span>ORIGINAL</span>
            <strong>CORE</strong>
            <div className="solid-block" />
            <i>기존 출력 데이터</i>
          </div>
          <div className="flow-badge">CoreGen</div>
          <div className="paper paper-optimized">
            <span>OPTIMIZED</span>
            <strong>CORE</strong>
            <div className="pattern-block" />
            <i>윤곽은 유지, 내부는 최적화</i>
          </div>
          <div className="metric-float">
            <small>목표 커버리지 절감</small>
            <b>30%+</b>
          </div>
        </div>
      </section>

      <section className="problem-section">
        <div className="section-inner">
          <p className="section-label light-label">WHY COREPRINT</p>
          <h2 className="light-title">
            한 번 쓰고 버려지는 출력에도
            <br /> 비용은 계속 쌓입니다.
          </h2>
          <p className="light-copy">
            잉크와 토너는 반복 구매되는 소모품입니다. 조직 전체에 흩어진 작은
            비용을 모으면, 줄여야 할 낭비가 선명하게 보입니다.
          </p>
          <div className="market-stats">
            <div>
              <span>2025 공공 인쇄소모품 계약금액</span>
              <strong>
                696.3<small>억 원</small>
              </strong>
            </div>
            <div>
              <span>나라장터 반복 계약</span>
              <strong>
                97,696<small>건</small>
              </strong>
            </div>
            <div>
              <span>실증·구매 검토 의향 협력사</span>
              <strong>
                3<small>곳</small>
              </strong>
            </div>
          </div>
          <p className="source-note">
            * 공공 수치는 2025년 나라장터 공개계약 자체 집계 기준이며, 집계
            방법은 검증 전입니다. 협력 의향은 비구속 문서 기준입니다.
          </p>
        </div>
      </section>

      <section className="technology-section" id="technology">
        <div className="section-inner">
          <p className="section-label">CORE TECHNOLOGY</p>
          <h2>
            흐리게 만드는 대신,
            <br /> 비어 있는 공간을 설계합니다.
          </h2>
          <p className="section-lead">
            CoreGen은 글자와 도형의 외곽을 보존하면서 내부의 고밀도 영역을 공간
            패턴으로 재구성합니다. 사람이 읽는 형태는 유지하고 실제 출력
            커버리지는 줄이는 방식입니다.
          </p>

          <div className="technology-stage">
            <div className="tech-copy-block">
              <span className="step-number">01</span>
              <h3>출력 영역을 분석하고</h3>
              <p>
                텍스트, 이미지, 그래픽 객체에서 윤곽과 내부 영역을 구분합니다.
              </p>
            </div>
            <div className="tech-copy-block">
              <span className="step-number">02</span>
              <h3>내부만 패턴으로 바꾸고</h3>
              <p>
                문서 특성에 맞는 공간 패턴을 적용해 고밀도 영역의 커버리지를
                줄입니다.
              </p>
            </div>
            <div className="tech-copy-block">
              <span className="step-number">03</span>
              <h3>기존 경로로 전달합니다</h3>
              <p>
                변환된 출력 데이터를 가상 프린터를 통해 기존 장비로 보냅니다.
              </p>
            </div>
          </div>

          <div className="coregen-showcase">
            <div className="showcase-copy">
              <span className="engine-badge">COREGEN ENGINE</span>
              <h3>
                특정 패턴 하나가 아닌,
                <br />
                변환 방식 자체를 기술로.
              </h3>
              <p>
                Turing-like, reaction–diffusion, cellular automata, noise,
                비균일 주기·준주기 패턴 등 다양한 생성 방식을 포괄하도록 특허
                청구항을 준비하고 있습니다.
              </p>
              <dl>
                <div>
                  <dt>가시성 변화 목표</dt>
                  <dd>5% 이내</dd>
                </div>
                <div>
                  <dt>커버리지 감소 목표</dt>
                  <dd>30% 이상</dd>
                </div>
              </dl>
              <p className="disclaimer">
                * 내부 개발 목표치이며 실제 절감률과 지원 환경은 테스트베드에서
                검증합니다.
              </p>
            </div>
            <div className="pattern-canvas" aria-hidden="true">
              <div className="pattern-word">Aa</div>
              <div className="pattern-grid" />
              <div className="canvas-caption">
                <span>Contour</span>
                <span>Spatial pattern</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-section" id="product">
        <div className="section-inner">
          <p className="section-label">WHY IT WORKS</p>
          <h2>바꿀 것은 소모량뿐입니다.</h2>
          <div className="benefit-grid">
            <article>
              <span>01</span>
              <h3>프린터는 그대로</h3>
              <p>
                새 장비를 구매하지 않고 기존 프린터와 출력 환경에 연결합니다.
              </p>
              <div className="mini-printer">
                <i />
                <i />
                <b />
              </div>
            </article>
            <article>
              <span>02</span>
              <h3>업무 흐름도 그대로</h3>
              <p>
                사용자는 익숙한 방식으로 인쇄하고, CorePrint가 출력 직전에
                처리합니다.
              </p>
              <div className="mini-flow">
                <i>문서</i>
                <b>CorePrint</b>
                <i>출력</i>
              </div>
            </article>
            <article>
              <span>03</span>
              <h3>객체별로 정교하게</h3>
              <p>
                전체 농도를 일괄 저하하지 않고 필요한 내부 영역만 선택적으로
                줄입니다.
              </p>
              <div className="mini-coverage">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="validation-section">
        <div className="section-inner validation-grid">
          <div>
            <p className="section-label">VALIDATION</p>
            <h2>
              말보다 먼저,
              <br /> 데이터로.
            </h2>
          </div>
          <div className="validation-list">
            <article>
              <span>TESTBED</span>
              <h3>원본과 변환 결과를 나란히</h3>
              <p>
                PSNR·SSIM과 커버리지 계산, 실제 출력 결과를 함께 비교합니다.
              </p>
              <b>검증 중</b>
            </article>
            <article>
              <span>IP</span>
              <h3>핵심 변환 방식의 권리화</h3>
              <p>
                공간 패턴 기반 출력 데이터 변환 방법 및 시스템의 청구항을 다듬고
                있습니다.
              </p>
              <b>출원 준비</b>
            </article>
            <article>
              <span>FIELD</span>
              <h3>실제 사용 환경에서의 실증</h3>
              <p>
                협력사 환경에서 절감률, 품질, 프린터 호환성과 운영 조건을
                확인합니다.
              </p>
              <b>3곳 협의</b>
            </article>
          </div>
        </div>
      </section>

      <section className="business-section" id="business">
        <div className="section-inner">
          <p className="section-label">GO TO MARKET</p>
          <h2>
            공공에서 검증하고,
            <br />
            민간으로 확장합니다.
          </h2>
          <p className="section-lead">
            각 단계에서 쌓은 데이터와 신뢰가 다음 시장의 진입 장벽을 낮춥니다.
          </p>
          <ol className="roadmap">
            <li>
              <span>PROVE</span>
              <strong>테스트베드 실증</strong>
              <p>절감률 · 품질 · 호환성 검증</p>
            </li>
            <li>
              <span>ENTER</span>
              <strong>인증·조달 진입</strong>
              <p>녹색인증 · GS인증 · 디지털서비스몰</p>
            </li>
            <li>
              <span>SCALE</span>
              <strong>공공·민간 확장</strong>
              <p>교육·공공기관 · MPS 통합 · B2B 라이선스</p>
            </li>
          </ol>
          <p className="disclaimer centered">
            * 인증, 조달 등록, MPS 제휴는 추진 전략이며 현재 확정된 성과가
            아닙니다.
          </p>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="section-inner">
          <p className="section-label">TEAM</p>
          <h2>
            개발·현장·연구를
            <br />한 팀으로 연결합니다.
          </h2>
          <div className="team-grid">
            <article>
              <div className="avatar avatar-one">M</div>
              <h3>명하준(Denver)</h3>
              <span>대표 · 소프트웨어 개발</span>
              <p>
                알고리즘과 제품 아키텍처를 설계하고 CorePrint의 기술 개발을
                이끕니다.
              </p>
            </article>
            <article>
              <div className="avatar avatar-two">K</div>
              <h3>김재현</h3>
              <span>기획 · 운영 · 현장</span>
              <p>
                실제 운영 환경과 고객 요구를 연결하고 실증과 사업화를
                담당합니다.
              </p>
            </article>
            <article>
              <div className="avatar avatar-three">A</div>
              <h3>안시우</h3>
              <span>데이터 · 산업수학 · R&amp;D</span>
              <p>
                수학적 모델과 데이터 분석을 바탕으로 CoreGen의 연구를
                고도화합니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-pattern" aria-hidden="true" />
        <div className="section-inner">
          <p>PRINT SMARTER, WASTE LESS</p>
          <h2>
            출력 품질이 아닌,
            <br />
            자원의 낭비를 줄입니다.
          </h2>
          <a href="mailto:fe.dev.denver@gmail.com">
            CorePrint와 함께하기 <span>→</span>
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          CORE<span>PRINT</span>
        </div>
        <div className="footer-copy">
          <span>공간 패턴 기반 출력 최적화 소프트웨어, 예비창업단계</span>
          <span>© 2026 CorePrint</span>
        </div>
        <a href="mailto:fe.dev.denver@gmail.com">fe.dev.denver@gmail.com</a>
      </footer>
    </main>
  );
}
