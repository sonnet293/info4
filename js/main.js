/* ==========================================================================
   이터널 하베스트 룰북 — SPA 로직
   - 데이터: DOCS (대제목 > 중제목 > 소제목)
   - 라우팅: location.hash 기반
   - DB 없이 전부 클라이언트 JS 데이터로 구성
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * 1. 콘텐츠 데이터
   * ------------------------------------------------------------------ */
  const DOCS = [
    {
      id: "ch-1",
      num: "1",
      title: "게임 개요",
      intro: [
        {
          type: "lede",
          text:
            "<strong>이터널 하베스트</strong>는 2~4인용 자원 관리 전략 보드게임으로, 플레이어는 신비로운 대륙 <strong>아르카디아</strong>의 영주가 되어 영지를 개척하고 경쟁 세력과 교섭하거나 맞서 싸우며 번영을 이끌어야 합니다.",
        },
      ],
      sections: [
        {
          id: "ch-1-1",
          num: "1.1",
          title: "세계관",
          blocks: [
            {
              type: "p",
              text:
                "아르카디아 대륙은 사계절이 극단적으로 빠르게 순환하는 축복받은 동시에 저주받은 땅입니다. 매 라운드마다 계절이 바뀌며, 계절에 따라 자원 수확량과 이동 비용이 달라집니다.",
            },
            {
              type: "p",
              text:
                "오랜 전쟁으로 폐허가 된 옛 왕국의 잔해 위에 플레이어들은 각자의 <strong>영지(Territory)</strong>를 세우고, 한정된 수확기 동안 최대한 많은 자원을 축적해야 합니다.",
            },
            {
              type: "bullet",
              items: [
                "게임은 총 <strong>8라운드</strong>에 걸쳐 진행되며, 각 라운드는 봄·여름·가을·겨울 중 하나의 계절을 나타냅니다.",
                "2라운드마다 한 번씩 계절이 순환하며, 겨울 라운드에는 모든 자원 수확량이 절반으로 감소합니다.",
                "대륙 중앙의 <strong>고대 유적</strong>은 특정 조건을 만족한 플레이어에게만 개방됩니다.",
              ],
            },
          ],
        },
        {
          id: "ch-1-2",
          num: "1.2",
          title: "게임 목표",
          blocks: [
            {
              type: "p",
              text:
                "이터널 하베스트의 목표는 게임 종료 시점까지 가장 많은 <strong>번영 점수(Prosperity Point, PP)</strong>를 획득하는 것입니다.",
            },
            {
              type: "p",
              text: "번영 점수는 건물, 자원 보유량, 교역 성과, 전투 승리 등 다양한 방식으로 누적됩니다.",
            },
          ],
          subsections: [
            {
              id: "ch-1-2-1",
              num: "1.2.1",
              title: "승리 조건 요약",
              blocks: [
                { type: "p", text: "아래 조건 중 하나라도 충족하면 게임이 즉시 종료됩니다." },
                {
                  type: "number",
                  items: [
                    "<strong>8라운드</strong>가 모두 종료된 경우",
                    "한 플레이어의 번영 점수가 <strong>40점</strong>에 도달한 경우",
                    "고대 유적을 점령한 플레이어가 <strong>3턴</strong> 연속 유지에 성공한 경우",
                  ],
                },
                {
                  type: "quote",
                  label: "디자이너 노트",
                  text:
                    "승리 조건이 복수로 존재하는 이유는 자원 축적형 플레이와 공격적 확장형 플레이 모두를 유효한 전략으로 만들기 위함입니다.",
                },
              ],
            },
          ],
        },
        {
          id: "ch-1-3",
          num: "1.3",
          title: "구성물",
          blocks: [
            { type: "p", text: "박스를 개봉하면 아래 구성물이 모두 포함되어 있는지 확인하세요." },
            {
              type: "table",
              headers: ["구성물", "수량", "비고"],
              rows: [
                ["메인 보드", "1", "대륙 지도 및 계절 트랙 포함"],
                ["영지 타일", "24", "플레이어당 6개"],
                ["자원 큐브 (목재·곡물·철·금)", "160", "자원별 40개"],
                ["유닛 미니어처", "48", "플레이어당 12개"],
                ["이벤트 카드", "40", "계절별 10장"],
                ["교역 카드", "30", "—"],
                ["점수 트랙 말", "4", "—"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ch-2",
      num: "2",
      title: "게임 준비",
      intro: [
        {
          type: "lede",
          text:
            "본 게임을 시작하기 전, 아래 순서에 따라 보드와 구성물을 배치하세요. 준비 과정은 숙련된 그룹 기준 약 10분이 소요됩니다.",
        },
      ],
      sections: [
        {
          id: "ch-2-1",
          num: "2.1",
          title: "보드 배치",
          blocks: [
            {
              type: "number",
              items: [
                "메인 보드를 테이블 중앙에 펼칩니다.",
                "계절 트랙 말을 <strong>봄</strong> 칸에 놓습니다.",
                "고대 유적 타일을 보드 중앙의 지정된 칸에 뒤집어 놓습니다 (앞면 비공개).",
                "이벤트 카드 덱을 계절별로 분류한 뒤 각각 섞어 보드 옆에 놓습니다.",
              ],
            },
          ],
        },
        {
          id: "ch-2-2",
          num: "2.2",
          title: "플레이어 준비물",
          blocks: [
            { type: "p", text: "각 플레이어는 아래 구성물을 자신의 색상으로 지급받습니다." },
            {
              type: "bullet",
              items: [
                "영지 타일 6개",
                "유닛 미니어처 12개 (일꾼 8, 전사 4)",
                "점수 트랙 말 1개 — 점수판의 0칸에 배치",
                { text: "시작 자원 카드 1장", sub: ["카드에 적힌 대로 초기 자원을 수령합니다."] },
              ],
            },
          ],
        },
        {
          id: "ch-2-3",
          num: "2.3",
          title: "초기 자원 분배",
          blocks: [
            { type: "p", text: "플레이어 수에 따라 시작 자원의 총량이 달라집니다. 아래 표를 참고하세요." },
            {
              type: "table",
              headers: ["플레이어 수", "목재", "곡물", "철", "금"],
              rows: [
                ["2인", "6", "6", "3", "2"],
                ["3인", "5", "5", "3", "2"],
                ["4인", "4", "4", "2", "2"],
              ],
            },
            {
              type: "quote",
              label: "주의",
              text:
                "4인 플레이 시 자원이 타이트하게 설계되어 있으므로, 초반 교역 페이즈를 적극적으로 활용하는 것을 권장합니다.",
            },
          ],
        },
      ],
    },
    {
      id: "ch-3",
      num: "3",
      title: "턴 진행",
      intro: [
        {
          type: "lede",
          text:
            "한 라운드는 다섯 개의 페이즈로 구성되며, 모든 플레이어는 각 페이즈를 동시에 진행한 뒤 다음 페이즈로 넘어갑니다.",
        },
      ],
      sections: [
        {
          id: "ch-3-1",
          num: "3.1",
          title: "턴 순서 개요",
          blocks: [
            {
              type: "number",
              items: [
                "<strong>계절 갱신 페이즈</strong> — 계절 트랙을 한 칸 이동하고 계절 효과를 적용합니다.",
                "<strong>수확 페이즈</strong> — 보유 영지에서 자원을 획득합니다.",
                "<strong>건설 페이즈</strong> — 자원을 소모해 건물이나 유닛을 생산합니다.",
                "<strong>교역 페이즈</strong> — 다른 플레이어 또는 교역소와 자원을 교환합니다.",
                "<strong>이벤트 페이즈</strong> — 해당 계절의 이벤트 카드를 공개하고 효과를 적용합니다.",
              ],
            },
          ],
        },
        {
          id: "ch-3-2",
          num: "3.2",
          title: "수확 페이즈",
          blocks: [
            {
              type: "p",
              text: "각 영지 타일은 지형에 따라 고정된 자원을 생산합니다. 생산량은 계절 효과에 따라 보정됩니다.",
            },
            {
              type: "table",
              headers: ["지형", "기본 생산", "여름 보정", "겨울 보정"],
              rows: [
                ["삼림", "목재 +2", "+1", "−1"],
                ["평야", "곡물 +2", "+1", "−1"],
                ["광산", "철 +1", "변화 없음", "−1"],
                ["금맥", "금 +1", "변화 없음", "변화 없음"],
              ],
            },
            { type: "p", text: "생산량이 0 미만으로 내려가는 경우 최소값은 <strong>0</strong>으로 고정됩니다." },
          ],
        },
        {
          id: "ch-3-3",
          num: "3.3",
          title: "건설 페이즈",
          blocks: [
            {
              type: "p",
              text: "건설 페이즈에는 아래 목록의 건물 및 유닛을 원하는 만큼(자원이 허용하는 한) 생산할 수 있습니다.",
            },
            {
              type: "bullet",
              items: [
                { text: "<strong>영지 확장</strong> — 목재 3 + 곡물 2", sub: ["인접한 빈 칸에 새 영지 타일을 배치합니다."] },
                { text: "<strong>일꾼 유닛</strong> — 곡물 2", sub: ["수확 페이즈에 자원 생산량 +1을 제공합니다."] },
                { text: "<strong>전사 유닛</strong> — 철 2 + 금 1", sub: ["전투 페이즈에서 전투력 +2를 제공합니다."] },
                {
                  text: "<strong>교역소</strong> — 목재 2 + 철 2 + 금 2",
                  sub: ["영지당 1회만 건설 가능하며, 교역 페이즈에서 환율 우대를 받습니다."],
                },
              ],
            },
          ],
        },
        {
          id: "ch-3-4",
          num: "3.4",
          title: "교역 페이즈",
          blocks: [
            {
              type: "p",
              text: "플레이어는 자유롭게 다른 플레이어와 자원을 교환하거나, 중앙 교역소를 이용해 고정 환율로 자원을 교환할 수 있습니다.",
            },
            {
              type: "p",
              text: "플레이어 간 교역은 <strong>합의된 비율로 자유롭게</strong> 이루어지며, 교역소를 통한 교역은 아래 고정 환율을 따릅니다.",
            },
          ],
          subsections: [
            {
              id: "ch-3-4-1",
              num: "3.4.1",
              title: "교역소 규칙",
              blocks: [
                {
                  type: "table",
                  headers: ["교환 방향", "환율"],
                  rows: [
                    ["목재 → 곡물", "3 : 1"],
                    ["곡물 → 철", "3 : 1"],
                    ["철 → 금", "2 : 1"],
                    ["금 → 임의 자원 1종", "1 : 2"],
                  ],
                },
                {
                  type: "quote",
                  label: "팁",
                  text: "교역소를 보유한 플레이어는 위 환율에서 1을 차감한 환율을 적용받습니다 (최소 1:1).",
                },
              ],
            },
          ],
        },
        {
          id: "ch-3-5",
          num: "3.5",
          title: "이벤트 페이즈",
          blocks: [
            {
              type: "p",
              text: "해당 계절의 이벤트 카드를 한 장 공개하고, 카드에 적힌 효과를 모든 플레이어에게 동시에 적용합니다.",
            },
            {
              type: "bullet",
              items: [
                "이벤트는 <strong>긍정적</strong>, <strong>부정적</strong>, <strong>선택적</strong> 세 종류로 구분됩니다.",
                "선택적 이벤트는 각 플레이어가 효과 적용 여부를 개별적으로 결정합니다.",
                "사용된 이벤트 카드는 게임에서 완전히 제외됩니다 (재순환 없음).",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ch-4",
      num: "4",
      title: "전투 규칙",
      intro: [
        { type: "lede", text: "전투는 선택 사항이지만, 상대의 영지나 고대 유적을 점령하는 가장 확실한 방법입니다." },
      ],
      sections: [
        {
          id: "ch-4-1",
          num: "4.1",
          title: "전투 개시 조건",
          blocks: [
            {
              type: "p",
              text: "전투는 건설 페이즈가 끝난 직후, 자신의 유닛이 인접한 상대 영지 또는 유적에 진입을 선언할 때 발생합니다.",
            },
            {
              type: "number",
              items: [
                "공격자는 공격에 참여할 전사 유닛을 선택합니다.",
                "방어자는 해당 영지에 주둔한 모든 유닛으로 자동 방어합니다.",
                "양측은 전투력을 계산하여 비교합니다 (4.2절 참조).",
                "전투력이 높은 쪽이 승리하며, 패배한 유닛은 모두 제거됩니다.",
              ],
            },
          ],
        },
        {
          id: "ch-4-2",
          num: "4.2",
          title: "전투력 계산",
          blocks: [
            { type: "p", text: "전투력은 다음 공식으로 계산됩니다." },
            { type: "quote", label: "공식", text: "전투력 = (전사 유닛 수 × 2) + 지형 보너스 + 카드 효과" },
            {
              type: "table",
              headers: ["지형", "방어 보너스"],
              rows: [
                ["삼림", "+1"],
                ["평야", "+0"],
                ["광산", "+2"],
                ["고대 유적", "+3"],
              ],
            },
            { type: "p", text: "동률일 경우 <strong>방어자가 승리</strong>합니다." },
          ],
        },
        {
          id: "ch-4-3",
          num: "4.3",
          title: "특수 유닛 효과",
          blocks: [
            {
              type: "bullet",
              items: [
                "<strong>정예 전사</strong>(전사 유닛 4기 이상 보유 시 자동 승급): 전투력 계산 시 +1 보너스.",
                "<strong>일꾼</strong>은 전투에 참여할 수 없으며, 영지가 함락되면 자동으로 포로가 되어 게임에서 제외됩니다.",
                "교역소가 있는 영지는 파괴되지 않고 <strong>소유권만 이전</strong>됩니다.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ch-5",
      num: "5",
      title: "승리 조건과 게임 종료",
      intro: [{ type: "lede", text: "게임 종료 조건 중 하나가 충족되면 즉시 최종 점수 계산에 들어갑니다." }],
      sections: [
        {
          id: "ch-5-1",
          num: "5.1",
          title: "점수 계산표",
          blocks: [
            {
              type: "table",
              headers: ["항목", "점수"],
              rows: [
                ["보유 영지 1개당", "1점"],
                ["교역소 1개당", "2점"],
                ["전사 유닛 3기당", "1점"],
                ["미사용 자원 6개당", "1점"],
                ["고대 유적 점령 (게임 종료 시)", "8점"],
                ["시나리오 목표 카드 달성", "5점"],
              ],
            },
          ],
        },
        {
          id: "ch-5-2",
          num: "5.2",
          title: "동점 처리",
          blocks: [
            { type: "p", text: "번영 점수가 동점일 경우 아래 기준을 순서대로 적용하여 우선순위를 가립니다." },
            {
              type: "number",
              items: [
                "보유 영지 수가 많은 플레이어",
                "보유 자원 총합이 많은 플레이어",
                "전사 유닛 수가 많은 플레이어",
                "위 조건도 동일하다면 공동 우승으로 처리합니다.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ch-6",
      num: "6",
      title: "부록",
      intro: [{ type: "lede", text: "규칙에 대한 흔한 질문과 핵심 용어를 정리했습니다." }],
      sections: [
        {
          id: "ch-6-1",
          num: "6.1",
          title: "자주 묻는 질문",
          blocks: [
            {
              type: "bullet",
              items: [
                {
                  text: "<strong>Q. 교역 페이즈에 상대가 교역을 거부할 수 있나요?</strong>",
                  sub: ["A. 네. 플레이어 간 교역은 100% 자율 협의이며 강제할 수 없습니다."],
                },
                {
                  text: "<strong>Q. 겨울에는 건설도 페널티를 받나요?</strong>",
                  sub: ["A. 아니요. 계절 보정은 수확 페이즈에만 적용되며 건설 비용은 변하지 않습니다."],
                },
                {
                  text: "<strong>Q. 고대 유적을 공격했다가 실패하면 어떻게 되나요?</strong>",
                  sub: ["A. 패배한 공격 유닛은 제거되며, 유적의 소유권은 변하지 않습니다."],
                },
              ],
            },
          ],
        },
        {
          id: "ch-6-2",
          num: "6.2",
          title: "용어 사전",
          blocks: [
            {
              type: "table",
              headers: ["용어", "설명"],
              rows: [
                ["번영 점수 (PP)", "게임의 승패를 가르는 핵심 점수 단위"],
                ["영지 (Territory)", "플레이어가 소유한 타일. 자원 생산의 기본 단위"],
                ["수확기", "자원을 획득하는 페이즈를 통칭하는 표현"],
                ["정예 전사", "전사 유닛 4기 이상 보유 시 자동 승급하는 강화 유닛"],
              ],
            },
          ],
        },
      ],
    },
  ];

  /* ------------------------------------------------------------------ *
   * 2. 블록 렌더러
   * ------------------------------------------------------------------ */
  function renderListItem(item) {
    if (typeof item === "string") return `<li>${item}</li>`;
    const sub = (item.sub || []).map((s) => `<li>${s}</li>`).join("");
    return `<li>${item.text}<ul>${sub}</ul></li>`;
  }

  function renderBlock(b) {
    switch (b.type) {
      case "lede":
        return `<p class="lede">${b.text}</p>`;
      case "p":
        return `<p>${b.text}</p>`;
      case "bullet":
        return `<ul class="bullet-list">${b.items.map(renderListItem).join("")}</ul>`;
      case "number":
        return `<ol class="number-list">${b.items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
      case "table": {
        const thead = b.headers.map((h) => `<th>${h}</th>`).join("");
        const tbody = b.rows
          .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-scroll"><table><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`;
      }
      case "quote": {
        const label = b.label ? `<span class="quote-label">${b.label}</span>` : "";
        const paras = (Array.isArray(b.text) ? b.text : [b.text]).map((t) => `<p>${t}</p>`).join("");
        return `<blockquote class="quote">${label}${paras}</blockquote>`;
      }
      case "divider":
        return `<hr class="divider" />`;
      default:
        return "";
    }
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(renderBlock).join("");
  }

  function renderChapter(chapter) {
    let html = "";
    html += `<div class="chapter-eyebrow">Chapter ${chapter.num}</div>`;
    html += `<h1 id="${chapter.id}">${chapter.num}. ${chapter.title}</h1>`;
    html += renderBlocks(chapter.intro);

    chapter.sections.forEach((section) => {
      html += `<h2 id="${section.id}"><span class="h-num">${section.num}</span>${section.title}</h2>`;
      html += renderBlocks(section.blocks);
      (section.subsections || []).forEach((sub) => {
        html += `<h3 id="${sub.id}"><span class="h-num">${sub.num}</span>${sub.title}</h3>`;
        html += renderBlocks(sub.blocks);
      });
    });

    return html;
  }

  /* ------------------------------------------------------------------ *
   * 3. 인덱스 구축 (id → 챕터 index)
   * ------------------------------------------------------------------ */
  const idToChapterIndex = {};
  DOCS.forEach((chapter, idx) => {
    idToChapterIndex[chapter.id] = idx;
    chapter.sections.forEach((section) => {
      idToChapterIndex[section.id] = idx;
      (section.subsections || []).forEach((sub) => {
        idToChapterIndex[sub.id] = idx;
      });
    });
  });

  /* ------------------------------------------------------------------ *
   * 4. 목차(TOC) 빌드
   * ------------------------------------------------------------------ */
  const tocEl = document.getElementById("toc");
  const CARET_SVG =
    '<svg class="toc-caret" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  DOCS.forEach((chapter) => {
    const chapterEl = document.createElement("div");
    chapterEl.className = "toc-chapter";
    chapterEl.dataset.chapter = chapter.id;

    const header = document.createElement("button");
    header.className = "toc-chapter-header";
    header.dataset.target = chapter.id;
    header.type = "button";
    header.innerHTML = `${CARET_SVG}<span class="toc-num">${chapter.num}</span><span>${chapter.title}</span>`;

    const sectionsWrap = document.createElement("div");
    sectionsWrap.className = "toc-sections";
    const sectionsInner = document.createElement("div");
    sectionsInner.className = "toc-sections-inner";

    chapter.sections.forEach((section) => {
      const link = document.createElement("a");
      link.className = "toc-section-link";
      link.href = `#${section.id}`;
      link.dataset.target = section.id;
      link.innerHTML = `<span class="toc-num">${section.num}</span><span>${section.title}</span>`;
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 860px)").matches) closeSidebarMobile();
      });
      sectionsInner.appendChild(link);

      (section.subsections || []).forEach((sub) => {
        const subLink = document.createElement("a");
        subLink.className = "toc-sub-link";
        subLink.href = `#${sub.id}`;
        subLink.dataset.target = sub.id;
        subLink.innerHTML = `<span>${sub.title}</span>`;
        subLink.addEventListener("click", () => {
          if (window.matchMedia("(max-width: 860px)").matches) closeSidebarMobile();
        });
        sectionsInner.appendChild(subLink);
      });
    });

    sectionsWrap.appendChild(sectionsInner);
    chapterEl.appendChild(header);
    chapterEl.appendChild(sectionsWrap);
    tocEl.appendChild(chapterEl);

    header.addEventListener("click", () => {
      const isOpen = chapterEl.classList.contains("open");
      // 아코디언: 다른 챕터는 접고 현재 챕터만 토글
      document.querySelectorAll(".toc-chapter").forEach((c) => c.classList.remove("open"));
      if (!isOpen) chapterEl.classList.add("open");
      navigateTo(chapter.id);
    });
  });

  /* ------------------------------------------------------------------ *
   * 5. 라우팅 / 렌더링
   * ------------------------------------------------------------------ */
  const contentEl = document.getElementById("content");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const prevTitle = document.getElementById("prevTitle");
  const nextTitle = document.getElementById("nextTitle");
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const menuToggle = document.getElementById("menuToggle");

  let currentChapterId = null;
  let scrollObserver = null;

  function isValidTargetId(id) {
    return Object.prototype.hasOwnProperty.call(idToChapterIndex, id);
  }

  function setActiveTOCLink(targetId) {
    document
      .querySelectorAll(".toc-section-link.active, .toc-sub-link.active")
      .forEach((el) => el.classList.remove("active"));
    const el = tocEl.querySelector(`[data-target="${CSS.escape(targetId)}"]`);
    if (el && (el.classList.contains("toc-section-link") || el.classList.contains("toc-sub-link"))) {
      el.classList.add("active");
    }
  }

  function setupScrollSpy() {
    if (scrollObserver) scrollObserver.disconnect();
    const headers = contentEl.querySelectorAll("h2[id], h3[id]");
    if (!headers.length) return;
    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveTOCLink(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );
    headers.forEach((h) => scrollObserver.observe(h));
  }

  function updateTOCChapterState(chapterId) {
    document.querySelectorAll(".toc-chapter-header").forEach((h) => h.classList.remove("active"));
    document.querySelectorAll(".toc-chapter").forEach((c) => c.classList.remove("open"));

    const activeHeader = tocEl.querySelector(`.toc-chapter-header[data-target="${CSS.escape(chapterId)}"]`);
    if (activeHeader) {
      activeHeader.classList.add("active");
      activeHeader.closest(".toc-chapter").classList.add("open");
    }
  }

  function updatePrevNext(chapterIdx) {
    const prevChapter = DOCS[chapterIdx - 1];
    const nextChapter = DOCS[chapterIdx + 1];

    prevBtn.disabled = !prevChapter;
    nextBtn.disabled = !nextChapter;
    prevTitle.textContent = prevChapter ? `${prevChapter.num}. ${prevChapter.title}` : "";
    nextTitle.textContent = nextChapter ? `${nextChapter.num}. ${nextChapter.title}` : "";

    prevBtn.onclick = prevChapter ? () => navigateTo(prevChapter.id) : null;
    nextBtn.onclick = nextChapter ? () => navigateTo(nextChapter.id) : null;
  }

  function closeSidebarMobile() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function route() {
    let hash = decodeURIComponent(location.hash.replace("#", ""));
    if (!hash || !isValidTargetId(hash)) hash = DOCS[0].id;

    const chapterIdx = idToChapterIndex[hash];
    const chapter = DOCS[chapterIdx];
    const isNewChapter = chapter.id !== currentChapterId;

    if (isNewChapter) {
      contentEl.innerHTML = renderChapter(chapter);
      currentChapterId = chapter.id;
      setupScrollSpy();
    }

    updateTOCChapterState(chapter.id);
    updatePrevNext(chapterIdx);
    setActiveTOCLink(hash);

    requestAnimationFrame(() => {
      if (hash === chapter.id) {
        window.scrollTo({ top: 0, behavior: isNewChapter ? "auto" : "smooth" });
      } else {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function navigateTo(id) {
    if (location.hash === `#${id}`) {
      route();
    } else {
      location.hash = id;
    }
  }

  window.addEventListener("hashchange", route);
  route();

  /* ------------------------------------------------------------------ *
   * 6. 다크모드 토글
   * ------------------------------------------------------------------ */
  const themeToggle = document.getElementById("themeToggle");
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme) document.documentElement.setAttribute("data-theme", storedTheme);

  themeToggle.addEventListener("click", () => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = document.documentElement.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ------------------------------------------------------------------ *
   * 7. 모바일 사이드바 토글
   * ------------------------------------------------------------------ */
  menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  sidebarOverlay.addEventListener("click", closeSidebarMobile);
})();
