/* ==========================================================================
   EHS AI 워크가이드 — Interactive Logic (Exact KNDA × PickCare Architecture)
   ========================================================================== */

(function () {
  'use strict';

  // =========================================================================
  // 1. AI PROMPTS (3 Tilted Cards + Live Workbench)
  // =========================================================================
  const promptItems = [
    {
      id: 'p1',
      tag: '위험성평가',
      title: '반도체 장비 조립·배선 공정 위험성평가 초안 생성',
      prompt: `대한민국 산업안전보건법 기준에 맞춰 반도체 장비 제조업 EHS 담당자 관점에서 '반도체 부대설비 조립 및 전장배선 공정' 최초 위험성평가표 초안을 작성해 주세요.
[포함 항목] 세부작업명, 유해·위험요인, 현재 안전보건조치, 위험성 수준(상/중/하), 감소대책
[필수 고려] 중량물 크레인·지게차 운반, 전동공구 협착, 납땜 흄 흡입, IPA 세정제 인화성, 전기배선 감전 위험을 표 형식으로 정리해 주세요.`,
      sample: `[AI 생성 예시]
• 세부작업: 장비 프레임 중량물 인양 및 조립
  - 유해·위험요인: 호이스트·크레인 와이어 파단 또는 줄걸이 불량으로 인한 낙하·협착
  - 감소대책: 작업 전 줄걸이·샤클 점검표 작성, 하부 출입금지 구역 설정, 안전화·안전모 착용

• 세부작업: 전장 패널 배선 및 솔더링(납땜)
  - 유해·위험요인: 납땜 흄(로진) 흡입으로 인한 호흡기 자극, 인두기 화상
  - 감소대책: 국소배기장치(흄 집진기) 상시 가동, 내열장갑 및 방진마스크 착용`
    },
    {
      id: 'p2',
      tag: '건강진단 사후관리',
      title: '건강진단 유소견자(고혈압·소음성 난청) 사후관리 안내문',
      prompt: `제조업 보건관리자 입장에서 건강진단 결과 '고혈압 요관찰자(C2)' 또는 '소음성 난청 의심(C1)' 판정을 받은 현장 근로자에게 전달할 1페이지 분량의 사후관리 안내문을 작성해 주세요.
전문 용어는 쉽게 풀어서 쓰고, ① 판정 의미 ② 생활 습관 및 작업 중 주의사항 ③ 병원 진료·2차 검진 권고 ④ 보건관리자 상담 신청 방법을 정중하고 명확한 업무 톤으로 구성해 주세요.`,
      sample: `[AI 생성 예시]
제목: [건강진단 사후관리 안내] 정기 건강진단 결과에 따른 건강관리 안내

안녕하십니까, EHS팀 보건관리자입니다.
이번 건강진단에서 '혈압 관리 필요(C2)' 소견이 확인되어 사후관리 사항을 안내드립니다.
1. 작업 중 주의: 고온 작업 및 야간 근무 시 충분한 수분 섭취와 정기 휴식을 권장합니다.
2. 생활 습관: 나트륨 섭취를 줄이고 주 3회 30분 이상 규칙적인 유산소 운동을 권장합니다.
3. 사내 상담: 보건실 방문 또는 사내 메신저로 혈압 측정 및 상담 일정을 신청하실 수 있습니다.`
    },
    {
      id: 'p3',
      tag: '산업안전보건위원회',
      title: '분기별 산업안전보건위원회 회의록 표준 양식',
      prompt: `상시근로자 260명 규모 제조업 사업장의 '분기별 산업안전보건위원회 회의록' 표준 양식을 작성해 주세요.
산업안전보건법상 필수 기재 항목(개최 일시·장소, 출석 위원 성명 및 서명란, 심의·의결 안건, 근로자위원 건의사항 및 조치계획, 차기 일정)을 포함해 워드·한글 문서에 바로 붙여넣을 수 있도록 구성해 주세요.`,
      sample: `[AI 생성 예시]
■ 2026년 제1분기 산업안전보건위원회 회의록
1. 일시 및 장소: 2026년 O월 O일 14:00 / 본사 2층 대회의실
2. 참석 위원: 사용자위원 O명(대표이사 외), 근로자위원 O명(근로자대표 외)
3. 주요 심의·의결 안건
   - 안건 1: 2026년 안전보건 목표 및 예산 편성(안) 심의 → 원안 가결
   - 안건 2: 상반기 작업환경측정 및 위험성평가 추진 일정 공유
4. 근로자위원 건의사항 및 조치계획
   - (건의) 조립장 하절기 환기 팬 추가 설치 요청 → (조치) 5월 중 2대 추가 발주 예정`
    }
  ];

  let activePromptId = 'p1';

  function renderActivePrompt(openSample) {
    const current = promptItems.find((p) => p.id === activePromptId) || promptItems[0];
    document.querySelectorAll('[data-select-prompt]').forEach((btn) => {
      const isSelected = btn.getAttribute('data-select-prompt') === current.id;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    document.getElementById('prompt-wb-title').textContent = current.title;
    document.getElementById('active-prompt-body').textContent = current.prompt;
    const sampleEl = document.getElementById('active-prompt-sample');
    const toggleBtn = document.getElementById('btn-toggle-active-sample');
    const toggleLabel = document.getElementById('btn-toggle-sample-label');
    sampleEl.textContent = current.sample;

    if (typeof openSample === 'boolean') {
      sampleEl.hidden = !openSample;
      toggleBtn.setAttribute('aria-expanded', String(openSample));
      if (toggleLabel) {
        toggleLabel.textContent = openSample ? 'AI 답변 예시 접기' : 'AI 답변 예시 펼치기';
      }
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('복사했습니다.'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('복사했습니다.');
    } catch {
      showToast('복사에 실패했습니다. 직접 선택해 복사해 주세요.');
    }
    document.body.removeChild(textarea);
  }

  // =========================================================================
  // 2. TRACKER (8-Item Interactive Legal Checklist)
  // =========================================================================
  const trackerCategories = ['전체', '입사 첫 달', '100인 이상 필수', '반도체 벤더 특화', '정기 루틴'];

  const trackerItems = [
    { id: 1, title: '보건관리자 선임신고 완료', desc: '고용24 또는 관할 고용노동청 접수 (재직증명서·자격증 사본 필요)', category: '입사 첫 달', badge: 'D-14', badgeClass: 'badge--coral', done: false },
    { id: 2, title: '보건관리자 신규 직무교육(34시간) 신청', desc: '안전보건공단 직무교육센터 등 일정 확인 후 사전 예약', category: '입사 첫 달', badge: '3개월 이내', badgeClass: 'badge--amber', done: false },
    { id: 3, title: '기존 안전·보건 대행 서류 인수 및 안전관리자 확인', desc: '50인 이상 제조업은 안전관리자 별도 선임(또는 위탁) 필수', category: '입사 첫 달', badge: '입사 첫 주', badgeClass: 'badge--blue', done: false },
    { id: 4, title: '산업안전보건위원회 분기별 개최 및 회의록 보관', desc: '근로자위원·사용자위원 동수 구성, 회의록 작성 및 사내 공지', category: '100인 이상 필수', badge: '분기 1회', badgeClass: 'badge--blue', done: false },
    { id: 5, title: '안전보건관리규정 확인 및 사내 게시', desc: '100인 이상 제조업 법정 의무 사항, 최신 개정 여부 확인', category: '100인 이상 필수', badge: '상시', badgeClass: 'badge--emerald', done: false },
    { id: 6, title: '원청(삼성·하이닉스) 파견 인력 배치전·특수건강진단', desc: '팹(Fab) 출입 전 특수검진 누락 및 만료일 도래 인원 사전 점검', category: '반도체 벤더 특화', badge: '상시', badgeClass: 'badge--coral', done: false },
    { id: 7, title: '공장 내 세정제·접착제·납땜 MSDS 및 경고표지 점검', desc: '장비 조립·배선 공정 유해물질 목록 최신화 및 현장 비치', category: '반도체 벤더 특화', badge: '상시', badgeClass: 'badge--amber', done: false },
    { id: 8, title: '공정별 위험성평가 실시 및 반기별 법정 안전보건교육', desc: '정기교육(사무직 6시간 / 현장직 12시간) 이수 서명부 및 증빙 보관', category: '정기 루틴', badge: '반기 1회', badgeClass: 'badge--emerald', done: false }
  ];

  let activeTrackerCategory = '전체';

  function renderTracker() {
    const tabsEl = document.getElementById('tracker-tabs');
    tabsEl.innerHTML = trackerCategories
      .map((cat) => {
        const isActive = cat === activeTrackerCategory;
        return `<button type="button" role="tab" aria-selected="${isActive}" data-tracker-cat="${cat}" class="filter-tab ${isActive ? 'is-active' : ''}">${cat}</button>`;
      })
      .join('');

    const total = trackerItems.length;
    const doneCount = trackerItems.filter((i) => i.done).length;
    const percent = Math.round((doneCount / total) * 100);
    document.getElementById('tracker-progress-text').textContent = `${percent}% · ${doneCount}/${total}`;
    document.getElementById('tracker-progress-bar').style.width = `${percent}%`;

    const filtered =
      activeTrackerCategory === '전체'
        ? trackerItems
        : trackerItems.filter((i) => i.category === activeTrackerCategory);

    const listEl = document.getElementById('tracker-list');
    listEl.innerHTML = filtered
      .map(
        (item) => `
        <button type="button" data-tracker-id="${item.id}" aria-pressed="${item.done}" class="tracker-row ${item.done ? 'is-done' : ''}">
          <span class="tracker-check" aria-hidden="true">${item.done ? '<i data-lucide="check" style="width:14px;height:14px;"></i>' : ''}</span>
          <span class="tracker-row-body">
            <span class="tracker-row-top">
              <span class="tracker-row-title">${item.title}</span>
              <span class="badge ${item.badgeClass}">${item.badge}</span>
            </span>
            <span class="tracker-row-desc">${item.desc}</span>
          </span>
        </button>
      `
      )
      .join('');

    refreshIcons();
  }

  // =========================================================================
  // 3. MSDS (PickCare 3-Col Accordion + Phone + Detail Card)
  // =========================================================================
  const msdsData = [
    {
      id: 'ipa',
      pill: 'IPA 세정제',
      themeClass: 'msds-acc-card--blue',
      icon: 'flame',
      shortName: 'IPA (이소프로필알코올)',
      usage: '장비 부품·표면 세정제',
      cas: 'CAS No. 67-63-0',
      hazardBadge: '고인화성 · 눈 자극성',
      hazardClass: 'badge--coral',
      detailCopy: '장비 표면 세정 공정에서 가장 빈번하게 사용하는 인화성 용제입니다. 보관함 옆에 <strong>QR 라벨을 부착</strong>해두면 작업자가 보호구와 눈 세척 절차를 3초 만에 확인할 수 있습니다.',
      warnings: ['고인화성 액체 및 증기: 스파크·정전기·화기 엄금', '눈에 심한 자극, 증기 흡입 시 졸음·어지러움 유발'],
      ppe: [
        { icon: 'hand', label: '니트릴 장갑' },
        { icon: 'glasses', label: '밀폐 보안경' },
        { icon: 'wind', label: '유기가스 방독마스크' }
      ],
      firstAid: [
        { label: '눈 접촉', text: '흐르는 물로 15분 이상 세척, 렌즈 제거 후 진료' },
        { label: '피부 접촉', text: '오염 의복 탈의 후 비누와 물로 충분히 세척' },
        { label: '흡입 시', text: '신선한 공기가 있는 곳으로 이동해 안정' }
      ]
    },
    {
      id: 'epoxy',
      pill: '에폭시 접착제',
      themeClass: 'msds-acc-card--ice',
      icon: 'shield-alert',
      shortName: '산업용 에폭시 접착제',
      usage: '부품 고정·절연 실링',
      cas: 'CAS No. 25068-38-6',
      hazardBadge: '피부 과민성 · 자극성',
      hazardClass: 'badge--amber',
      detailCopy: '피부 접촉 시 알레르기성 피부염 위험이 높은 접착제입니다. <strong>용제 세척 금지</strong> 같은 현장 핵심 주의사항을 모바일 첫 화면에 배치해 오조치를 막습니다.',
      warnings: ['피부 접촉 시 알레르기성 피부염·발진 유발 가능', '경화 중 증기 흡입 시 호흡기 자극 우려'],
      ppe: [
        { icon: 'hand', label: '내화학 장갑' },
        { icon: 'glasses', label: '보안경' },
        { icon: 'fan', label: '국소배기 가동' }
      ],
      firstAid: [
        { label: '피부 접촉', text: '경화 전 마른 천으로 닦은 뒤 비누·물로 세척' },
        { label: '눈 접촉', text: '비비지 말고 15분 이상 세척 후 안과 진료' },
        { label: '흡입 시', text: '환기 구역 이동, 기침 지속 시 의료진 상담' }
      ]
    },
    {
      id: 'flux',
      pill: '납땜 플럭스',
      themeClass: 'msds-acc-card--navy',
      icon: 'wind',
      shortName: '무연 납땜 플럭스 (Flux)',
      usage: '전장 배선·PCB 솔더링',
      cas: 'CAS No. 8050-09-7 (로진계)',
      hazardBadge: '호흡기 과민성 · 흄 주의',
      hazardClass: 'badge--purple',
      detailCopy: '전장 배선 솔더링 시 발생하는 <strong>로진 흄 흡입 예방</strong>이 핵심입니다. 국소배기장치(집진기) 가동 여부와 방진마스크 착용 기준을 작업대 QR로 상시 안내합니다.',
      warnings: ['납땜 가열 흄(연기) 흡입 시 천식·호흡기 자극', '인화성 용제 포함 제품은 고온 인두기 주변 보관 금지'],
      ppe: [
        { icon: 'wind', label: '특급/1급 방진마스크' },
        { icon: 'fan', label: '납땜 흄 집진기' },
        { icon: 'glasses', label: '보안경' }
      ],
      firstAid: [
        { label: '흄 흡입', text: '즉시 작업 중단 후 신선한 공기로 이동 및 진료' },
        { label: '눈 접촉', text: '흐르는 물로 15분 이상 세척 (지속 시 안과 진료)' },
        { label: '피부 접촉', text: '작업 후·식사 전 반드시 손 씻기' }
      ]
    }
  ];

  let activeMsdsId = 'ipa';
  let msdsAccordionMounted = false;

  function renderMsds() {
    const selectorEl = document.getElementById('msds-selector');

    // Mount accordion DOM once so CSS grid-template-rows animates smoothly on toggle
    if (!msdsAccordionMounted) {
      selectorEl.innerHTML = msdsData
        .map((chem) => {
          const isActive = chem.id === activeMsdsId;
          return `
            <button type="button" role="tab" aria-selected="${isActive}" data-msds-id="${chem.id}" class="msds-acc-card ${chem.themeClass} ${isActive ? 'is-active' : ''}">
              <span class="msds-acc-top">
                <span class="msds-acc-pill">${chem.pill}</span>
                <i data-lucide="${chem.icon}" style="width:24px;height:24px;opacity:0.9;" aria-hidden="true"></i>
              </span>
              <span class="msds-acc-collapse">
                <span class="msds-acc-collapse-inner">
                  <span class="msds-acc-body" style="display:block;">
                    <span class="msds-acc-name" style="display:block;">${chem.shortName}</span>
                    <span class="msds-acc-usage" style="display:block;">${chem.usage} · ${chem.cas}</span>
                  </span>
                </span>
              </span>
            </button>
          `;
        })
        .join('');
      msdsAccordionMounted = true;
    } else {
      selectorEl.querySelectorAll('[data-msds-id]').forEach((btn) => {
        const isActive = btn.getAttribute('data-msds-id') === activeMsdsId;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
    }

    const current = msdsData.find((c) => c.id === activeMsdsId);
    document.getElementById('msds-phone-screen').innerHTML = `
      <div class="phone-topbar"><span>QR MSDS 1초 뷰어</span><span>${current.cas}</span></div>
      <div class="phone-card">
        <span class="badge ${current.hazardClass}"><i data-lucide="alert-triangle" style="width:12px;height:12px;" aria-hidden="true"></i>${current.hazardBadge}</span>
        <h3 class="phone-chem-name">${current.shortName}</h3>
        <p class="phone-chem-usage">${current.usage}</p>
      </div>
      <div class="phone-card">
        <div class="phone-block-head" style="color:#d92d20;"><span class="phone-block-num" style="background:#fef3f2;color:#d92d20;">1</span><span>핵심 유해성 경고</span></div>
        <ul class="phone-warn-list">${current.warnings.map((w) => `<li><span style="color:#d92d20;font-weight:800;">•</span><span>${w}</span></li>`).join('')}</ul>
      </div>
      <div class="phone-card">
        <div class="phone-block-head" style="color:#0f7dff;"><span class="phone-block-num" style="background:#eff6ff;color:#0f7dff;">2</span><span>작업 시 필수 보호구</span></div>
        <div class="ppe-pills">${current.ppe.map((p) => `<span class="ppe-pill"><i data-lucide="${p.icon}" style="width:12px;height:12px;" aria-hidden="true"></i>${p.label}</span>`).join('')}</div>
      </div>
      <div class="phone-card">
        <div class="phone-block-head" style="color:#059669;"><span class="phone-block-num" style="background:#ecfdf5;color:#059669;">3</span><span>10초 응급조치</span></div>
        <div class="firstaid-list">${current.firstAid.map((f) => `<div class="firstaid-item"><strong>[${f.label}]</strong>${f.text}</div>`).join('')}</div>
      </div>
    `;

    document.getElementById('msds-detail-card').innerHTML = `
      <div class="qr-detail-head">
        <div class="qr-svg-wrap" aria-hidden="true">
          <svg viewBox="0 0 36 36" width="100%" height="100%" fill="currentColor">
            <rect x="2" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.2" />
            <rect x="5" y="5" width="4" height="4" rx="0.5" />
            <rect x="24" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.2" />
            <rect x="27" y="5" width="4" height="4" rx="0.5" />
            <rect x="2" y="24" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.2" />
            <rect x="5" y="27" width="4" height="4" rx="0.5" />
            <rect x="15" y="4" width="3" height="3" /><rect x="19" y="8" width="3" height="3" />
            <rect x="15" y="14" width="6" height="6" rx="1" /><rect x="4" y="16" width="4" height="3" />
            <rect x="24" y="16" width="4" height="4" /><rect x="16" y="24" width="4" height="4" />
            <rect x="22" y="26" width="5" height="5" />
          </svg>
        </div>
        <div>
          <div class="qr-detail-title">${current.shortName}</div>
          <div class="qr-detail-cas">${current.cas} · 현장 보관함 QR</div>
        </div>
      </div>
      <p class="qr-detail-copy">${current.detailCopy}</p>
      <button type="button" id="btn-copy-msds-summary" class="btn-pickcare-blue">
        <i data-lucide="copy" style="width:16px;height:16px;" aria-hidden="true"></i>
        <span>${current.pill} 안내문·메신저용 문구 복사</span>
      </button>
    `;

    document.getElementById('btn-copy-msds-summary').addEventListener('click', () => {
      const summary = `[${current.shortName} / ${current.cas}]\n필수 보호구: ${current.ppe.map((p) => p.label).join(', ')}\n응급조치: ${current.firstAid.map((f) => `${f.label}-${f.text}`).join(' / ')}`;
      copyText(summary);
    });

    refreshIcons();
  }

  // =========================================================================
  // 4. DASHBOARD (KNDA .area Stat Pill + 4-Zone Pin Board)
  // =========================================================================
  const dashboardData = {
    health: {
      label: '건강진단 수검률',
      chartTitle: '부서별 일반·특수건강진단 수검률',
      kpis: [
        { label: '전체 대상', value: '260명', sub: '일반 260 · 특수 94', coral: false },
        { label: '전체 수검률', value: '92.3%', sub: '전월 대비 +14.2%', coral: false },
        { label: '만료 임박', value: '20명', sub: '특수검진 4명 포함', coral: true }
      ],
      departments: [
        { name: '장비조립팀 (85명)', pct: 95, fillClass: 'bar-fill--blue' },
        { name: '전장배선팀 (65명)', pct: 92, fillClass: 'bar-fill--blue' },
        { name: 'CS/파견팀 (70명)', pct: 86, fillClass: 'bar-fill--amber' },
        { name: '품질·지원팀 (40명)', pct: 98, fillClass: 'bar-fill--emerald' }
      ],
      alertClass: 'dash-alert--coral',
      alertIcon: 'alert-circle',
      alertTitle: 'CS/파견팀 특수건강진단 만료 임박 4명',
      alertDesc: '원청(삼성·하이닉스) 팹 출입 제한 방지를 위해 이번 주 내 수검 일정 예약이 필요합니다.'
    },
    education: {
      label: '법정 안전보건교육',
      chartTitle: '부서별 반기 정기 안전보건교육 이수율',
      kpis: [
        { label: '반기 대상', value: '260명', sub: '현장 12h · 사무 6h', coral: false },
        { label: '전체 이수율', value: '88.5%', sub: '서명부 취합 기준', coral: false },
        { label: '미이수 인원', value: '30명', sub: '출장·파견 위주', coral: true }
      ],
      departments: [
        { name: '장비조립팀 (85명)', pct: 91, fillClass: 'bar-fill--emerald' },
        { name: '전장배선팀 (65명)', pct: 89, fillClass: 'bar-fill--emerald' },
        { name: 'CS/파견팀 (70명)', pct: 79, fillClass: 'bar-fill--amber' },
        { name: '품질·지원팀 (40명)', pct: 97, fillClass: 'bar-fill--emerald' }
      ],
      alertClass: 'dash-alert--amber',
      alertIcon: 'clock',
      alertTitle: '파견 엔지니어 15명 온라인 보충교육 안내 필요',
      alertDesc: '외부 팹 상주 인원은 모바일 교육 링크와 전자 서명부로 반기 마감 전 일괄 이수 처리합니다.'
    },
    followup: {
      label: '유소견자 사후관리',
      chartTitle: '부서별 유소견자·요관찰자(C·D·R) 상담 완료율',
      kpis: [
        { label: '사후관리', value: '34명', sub: 'D 8명 · C 26명', coral: false },
        { label: '상담 완료율', value: '76.5%', sub: '26명 기록 완료', coral: false },
        { label: '미상담 대기', value: '8명', sub: '고혈압 5 · 난청 3', coral: true }
      ],
      departments: [
        { name: '장비조립팀 (14명)', pct: 86, fillClass: 'bar-fill--blue' },
        { name: '전장배선팀 (9명)', pct: 78, fillClass: 'bar-fill--blue' },
        { name: 'CS/파견팀 (7명)', pct: 57, fillClass: 'bar-fill--coral' },
        { name: '품질·지원팀 (4명)', pct: 100, fillClass: 'bar-fill--emerald' }
      ],
      alertClass: 'dash-alert--blue',
      alertIcon: 'stethoscope',
      alertTitle: '고혈압 D2 판정 2명: 업무 적합성 확인 및 진료 권고',
      alertDesc: '상담 일지와 혈압 추적 기록을 보관하면 고용노동부 감독 및 중대재해처벌법 이행 증빙으로 활용됩니다.'
    }
  };

  let activeDashKey = 'health';

  function renderDashboard() {
    const data = dashboardData[activeDashKey];
    document.getElementById('dash-tabs').innerHTML = Object.keys(dashboardData)
      .map((key) => `<button type="button" role="tab" aria-selected="${key === activeDashKey}" data-dash-key="${key}" class="dash-tab ${key === activeDashKey ? 'is-active' : ''}">${dashboardData[key].label}</button>`)
      .join('');

    document.getElementById('dash-kpis').innerHTML = data.kpis
      .map((k, idx) => `<div class="kpi-card"><div class="kpi-label">${k.label}</div><div class="kpi-value ${k.coral ? 'kpi-value--coral' : idx === 1 ? 'kpi-value--blue' : ''}">${k.value}</div><div class="kpi-sub">${k.sub}</div></div>`)
      .join('');

    document.getElementById('dash-chart-title').textContent = data.chartTitle;

    const barsEl = document.getElementById('dash-bars');
    barsEl.innerHTML = data.departments
      .map(
        (dept) => `
        <div class="zone-pin-card">
          <div class="zone-pin-top">
            <span class="zone-dept-name">${dept.name}</span>
            <span class="zone-pin-pct">${dept.pct}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill ${dept.fillClass}" style="width: 0%" data-target-width="${dept.pct}%"></div></div>
        </div>
      `
      )
      .join('');

    requestAnimationFrame(() => {
      barsEl.querySelectorAll('.bar-fill').forEach((bar) => {
        bar.style.width = bar.dataset.targetWidth;
      });
    });

    const alertEl = document.getElementById('dash-alert');
    alertEl.className = `dash-alert ${data.alertClass}`;
    alertEl.innerHTML = `
      <div>
        <div class="dash-alert-kicker">
          <i data-lucide="${data.alertIcon}" style="width:18px;height:18px;" aria-hidden="true"></i>
          <span>즉시 확인 필요</span>
        </div>
        <div class="dash-alert-title">${data.alertTitle}</div>
        <p class="dash-alert-desc">${data.alertDesc}</p>
      </div>
      <div class="dash-alert-foot">평소 쓰던 엑셀 파일 기반 자동 정리 · 회사 밖으로 전송되지 않음</div>
    `;
    refreshIcons();
  }

  // =========================================================================
  // 5. SCROLL SPY & GSAP SCRUB CHOREOGRAPHY
  // =========================================================================
  function initNavigationAndScroll() {
    const sections = ['hero', 'overview', 'tracker', 'msds', 'dashboard', 'prompts', 'security']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          document.querySelectorAll('[data-nav-target]').forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav-target') === activeId);
          });
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');

    function setDrawer(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    openBtn.addEventListener('click', () => setDrawer(true));
    closeBtn.addEventListener('click', () => setDrawer(false));
    drawer.addEventListener('click', (e) => { if (e.target === drawer) setDrawer(false); });
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false)));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;

    // Smooth Scroll (Lenis + GSAP ScrollTrigger sync)
    if (!reducedMotion && typeof window.Lenis === 'function') {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5
      });

      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }

      // Smooth anchor links via Lenis
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          const href = anchor.getAttribute('href');
          if (!href || href === '#') return;
          const target = document.querySelector(href);
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -72, duration: 1.1 });
        });
      });
    }

    // Scroll-to-Top (UP) Button
    const upBtn = document.getElementById('scroll-top-btn');
    if (upBtn) {
      const syncUpBtn = () => upBtn.classList.toggle('is-visible', window.scrollY > 360);
      window.addEventListener('scroll', syncUpBtn, { passive: true });
      syncUpBtn();
      upBtn.addEventListener('click', () => {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.1 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    if (!reducedMotion && window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      gsap.to('#scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.15 }
      });

      gsap.to('.hero-ghost--1', { x: 90, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.to('.hero-ghost--2', { x: -90, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.to('.hero-3d-img', { y: -44, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });
      gsap.to('.word-1', { x: -120, ease: 'none', scrollTrigger: { trigger: '#overview', start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.to('.word-2', { x: 120, ease: 'none', scrollTrigger: { trigger: '#overview', start: 'top bottom', end: 'bottom top', scrub: 1 } });

      document.querySelectorAll('.scrub-heading').forEach((head) => {
        gsap.fromTo(head, { y: 32, opacity: 0.25 }, { y: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: head, start: 'top 92%', end: 'top 56%', scrub: 0.6 } });
      });

      const phoneFrame = document.getElementById('msds-phone-frame');
      if (phoneFrame && window.innerWidth > 1120) {
        gsap.fromTo(phoneFrame, { y: 40, rotateY: -6, scale: 0.96 }, { y: 0, rotateY: 0, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: '#msds', start: 'top 84%', end: 'top 32%', scrub: 0.8 } });
      }
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function bindEvents() {
    document.getElementById('prompt-trio').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-prompt]');
      if (!btn) return;
      activePromptId = btn.getAttribute('data-select-prompt');
      renderActivePrompt(true);
    });

    document.getElementById('btn-copy-active-prompt').addEventListener('click', () => {
      const current = promptItems.find((p) => p.id === activePromptId);
      if (current) copyText(current.prompt);
    });

    document.getElementById('btn-toggle-active-sample').addEventListener('click', () => {
      const sampleEl = document.getElementById('active-prompt-sample');
      const toggleBtn = document.getElementById('btn-toggle-active-sample');
      const toggleLabel = document.getElementById('btn-toggle-sample-label');
      const willOpen = sampleEl.hidden;
      sampleEl.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      if (toggleLabel) {
        toggleLabel.textContent = willOpen ? 'AI 답변 예시 접기' : 'AI 답변 예시 펼치기';
      }
    });

    document.getElementById('tracker-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tracker-cat]');
      if (!btn) return;
      activeTrackerCategory = btn.getAttribute('data-tracker-cat');
      renderTracker();
    });

    document.getElementById('tracker-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tracker-id]');
      if (!btn) return;
      const id = Number(btn.getAttribute('data-tracker-id'));
      const item = trackerItems.find((i) => i.id === id);
      if (item) {
        item.done = !item.done;
        renderTracker();
      }
    });

    document.getElementById('tracker-reset-btn').addEventListener('click', () => {
      trackerItems.forEach((i) => (i.done = false));
      activeTrackerCategory = '전체';
      renderTracker();
      showToast('체크리스트를 초기화했습니다.');
    });

    document.getElementById('msds-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-msds-id]');
      if (!btn) return;
      activeMsdsId = btn.getAttribute('data-msds-id');
      renderMsds();
    });

    document.getElementById('dash-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dash-key]');
      if (!btn) return;
      activeDashKey = btn.getAttribute('data-dash-key');
      renderDashboard();
    });
  }

  function enableMouseDragScroll(selector) {
    document.querySelectorAll(selector).forEach((el) => {
      let isDown = false;
      let startX = 0;
      let startScroll = 0;
      let dragged = false;

      el.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || el.scrollWidth <= el.clientWidth) return;
        isDown = true;
        dragged = false;
        startX = e.pageX;
        startScroll = el.scrollLeft;
        el.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 6) dragged = true;
        if (dragged) {
          e.preventDefault();
          el.scrollLeft = startScroll - dx;
        }
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        el.classList.remove('is-dragging');
        if (dragged) {
          const suppressClick = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
          };
          el.addEventListener('click', suppressClick, { capture: true, once: true });
          setTimeout(() => el.removeEventListener('click', suppressClick, { capture: true }), 0);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderActivePrompt(true);
    renderTracker();
    renderMsds();
    renderDashboard();
    bindEvents();
    initNavigationAndScroll();
    enableMouseDragScroll('.intro-cards, .benefit-cards, .filter-tabs');
    refreshIcons();
  });
})();
