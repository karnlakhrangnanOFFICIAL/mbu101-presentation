---
marp: true
theme: default
paginate: true
backgroundColor: #f8fafc
color: #1e293b
style: |
  @keyframes pulseBtn {
    0% { transform: scale(1); box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3); }
    50% { transform: scale(1.03); box-shadow: 0 6px 18px rgba(251, 191, 36, 0.55); }
    100% { transform: scale(1); box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3); }
  }
  @keyframes floatSlow {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
    100% { transform: translateY(0px); }
  }
  section {
    font-family: 'Sarabun', 'Prompt', sans-serif;
    padding: 38px 55px;
    line-height: 1.45;
  }
  h1 {
    color: #0f172a;
    border-bottom: 4px solid #1d4ed8;
    padding-bottom: 10px;
    font-size: 1.85em;
  }
  h2 {
    color: #1d4ed8;
    font-size: 1.38em;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  h3 {
    color: #1e293b;
    font-size: 1.1em;
    margin-top: 0;
  }
  ul, li {
    font-size: 0.91em;
    margin-bottom: 8px;
  }
  a {
    color: #1d4ed8;
    text-decoration: none;
    font-weight: 600;
  }
  a:hover {
    text-decoration: underline;
    color: #1e3a8a;
  }
  .lead {
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 65%, #1d4ed8 100%);
    color: #ffffff;
    position: relative;
    overflow: hidden;
  }
  .lead h1 {
    color: #ffffff;
    border-bottom: 4px solid #fbbf24;
    font-size: 2.15em;
    z-index: 2;
  }
  .lead p {
    color: #e2e8f0;
    font-size: 1.15em;
    z-index: 2;
  }
  .bg-decor {
    position: absolute;
    right: -30px;
    bottom: -30px;
    opacity: 0.12;
    z-index: 1;
    animation: floatSlow 6s ease-in-out infinite;
  }
  .btn-start {
    display: inline-block;
    margin-top: 22px;
    padding: 12px 28px;
    background-color: #fbbf24;
    color: #0f172a !important;
    border-radius: 8px;
    font-weight: bold;
    font-size: 1.05em;
    width: fit-content;
    z-index: 2;
    animation: pulseBtn 2.5s infinite;
    transition: all 0.25s ease;
  }
  .btn-start:hover {
    background-color: #f59e0b;
    text-decoration: none;
    transform: translateY(-2px);
  }
  .section-title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    background: linear-gradient(to right, #eff6ff 0%, #ffffff 100%);
    border-left: 16px solid #1d4ed8;
    position: relative;
    overflow: hidden;
  }
  .section-badge {
    background: #1d4ed8;
    color: #ffffff;
    padding: 4px 14px;
    border-radius: 20px;
    font-size: 0.85em;
    font-weight: bold;
    width: fit-content;
    margin-bottom: 10px;
  }
  .columns {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  .columns-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }
  /* สไตล์หน้าคณะผู้จัดทำ */
  .author-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 30px;
    margin-top: 15px;
  }
  .author-card {
    background: #ffffff;
    padding: 26px 20px;
    border-radius: 14px;
    border-top: 6px solid #1d4ed8;
    box-shadow: 0 4px 12px rgba(0,0,0,0.07);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .author-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 10px 22px rgba(29, 78, 216, 0.15);
  }
  .avatar-frame {
    width: 135px;
    height: 135px;
    border-radius: 50%;
    border: 4px solid #1d4ed8;
    padding: 4px;
    background: #eff6ff;
    margin-bottom: 16px;
    box-shadow: 0 4px 10px rgba(29, 78, 216, 0.15);
  }
  .avatar-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    display: block;
  }
  /* ยกจุดโฟกัสขึ้นเพื่อให้เห็นใบหน้าอดิศักดิ์เต็มขึ้นในภาพโปรไฟล์ */
  .avatar-adisak { object-position: center 28%; }
  .author-name {
    font-size: 1.18em;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 6px;
  }
  .author-id {
    background: #eff6ff;
    color: #1d4ed8;
    font-weight: 700;
    font-size: 0.9em;
    padding: 4px 14px;
    border-radius: 20px;
    margin-bottom: 10px;
  }
  .author-dept {
    font-size: 0.85em;
    color: #475569;
    line-height: 1.4;
  }
  /* สารบัญแบบ 3 คอลัมน์ x 2 แถว */
  .toc-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px 14px;
    margin-top: 6px;
  }
  .toc-card {
    background: #ffffff;
    padding: 9px 13px;
    border-radius: 8px;
    border-top: 4px solid #1d4ed8;
    box-shadow: 0 2px 5px rgba(0,0,0,0.06);
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
  .toc-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(29, 78, 216, 0.14);
    border-top-color: #fbbf24;
  }
  .toc-main {
    display: block;
    color: #0f172a !important;
    font-size: 0.83em;
    font-weight: 700;
    padding-bottom: 4px;
    margin-bottom: 4px;
    border-bottom: 1px solid #e2e8f0;
    line-height: 1.25;
  }
  .toc-main:hover {
    color: #1d4ed8 !important;
  }
  .toc-sub {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .toc-sub a {
    font-size: 0.69em;
    font-weight: 500;
    color: #475569;
    line-height: 1.28;
    transition: padding-left 0.15s ease, color 0.15s ease;
  }
  .toc-sub a:hover {
    color: #1d4ed8;
    padding-left: 4px;
  }
  /* กล่องเนื้อหาและอนิเมชัน Hover */
  .box {
    background: #ffffff;
    padding: 16px 20px;
    border-radius: 10px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.06);
    border-top: 4px solid #2563eb;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .box:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 18px rgba(0,0,0,0.1);
  }
  .box-alert {
    border-top-color: #dc2626;
  }
  .box-success {
    border-top-color: #059669;
  }
  .icon-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  .diagram-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    background: #ffffff;
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    border: 1px solid #e2e8f0;
  }
  .nav-toc {
    position: absolute;
    top: 22px;
    right: 40px;
    background: #e2e8f0;
    color: #334155 !important;
    padding: 5px 14px;
    border-radius: 20px;
    font-size: 0.72em;
    font-weight: bold;
    transition: all 0.2s ease;
    z-index: 10;
  }
  .nav-toc:hover {
    background: #1d4ed8;
    color: #ffffff !important;
    text-decoration: none;
    transform: scale(1.05);
  }
  footer {
    color: #64748b;
    font-size: 0.75em;
  }

  /* Visual refresh: restrained navy, teal and warm gold */
  :root {
    --navy: #10243a;
    --teal: #0f766e;
    --gold: #d6a84f;
    --ink: #223247;
    --muted: #64748b;
    --paper: #f7f8fa;
    --line: #dbe3ec;
  }
  section { background-color: var(--paper); color: var(--ink); padding: 42px 62px; line-height: 1.5; font-size: 25px; }
  section:not(.lead):not(.section-title) { background-image: linear-gradient(135deg, rgba(15,118,110,.035), transparent 38%); }
  h1 { color: var(--navy); border-bottom: 0; padding-bottom: 12px; font-size: 1.62em; line-height: 1.28; letter-spacing: -.025em; }
  h1::after { content: ""; display: block; width: 72px; height: 4px; margin-top: 13px; border-radius: 9px; background: linear-gradient(90deg, var(--teal), var(--gold)); }
  h2 { color: var(--teal); font-size: 1.2em; line-height: 1.35; margin: 10px 0 14px; }
  h3 { color: var(--navy); }
  p, li { color: var(--ink); }
  li { padding-left: 3px; }
  li::marker { color: var(--teal); }
  a { color: var(--teal); }
  .lead { background: #10243a; padding: 72px 82px; }
  .lead::before { content: ""; position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, rgba(8,18,31,.05) 20%, rgba(8,18,31,.02) 48%, rgba(8,18,31,.72) 100%); pointer-events: none; }
  .cover-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; pointer-events: none; }
  .lead h1 { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  .lead h1::after { display: none; }
  .lead p { position: absolute; left: 82px; bottom: 112px; max-width: 850px; margin: 0; color: #fff; font-size: .92em; line-height: 1.55; text-shadow: 0 2px 10px rgba(0,0,0,.55); z-index: 2; }
  .bg-decor { display: none; }
  .btn-start { position: absolute; left: 82px; bottom: 46px; margin: 0; background: var(--gold); color: #172638 !important; border-radius: 9px; box-shadow: 0 10px 24px rgba(0,0,0,.28); animation: none; z-index: 2; }
  .btn-start:hover { background: #e5bd69; }
  .section-title { background: radial-gradient(circle at 84% 18%, rgba(15,118,110,.09), transparent 30%), #f4f7f8; border-left: 0; padding-left: 78px; }
  .section-title::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 9px; background: linear-gradient(180deg, var(--teal), var(--gold)); }
  .section-title h1 { font-size: 2em; max-width: 1000px; }
  section.intro-roadmap { position: relative; padding: 0 !important; overflow: hidden; background: #10243a; }
  .roadmap-image { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
  .intro-roadmap .nav-toc { z-index: 8; }
  .roadmap-hotspot { position: absolute; display: block; z-index: 6; border: 2px solid transparent; border-radius: 16px; background: transparent; transition: background-color .18s ease, border-color .18s ease, box-shadow .18s ease; }
  .roadmap-hotspot-1 { left: 13.5%; top: 75.5%; width: 22.5%; height: 18%; }
  .roadmap-hotspot-2 { left: 38.3%; top: 75.5%; width: 23.2%; height: 18%; }
  .roadmap-hotspot-3 { left: 64.2%; top: 75.5%; width: 22.5%; height: 18%; }
  .roadmap-hotspot:hover { background: rgba(255,255,255,.14); border-color: rgba(255,255,255,.86); box-shadow: 0 0 18px rgba(255,255,255,.24); }
  .roadmap-hotspot:focus-visible { outline: 4px solid #fbbf24; outline-offset: 2px; background: rgba(255,255,255,.16); }
  .roadmap-hotspot span { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  section.chapter-cover { position: relative; padding: 0 !important; overflow: hidden; background: #101923; }
  .chapter-image { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; z-index: 0; }
  .chapter-cover .nav-toc { z-index: 5; background: rgba(15, 23, 42, .78); color: #fff !important; border-color: rgba(255,255,255,.35); }
  .chapter-cover .nav-toc:hover { background: #d6a84f; color: #172638 !important; }
  .case-study-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, .8fr); align-items: center; gap: 22px; }
  .debate-evidence { margin: 0; padding: 10px; border: 1px solid var(--line); border-radius: 14px; background: #fff; box-shadow: 0 8px 22px rgba(16,36,58,.1); }
  .debate-evidence img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
  .debate-evidence figcaption { margin-top: 8px; color: var(--muted); font-size: .55em; line-height: 1.4; }
  .coalition-visual { margin: 0; padding: 12px; border: 1px solid var(--line); border-radius: 14px; background: #f1f5f7; box-shadow: 0 8px 22px rgba(16,36,58,.08); }
  .coalition-visual img { display: block; width: 100%; height: auto; border-radius: 9px; }
  .coalition-visual figcaption { margin-top: 8px; color: var(--muted); font-size: .55em; line-height: 1.4; }
  .section-badge { background: #e4efed; color: #0f625d; border: 1px solid #c7dfdb; border-radius: 999px; letter-spacing: .06em; font-size: .68em; padding: 6px 15px; }
  .columns, .columns-3 { gap: 16px; }
  .author-grid { gap: 24px; }
  .author-card, .toc-card, .box, .diagram-wrap { border: 1px solid var(--line); box-shadow: 0 8px 22px rgba(16,36,58,.055); }
  .author-card { border-top: 4px solid var(--teal); border-radius: 16px; padding: 24px 22px; }
  .avatar-frame { border-color: var(--gold); background: #fff; box-shadow: 0 5px 16px rgba(16,36,58,.12); }
  .author-name { color: var(--navy); }
  .author-id { background: #edf4f4; color: var(--teal); }
  .toc-card { border-top: 3px solid var(--teal); border-radius: 12px; padding: 12px 15px; background: rgba(255,255,255,.92); }
  .toc-card:hover { border-top-color: var(--gold); }
  .toc-main { color: var(--navy) !important; border-color: var(--line); }
  .toc-sub a { color: var(--muted); }
  .box { border-top: 3px solid var(--teal); border-radius: 13px; padding: 18px 20px; background: rgba(255,255,255,.94); }
  .box-alert { border-top-color: #c66a62; }
  .box-success { border-top-color: var(--teal); }
  .diagram-wrap { border-radius: 14px; background: rgba(255,255,255,.9); }
  .nav-toc { background: #e8efef; color: #35515b !important; border: 1px solid #d5e2e2; }
  .nav-toc:hover { background: var(--teal); color: #fff !important; }
  footer { color: #8190a0; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }

  /* 3D papercraft + tactile minimalism: layered paper, soft depth, generous calm space */
  :root {
    --paper: #f3eee4;
    --paper-light: #fffdf8;
    --paper-edge: #e6ddcf;
    --ink: #263746;
    --muted: #71808a;
    --navy: #29445a;
    --teal: #648d83;
    --gold: #c5a66a;
    --line: #e4dacb;
  }
  section {
    background-color: var(--paper);
    background-image: radial-gradient(ellipse at 8% 4%, rgba(255,255,255,.92), transparent 48%), linear-gradient(145deg, #f8f4ec, #eee7da);
    color: var(--ink);
    padding: 48px 68px;
    line-height: 1.52;
  }
  section:not(.lead):not(.section-title):not(.intro-roadmap):not(.chapter-cover) {
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.72);
  }
  h1 { color: var(--navy); letter-spacing: -.02em; }
  h1::after { background: linear-gradient(90deg, var(--teal), #d4bd8b); height: 3px; }
  h2 { color: #557d75; }
  a { color: #557d75; }
  .lead { background: #24394b; }
  .section-title {
    background: radial-gradient(ellipse at 82% 18%, rgba(255,255,255,.85), transparent 34%), linear-gradient(140deg, #f8f4ec, #eae1d2);
    border-left: 0;
  }
  .section-title::before { width: 10px; background: linear-gradient(180deg, #71968a, #d1b77f); }
  .section-badge {
    background: #e4ebe4;
    color: #4d7169;
    border: 1px solid #d3dfd5;
    box-shadow: 0 2px 0 #cbd7cc, 0 5px 12px rgba(48,67,61,.08);
  }
  .author-card, .toc-card, .box, .diagram-wrap, .debate-evidence, .coalition-visual {
    background: var(--paper-light);
    border: 1px solid rgba(218,207,190,.9);
    box-shadow: 0 2px 0 var(--paper-edge), 0 8px 16px rgba(73,62,45,.08), 0 18px 34px rgba(73,62,45,.045);
  }
  .author-card { border-top: 4px solid var(--teal); border-radius: 18px; }
  .avatar-frame { box-shadow: 0 2px 0 #e1d5bf, 0 8px 16px rgba(73,62,45,.12); }
  .toc-card { border-top: 3px solid #83a197; border-radius: 14px; }
  .toc-card:hover, .box:hover, .author-card:hover { transform: translateY(-3px); }
  .toc-card:hover { box-shadow: 0 3px 0 #d9cdbb, 0 12px 22px rgba(73,62,45,.12); }
  .toc-main { color: var(--navy) !important; }
  .toc-sub a { color: var(--muted); }
  .box { border-top: 3px solid #83a197; border-radius: 15px; }
  .box-alert { border-top-color: #be8276; }
  .box-success { border-top-color: #71968a; }
  .diagram-wrap { border-radius: 16px; }
  .nav-toc {
    background: rgba(255,253,248,.88);
    color: #526b68 !important;
    border: 1px solid #e0d7c9;
    box-shadow: 0 2px 0 #ded4c5, 0 5px 12px rgba(73,62,45,.08);
  }
  .nav-toc:hover { background: #66877e; color: #fff !important; }
  .btn-start {
    background: #d4bd8b;
    color: #263746 !important;
    border: 1px solid rgba(255,255,255,.55);
    box-shadow: 0 3px 0 #ae9667, 0 9px 20px rgba(0,0,0,.22);
  }
  .btn-start:hover { background: #e0cc9f; }
  footer { color: #8b918f; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
  }
---

<!-- _class: lead -->
<!-- _paginate: false -->

<img class="cover-photo" src="/images/cover.jpg" alt="ภาพหน้าปกสถาบันการเมืองส่วนกลางกับการเมืองการปกครองไทย">

<svg class="bg-decor" width="380" height="380" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.2">
  <path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2L2 8h20L12 2z"/>
  <circle cx="12" cy="5.5" r="1"/>
</svg>

# สถาบันการเมืองส่วนกลางกับการเมืองการปกครองไทย

การวิเคราะห์โครงสร้าง สภาพปัญหา สาเหตุ ผลกระทบ และแนวทางปฏิรูปในบริบทการเมืองร่วมสมัย

<a href="#2" class="btn-start">เริ่มต้นนำเสนอ • คณะผู้จัดทำ ➜</a>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## คณะผู้จัดทำ

<div class="author-grid">

<div class="author-card">
  <div class="avatar-frame">
    <img class="avatar-adisak" src="./images/adisak.jpg" alt="นายอดิศักดิ์ มารัตน์">
  </div>
  <div class="author-name">นายอดิศักดิ์ มารัตน์</div>
  <div class="author-id">รหัสนักศึกษา 6710730432007</div>
  <div class="author-dept">สาขาวิชารัฐศาสตร์ ชั้นปีที่ 3<br>มหาวิทยาลัยมหามกุฏราชวิทยาลัย วิทยาเขตร้อยเอ็ด</div>
</div>

<div class="author-card">
  <div class="avatar-frame">
    <img src="./images/kidsada.jpg" alt="นายกฤษฎา ทานะเวช">
  </div>
  <div class="author-name">นายกฤษฎา ทานะเวช</div>
  <div class="author-id">รหัสนักศึกษา 6710730432116</div>
  <div class="author-dept">สาขาวิชารัฐศาสตร์ ชั้นปีที่ 3<br>มหาวิทยาลัยมหามกุฏราชวิทยาลัย วิทยาเขตร้อยเอ็ด</div>
</div>

</div>

---

<a href="#2" class="nav-toc">👤 ผู้จัดทำ</a>

## สารบัญหัวข้อการนำเสนอ (คลิกเพื่อไปยังหัวข้อ)

<div class="toc-grid">

<div class="toc-card">
  <a href="#4" class="toc-main">บทนำ: ความหมายและบทบาท</a>
  <div class="toc-sub">
    <a href="#5">• 1.1 ความหมายและขอบเขต</a>
    <a href="#6">• 1.2 หน้าที่เชิงโครงสร้าง</a>
    <a href="#7">• 1.3 ความเชื่อมโยงกับประชาธิปไตยไทย</a>
  </div>
</div>

<div class="toc-card">
  <a href="#8" class="toc-main">ส่วนที่ 1: สภาพปัญหาและความเป็นมา</a>
  <div class="toc-sub">
    <a href="#9">• 2.1 วิวัฒนาการในบริบทการเมืองไทย</a>
    <a href="#10">• 2.2 ปัญหาสถาบันนิติบัญญัติและพรรคการเมือง</a>
    <a href="#11">• 2.3 ปัญหาสถาบันบริหารส่วนกลาง</a>
    <a href="#12">• 2.4 ปัญหาดุลอำนาจและสถาบันอื่น</a>
    <a href="#13">• 2.5 ความสำคัญของปัญหาต่อการเมืองร่วมสมัย</a>
  </div>
</div>

<div class="toc-card">
  <a href="#14" class="toc-main">ส่วนที่ 2: สาเหตุของปัญหา (ทฤษฎีรัฐศาสตร์)</a>
  <div class="toc-sub">
    <a href="#15">• 3.1 การออกแบบสถาบันและกติการัฐธรรมนูญ</a>
    <a href="#16">• 3.2 การกระจุกตัวของอำนาจและระบบอุปถัมภ์</a>
    <a href="#17">• 3.3 ความอ่อนแอของระบบพรรคการเมือง</a>
    <a href="#18">• 3.4 วัฒนธรรมทางการเมืองและความขัดแย้ง</a>
  </div>
</div>

<div class="toc-card">
  <a href="#19" class="toc-main">ส่วนที่ 3: ผลกระทบของปัญหา</a>
  <div class="toc-sub">
    <a href="#20">• 4.1 ผลกระทบต่อวิถีชีวิตและคุณภาพชีวิต</a>
    <a href="#21">• 4.2 ผลกระทบต่อประสิทธิภาพกลไกรัฐ</a>
    <a href="#22">• 4.3 ผลกระทบต่อการพัฒนาประชาธิปไตย</a>
  </div>
</div>

<div class="toc-card">
  <a href="#23" class="toc-main">ส่วนที่ 4: แนวทางแก้ไขปัญหา</a>
  <div class="toc-sub">
    <a href="#24">• 5.1 ปฏิรูปกติกาและความสัมพันธ์ระหว่างสถาบัน</a>
    <a href="#25">• 5.2 เสริมความเข้มแข็งรัฐสภา ครม. และพรรค</a>
    <a href="#26">• 5.3 สร้างสมดุลตรวจสอบและการมีส่วนร่วม</a>
    <a href="#27">• 5.4 ส่งเสริมวัฒนธรรมประชาธิปไตยและนิติธรรม</a>
  </div>
</div>

<div class="toc-card">
  <a href="#28" class="toc-main">บทสรุป: อนาคตสถาบันการเมืองส่วนกลาง</a>
  <div class="toc-sub">
    <a href="#29">• 6.1 สรุปประเด็นสำคัญจากการวิเคราะห์</a>
    <a href="#30">• 6.2 ข้อเสนอแนะเชิงยุทธศาสตร์เพื่อความยั่งยืน</a>
  </div>
</div>

</div>

---

<!-- _class: intro-roadmap -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="roadmap-image" src="/images/intro-roadmap.jpg" alt="บทนำ: ความหมายและบทบาทของสถาบันการเมืองส่วนกลางกับการเมืองการปกครองไทย">

<a class="roadmap-hotspot roadmap-hotspot-1" href="#5" aria-label="ไปยัง Page 5: 1.1 ความหมายและขอบเขต"><span>1.1 ความหมายและขอบเขต — ไป Page 5</span></a>
<a class="roadmap-hotspot roadmap-hotspot-2" href="#6" aria-label="ไปยัง Page 6: 1.2 โครงสร้างองค์ประกอบ"><span>1.2 โครงสร้างองค์ประกอบ — ไป Page 6</span></a>
<a class="roadmap-hotspot roadmap-hotspot-3" href="#7" aria-label="ไปยัง Page 7: 1.3 ดุลยภาพและการถ่วงดุล"><span>1.3 ดุลยภาพและการถ่วงดุล — ไป Page 7</span></a>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 1.1 ความหมายและขอบเขตของสถาบันการเมืองส่วนกลาง

<div class="columns">
<div>

* **นิยาม:** โครงสร้างและกลไกทางการเมืองระดับชาติที่ทำหน้าที่จัดสรรอำนาจรัฐ ออกกฎหมาย กำหนดนโยบายสาธารณะ และตรวจสอบการใช้อำนาจในภาพรวมของประเทศ
* **พลวัตในบริบทไทย:** ไม่ได้ทำงานแยกขาดจากกัน แต่ดำรงอยู่ภายใต้ความสัมพันธ์เชิงอำนาจที่ซับซ้อน ทั้งกติกาตามรัฐธรรมนูญ เครือข่ายการเมือง และกลไกรัฐประจำ

</div>
<div class="diagram-wrap">

<svg width="100%" height="230" viewBox="0 0 360 230">
  <rect x="95" y="10" width="170" height="42" rx="8" fill="#1d4ed8"/>
  <text x="180" y="36" fill="#ffffff" font-size="14" font-weight="bold" text-anchor="middle">สถาบันการเมืองส่วนกลาง</text>
  
  <line x1="180" y1="52" x2="180" y2="75" stroke="#64748b" stroke-width="2"/>
  <line x1="55" y1="75" x2="305" y2="75" stroke="#64748b" stroke-width="2"/>
  <line x1="55" y1="75" x2="55" y2="95" stroke="#64748b" stroke-width="2"/>
  <line x1="180" y1="75" x2="180" y2="95" stroke="#64748b" stroke-width="2"/>
  <line x1="305" y1="75" x2="305" y2="95" stroke="#64748b" stroke-width="2"/>

  <rect x="10" y="95" width="90" height="55" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="55" y="118" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">ฝ่ายนิติบัญญัติ</text>
  <text x="55" y="136" fill="#475569" font-size="10" text-anchor="middle">(รัฐสภา)</text>

  <rect x="135" y="95" width="90" height="55" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="180" y="118" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">ฝ่ายบริหาร</text>
  <text x="180" y="136" fill="#475569" font-size="10" text-anchor="middle">(ครม. / ราชการ)</text>

  <rect x="260" y="95" width="90" height="55" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="305" y="118" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">ฝ่ายตุลาการ</text>
  <text x="305" y="136" fill="#475569" font-size="10" text-anchor="middle">(ศาล / องค์กรอิสระ)</text>

  <rect x="35" y="170" width="290" height="45" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="180" y="190" fill="#92400e" font-size="11" font-weight="bold" text-anchor="middle">ทำงานร่วมกันภายใต้บริบทอำนาจจริง</text>
  <text x="180" y="205" fill="#92400e" font-size="10" text-anchor="middle">กติการัฐธรรมนูญ • เครือข่ายการเมือง • กลไกรัฐประจำ</text>
</svg>

</div>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 1.2 หน้าที่เชิงโครงสร้างของสถาบันการเมืองส่วนกลาง

เชื่อมโยงความต้องการของประชาชนเข้าสู่ระบบการตัดสินใจของรัฐ ผ่าน 3 กลไกหลัก:

<div class="columns-3" style="margin-top: 15px;">
<div class="box">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="2">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
    <h3>1. เป็นตัวแทน</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">พรรคการเมืองและสมาชิกรัฐสภา รับฟัง ปรับรวม และสะท้อนความต้องการของประชาชนเข้าสู่เวทีระดับชาติ</p>
</div>

<div class="box">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
    <h3>2. ออกกฎหมาย</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">รัฐสภาและ ครม. แปรเจตจำนงทางสังคมเป็นกฎหมาย งบประมาณแผ่นดิน และนโยบายที่ปฏิบัติได้จริง</p>
</div>

<div class="box">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
    <h3>3. ตรวจสอบถ่วงดุล</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">ป้องกันการใช้อำนาจมิชอบ และระงับข้อพิพาทอย่างสันติ ทำให้ระบบการเมืองรักษาเสถียรภาพได้โดยไม่ต้องพึ่งทางลัดนอกระบบ</p>
</div>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 1.3 ความเชื่อมโยงกับวิถีชีวิตและการพัฒนาประชาธิปไตยไทย

* **ผลกระทบโดยตรงต่อประชาชน:** ทุกนโยบายที่เกี่ยวกับเศรษฐกิจปากท้อง การจัดสรรงบประมาณ กฎหมายสิทธิเสรีภาพ และการบริหารราชการแผ่นดิน ล้วนผ่านการตัดสินใจจากศูนย์กลาง
* **วิกฤตศรัทธาและความเปราะบาง:**
  * หากสถาบันส่วนกลางขาดความชอบธรรม ประชาชนจะรู้สึกว่าเสียงของตนไม่ถูกแปลงเป็นนโยบายจริง
  * เกิดมุมมองว่าการเมืองเป็นเรื่องไกลตัวหรือเป็น "เกมของชนชั้นนำ"
  * กลายเป็นจุดเริ่มต้นของความเปราะบางทางการเมืองและอุปสรรคต่อการพัฒนาประชาธิปไตยระยะยาว

---

<!-- _class: chapter-cover -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="chapter-image" src="/images/part1-cover.jpg" alt="ส่วนที่ 1 สภาพปัญหา">

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 2.1 ความเป็นมาและวิวัฒนาการในบริบทการเมืองไทย

* **การเปลี่ยนผ่านที่ไม่ต่อเนื่อง:** มักถูกแทรกแซงด้วยความขัดแย้งเชิงโครงสร้างและการเปลี่ยนกติกาตามรัฐธรรมนูญบ่อยครั้ง (เช่น รัฐธรรมนูญ พ.ศ. 2540 และ พ.ศ. 2560)
* **ความเหลื่อมล้ำเชิงอำนาจ:** ระหว่างสถาบันที่มาจากการเลือกตั้ง กับกลไกที่ไม่ได้ยึดโยงกับประชาชนโดยตรง รวมถึงอิทธิพลของเครือข่ายอำนาจเก่าและระบบราชการ
* **บริบทหลังการเลือกตั้งปี 2569:**
  * รัฐบาลผสมเกิดจากการรวมตัวของพรรคการเมืองหลายขั้ว เครือข่ายอิทธิพลระดับพื้นที่ และกลไกรัฐราชการ
  * แม้มีเสียงสนับสนุนเพียงพอในการจัดตั้งรัฐบาล แต่เกิดข้อถกเถียงเรื่องความยึดโยงกับเจตนารมณ์ของผู้มีสิทธิเลือกตั้งและเสถียรภาพนโยบายระยะยาว

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 2.2 สภาพปัญหาของสถาบันนิติบัญญัติและระบบพรรคการเมือง

รัฐสภาและพรรคการเมืองเผชิญความท้าทายด้านความน่าเชื่อถือและประสิทธิภาพใน 3 ประเด็นหลัก:

* **พึ่งพาเครือข่ายอิทธิพลมากกว่านโยบาย:** พรรคจำนวนไม่น้อยพึ่งพา "บ้านใหญ่" และการต่อรองผลประโยชน์ มากกว่าการสร้างอุดมการณ์และนโยบายระยะยาวที่ยึดโยงกับฐานสมาชิก
* **ข้อจำกัดในการตรวจสอบฝ่ายบริหาร:** กลไกการอภิปรายไม่ไว้วางใจและการทำงานของกรรมาธิการ มักถูกท้าทายด้วยสมการเสียงข้างมากในสภาและการเผชิญหน้าทางการเมืองที่รุนแรง
* **ข้อกังขาต่อความชอบธรรม:** คดีความและข้อกล่าวหาที่เกี่ยวข้องกับกระบวนการได้มาซึ่งสมาชิกวุฒิสภา (สว.) และความสัมพันธ์ระหว่างเครือข่ายการเมืองกับองค์กรต่างๆ บั่นทอนภาพลักษณ์สถาบันนิติบัญญัติ

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 2.3 สภาพปัญหาของสถาบันบริหารส่วนกลาง

* **บริบทรัฐบาลอนุทิน (หลังการเลือกตั้งปี 2569):**
  * แม้รวมเสียงพรรคร่วมได้เพียงพอในสภา แต่ถูกวิพากษ์วิจารณ์จากฝ่ายค้านและภาคประชาสังคมเรื่องความโปร่งใส ผลประโยชน์ทับซ้อน ประสิทธิภาพการจัดการปัญหาทุนเทาและการทุจริต
  * เผชิญการตรวจสอบผ่านการยื่นญัตติอภิปรายไม่ไว้วางใจรัฐมนตรีเป็นรายบุคคลหลายตำแหน่ง
* **ข้อจำกัดเชิงโครงสร้างของรัฐบาลผสมหลายพรรค (Multi-party Coalition):**
  * การตัดสินใจเชิงนโยบายต้องอาศัยการประนีประนอมและจัดสรรโควตาความรับผิดชอบระหว่างพรรคร่วมที่มีฐานเสียงต่างกัน
  * การปฏิรูปเชิงโครงสร้างทำได้ช้า ขาดเอกภาพระยะยาว ต้องรักษาสมดุลระหว่างเสถียรภาพทางการเมืองกับผลงานที่สร้างความเชื่อมั่น

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 2.4 ปัญหาดุลอำนาจและบทบาทของสถาบันอื่นในโครงสร้างส่วนกลาง

<div class="columns">
<div>

* **บทบาทชี้ขาดของกลไกที่ไม่ได้มาจากการเลือกตั้ง:** กลไกรัฐราชการ ศาล และองค์กรตามรัฐธรรมนูญ เข้ามามีส่วนเกี่ยวข้องกับพลวัตทางการเมืองอย่างสูง
  * การวินิจฉัยคดีทางการเมือง
  * การตรวจสอบคุณสมบัติหรือการพ้นจากตำแหน่ง
  * ข้อถกเถียงเรื่องความเป็นกลางขององค์กรกำกับดูแล
* **ผลลัพธ์:** เกิดความตึงเครียดเชิงสถาบัน ทำให้การแก้ปัญหาผ่านกติกาปกติทำได้ยากขึ้น

</div>
<div class="diagram-wrap" style="max-width: 600px; margin: 0 auto; padding: 22px; background: radial-gradient(circle at 50% 0%, #f8fafc 0%, #e2e8f0 100%); border-radius: 18px; box-shadow: 0 14px 36px rgba(15, 23, 42, 0.12), inset 0 1px 0 rgba(255,255,255,0.8); font-family: 'Sarabun', 'Noto Sans Thai', -apple-system, sans-serif;">
  <style>
    .scale-sway {
      transform-origin: 220px 112px;
      animation: gentleTilt 5s ease-in-out infinite;
    }
    .pan-keep-level {
      transform-origin: center top;
      animation: counterTilt 5s ease-in-out infinite;
    }
    @keyframes gentleTilt {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(-1.4deg); }
    }
    @keyframes counterTilt {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(1.4deg); }
    }
  </style>

  <svg width="100%" viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- เงาตกกระทบแบบนุ่มนวล -->
      <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="145%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.16" />
      </filter>
      <filter id="metalShadow" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.22" />
      </filter>
      <filter id="floorBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.5" />
      </filter>

      <!-- เฉดสีโลหะรมดำ/บรอนซ์สำหรับเสาและฐาน -->
      <linearGradient id="pillarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1e293b" />
        <stop offset="28%" stop-color="#64748b" />
        <stop offset="48%" stop-color="#cbd5e1" />
        <stop offset="72%" stop-color="#475569" />
        <stop offset="100%" stop-color="#0f172a" />
      </linearGradient>

      <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#92400e" />
        <stop offset="35%" stop-color="#f59e0b" />
        <stop offset="55%" stop-color="#fef08a" />
        <stop offset="80%" stop-color="#b45309" />
        <stop offset="100%" stop-color="#78350f" />
      </linearGradient>

      <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="30%" stop-color="#e2e8f0" />
        <stop offset="55%" stop-color="#475569" />
        <stop offset="100%" stop-color="#0f172a" />
      </linearGradient>

      <linearGradient id="baseStep" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="45%" stop-color="#1e293b" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>

      <!-- เฉดสีเฉพาะสำหรับ Democracy Monument -->
      <linearGradient id="monumentStone" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#78716c" />
        <stop offset="25%" stop-color="#d6d3d1" />
        <stop offset="52%" stop-color="#fafaf9" />
        <stop offset="80%" stop-color="#d6d3d1" />
        <stop offset="100%" stop-color="#78716c" />
      </linearGradient>
      <linearGradient id="monumentWingLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#78716c" />
        <stop offset="40%" stop-color="#d6d3d1" />
        <stop offset="78%" stop-color="#f5f5f4" />
        <stop offset="100%" stop-color="#a8a29e" />
      </linearGradient>
      <linearGradient id="monumentWingRight" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#78716c" />
        <stop offset="40%" stop-color="#d6d3d1" />
        <stop offset="78%" stop-color="#f5f5f4" />
        <stop offset="100%" stop-color="#a8a29e" />
      </linearGradient>
      <linearGradient id="monumentShadowStone" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#57534e" />
        <stop offset="55%" stop-color="#a8a29e" />
        <stop offset="100%" stop-color="#78716c" />
      </linearGradient>
      <linearGradient id="monumentPedestal" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e7e5e4" />
        <stop offset="55%" stop-color="#c7c2ba" />
        <stop offset="100%" stop-color="#8c857d" />
      </linearGradient>
      <linearGradient id="monumentReliefBg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6b655e" />
        <stop offset="40%" stop-color="#8c857d" />
        <stop offset="100%" stop-color="#57534e" />
      </linearGradient>
      <linearGradient id="monumentCarveLight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f5f5f4" />
        <stop offset="45%" stop-color="#d6d3d1" />
        <stop offset="100%" stop-color="#a8a29e" />
      </linearGradient>
      <linearGradient id="monumentCurb" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#57534e" />
        <stop offset="45%" stop-color="#292524" />
        <stop offset="100%" stop-color="#0c0a09" />
      </linearGradient>
      <linearGradient id="monumentLawn" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#365314" />
        <stop offset="50%" stop-color="#4d7c0f" />
        <stop offset="100%" stop-color="#365314" />
      </linearGradient>
      <linearGradient id="monumentRedDoor" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#7f1d1d" />
        <stop offset="48%" stop-color="#dc2626" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>

      <!-- เฉดสีจานและป้ายฝั่งซ้าย (น้ำเงิน) -->
      <linearGradient id="bluePanBody" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2563eb" />
        <stop offset="55%" stop-color="#1d4ed8" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </linearGradient>
      <linearGradient id="blueCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dbeafe" />
      </linearGradient>

      <!-- เฉดสีจานและป้ายฝั่งขวา (แดง) -->
      <linearGradient id="redPanBody" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#dc2626" />
        <stop offset="55%" stop-color="#b91c1c" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
      <linearGradient id="redCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#fee2e2" />
      </linearGradient>
    </defs>

    <!-- หัวข้อหลัก -->
    <text x="220" y="26" fill="#0f172a" font-size="16" font-weight="bold" text-anchor="middle">
      ภาวะไม่สมดุลของอำนาจเชิงสถาบัน
    </text>
    <line x1="120" y1="36" x2="320" y2="36" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3" />

    <!-- เงาตกกระทบบนพื้น -->
    <ellipse cx="220" cy="274" rx="115" ry="8" fill="#0f172a" opacity="0.22" filter="url(#floorBlur)" />

    <!-- Democracy Monument (เสาหลักและฐานตรงกลาง) -->
    <g filter="url(#metalShadow)">
      <!-- ปีกคู่หลัง (วางลึกกว่าและแคบกว่าเพื่อเกิด perspective gap แบบของจริง) -->
      <g>
        <!-- ปีกหลังซ้าย -->
        <polygon points="185,226 197,86 203,89 198,226" fill="url(#monumentShadowStone)" stroke="#57534e" stroke-width="0.6" />
        <polygon points="203,89 205,90 200,226 198,226" fill="#57534e" />
        <line x1="189.3" y1="226" x2="199" y2="87" stroke="#e7e5e4" stroke-width="0.7" opacity="0.65" />
        <line x1="193.7" y1="226" x2="201" y2="88" stroke="#57534e" stroke-width="0.7" opacity="0.6" />
        <!-- ฐานปีกหลังซ้าย (เพิ่มขอบกรอบและลายนูนย่อ) -->
        <rect x="182" y="226" width="18" height="3" rx="0.5" fill="#78716c" />
        <line x1="182.5" y1="226.4" x2="199.5" y2="226.4" stroke="#e7e5e4" stroke-width="0.45" opacity="0.7" />
        <line x1="182.5" y1="229" x2="199.5" y2="229" stroke="#292524" stroke-width="0.5" opacity="0.65" />
        <rect x="183" y="229" width="16" height="21" fill="url(#monumentPedestal)" stroke="#57534e" stroke-width="0.55" />
        <rect x="185" y="231.5" width="12" height="14.5" fill="url(#monumentReliefBg)" stroke="#44403c" stroke-width="0.45" />
        <path d="M185.2,245.8 L196.8,245.8 L196.8,231.7" fill="none" stroke="#fafaf9" stroke-width="0.4" opacity="0.6" />
        <path d="M186.5,244.5 L187.2,237.5 L189.2,236 L191.2,237.8 L193,235.6 L195.2,237.5 L196,244.5 Z" fill="#57534e" opacity="0.55" />
        <path d="M186.8,244.2 L187.5,237.2 L189.2,235.8 M191.5,237.4 L193,235.4" fill="none" stroke="#e7e5e4" stroke-width="0.4" opacity="0.55" />

        <!-- ปีกหลังขวา -->
        <polygon points="255,226 243,86 237,89 242,226" fill="url(#monumentShadowStone)" stroke="#57534e" stroke-width="0.6" />
        <polygon points="237,89 235,90 240,226 242,226" fill="#57534e" />
        <line x1="250.7" y1="226" x2="241" y2="87" stroke="#e7e5e4" stroke-width="0.7" opacity="0.65" />
        <line x1="246.3" y1="226" x2="239" y2="88" stroke="#57534e" stroke-width="0.7" opacity="0.6" />
        <!-- ฐานปีกหลังขวา (เพิ่มขอบกรอบและลายนูนย่อ) -->
        <rect x="240" y="226" width="18" height="3" rx="0.5" fill="#78716c" />
        <line x1="240.5" y1="226.4" x2="257.5" y2="226.4" stroke="#e7e5e4" stroke-width="0.45" opacity="0.7" />
        <line x1="240.5" y1="229" x2="257.5" y2="229" stroke="#292524" stroke-width="0.5" opacity="0.65" />
        <rect x="241" y="229" width="16" height="21" fill="url(#monumentPedestal)" stroke="#57534e" stroke-width="0.55" />
        <rect x="243" y="231.5" width="12" height="14.5" fill="url(#monumentReliefBg)" stroke="#44403c" stroke-width="0.45" />
        <path d="M243.2,245.8 L254.8,245.8 L254.8,231.7" fill="none" stroke="#fafaf9" stroke-width="0.4" opacity="0.6" />
        <path d="M253.5,244.5 L252.8,237.5 L250.8,236 L248.8,237.8 L247,235.6 L244.8,237.5 L244,244.5 Z" fill="#57534e" opacity="0.55" />
        <path d="M253.2,244.2 L252.5,237.2 L250.8,235.8 M248.5,237.4 L247,235.4" fill="none" stroke="#e7e5e4" stroke-width="0.4" opacity="0.55" />
      </g>

      <!-- ปีกคู่หน้า (สูงเด่น เอียงสอบเข้าด้านในพร้อมร่องแนวตั้ง) -->
      <g>
        <!-- ปีกหน้าซ้าย -->
        <polygon points="161,222 182,54 191,58 182,222" fill="url(#monumentWingLeft)" stroke="#57534e" stroke-width="0.7" />
        <polygon points="191,58 193.5,59 184.5,222 182,222" fill="#64748b" opacity="0.88" />
        <line x1="166.2" y1="222" x2="184.2" y2="55" stroke="#57534e" stroke-width="0.75" opacity="0.45" />
        <line x1="171.5" y1="222" x2="186.5" y2="56" stroke="#fafaf9" stroke-width="0.9" opacity="0.7" />
        <line x1="176.8" y1="222" x2="188.8" y2="57" stroke="#57534e" stroke-width="0.75" opacity="0.5" />
        <line x1="182" y1="54" x2="191" y2="58" stroke="#fafaf9" stroke-width="0.9" opacity="0.85" />

        <!-- ฐานปีกหน้าซ้ายและงานปูนปั้นนูนต่ำ (คมชัดหลายชั้น) -->
        <g>
          <!-- คิ้วบัวบนขั้นบันได -->
          <rect x="156.5" y="220.6" width="30" height="1.5" rx="0.4" fill="#78716c" />
          <line x1="157" y1="221" x2="186" y2="221" stroke="#fafaf9" stroke-width="0.5" opacity="0.85" />
          <rect x="157.5" y="222" width="28" height="2.8" rx="0.5" fill="#57534e" />
          <line x1="158" y1="224.8" x2="185" y2="224.8" stroke="#292524" stroke-width="0.75" opacity="0.8" />

          <!-- ตัวฐานและเสาขอบซ้าย–ขวา -->
          <rect x="159" y="224.8" width="26" height="22.4" fill="url(#monumentPedestal)" stroke="#57534e" stroke-width="0.6" />
          <line x1="159.7" y1="225.3" x2="159.7" y2="246.7" stroke="#fafaf9" stroke-width="0.5" opacity="0.7" />
          <line x1="184.3" y1="225.3" x2="184.3" y2="246.7" stroke="#44403c" stroke-width="0.55" opacity="0.65" />

          <!-- ฐานล่างขั้นบันได -->
          <rect x="158" y="247" width="28" height="5" rx="0.6" fill="#78716c" stroke="#44403c" stroke-width="0.45" />
          <line x1="158.5" y1="247.4" x2="185.5" y2="247.4" stroke="#f5f5f4" stroke-width="0.5" opacity="0.7" />
          <line x1="158.5" y1="249.6" x2="185.5" y2="249.6" stroke="#292524" stroke-width="0.55" opacity="0.55" />

          <!-- เบ้ากรอบสี่เหลี่ยมลึกสำหรับปูนปั้น -->
          <rect x="160.8" y="226.8" width="22.4" height="18.2" rx="0.4" fill="url(#monumentReliefBg)" />
          <path d="M160.8,245 L160.8,226.8 L183.2,226.8" fill="none" stroke="#292524" stroke-width="0.75" opacity="0.85" />
          <path d="M160.8,245 L183.2,245 L183.2,226.8" fill="none" stroke="#fafaf9" stroke-width="0.65" opacity="0.85" />
          <rect x="161.6" y="227.6" width="20.8" height="16.6" fill="none" stroke="#57534e" stroke-width="0.35" opacity="0.75" />

          <!-- ลายฟันปลาบนกรอบบนและเส้นริ้วพื้นหลัง -->
          <line x1="162.0" y1="228.2" x2="182.0" y2="228.2" stroke="#44403c" stroke-width="0.85" stroke-dasharray="1.1 1.2" opacity="0.65" />
          <line x1="162.0" y1="230.6" x2="182.0" y2="230.6" stroke="#fafaf9" stroke-width="0.25" opacity="0.25" />
          <line x1="162.0" y1="235.2" x2="182.0" y2="235.2" stroke="#44403c" stroke-width="0.28" opacity="0.35" />

          <!-- คันธง/หอกแนวทแยงด้านหลัง -->
          <g stroke-linecap="round">
            <path d="M166.4,239.0 L168.7,229.1 M173.7,238.5 L175.9,228.7 M180.4,239.0 L182.1,230.0" fill="none" stroke="#292524" stroke-width="0.75" opacity="0.65" />
            <path d="M166.1,238.7 L168.4,228.8 M173.4,238.2 L175.6,228.4 M180.1,238.7 L181.8,229.7" fill="none" stroke="#e7e5e4" stroke-width="0.55" />
          </g>

          <!-- ชั้นเงาแกะสลักใต้รูปปั้น (Undercut Shadow) -->
          <g transform="translate(0.45, 0.45)" fill="#292524" opacity="0.72">
            <circle cx="164.6" cy="232.1" r="1.38" />
            <path d="M162.8,234.0 Q164.7,233.6 166.4,234.2 L166.9,237.4 L165.8,237.6 L166.4,242.6 L164.9,242.6 L164.5,238.8 L163.8,242.6 L162.3,242.6 L163.1,237.4 Z" />
            <circle cx="171.6" cy="231.0" r="1.48" />
            <path d="M169.4,233.2 Q171.7,232.6 173.8,233.3 L174.4,237.3 L173.2,237.5 L173.6,242.6 L172.0,242.6 L171.5,238.3 L170.7,242.6 L169.2,242.6 L169.8,237.2 Z" />
            <circle cx="178.4" cy="232.0" r="1.38" />
            <path d="M176.5,234.0 Q178.5,233.5 180.3,234.2 L180.8,237.2 L179.6,237.4 L180.2,242.6 L178.6,242.6 L178.2,238.7 L177.5,242.6 L176.1,242.6 L176.8,237.3 Z" />
          </g>

          <!-- ชั้นรูปปั้นนูนต่ำ 3 บุคคล (ทรงทหาร/ความสามัคคี) -->
          <g fill="url(#monumentCarveLight)" stroke="#44403c" stroke-width="0.28">
            <circle cx="164.6" cy="232.1" r="1.38" />
            <path d="M162.8,234.0 Q164.7,233.6 166.4,234.2 L166.9,237.4 L165.8,237.6 L166.4,242.6 L164.9,242.6 L164.5,238.8 L163.8,242.6 L162.3,242.6 L163.1,237.4 Z" />
            <circle cx="171.6" cy="231.0" r="1.48" />
            <path d="M169.4,233.2 Q171.7,232.6 173.8,233.3 L174.4,237.3 L173.2,237.5 L173.6,242.6 L172.0,242.6 L171.5,238.3 L170.7,242.6 L169.2,242.6 L169.8,237.2 Z" />
            <circle cx="178.4" cy="232.0" r="1.38" />
            <path d="M176.5,234.0 Q178.5,233.5 180.3,234.2 L180.8,237.2 L179.6,237.4 L180.2,242.6 L178.6,242.6 L178.2,238.7 L177.5,242.6 L176.1,242.6 L176.8,237.3 Z" />
          </g>

          <!-- เส้นแกะรายละเอียดภายใน (หมวก เข็มขัด สายสะพาย จีบผ้า) -->
          <g fill="none" stroke="#44403c" stroke-width="0.38">
            <path d="M163.2,231.8 L166.0,231.9 M163.1,237.1 L165.8,237.1 M163.7,234.1 L165.4,237.1" />
            <path d="M170.1,230.8 L173.1,230.9 M169.8,236.7 L173.2,236.7 M170.4,233.3 L172.6,236.7 M171.5,233.3 L171.5,238.3" />
            <path d="M177.0,231.7 L179.8,231.8 M176.8,237.0 L179.6,237.0 M177.5,234.0 L179.2,237.0" />
          </g>

          <!-- เส้นสันรับแสงบนสุดของรูปปั้น -->
          <g fill="none" stroke="#fafaf9" stroke-width="0.45" stroke-linecap="round" opacity="0.9">
            <path d="M163.5,231.3 Q164.5,230.6 165.4,231.2 M162.9,234.1 Q164.2,233.7 165.3,234.0" />
            <path d="M170.3,230.1 Q171.5,229.3 172.5,230.0 M169.5,233.3 Q171.0,232.7 172.4,233.0" />
            <path d="M177.2,231.2 Q178.2,230.5 179.2,231.1 M176.6,234.0 Q177.9,233.6 179.1,233.9" />
          </g>

          <!-- ฐานยืนแนวราบใต้รูปปั้น -->
          <rect x="161.6" y="242.6" width="20.8" height="1.6" fill="#57534e" />
          <line x1="161.6" y1="242.6" x2="182.4" y2="242.6" stroke="#f5f5f4" stroke-width="0.42" opacity="0.8" />
        </g>

        <!-- ปีกหน้าขวา -->
        <polygon points="279,222 258,54 249,58 258,222" fill="url(#monumentWingRight)" stroke="#57534e" stroke-width="0.7" />
        <polygon points="249,58 246.5,59 255.5,222 258,222" fill="#64748b" opacity="0.88" />
        <line x1="273.8" y1="222" x2="255.8" y2="55" stroke="#57534e" stroke-width="0.75" opacity="0.45" />
        <line x1="268.5" y1="222" x2="253.5" y2="56" stroke="#fafaf9" stroke-width="0.9" opacity="0.7" />
        <line x1="263.2" y1="222" x2="251.2" y2="57" stroke="#57534e" stroke-width="0.75" opacity="0.5" />
        <line x1="258" y1="54" x2="249" y2="58" stroke="#fafaf9" stroke-width="0.9" opacity="0.85" />

        <!-- ฐานปีกหน้าขวาและงานปูนปั้นนูนต่ำ (คมชัดหลายชั้น) -->
        <g>
          <!-- คิ้วบัวบนขั้นบันได -->
          <rect x="253.5" y="220.6" width="30" height="1.5" rx="0.4" fill="#78716c" />
          <line x1="254" y1="221" x2="283" y2="221" stroke="#fafaf9" stroke-width="0.5" opacity="0.85" />
          <rect x="254.5" y="222" width="28" height="2.8" rx="0.5" fill="#57534e" />
          <line x1="255" y1="224.8" x2="282" y2="224.8" stroke="#292524" stroke-width="0.75" opacity="0.8" />

          <!-- ตัวฐานและเสาขอบซ้าย–ขวา -->
          <rect x="255" y="224.8" width="26" height="22.4" fill="url(#monumentPedestal)" stroke="#57534e" stroke-width="0.6" />
          <line x1="255.7" y1="225.3" x2="255.7" y2="246.7" stroke="#fafaf9" stroke-width="0.5" opacity="0.7" />
          <line x1="280.3" y1="225.3" x2="280.3" y2="246.7" stroke="#44403c" stroke-width="0.55" opacity="0.65" />

          <!-- ฐานล่างขั้นบันได -->
          <rect x="254" y="247" width="28" height="5" rx="0.6" fill="#78716c" stroke="#44403c" stroke-width="0.45" />
          <line x1="254.5" y1="247.4" x2="281.5" y2="247.4" stroke="#f5f5f4" stroke-width="0.5" opacity="0.7" />
          <line x1="254.5" y1="249.6" x2="281.5" y2="249.6" stroke="#292524" stroke-width="0.55" opacity="0.55" />

          <!-- เบ้ากรอบสี่เหลี่ยมลึกสำหรับปูนปั้น -->
          <rect x="256.8" y="226.8" width="22.4" height="18.2" rx="0.4" fill="url(#monumentReliefBg)" />
          <path d="M256.8,245 L256.8,226.8 L279.2,226.8" fill="none" stroke="#292524" stroke-width="0.75" opacity="0.85" />
          <path d="M256.8,245 L279.2,245 L279.2,226.8" fill="none" stroke="#fafaf9" stroke-width="0.65" opacity="0.85" />
          <rect x="257.6" y="227.6" width="20.8" height="16.6" fill="none" stroke="#57534e" stroke-width="0.35" opacity="0.75" />

          <!-- ลายฟันปลาบนกรอบบนและเส้นรัศมีสลักพื้นหลัง -->
          <line x1="258.0" y1="228.2" x2="278.0" y2="228.2" stroke="#44403c" stroke-width="0.85" stroke-dasharray="1.1 1.2" opacity="0.65" />
          <g fill="none" stroke="#e7e5e4" stroke-width="0.32" opacity="0.38">
            <path d="M268.0,235.8 L268.0,228.9 M268.0,235.8 L263.6,229.9 M268.0,235.8 L272.4,229.9" />
          </g>

          <!-- คันเสา/รวงข้าวด้านหลัง -->
          <g stroke-linecap="round">
            <path d="M272.5,242.6 L273.9,229.5" fill="none" stroke="#292524" stroke-width="0.75" opacity="0.65" />
            <path d="M272.2,242.6 L273.6,229.2" fill="none" stroke="#e7e5e4" stroke-width="0.55" />
          </g>

          <!-- ชั้นเงาแกะสลักใต้รูปปั้น (Undercut Shadow) -->
          <g transform="translate(0.45, 0.45)" fill="#292524" opacity="0.72">
            <circle cx="261.6" cy="232.2" r="1.38" />
            <path d="M259.9,234.3 Q261.7,233.6 263.5,234.2 L264.1,238.2 L263.4,242.6 L259.9,242.6 L260.4,238.1 L258.9,236.5 L259.8,235.6 L260.5,236.3 Z" />
            <circle cx="268.4" cy="230.9" r="1.48" />
            <circle cx="264.6" cy="232.8" r="1.0" />
            <path d="M266.3,233.1 Q268.4,232.5 270.6,233.2 L271.2,237.8 L270.6,242.6 L266.4,242.6 L266.8,237.8 L265.2,235.6 L266.0,234.8 Z" />
            <circle cx="275.4" cy="232.0" r="1.38" />
            <path d="M273.6,234.0 Q275.4,233.4 277.3,234.1 L277.9,238.2 L277.1,242.6 L273.7,242.6 L274.2,238.1 Z" />
          </g>

          <!-- ชั้นรูปปั้นนูนต่ำ 3 บุคคล (ทรงพลเมือง/ความอุดมสมบูรณ์) -->
          <g fill="url(#monumentCarveLight)" stroke="#44403c" stroke-width="0.28">
            <circle cx="261.6" cy="232.2" r="1.38" />
            <path d="M259.9,234.3 Q261.7,233.6 263.5,234.2 L264.1,238.2 L263.4,242.6 L259.9,242.6 L260.4,238.1 L258.9,236.5 L259.8,235.6 L260.5,236.3 Z" />
            <circle cx="268.4" cy="230.9" r="1.48" />
            <circle cx="264.6" cy="232.8" r="1.0" />
            <path d="M266.3,233.1 Q268.4,232.5 270.6,233.2 L271.2,237.8 L270.6,242.6 L266.4,242.6 L266.8,237.8 L265.2,235.6 L266.0,234.8 Z" />
            <circle cx="275.4" cy="232.0" r="1.38" />
            <path d="M273.6,234.0 Q275.4,233.4 277.3,234.1 L277.9,238.2 L277.1,242.6 L273.7,242.6 L274.2,238.1 Z" />
          </g>

          <!-- เส้นแกะรายละเอียดภายใน (ผ้าคาดเอว จีบผ้านุ่ง ตราในมือ) -->
          <g fill="none" stroke="#44403c" stroke-width="0.38">
            <path d="M260.4,237.5 L263.7,237.5 M261.8,237.5 L261.5,242.6 M262.8,237.5 L262.7,242.6" />
            <path d="M266.8,237.0 L270.8,237.0 M267.9,233.3 L267.7,242.6 M269.4,233.4 L269.6,242.6 M264.1,232.8 L265.1,232.8" />
            <path d="M274.2,237.4 L277.5,237.4 M275.3,237.4 L275.1,242.6 M276.4,237.4 L276.3,242.6" />
          </g>

          <!-- เส้นสันรับแสงบนสุดของรูปปั้น -->
          <g fill="none" stroke="#fafaf9" stroke-width="0.45" stroke-linecap="round" opacity="0.9">
            <path d="M260.5,231.4 Q261.5,230.7 262.4,231.3 M260.0,234.3 Q261.2,233.7 262.4,234.0" />
            <path d="M267.2,230.0 Q268.3,229.2 269.3,229.9 M263.9,232.2 Q264.6,231.7 265.3,232.2 M266.5,233.2 Q267.9,232.6 269.3,232.9" />
            <path d="M274.3,231.2 Q275.3,230.5 276.3,231.1 M273.8,234.0 Q275.0,233.5 276.2,233.9" />
          </g>

          <!-- ฐานยืนแนวราบใต้รูปปั้น -->
          <rect x="257.6" y="242.6" width="20.8" height="1.6" fill="#57534e" />
          <line x1="257.6" y1="242.6" x2="278.4" y2="242.6" stroke="#f5f5f4" stroke-width="0.42" opacity="0.8" />
        </g>
      </g>

      <!-- ลานวงกลมขั้นบันได แนวหญ้า และปืนใหญ่รอบฐาน -->
      <path d="M148,262 Q148,255 168,254 L272,254 Q292,255 292,262 L292,264 L148,264 Z" fill="url(#monumentStone)" stroke="#78716c" stroke-width="0.5" />
      <rect x="174" y="246" width="92" height="8" rx="1" fill="url(#monumentStone)" stroke="#78716c" stroke-width="0.5" />

      <!-- ป้อมปราการกลางทรงหกเหลี่ยมพร้อมโดม เส้นสลักคมชัด และประตูสีแดง -->
      <g>
        <!-- ฐานรองป้อม (เพิ่มแนวสันมุมและรอยต่อหิน) -->
        <rect x="197" y="238" width="46" height="8" rx="0.8" fill="url(#monumentPedestal)" stroke="#57534e" stroke-width="0.55" />
        <line x1="197.5" y1="238.5" x2="242.5" y2="238.5" stroke="#fafaf9" stroke-width="0.45" opacity="0.7" />
        <line x1="197.5" y1="242.0" x2="242.5" y2="242.0" stroke="#57534e" stroke-width="0.45" opacity="0.55" />
        <line x1="209.0" y1="238.2" x2="209.0" y2="245.8" stroke="#57534e" stroke-width="0.5" opacity="0.6" />
        <line x1="231.0" y1="238.2" x2="231.0" y2="245.8" stroke="#57534e" stroke-width="0.5" opacity="0.6" />
        <rect x="199" y="235" width="42" height="3.5" rx="0.5" fill="#78716c" stroke="#44403c" stroke-width="0.4" />
        <line x1="199.5" y1="235.4" x2="240.5" y2="235.4" stroke="#e7e5e4" stroke-width="0.4" opacity="0.75" />
        <line x1="199.5" y1="238.3" x2="240.5" y2="238.3" stroke="#292524" stroke-width="0.55" opacity="0.65" />

        <!-- ตัวป้อม 3 ด้าน (ซ้าย-หน้า-ขวา) พร้อมเส้นสลักร่องและเสาเหลี่ยม -->
        <rect x="202" y="180" width="9" height="55" fill="#a8a29e" stroke="#57534e" stroke-width="0.45" />
        <rect x="211" y="180" width="18" height="55" fill="url(#monumentStone)" stroke="#57534e" stroke-width="0.45" />
        <rect x="229" y="180" width="9" height="55" fill="#968f87" stroke="#57534e" stroke-width="0.45" />

        <!-- สันเหลี่ยมมุมป้อมรับแสง–เงา -->
        <line x1="202.5" y1="180.5" x2="202.5" y2="234.5" stroke="#fafaf9" stroke-width="0.45" opacity="0.55" />
        <line x1="210.7" y1="180.5" x2="210.7" y2="234.5" stroke="#44403c" stroke-width="0.5" opacity="0.65" />
        <line x1="211.5" y1="180.5" x2="211.5" y2="234.5" stroke="#fafaf9" stroke-width="0.55" opacity="0.78" />
        <line x1="228.5" y1="180.5" x2="228.5" y2="234.5" stroke="#57534e" stroke-width="0.5" opacity="0.6" />
        <line x1="229.4" y1="180.5" x2="229.4" y2="234.5" stroke="#e7e5e4" stroke-width="0.4" opacity="0.45" />
        <line x1="237.5" y1="180.5" x2="237.5" y2="234.5" stroke="#44403c" stroke-width="0.5" opacity="0.7" />

        <!-- กรอบช่องสลักแนวตั้งด้านซ้ายของป้อมกลาง -->
        <rect x="203.7" y="184.5" width="5.6" height="44.5" fill="#8c857d" opacity="0.45" />
        <path d="M203.7,229 L203.7,184.5 L209.3,184.5" fill="none" stroke="#44403c" stroke-width="0.5" opacity="0.8" />
        <path d="M203.7,229 L209.3,229 L209.3,184.5" fill="none" stroke="#f5f5f4" stroke-width="0.4" opacity="0.65" />
        <g fill="none">
          <line x1="205.5" y1="186.2" x2="205.5" y2="227.2" stroke="#44403c" stroke-width="0.5" opacity="0.75" />
          <line x1="205.9" y1="186.2" x2="205.9" y2="227.2" stroke="#f5f5f4" stroke-width="0.35" opacity="0.65" />
          <line x1="207.4" y1="186.2" x2="207.4" y2="227.2" stroke="#44403c" stroke-width="0.5" opacity="0.75" />
          <line x1="207.8" y1="186.2" x2="207.8" y2="227.2" stroke="#f5f5f4" stroke-width="0.35" opacity="0.65" />
          <!-- เส้นคาดแนวนอนแบบ Art Deco ด้านซ้าย -->
          <path d="M202.2,191 L210.8,191 M202.2,198 L210.8,198 M202.2,221 L210.8,221 M202.2,227 L210.8,227" stroke="#57534e" stroke-width="0.45" opacity="0.75" />
          <path d="M202.2,191.5 L210.8,191.5 M202.2,198.5 L210.8,198.5 M202.2,221.5 L210.8,221.5" stroke="#fafaf9" stroke-width="0.32" opacity="0.5" />
        </g>

        <!-- กรอบช่องสลักแนวตั้งด้านขวาของป้อมกลาง -->
        <rect x="230.7" y="184.5" width="5.6" height="44.5" fill="#78716c" opacity="0.45" />
        <path d="M230.7,229 L230.7,184.5 L236.3,184.5" fill="none" stroke="#44403c" stroke-width="0.5" opacity="0.8" />
        <path d="M230.7,229 L236.3,229 L236.3,184.5" fill="none" stroke="#f5f5f4" stroke-width="0.4" opacity="0.55" />
        <g fill="none">
          <line x1="232.5" y1="186.2" x2="232.5" y2="227.2" stroke="#44403c" stroke-width="0.5" opacity="0.75" />
          <line x1="232.9" y1="186.2" x2="232.9" y2="227.2" stroke="#e7e5e4" stroke-width="0.35" opacity="0.55" />
          <line x1="234.4" y1="186.2" x2="234.4" y2="227.2" stroke="#44403c" stroke-width="0.5" opacity="0.75" />
          <line x1="234.8" y1="186.2" x2="234.8" y2="227.2" stroke="#e7e5e4" stroke-width="0.35" opacity="0.55" />
          <!-- เส้นคาดแนวนอนแบบ Art Deco ด้านขวา -->
          <path d="M229.2,191 L237.8,191 M229.2,198 L237.8,198 M229.2,221 L237.8,221 M229.2,227 L237.8,227" stroke="#57534e" stroke-width="0.45" opacity="0.75" />
          <path d="M229.2,191.5 L237.8,191.5 M229.2,198.5 L237.8,198.5 M229.2,221.5 L237.8,221.5" stroke="#e7e5e4" stroke-width="0.32" opacity="0.45" />
        </g>

        <!-- แผ่นป้ายสลักร่องและตราสัญลักษณ์เหนือซุ้มประตู -->
        <g>
          <rect x="212.8" y="182.2" width="14.4" height="13.2" fill="url(#monumentReliefBg)" opacity="0.5" />
          <path d="M212.8,195.4 L212.8,182.2 L227.2,182.2" fill="none" stroke="#44403c" stroke-width="0.55" opacity="0.85" />
          <path d="M212.8,195.4 L227.2,195.4 L227.2,182.2" fill="none" stroke="#fafaf9" stroke-width="0.45" opacity="0.8" />
          <line x1="213.6" y1="184.4" x2="226.4" y2="184.4" stroke="#44403c" stroke-width="0.45" opacity="0.7" />
          <line x1="213.6" y1="193.3" x2="226.4" y2="193.3" stroke="#44403c" stroke-width="0.45" opacity="0.7" />
          <!-- เส้นเซาะร่องแนวตั้งขนาบตราตรงกลาง -->
          <g fill="none">
            <path d="M214.8,184.4 L214.8,193.3 M216.6,184.4 L216.6,193.3 M223.4,184.4 L223.4,193.3 M225.2,184.4 L225.2,193.3" stroke="#44403c" stroke-width="0.5" opacity="0.75" />
            <path d="M215.2,184.4 L215.2,193.3 M217.0,184.4 L217.0,193.3 M223.8,184.4 L223.8,193.3 M225.6,184.4 L225.6,193.3" stroke="#fafaf9" stroke-width="0.32" opacity="0.7" />
          </g>
          <!-- ตรานูนรูปข้าวหลามตัดตรงกลาง -->
          <polygon points="220.3,185.9 222.5,189.1 220.3,192.3 218.1,189.1" fill="#292524" opacity="0.65" />
          <polygon points="220,185.6 222.2,188.8 220,192.0 217.8,188.8" fill="url(#monumentCarveLight)" stroke="#44403c" stroke-width="0.35" />
          <circle cx="220" cy="188.8" r="0.85" fill="#78716c" />
          <line x1="218.5" y1="188.2" x2="220" y2="186.0" stroke="#fafaf9" stroke-width="0.38" opacity="0.85" />
        </g>

        <!-- ซุ้มประตูสีแดงและกรอบบานลูกฟักละเอียด -->
        <g>
          <!-- ทับหลังไล่ขั้น -->
          <rect x="211.4" y="197.2" width="17.2" height="1.8" rx="0.4" fill="#57534e" />
          <line x1="211.8" y1="197.5" x2="228.2" y2="197.5" stroke="#e7e5e4" stroke-width="0.4" opacity="0.7" />
          <rect x="212.2" y="199.0" width="15.6" height="2.2" rx="0.3" fill="#44403c" />
          <line x1="212.4" y1="201.2" x2="227.6" y2="201.2" stroke="#292524" stroke-width="0.6" />

          <!-- เสาซุ้มประตูและร่องสลัก -->
          <rect x="213.4" y="201.2" width="13.2" height="33.8" fill="#d6d3d1" stroke="#57534e" stroke-width="0.5" />
          <line x1="214.4" y1="201.7" x2="214.4" y2="234.5" stroke="#57534e" stroke-width="0.45" opacity="0.75" />
          <line x1="225.6" y1="201.7" x2="225.6" y2="234.5" stroke="#57534e" stroke-width="0.45" opacity="0.75" />

          <!-- บานประตูคู่สีแดงและลูกฟัก 6 ช่อง -->
          <rect x="215.5" y="203" width="9" height="32" fill="url(#monumentRedDoor)" stroke="#450a0a" stroke-width="0.45" />
          <g fill="#7f1d1d" fill-opacity="0.35" stroke="#450a0a" stroke-width="0.35">
            <rect x="216.3" y="204.5" width="2.9" height="7.8" rx="0.2" />
            <rect x="220.8" y="204.5" width="2.9" height="7.8" rx="0.2" />
            <rect x="216.3" y="213.9" width="2.9" height="9.0" rx="0.2" />
            <rect x="220.8" y="213.9" width="2.9" height="9.0" rx="0.2" />
            <rect x="216.3" y="224.5" width="2.9" height="8.5" rx="0.2" />
            <rect x="220.8" y="224.5" width="2.9" height="8.5" rx="0.2" />
          </g>
          <g fill="none" stroke="#fca5a5" stroke-width="0.28" opacity="0.35">
            <path d="M216.4,212.2 L219.1,212.2 L219.1,204.6 M220.9,212.2 L223.6,212.2 L223.6,204.6" />
            <path d="M216.4,222.8 L219.1,222.8 L219.1,214.0 M220.9,222.8 L223.6,222.8 L223.6,214.0" />
            <path d="M216.4,232.9 L219.1,232.9 L219.1,224.6 M220.9,232.9 L223.6,232.9 L223.6,224.6" />
          </g>

          <!-- ร่องกลางประตูและแป้นมือจับทองเหลือง -->
          <line x1="220" y1="203" x2="220" y2="235" stroke="#450a0a" stroke-width="0.65" />
          <line x1="220.4" y1="203.2" x2="220.4" y2="234.8" stroke="#ef4444" stroke-width="0.3" opacity="0.55" />
          <rect x="218.75" y="217.5" width="0.85" height="2.3" rx="0.2" fill="#b45309" stroke="#450a0a" stroke-width="0.18" />
          <rect x="220.4" y="217.5" width="0.85" height="2.3" rx="0.2" fill="#b45309" stroke="#450a0a" stroke-width="0.18" />
          <circle cx="219.18" cy="218.65" r="0.62" fill="#fde047" stroke="#78350f" stroke-width="0.2" />
          <circle cx="220.82" cy="218.65" r="0.62" fill="#fde047" stroke="#78350f" stroke-width="0.2" />
          <!-- ธรณีประตูหิน -->
          <rect x="212.8" y="234.3" width="14.4" height="1.0" fill="#a8a29e" stroke="#44403c" stroke-width="0.25" />
        </g>

        <!-- บัวบนฟันปลาและหลังคาโดมป้อมพร้อมเส้นร่องโค้ง -->
        <rect x="199.5" y="175.8" width="41" height="2.2" rx="0.4" fill="#57534e" />
        <line x1="200" y1="176.1" x2="240" y2="176.1" stroke="#fafaf9" stroke-width="0.45" opacity="0.7" />
        <rect x="200.6" y="178.0" width="38.8" height="2.2" rx="0.3" fill="#78716c" stroke="#44403c" stroke-width="0.35" />
        <line x1="201.8" y1="179.0" x2="238.2" y2="179.0" stroke="#44403c" stroke-width="1.25" stroke-dasharray="1.3 1.5" />
        <line x1="200.8" y1="180.3" x2="239.2" y2="180.3" stroke="#292524" stroke-width="0.65" opacity="0.8" />

        <path d="M202,175.8 Q203,157 220,153 Q237,157 238,175.8 Z" fill="url(#monumentStone)" stroke="#57534e" stroke-width="0.6" />
        <!-- เส้นร่องสันแนวตั้งและเส้นคาดโค้งบนโดม -->
        <g fill="none">
          <path d="M206.5,175.8 Q208,159 220,153 M212.2,175.8 Q213.4,160.5 220,153 M227.8,175.8 Q226.6,160.5 220,153 M233.5,175.8 Q232,159 220,153" stroke="#57534e" stroke-width="0.55" opacity="0.65" />
          <path d="M207.0,175.8 Q208.5,159.3 220,153.2 M212.7,175.8 Q213.9,160.8 220,153.2 M227.3,175.8 Q226.1,160.8 220,153.2 M233.0,175.8 Q231.5,159.3 220,153.2" stroke="#fafaf9" stroke-width="0.4" opacity="0.6" />
          <line x1="220" y1="153.2" x2="220" y2="175.6" stroke="#fafaf9" stroke-width="0.7" opacity="0.7" />
          <path d="M202.3,173.3 Q220,171.6 237.7,173.3 M204.2,167.2 Q220,165.6 235.8,167.2 M207.8,161.4 Q220,160.2 232.2,161.4" stroke="#57534e" stroke-width="0.38" opacity="0.5" />
          <path d="M202.3,173.7 Q220,172.0 237.7,173.7" stroke="#fafaf9" stroke-width="0.32" opacity="0.55" />
        </g>

        <!-- แท่นรับพานแว่นฟ้า -->
        <rect x="212" y="149" width="16" height="5" rx="0.6" fill="#78716c" stroke="#44403c" stroke-width="0.4" />
        <line x1="212.5" y1="149.4" x2="227.5" y2="149.4" stroke="#fafaf9" stroke-width="0.42" opacity="0.65" />
        <line x1="215.5" y1="149.4" x2="215.5" y2="153.6" stroke="#44403c" stroke-width="0.4" opacity="0.65" />
        <line x1="220.0" y1="149.4" x2="220.0" y2="153.6" stroke="#44403c" stroke-width="0.4" opacity="0.55" />
        <line x1="224.5" y1="149.4" x2="224.5" y2="153.6" stroke="#44403c" stroke-width="0.4" opacity="0.65" />
        <rect x="214" y="146" width="12" height="3.5" rx="0.5" fill="url(#monumentStone)" stroke="#57534e" stroke-width="0.4" />
        <line x1="214.4" y1="146.4" x2="225.6" y2="146.4" stroke="#fafaf9" stroke-width="0.35" opacity="0.7" />
      </g>

      <!-- พานแว่นฟ้า 2 ชั้นและคัมภีร์รัฐธรรมนูญสีทอง -->
      <g>
        <rect x="213" y="144" width="14" height="2.2" rx="0.5" fill="url(#goldAccent)" stroke="#78350f" stroke-width="0.35" />
        <path d="M209,140 L231,140 L226,144 L214,144 Z" fill="url(#goldAccent)" stroke="#78350f" stroke-width="0.35" />
        <rect x="217" y="136" width="6" height="4" fill="url(#goldAccent)" />
        <rect x="215.5" y="137.4" width="9" height="1.4" rx="0.4" fill="#b45309" />
        <path d="M206,130 L234,130 L224,136 L216,136 Z" fill="url(#goldAccent)" stroke="#78350f" stroke-width="0.4" />
        <line x1="206" y1="130" x2="234" y2="130" stroke="#fef9c3" stroke-width="0.75" opacity="0.85" />
        <!-- สมุดรัฐธรรมนูญ (แตะขอบล่างของจุดหมุนคานที่ y = 123 พอดี) -->
        <rect x="209.5" y="123" width="21" height="7" rx="1" fill="url(#goldAccent)" stroke="#92400e" stroke-width="0.6" />
        <line x1="210" y1="126.5" x2="230" y2="126.5" stroke="#92400e" stroke-width="0.55" />
        <line x1="210.5" y1="124.2" x2="229.5" y2="124.2" stroke="#fef9c3" stroke-width="0.55" opacity="0.8" />
      </g>

      <!-- ขอบวงเวียนรอบนอก แถบหญ้า และบันไดหน้าป้อม -->
      <path d="M128,274 Q128,265 152,263 L288,263 Q312,265 312,274 L312,277 L128,277 Z" fill="url(#monumentCurb)" />
      <path d="M134,264 Q220,257 306,264 L306,267 Q220,260 134,267 Z" fill="url(#monumentLawn)" />
      <!-- บันไดขึ้นป้อมกลาง -->
      <rect x="204" y="250" width="32" height="4" rx="0.5" fill="#e7e5e4" stroke="#78716c" stroke-width="0.4" />
      <rect x="208" y="247" width="24" height="3.2" rx="0.5" fill="#d6d3d1" stroke="#78716c" stroke-width="0.4" />
      <rect x="211" y="244" width="18" height="3" rx="0.4" fill="#c7c2ba" stroke="#78716c" stroke-width="0.4" />

      <!-- โซ่และแนวปืนใหญ่รอบฐาน 14 จุด -->
      <path d="M138,263 Q144,266 150,264 Q156,267 162,265 Q168,268 174,265.8 Q180,268.5 186,266.4 Q192,269 198,266.8 Q204,269.2 210,267 M230,267 Q236,269.2 242,266.8 Q248,269 254,266.4 Q260,268.5 266,265.8 Q272,268 278,265 Q284,267 290,264 Q296,266 302,263" fill="none" stroke="#1e293b" stroke-width="0.7" opacity="0.85" />
      <g fill="#1c1917" stroke="#57534e" stroke-width="0.35">
        <rect x="136.8" y="261.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="148.8" y="262.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="160.8" y="263.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="172.8" y="264.3" width="2.4" height="5.5" rx="0.6" />
        <rect x="184.8" y="264.9" width="2.4" height="5.5" rx="0.6" />
        <rect x="196.8" y="265.3" width="2.4" height="5.5" rx="0.6" />
        <rect x="208.8" y="265.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="228.8" y="265.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="240.8" y="265.3" width="2.4" height="5.5" rx="0.6" />
        <rect x="252.8" y="264.9" width="2.4" height="5.5" rx="0.6" />
        <rect x="264.8" y="264.3" width="2.4" height="5.5" rx="0.6" />
        <rect x="276.8" y="263.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="288.8" y="262.5" width="2.4" height="5.5" rx="0.6" />
        <rect x="300.8" y="261.5" width="2.4" height="5.5" rx="0.6" />
      </g>
    </g>

    <!-- หน้าปัดบอกองศาความไม่สมดุล -->
    <g>
      <path d="M194,108 A26,26 0 0,0 246,108" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="2 3" />
      <line x1="220" y1="128" x2="220" y2="134" stroke="#64748b" stroke-width="1.5" />
    </g>

    <!-- กลุ่มคานตาชั่ง + สายแขวน + จาน (ขยับเอียงแบบสมจริง) -->
    <g class="scale-sway">
      <!-- เข็มชี้องศาตรงกลาง -->
      <polygon points="220,112 217,112 214,132 220,136 223,112" fill="url(#goldAccent)" transform="rotate(-11 220 112)" />

      <!-- คานตาชั่งหลัก (เอียงฝั่งซ้ายลง) -->
      <g filter="url(#metalShadow)">
        <path d="M84,140 Q152,126 220,112 Q288,98 356,84" fill="none" stroke="url(#beamGrad)" stroke-width="9" stroke-linecap="round" />
        <path d="M84,139 Q152,125 220,111 Q288,97 356,83" fill="none" stroke="#f8fafc" stroke-width="1.5" stroke-linecap="round" opacity="0.55" />
        <!-- จุดหมุนตรงกลาง -->
        <circle cx="220" cy="112" r="11" fill="#1e293b" stroke="url(#goldAccent)" stroke-width="2.5" />
        <circle cx="220" cy="112" r="4" fill="url(#goldAccent)" />
      </g>

      <!-- ฝั่งซ้าย: สถาบันจากการเลือกตั้ง (หนักกว่า/ต่ำกว่า) -->
      <g transform="translate(84, 140)">
        <g class="pan-keep-level">
          <!-- ห่วงยึดปลายคาน -->
          <circle cx="0" cy="0" r="5" fill="url(#goldAccent)" stroke="#1e293b" stroke-width="1.2" />
          <!-- สายโซ่ด้านหลัง -->
          <line x1="0" y1="3" x2="0" y2="74" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.65" />
          <!-- สายโซ่ซ้าย-ขวา (ยึดขอบจานจริง) -->
          <line x1="0" y1="3" x2="-68" y2="78" stroke="#475569" stroke-width="1.8" />
          <line x1="0" y1="3" x2="68" y2="78" stroke="#475569" stroke-width="1.8" />

          <!-- ป้ายข้อมูลที่วางอยู่บนจาน (ขยายใหญ่ขึ้น) -->
          <g filter="url(#cardShadow)">
            <rect x="-74" y="20" width="148" height="56" rx="8" fill="url(#blueCardBg)" stroke="#2563eb" stroke-width="1.8" />
            <rect x="-74" y="20" width="6" height="56" rx="3" fill="#1d4ed8" />
            <text x="2" y="44" fill="#1e3a8a" font-size="12.5" font-weight="bold" text-anchor="middle">สถาบันจากการเลือกตั้ง</text>
            <text x="2" y="63" fill="#1d4ed8" font-size="10.8" text-anchor="middle">(รัฐสภา / คณะรัฐมนตรี)</text>
          </g>

          <!-- จานรองตาชั่ง 3 มิติ -->
          <g filter="url(#metalShadow)">
            <ellipse cx="0" cy="78" rx="70" ry="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1" />
            <path d="M-70,78 C-65,100 65,100 70,78 Q0,87 -70,78 Z" fill="url(#bluePanBody)" />
            <path d="M-54,84 Q0,91 54,84" fill="none" stroke="#93c5fd" stroke-width="1.2" opacity="0.6" />
          </g>
        </g>
      </g>

      <!-- ฝั่งขวา: กลไกไม่ได้มาจากการเลือกตั้ง (ลอยสูงกว่า) -->
      <g transform="translate(356, 84)">
        <g class="pan-keep-level">
          <!-- ห่วงยึดปลายคาน -->
          <circle cx="0" cy="0" r="5" fill="url(#goldAccent)" stroke="#1e293b" stroke-width="1.2" />
          <!-- สายโซ่ด้านหลัง -->
          <line x1="0" y1="3" x2="0" y2="74" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2 2" opacity="0.65" />
          <!-- สายโซ่ซ้าย-ขวา (ยึดขอบจานจริง) -->
          <line x1="0" y1="3" x2="-70" y2="78" stroke="#475569" stroke-width="1.8" />
          <line x1="0" y1="3" x2="70" y2="78" stroke="#475569" stroke-width="1.8" />

          <!-- ป้ายข้อมูลที่วางอยู่บนจาน (ขยายใหญ่ขึ้น) -->
          <g filter="url(#cardShadow)">
            <rect x="-76" y="20" width="152" height="56" rx="8" fill="url(#redCardBg)" stroke="#dc2626" stroke-width="1.8" />
            <rect x="70" y="20" width="6" height="56" rx="3" fill="#b91c1c" />
            <text x="-2" y="44" fill="#7f1d1d" font-size="11.5" font-weight="bold" text-anchor="middle">กลไกไม่ได้มาจากการเลือกตั้ง</text>
            <text x="-2" y="63" fill="#b91c1c" font-size="10.4" text-anchor="middle">(ราชการ / ศาล / องค์กรอิสระ)</text>
          </g>

          <!-- จานรองตาชั่ง 3 มิติ -->
          <g filter="url(#metalShadow)">
            <ellipse cx="0" cy="78" rx="72" ry="8" fill="#7f1d1d" stroke="#f87171" stroke-width="1" />
            <path d="M-72,78 C-67,100 67,100 72,78 Q0,87 -72,78 Z" fill="url(#redPanBody)" />
            <path d="M-56,84 Q0,91 56,84" fill="none" stroke="#fca5a5" stroke-width="1.2" opacity="0.6" />
          </g>
        </g>
      </g>
    </g>
  </svg>
</div>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 2.5 ความสำคัญของปัญหาต่อการเมืองไทยร่วมสมัย

* **กระทบคุณภาพชีวิตโดยตรง:** ไม่ใช่แค่เรื่องการแย่งชิงอำนาจในหมู่ชนชั้นนำ แต่กำหนดทิศทางเศรษฐกิจและสวัสดิการของประชาชนเมื่อสถาบันหลักเผชิญข้อกล่าวหาเรื่องการทุจริตและความไม่โปร่งใส
* **ความเสี่ยงของวังวนความขัดแย้ง:** หากวิกฤตศรัทธาขยายวงกว้างโดยไม่มีการปฏิรูปเชิงสถาบันที่สร้างความเชื่อมั่นได้จริง ประชาธิปไตยไทยอาจติดอยู่ในวังวนการต่อรองผลประโยชน์และการขาดความต่อเนื่องทางนโยบาย

---

<!-- _class: chapter-cover -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="chapter-image" src="/images/part2-cover.jpg" alt="ส่วนที่ 2 สาเหตุของปัญหา วิเคราะห์ตามทฤษฎีทางรัฐศาสตร์">

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 3.1 การออกแบบสถาบันและกติการัฐธรรมนูญ

<div class="case-study-grid">
<div>

* **กรอบทฤษฎี:** ทฤษฎีสถาบันนิยมใหม่ (New Institutionalism) และ แนวคิดรัฐธรรมนูญนิยม (Constitutionalism) — กติกาเป็นตัวกำหนดแรงจูงใจ พฤติกรรม และสมดุลอำนาจของผู้เล่น
* **การออกแบบกติกาในไทย:**
  * รัฐธรรมนูญเปลี่ยนบ่อยครั้ง เน้นควบคุมดุลอำนาจมากกว่าสร้างความยึดโยงกับประชาชน
  * กติกาเอื้อให้เกิดรัฐบาลผสมขนาดใหญ่ เสียงข้างมากในสภาจึงถูกใช้พยุงเสถียรภาพ ครม. มากกว่าการตรวจสอบอย่างเข้มข้น
* **กรณีศึกษาปี 2569:** พลวัตของรัฐบาลอนุทินที่เกิดจากการรวมตัวหลายพรรค และศึกอภิปรายไม่ไว้วางใจในเดือนธันวาคม 2569 สะท้อนว่าสมการเสียงในสภามีผลโดยตรงต่อการจัดการความขัดแย้ง

</div>
<figure class="debate-evidence">
  <a href="https://www.tpchannel.org/program/7348" target="_blank" rel="noopener noreferrer">
    <img src="/images/no-confidence-session.jpg" alt="ภาพปกถ่ายทอดสดการอภิปรายไม่ไว้วางใจที่รัฐสภา วันที่ 11 ธันวาคม 2569">
  </a>
  <figcaption>ภาพปกถ่ายทอดสดการอภิปรายและลงมติ · 11 ธ.ค. 2569 · <a href="https://www.tpchannel.org/program/7348" target="_blank" rel="noopener noreferrer">ที่มา: TPchannel</a></figcaption>
</figure>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 3.2 การกระจุกตัวของอำนาจ อิทธิพลระบบราชการ และกลุ่มผลประโยชน์

* **กรอบทฤษฎี:** แนวคิดอามาตยาธิปไตย (Bureaucratic Polity) และ ระบบอุปถัมภ์ (Clientelism)
* **รากฐานอำนาจแบบรวมศูนย์:** กลไกบริหารราชการส่วนกลาง เครือข่ายบ้านใหญ่ และกลุ่มทุน มีฐานอำนาจฝังรากลึกทั้งทรัพยากรและอิทธิพลต่อการแต่งตั้งหรือตัดสินใจเชิงนโยบาย
* **ความเสี่ยงต่อผลประโยชน์ทับซ้อน:** เมื่อสถาบันจากการเลือกตั้งต้องพึ่งพาเครือข่ายเหล่านี้เพื่อความมั่นคงทางการเมือง การตัดสินใจจึงเสี่ยงต่อการแทรกแซง ข้อกังขาเรื่องความโปร่งใส การจัดสรรตำแหน่ง และข้อกล่าวหาทุจริตในสภา

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 3.3 ความอ่อนแอของระบบพรรคการเมืองและการเจรจาต่อรอง

<div class="case-study-grid">
<div>

* **ลักษณะ "พรรคเฉพาะกิจ":** พรรคการเมืองจำนวนมากเป็นการรวมกลุ่มของนักการเมืองและบ้านใหญ่เพื่อแสวงหาอำนาจรัฐและตำแหน่งบริหาร มากกว่าการเป็นสถาบันที่มีอุดมการณ์และนโยบายต่อเนื่อง
* **การเมืองแบบต่อรองโควตา:**
  * การตั้งรัฐบาลและรักษาเสถียรภาพอาศัยการต่อรองตำแหน่งและผลประโยชน์เป็นหลัก
  * การย้ายขั้วหรือปรับเปลี่ยนพันธมิตรทางการเมืองทั้งฟากรัฐบาลและฝ่ายค้านในช่วงปี 2569 ทำให้การเมืองส่วนกลางลื่นไหลสูงแต่ขาดความมั่นคงเชิงหลักการ นโยบายสาธารณะจึงต้องประนีประนอมกับกลุ่มผลประโยชน์เสมอ

</div>
<figure class="coalition-visual">
  <img src="/images/coalition-negotiation.svg" alt="ภาพประกอบแนวคิด ผู้แทนจากหลายพรรคหารือและเจรจาข้อตกลงร่วมกัน">
  <figcaption>ภาพประกอบเชิงแนวคิด ไม่ใช่ภาพเหตุการณ์จริง</figcaption>
</figure>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 3.4 วัฒนธรรมทางการเมืองและความขัดแย้งเชิงอุดมการณ์

<div class="columns">
<div>

* **กรอบทฤษฎี:** วัฒนธรรมทางการเมือง (Political Culture)
* **ค่านิยมที่ปะทะกัน:** วัฒนธรรมไพร่ฟ้าและความคาดหวังต่อผู้อุปถัมภ์ ปะทะกับความตื่นตัวทางสิทธิเสรีภาพและข้อเรียกร้องความโปร่งใส
* **การเมืองแบบ "แพ้คัดออก" (Zero-Sum Game):** สถาบันส่วนกลางถูกดึงเป็นสมรภูมิความขัดแย้ง แทนที่จะเป็นพื้นที่กลางแก้ปัญหาสังคม

</div>
<div class="diagram-wrap">

<svg width="100%" height="225" viewBox="0 0 340 225">
  <text x="170" y="18" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">วงจรความเปราะบางของสถาบันการเมือง</text>
  
  <rect x="95" y="30" width="150" height="36" rx="18" fill="#1d4ed8"/>
  <text x="170" y="52" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">1. กติกาเอื้อรัฐบาลผสม</text>

  <path d="M 245 48 Q 300 48 300 95" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
  
  <rect x="200" y="95" width="135" height="36" rx="18" fill="#2563eb"/>
  <text x="267" y="117" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">2. ต่อรองโควตา/บ้านใหญ่</text>

  <path d="M 267 131 Q 267 180 235 180" fill="none" stroke="#64748b" stroke-width="2"/>

  <rect x="95" y="165" width="150" height="36" rx="18" fill="#dc2626"/>
  <text x="170" y="187" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">3. นโยบายชะงัก/ทุจริต</text>

  <path d="M 95 183 Q 40 183 40 131" fill="none" stroke="#64748b" stroke-width="2"/>

  <rect x="5" y="95" width="135" height="36" rx="18" fill="#d97706"/>
  <text x="72" y="117" fill="#ffffff" font-size="11" font-weight="bold" text-anchor="middle">4. วิกฤตศรัทธาประชาชน</text>

  <path d="M 72 95 Q 72 48 95 48" fill="none" stroke="#64748b" stroke-width="2"/>
</svg>

</div>
</div>

---

<!-- _class: chapter-cover -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="chapter-image" src="/images/part3-cover.jpg" alt="ส่วนที่ 3 ผลกระทบของปัญหา">

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 4.1 ผลกระทบต่อวิถีชีวิตและคุณภาพชีวิตของประชาชน

* **นโยบายปากท้องล่าช้าและขาดความต่อเนื่อง:** รัฐบาลและสภาใช้เวลาและทรัพยากรไปกับการรักษาเสถียรภาพ ต่อรองโควตา และรับมือศึกอภิปรายไม่ไว้วางใจ ทำให้การแก้ปัญหาค่าครองชีพ หนี้ครัวเรือน ราคาสินค้าเกษตร สาธารณสุข และสวัสดิการหยุดชะงัก
* **ปัญหาการรวมศูนย์อำนาจ:** การตัดสินใจจากส่วนกลางทำให้การแก้ปัญหาเฉพาะพื้นที่ในต่างจังหวัดไม่ทันท่วงที ประชาชนผู้เสียภาษีรู้สึกว่าความเดือดร้อนของตนกลายเป็นรองจากเกมอำนาจทางการเมือง

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 4.2 ผลกระทบต่อประสิทธิภาพและความน่าเชื่อถือของกลไกรัฐ

ความไม่แน่นอนเชิงนโยบาย (Policy Uncertainty) ก่อให้เกิดผลกระทบ 3 ด้าน:

<div class="columns-3" style="margin-top: 15px;">
<div class="box box-alert">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>
    </svg>
    <h3>ชะลอการลงทุน</h3>
  </div>
  <p style="font-size: 0.84em; margin: 0;">ภาคธุรกิจและนักลงทุนชะลอการลงทุนระยะยาว เมื่อเห็นสัญญาณความเปราะบางของรัฐบาลและข้อกล่าวหาความโปร่งใส</p>
</div>

<div class="box box-alert">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
    <h3>ราชการตั้งรับ</h3>
  </div>
  <p style="font-size: 0.84em; margin: 0;">ข้าราชการและผู้บริหารหน่วยงานตกอยู่ในภาวะชะลอการตัดสินใจ ทำงานแบบตั้งรับเพื่อรอดูความชัดเจนทางการเมือง</p>
</div>

<div class="box box-alert">
  <div class="icon-header">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
    <h3>กฎหมายอ่อนแอ</h3>
  </div>
  <p style="font-size: 0.84em; margin: 0;">การปราบปรามทุจริต เครือข่ายทุนเทา และอาชญากรรมทางเศรษฐกิจขาดความเด็ดขาด บั่นทอนความน่าเชื่อถือของรัฐ</p>
</div>
</div>

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 4.3 ผลกระทบต่อการพัฒนาประชาธิปไตยและเสถียรภาพระยะยาว

* **วิกฤตศรัทธาทางการเมือง (Crisis of Legitimacy):** ประชาชนเห็นซ้ำๆ ว่าการเลือกตั้งและการตั้งรัฐบาลยังวนเวียนอยู่กับเครือข่ายอุปถัมภ์และการต่อรองผลประโยชน์
* **ความเสี่ยงต่อระบอบประชาธิปไตย:**
  * เกิดความรู้สึกสิ้นหวัง เบื่อหน่าย และการแบ่งขั้วทางความคิดอย่างรุนแรง
  * เปิดช่องให้เกิดกระแสเรียกร้อง "ทางลัดนอกระบบประชาธิปไตย" ซ้ำเติมวงจรความเปราะบาง ทำให้ประชาธิปไตยไม่สามารถลงหลักปักฐานได้อย่างยั่งยืน

---

<!-- _class: chapter-cover -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="chapter-image" src="/images/part4-cover.jpg" alt="ส่วนที่ 4 แนวทางแก้ไขปัญหา">

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 5.1 การปฏิรูปกติกาและโครงสร้างความสัมพันธ์ระหว่างสถาบัน

* **จัดวางกรอบอำนาจให้สมดุล:** ปรับปรุงรัฐธรรมนูญและกฎหมายประกอบให้แบ่งขอบเขตอำนาจหน้าที่ระหว่างฝ่ายนิติบัญญัติ บริหาร ตุลาการ และองค์กรตรวจสอบอย่างชัดเจนและโปร่งใส
* **ป้องกันการใช้สถาบันเป็นเครื่องมือทางการเมือง:** ลดเงื่อนไขที่ทำให้สถาบันที่ไม่ได้มาจากการเลือกตั้งมีอำนาจเหนือเจตจำนงของประชาชนโดยปราศจากความรับผิดรับชอบที่ตรวจสอบได้ (Accountability)
* **สร้างความมั่นคงของกติกา:** กติกาที่ชัดเจนและเป็นธรรมจะช่วยลดความผันผวนของระบบการเมืองและสร้างความเชื่อมั่นให้ทุกภาคส่วน

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 5.2 การเสริมสร้างความเข้มแข็งให้รัฐสภา ครม. และพรรคการเมือง

ยกระดับทั้ง "โครงสร้างสถาบัน" และ "ตัวแสดงทางการเมือง" ควบคู่กัน:

* **พัฒนาพรรคการเมืองสู่ความเป็นสถาบัน:** ขยายฐานสมาชิก มีระบบคัดสรรผู้สมัครที่เป็นธรรมและเปิดเผย ลดการพึ่งพาเครือข่ายอุปถัมภ์ กลุ่มทุน และบ้านใหญ่
* **ยกระดับกลไกการตรวจสอบของรัฐสภา:** เสริมศักยภาพกรรมาธิการและการตรวจสอบฝ่ายบริหารให้ยึดฐานข้อมูล ข้อเท็จจริง และประโยชน์สาธารณะ มากกว่าการต่อรองผลประโยชน์
* **ยึดหลักธรรมาภิบาลในคณะรัฐมนตรี:** บริหารงานด้วยความซื่อสัตย์สุจริต โปร่งใส และรักษาความต่อเนื่องเชิงนโยบายเพื่อประโยชน์ของประชาชน

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 5.3 การสร้างสมดุลการตรวจสอบและเปิดพื้นที่การมีส่วนร่วม

* **กลไกตรวจสอบที่เป็นอิสระและยึดหลักนิติธรรม:** การตรวจสอบการใช้อำนาจรัฐจะมีความชอบธรรมสูงเมื่อองค์กรตรวจสอบมีความเป็นอิสระ โปร่งใส และไม่เลือกปฏิบัติ
* **การเปิดเผยข้อมูลภาครัฐ (Open Government):** เปิดช่องทางให้ประชาชนและภาคประชาสังคมเข้าถึงข้อมูลข่าวสาร ตรวจสอบนโยบาย และรับฟังความคิดเห็นก่อนตรากฎหมายหรือดำเนินโครงการสำคัญ เพื่อลดช่องว่างและป้องกันการทุจริตเชิงนโยบาย

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 5.4 การส่งเสริมวัฒนธรรมประชาธิปไตยและหลักนิติธรรม

* **สร้างพลเมืองที่ตื่นรู้:** ส่งเสริมการเรียนรู้ทางการเมืองและวัฒนธรรมประชาธิปไตยระยะยาวในระบบการศึกษา สื่อสาธารณะ และวิถีชีวิต เพื่อให้ประชาชนตระหนักในสิทธิ หน้าที่ และอำนาจอธิปไตยของตน
* **จิตสำนึกสาธารณะของผู้ใช้อำนาจ:** ผู้ดำรงตำแหน่งทางการเมืองและเจ้าหน้าที่รัฐต้องยึดมั่นในหลักนิติธรรม มองการเมืองเป็นการแข่งขันทางนโยบายภายใต้กติกาเพื่อส่วนรวม มากกว่าการยึดครองอำนาจ

---

<!-- _class: chapter-cover -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<img class="chapter-image" src="/images/summary-cover.webp" alt="บทสรุป: อนาคตของสถาบันการเมืองส่วนกลางในการเมืองไทยร่วมสมัย">

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 6.1 สรุปประเด็นสำคัญจากการวิเคราะห์

* **ความเปราะบางเชิงโครงสร้าง:** เกิดจากความสัมพันธ์ที่ซับซ้อนของ 4 ปัจจัยหลัก ได้แก่ การออกแบบกติกาและสถาบัน อิทธิพลระบบราชการและเครือข่ายผลประโยชน์ ความอ่อนแอของพรรคการเมือง และวัฒนธรรมทางการเมืองที่ขัดแย้งสูง
* **ผลกระทบลูกโซ่:** ส่งผลต่อเนื่องตั้งแต่เศรษฐกิจปากท้องและคุณภาพชีวิตของประชาชน ไปจนถึงประสิทธิภาพของกลไกรัฐและความน่าเชื่อถือของระบอบประชาธิปไตยโดยรวม

---

<a href="#3" class="nav-toc">☰ สารบัญ</a>

## 6.2 ข้อเสนอแนะเชิงยุทธศาสตร์เพื่อประชาธิปไตยที่ยั่งยืน

<div class="columns">
<div class="box box-success">
  <div class="icon-header">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>
    </svg>
    <h3>1. ปฏิรูปกติกาและสถาบันส่วนกลาง</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">ปรับโครงสร้างอำนาจให้ชัดเจน โปร่งใส สมดุล และยึดโยงกับประชาชน</p>
</div>

<div class="box box-success">
  <div class="icon-header">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
    </svg>
    <h3>2. เสริมความเข้มแข็งพรรคและสภา</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">ยกระดับพรรคการเมืองให้มีอุดมการณ์ คู่กับกลไกตรวจสอบที่เป็นอิสระและเป็นธรรม</p>
</div>

<div class="box box-success">
  <div class="icon-header">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
    <h3>3. กระจายอำนาจและการมีส่วนร่วม</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">เปิดพื้นที่ให้ประชาชนและภาคประชาสังคมร่วมกำหนดนโยบายและตรวจสอบรัฐ</p>
</div>

<div class="box box-success">
  <div class="icon-header">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <h3>4. ปลูกฝังวัฒนธรรมประชาธิปไตย</h3>
  </div>
  <p style="font-size: 0.85em; margin: 0;">ส่งเสริมการเคารพกติกา ยอมรับความเห็นต่าง และยึดหลักนิติธรรมอย่างต่อเนื่อง</p>
</div>
</div>

---

<!-- _class: lead -->

<a href="#3" class="nav-toc">☰ สารบัญ</a>

<svg class="bg-decor" width="350" height="350" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.2">
  <circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>
</svg>

# ขอบคุณครับ
**"เมื่อสถาบันการเมืองส่วนกลางโปร่งใส มีเสถียรภาพ และตรวจสอบได้จริง ประชาธิปไตยไทยจึงจะมั่นคงและตอบสนองต่อชีวิตประชาชนได้อย่างแท้จริง"**

<a href="#1" class="btn-start">↺ กลับไปหน้าแรก</a>
