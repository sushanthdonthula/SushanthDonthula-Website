/* ==========================================================================
   Sushanth Donthula — Personal Engineering Portfolio Controller
   Pure static vanilla JS (GitHub Pages compatible, zero build dependencies)
   ========================================================================== */

const SCHEMATICS = {
  truss: `
    <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="T6 structural truss force diagram">
      <line x1="24" y1="168" x2="396" y2="168" stroke="#252E36" stroke-width="1" stroke-dasharray="4 4"/>
      <polygon points="50,156 135,52 210,156" stroke="#C4CDD5" stroke-width="2" fill="none"/>
      <polygon points="210,156 285,52 370,156" stroke="#C4CDD5" stroke-width="2" fill="none"/>
      <line x1="135" y1="52" x2="285" y2="52" stroke="#D97742" stroke-width="2.5"/>
      <line x1="50" y1="156" x2="370" y2="156" stroke="#C4CDD5" stroke-width="2"/>
      <line x1="135" y1="52" x2="210" y2="156" stroke="#8B98A5" stroke-width="1.8"/>
      <line x1="285" y1="52" x2="210" y2="156" stroke="#8B98A5" stroke-width="1.8"/>
      <line x1="210" y1="52" x2="210" y2="156" stroke="#D97742" stroke-width="1.6" stroke-dasharray="3 3"/>
      <line x1="210" y1="14" x2="210" y2="46" stroke="#D97742" stroke-width="2.5"/>
      <polygon points="210,50 204,40 216,40" fill="#D97742"/>
      <text x="224" y="28" fill="#D97742" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">F = 26 lb</text>
      <text x="36" y="186" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="10">R_A (Pin)</text>
      <text x="326" y="186" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="10">R_B (Roller)</text>
      <circle cx="50" cy="156" r="4" fill="#0E1113" stroke="#D97742" stroke-width="2"/>
      <circle cx="135" cy="52" r="4" fill="#0E1113" stroke="#D97742" stroke-width="2"/>
      <circle cx="285" cy="52" r="4" fill="#0E1113" stroke="#D97742" stroke-width="2"/>
      <circle cx="210" cy="156" r="4" fill="#0E1113" stroke="#C4CDD5" stroke-width="2"/>
      <circle cx="370" cy="156" r="4" fill="#0E1113" stroke="#D97742" stroke-width="2"/>
    </svg>
  `,
  compound: `
    <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-mechanism compound machine kinematic schematic">
      <line x1="28" y1="168" x2="392" y2="168" stroke="#252E36" stroke-width="1"/>
      <circle cx="96" cy="96" r="38" stroke="#C4CDD5" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="96" cy="96" r="14" stroke="#D97742" stroke-width="2"/>
      <rect x="148" y="88" width="76" height="16" rx="3" stroke="#D97742" stroke-width="2"/>
      <line x1="162" y1="88" x2="170" y2="104" stroke="#D97742" stroke-width="1.5"/>
      <line x1="178" y1="88" x2="186" y2="104" stroke="#D97742" stroke-width="1.5"/>
      <line x1="194" y1="88" x2="202" y2="104" stroke="#D97742" stroke-width="1.5"/>
      <line x1="210" y1="88" x2="218" y2="104" stroke="#D97742" stroke-width="1.5"/>
      <line x1="234" y1="138" x2="318" y2="86" stroke="#C4CDD5" stroke-width="2.5"/>
      <polygon points="274,114 264,142 284,142" stroke="#8B98A5" stroke-width="1.8" fill="none"/>
      <line x1="318" y1="86" x2="352" y2="86" stroke="#8B98A5" stroke-width="1.5" stroke-dasharray="3 3"/>
      <rect x="334" y="110" width="44" height="36" rx="4" stroke="#D97742" stroke-width="2"/>
      <line x1="356" y1="86" x2="356" y2="110" stroke="#C4CDD5" stroke-width="2"/>
      <text x="340" y="132" fill="#F1F4F7" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">1000g</text>
      <text x="58" y="156" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="10">Wheel &amp; Axle</text>
      <text x="152" y="76" fill="#D97742" font-family="JetBrains Mono, monospace" font-size="10">Worm Gear</text>
      <text x="252" y="160" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="10">Lever + Ramp</text>
      <text x="330" y="72" fill="#C4CDD5" font-family="JetBrains Mono, monospace" font-size="10">Δh: 3-5 in</text>
    </svg>
  `,
  erd: `
    <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Java entity relationship data model schematic">
      <rect x="26" y="42" width="106" height="74" rx="6" stroke="#D97742" stroke-width="1.8" fill="#151A1E"/>
      <line x1="26" y1="64" x2="132" y2="64" stroke="#252E36" stroke-width="1"/>
      <text x="38" y="57" fill="#D97742" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">Advisor</text>
      <text x="38" y="81" fill="#C4CDD5" font-family="JetBrains Mono, monospace" font-size="9">id: Long</text>
      <text x="38" y="96" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9">name, email</text>

      <rect x="160" y="42" width="106" height="74" rx="6" stroke="#C4CDD5" stroke-width="1.6" fill="#151A1E"/>
      <line x1="160" y1="64" x2="266" y2="64" stroke="#252E36" stroke-width="1"/>
      <text x="172" y="57" fill="#F1F4F7" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">Client</text>
      <text x="172" y="81" fill="#C4CDD5" font-family="JetBrains Mono, monospace" font-size="9">clientId: Long</text>
      <text x="172" y="96" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9">advisor_id FK</text>

      <rect x="294" y="42" width="106" height="74" rx="6" stroke="#C4CDD5" stroke-width="1.6" fill="#151A1E"/>
      <line x1="294" y1="64" x2="400" y2="64" stroke="#252E36" stroke-width="1"/>
      <text x="306" y="57" fill="#F1F4F7" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">Portfolio</text>
      <text x="306" y="81" fill="#C4CDD5" font-family="JetBrains Mono, monospace" font-size="9">portfolioId</text>
      <text x="306" y="96" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9">securities[]</text>

      <line x1="132" y1="79" x2="160" y2="79" stroke="#D97742" stroke-width="1.8"/>
      <line x1="266" y1="79" x2="294" y2="79" stroke="#D97742" stroke-width="1.8"/>
      <text x="140" y="72" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9">1:N</text>
      <text x="274" y="72" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9">1:1</text>

      <rect x="160" y="138" width="240" height="36" rx="6" stroke="#34414C" stroke-width="1.4" fill="#111518"/>
      <text x="176" y="160" fill="#8B98A5" font-family="JetBrains Mono, monospace" font-size="9.5">JPA Entities · Miro ERD · IntelliJ IDEA</text>
    </svg>
  `,
};

const PROJECTS = [
  {
    id: 'ecoroute-nyas',
    title: 'Retrofit: EcoRoute — Solar Freight Ethylene Filtration',
    category: 'hardware',
    categoryLabel: 'Hardware & Embedded',
    timeframe: 'Sep – Nov 2026',
    organization: 'New York Academy of Sciences · The Junior Academy',
    role: 'Team Leader & Lead Programmer',
    spanClass: 'span-7',
    image: './src/assets/images/ecoroute_solar_freight_1797049460678.jpg',
    imageAlt: 'Refrigerated freight trailer fitted with rooftop solar array and auxiliary filtration module',
    summary:
      'Independent solar-and-battery retrofit powering a photocatalytic ethylene-treatment unit inside refrigerated freight trailers without drawing power from or altering the transport refrigeration unit (TRU).',
    cardMetrics: [
      { value: '52.5 W', label: 'Design Ceiling' },
      { value: '700 Wp / 200 Ah', label: 'Solar + LiFePO4' },
      { value: '39°F / 42°F', label: 'Cargo Modes A & B' },
    ],
    specs: [
      { label: 'Continuous Load Ceiling', value: '52.5 W (1,260 Wh/day)' },
      { label: 'Array Energy Target', value: '1,482 Wh/day (η = 0.85)' },
      { label: 'Solar Array Sizing', value: '7 × 100 W (700 Wp)' },
      { label: 'Battery Storage', value: '200 Ah LiFePO4 (~2,560 Wh)' },
      { label: 'UV-A Photocatalytic Load', value: '40 W LED + 4 W driver' },
      { label: 'Controller & Telemetry', value: 'Arduino / ESP32 + QGIS' },
    ],
    overview:
      'EcoRoute addresses ethylene-accelerated produce spoilage in cold-chain freight while respecting strict electrical isolation from the existing transport refrigeration unit (TRU). As Team Leader and Lead Programmer, I led systems sizing, Tinkercad demand-aware Arduino/ESP32 control logic, and corridor energy/equity mapping across U.S. freight routes including the Hunts Point Produce Market.',
    highlights: [
      'Completed a full 24-hour winter load audit: 40 W UV-A LEDs (1 mW/cm² across a 1.3 m² catalyst surface), 4 W driver loss, two 3 W circulation fans, and 2.5 W conservative ESP32/sensor margin.',
      'Applied a conservative 0.85 combined conversion factor (below the ~90% nominal MPPT × LiFePO4 product) to size seven 100 W panels and a 200 Ah battery across 3 peak sun hours.',
      'Implemented two advisory Cargo-Adaptive Modes: Mode A (39°F setpoint margin below FDA 41°F TCS cold-holding limit) and Mode B (42°F proposal for whole uncut produce) with an ESP32 cab alert.',
      'Mapped NREL solar irradiance alongside CDC Social Vulnerability Index layers in QGIS to prioritize high-impact freight corridors.',
    ],
    reflection:
      'Leading a six-person international student team taught me that dependable energy budgets and conservative safety margins matter more than theoretical peak specs when designing auxiliary freight hardware.',
    links: [
      {
        label: 'Open NYAS EcoRoute Site',
        href: 'https://sites.google.com/view/retrofit-ecoroute-nyas-7419',
        external: true,
      },
      {
        label: 'View Power Calculations',
        href: 'https://sites.google.com/view/retrofit-ecoroute-nyas-7419/milestone-3/power-calculations',
        external: true,
      },
    ],
  },
  {
    id: 'mosfet-thermal-monitor',
    title: 'Self-Calibrating MOSFET Thermal Health Monitor',
    category: 'research',
    categoryLabel: 'Semiconductors & Research',
    timeframe: 'Sep 2026 – Present',
    organization: 'Frisco ISD ISM · Semiconductor Design',
    role: 'Independent Researcher',
    spanClass: 'span-5',
    image: './src/assets/images/mosfet_thermal_bench_1797049462418.jpg',
    imageAlt: 'TO-220 power MOSFET mounted on black anodized heatsink with sense wires and ESP32 test bench',
    summary:
      'Low-cost embedded thermal health monitoring architecture using body-diode forward voltage (TSEP), recursive Cauer thermal network updates, and ML early-warning classification.',
    cardMetrics: [
      { value: '±1–2 K', label: 'Si TSEP Target' },
      { value: '4-Stage', label: 'Cauer + RLS Model' },
      { value: '10 Papers', label: 'Critiqued in ISM' },
    ],
    specs: [
      { label: 'Target Device', value: 'Si Power MOSFET (IRF520)' },
      { label: 'Sensing Parameter', value: 'Body-Diode V_F (TSEP)' },
      { label: 'Embedded Platform', value: 'ESP32 + External ADC' },
      { label: 'Thermal Twin Model', value: '4-Stage Cauer + RLS' },
      { label: 'Expert Advisor', value: 'Dr. Bilal Akin (IEEE Fellow)' },
      { label: 'Failure Horizon', value: 'Healthy / 10% / 20% EOL' },
    ],
    overview:
      'Conventional temperature alarms only trigger after severe thermal runaway has begun. Grounded in 10 peer-reviewed ISM research assessments and an informational interview with IEEE Fellow Dr. Bilal Akin (UT Dallas), this project develops an affordable, self-calibrating thermal health monitor that separates internal die-attach/solder degradation from normal load or ambient airflow changes.',
    highlights: [
      'Synthesized switching-transient settling constraints (Górecki & Posobkiewicz), two-current body-diode ideality fitting (Zhu et al.), and self-calibrating aging drift logic (Cui et al.).',
      'Adapted a 4-stage physical Cauer thermal network (die, die-attach, package, cooling) with Recursive Least Squares (RLS) updates and Sagong’s power-normalized transient thermal impedance Z_th,elec.',
      'Incorporated Dr. Bilal Akin’s guidance to pair hardware body-diode delay-sweep bench tests with data-driven ML classification on 3-phase motor drive heatsink temperature and current waveforms.',
    ],
    reflection:
      'Comparing datasheet ideals at 25 °C against real lab limitations showed me why measurement timing (ADC settling window), parasitic gate resistance, and self-calibration are critical in real power electronics.',
    links: [
      {
        label: 'Explore All 10 ISM Research Assessments',
        href: '#ism-archive',
        external: false,
        ismTab: 'research',
      },
      {
        label: 'Read Dr. Bilal Akin Interview',
        href: '#ism-archive',
        external: false,
        ismTab: 'interviews',
      },
    ],
  },
  {
    id: 'arduino-line-robot',
    title: 'Arduino Line-Following Autonomous Robot',
    category: 'hardware',
    categoryLabel: 'Hardware & Embedded',
    timeframe: 'December 2025',
    organization: 'Personal Engineering Build',
    role: 'Hardware & Firmware Builder',
    spanClass: 'span-4',
    image: './src/assets/images/arduino_line_robot_1797049463555.jpg',
    imageAlt: 'Student-built Arduino autonomous line-following robot on dark test track with white line',
    summary:
      'Autonomous mobile robot built from the ground up with Arduino C++, object-oriented control structures, 2D sensor state arrays, and custom wiring.',
    cardMetrics: [
      { value: '100+ hrs', label: 'PBL Build Time' },
      { value: 'Arduino C++', label: 'OOP + 2D Arrays' },
    ],
    specs: [
      { label: 'Microcontroller', value: 'Arduino Platform' },
      { label: 'Control Firmware', value: 'OOP + 2D State Arrays' },
      { label: 'Sensing', value: 'Optical IR Line Array' },
      { label: 'Logged Effort', value: '100+ PBL Hours' },
    ],
    overview:
      'Designed, wired, coded, and iteratively tested an autonomous line-following vehicle to bridge foundational software concepts with physical mechatronics and real-time sensor feedback.',
    highlights: [
      'Translated schematic wiring diagrams into reliable power distribution, motor-driver control, and infrared sensor inputs.',
      'Structured firmware using object-oriented abstractions and 2D arrays to map multi-sensor readings into responsive steering corrections.',
      'Iterated on chassis geometry and weight placement to improve tracking stability across tight curves.',
    ],
    reflection:
      'Next iteration target: increasing cruising velocity through closed-loop PID tuning and testing across a larger, higher-curvature track.',
    links: [
      {
        label: 'View on Engineering Portfolio',
        href: 'https://sites.google.com/k12.friscoisd.org/sushanth-donthula-portfolio/personal-projects/personal-project-line-following-robot',
        external: true,
      },
    ],
  },
  {
    id: 'cad-mechanical-suite',
    title: 'Fusion 360 CAD & Mechanical Prototyping Suite',
    category: 'cad',
    categoryLabel: 'CAD & Mechanical',
    timeframe: '2024 – 2025',
    organization: 'PLTW Introduction to Engineering Design',
    role: 'CAD Designer & Fabricator',
    spanClass: 'span-4',
    image: './src/assets/images/cad_mechanical_suite_1797049465141.jpg',
    imageAlt: 'Studio view of basswood truss, brass gear mechanism, hardwood puzzle cube, and stainless vernier calipers',
    summary:
      'Five hands-on mechanical builds spanning Autodesk Fusion 360 assemblies, laser-cut vehicles, cam-driven automata, hardwood puzzle geometry, and teardown analysis.',
    cardMetrics: [
      { value: '5 Builds', label: 'IED Portfolio' },
      { value: 'Fusion 360', label: 'CAD + Laser Cut' },
    ],
    specs: [
      { label: 'CAD Environment', value: 'Autodesk Fusion 360 / Inventor' },
      { label: 'Fabrication', value: 'Laser-Cut Chassis + 3/4" Hardwood' },
      { label: 'Kinematics', value: 'Revolve Axles & Movable Joints' },
      { label: 'Documentation', value: 'Isometric & Orthographic Drawings' },
    ],
    overview:
      'A sequence of structured design-build-test projects completed in PLTW Introduction to Engineering Design at Lebanon Trail High School, progressing from isometric hand sketching to multi-part parametric CAD assemblies and physical fabrication.',
    highlights: [
      'Laser-Cut Model Car: Modeled a full vehicle assembly in Fusion 360, laser-cut the structural chassis, and analyzed how weight distribution affects track stability and speed.',
      'Automata Box & IsoShape: Engineered rotating-axle mechanical toys using revolve features, movable joints, and assembly constraints to produce coordinated motion between multiple figures.',
      'Hardwood Puzzle Cube & Reverse Engineering: Designed and built an interlocking 3/4-inch hardwood 3D puzzle cube alongside disciplined reverse-engineering teardown documentation.',
    ],
    reflection:
      'These builds sharpened my precision with parametric dimensioning, physical tolerances, wire accommodation, and clean orthographic engineering drawings.',
    links: [
      {
        label: 'Open PLTW IED Portfolio',
        href: 'https://sites.google.com/k12.friscoisd.org/sushanth-donthula-portfolio/introduction-to-engineering-design',
        external: true,
      },
    ],
  },
  {
    id: 't6-structural-truss',
    title: 'T6 Structural Truss Statics & Load Test',
    category: 'cad',
    categoryLabel: 'CAD & Mechanical',
    timeframe: 'December 2026',
    organization: 'Lebanon Trail HS · Engineering Statics',
    role: 'Structural Designer & Analyst',
    spanClass: 'span-4',
    schematicKey: 'truss',
    summary:
      'Lightweight 5.45 g T6 structural truss verified through manual reaction and method-of-joints member force calculations before destructive load testing to 26 lb.',
    cardMetrics: [
      { value: '26 lb', label: 'Failure Load' },
      { value: '5.45 g', label: 'Truss Mass' },
    ],
    specs: [
      { label: 'Structure Mass', value: '5.45 g' },
      { label: 'Sustained Peak Load', value: '26 lb (~11,793 g)' },
      { label: 'Strength-to-Weight', value: '~2,164× Own Mass' },
      { label: 'Verification Method', value: 'Manual Statics + Destructive Test' },
    ],
    overview:
      'Designed and fabricated a minimalist T6 structural truss, pairing full manual static equilibrium calculations (support reactions and internal tension/compression member forces) with physical load testing.',
    highlights: [
      'Computed manual support reaction forces and member-by-member internal loads to locate peak compression members prior to testing.',
      'Achieved 26 lb of sustained vertical load at a total structural mass of just 5.45 g before collapse.',
      'Documented failure mode behavior alongside academic AP Physics C mechanics analysis.',
    ],
    reflection:
      'Comparing predicted buckling members from hand statics against the physical fracture point reinforced how joint alignment and adhesive fillets dominate real-world structural efficiency.',
    links: [
      {
        label: 'Read Blog #7 Field Notes',
        href: '#ism-archive',
        external: false,
        ismTab: 'blogs',
      },
    ],
  },
  {
    id: 'compound-machine',
    title: 'Five-Mechanism Compound Machine',
    category: 'cad',
    categoryLabel: 'CAD & Mechanical',
    timeframe: '2025 – 2026',
    organization: 'PLTW Principles of Engineering',
    role: 'Mechanical Systems Teammate',
    spanClass: 'span-6',
    schematicKey: 'compound',
    summary:
      'Team-engineered compound machine integrating five simple machines to elevate a 1,000 g payload 3–5 inches vertically from a single human effort input.',
    cardMetrics: [
      { value: '1,000 g', label: 'Vertical Payload' },
      { value: '5 Mechanisms', label: 'Single Input Drive' },
    ],
    specs: [
      { label: 'Target Payload', value: '1,000 g Mass' },
      { label: 'Vertical Lift Distance', value: '3 – 5 inches' },
      { label: 'Effort Input Constraint', value: 'Single Human Input' },
      { label: 'Required Subsystems', value: 'Lever · Wheel/Axle · Ramp · Worm Gear · Pulley' },
    ],
    overview:
      'Built collaboratively in PLTW Principles of Engineering under strict mechanical criteria: lift a 1,000 g mass 3 to 5 inches vertically using only one human input while chaining at least five distinct simple machines.',
    highlights: [
      'Combined a lever, wheel and axle, inclined plane, worm-gear screw stage, and secondary drive element into a unified mechanical train.',
      'Calculated ideal vs. actual mechanical advantage across coupled stages to keep effort force manageable while minimizing backlash and friction losses.',
      'Paired hands-on mechanical prototyping with POE career research and a working-engineer informational interview.',
    ],
    reflection:
      'Integrating five mechanisms in series demonstrated how quickly friction compounds across stages—forcing cleaner shaft alignment and rigid frame bracing.',
    links: [
      {
        label: 'Open PLTW POE Portfolio',
        href: 'https://sites.google.com/k12.friscoisd.org/sushanth-donthula-portfolio/principles-of-engineering',
        external: true,
      },
    ],
  },
  {
    id: 'wells-fargo-forage',
    title: 'Wells Fargo Software Engineering Simulation',
    category: 'software',
    categoryLabel: 'Software & Systems',
    timeframe: 'March 2026',
    organization: 'Forage Industry Certification',
    role: 'Software Engineering Participant',
    spanClass: 'span-6',
    schematicKey: 'erd',
    summary:
      'Two-task software engineering architecture simulation translating financial advisory requirements into visual ERDs in Miro and typed Java entity models in IntelliJ IDEA.',
    cardMetrics: [
      { value: 'Java / JPA', label: 'Entity Architecture' },
      { value: 'Miro + IntelliJ', label: 'Design to Code' },
    ],
    specs: [
      { label: 'Scope', value: '2-Task Engineering Simulation' },
      { label: 'Visual Planning', value: 'Miro Entity-Relationship Diagrams' },
      { label: 'Implementation', value: 'Java Data Models (IntelliJ IDEA)' },
      { label: 'Date Completed', value: 'March 2026' },
    ],
    overview:
      'Completed Wells Fargo’s software engineering job simulation on Forage, moving systematically from domain modeling and visual system architecture to structured Java entity implementation.',
    highlights: [
      'Mapped advisor, client, portfolio, and security cardinality constraints visually in Miro before writing code.',
      'Implemented relational Java domain entities with constructors, getters/setters, and foreign-key relationships in IntelliJ IDEA.',
      'Practiced disciplined separation between data architecture planning and source-level implementation.',
    ],
    reflection:
      'Sketching clean entity relationships upfront eliminated refactoring churn once implementation started in IntelliJ—the same discipline I apply to hardware block diagrams.',
    links: [
      {
        label: 'View on On-Page Résumé',
        href: '#resume',
        external: false,
      },
    ],
  },
];

document.addEventListener('DOMContentLoaded', () => {
  renderProjectGrid();
  initCategoryFilters();
  initProjectModal();
  initIsmTabs();
  initMobileMenu();
  initCopyEmailButtons();
  initScrollSpy();
  initImageFallbacks();
});

/* --------------------------------------------------------------------------
   Render Asymmetric Bento Project Grid
   -------------------------------------------------------------------------- */
function renderProjectGrid() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const mediaHtml = project.image
      ? `<img src="${project.image}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" referrerpolicy="no-referrer" data-fallback-title="${escapeHtml(project.title)}">`
      : `<div class="project-schematic">${SCHEMATICS[project.schematicKey] || ''}</div>`;

    const metricsHtml = project.cardMetrics
      .map(
        (m) => `
          <div class="metric-pair">
            <span class="metric-val">${escapeHtml(m.value)}</span>
            <span class="metric-key">${escapeHtml(m.label)}</span>
          </div>
        `
      )
      .join('');

    return `
      <article class="project-tile ${project.spanClass}" data-project-id="${project.id}" data-category="${project.category}" tabindex="0" role="button" aria-label="Inspect specifications for ${escapeHtml(project.title)}">
        <div class="project-media">${mediaHtml}</div>
        <div class="project-body">
          <div class="meta-line">
            <span>${escapeHtml(project.categoryLabel)}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span class="tabular">${escapeHtml(project.timeframe)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <div class="project-metrics-inline">${metricsHtml}</div>
          <div class="project-footer">
            <span class="project-role-note">${escapeHtml(project.role)}</span>
            <span class="inspect-link" aria-hidden="true">View specs →</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   Category Filter Controller
   -------------------------------------------------------------------------- */
function initCategoryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const countEl = document.getElementById('project-count');
  const grid = document.getElementById('projects-grid');
  if (!filterBtns.length || !grid) return;

  const applyFilter = (category) => {
    const tiles = grid.querySelectorAll('.project-tile');
    let visible = 0;

    tiles.forEach((tile) => {
      const matches = category === 'all' || tile.dataset.category === category;
      tile.classList.toggle('is-hidden', !matches);
      if (matches) visible += 1;
    });

    filterBtns.forEach((btn) => {
      const isActive = btn.dataset.filter === category;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${PROJECTS.length} builds`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });

  applyFilter('all');
}

/* --------------------------------------------------------------------------
   Accessible Project Detail Modal
   -------------------------------------------------------------------------- */
let lastFocusedElement = null;

function initProjectModal() {
  const grid = document.getElementById('projects-grid');
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!grid || !backdrop || !closeBtn) return;

  const openModal = (projectId) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    document.getElementById('modal-meta').innerHTML = `
      <span>${escapeHtml(project.categoryLabel)}</span>
      <span class="meta-sep" aria-hidden="true">·</span>
      <span>${escapeHtml(project.organization)}</span>
      <span class="meta-sep" aria-hidden="true">·</span>
      <span class="tabular">${escapeHtml(project.timeframe)}</span>
    `;
    document.getElementById('modal-title').textContent = project.title;

    const mediaEl = document.getElementById('modal-media');
    if (project.image) {
      mediaEl.innerHTML = `<img src="${project.image}" alt="${escapeHtml(project.imageAlt)}" referrerpolicy="no-referrer" data-fallback-title="${escapeHtml(project.title)}">`;
      attachFallbackHandlers(mediaEl);
    } else {
      mediaEl.innerHTML = `<div class="project-schematic">${SCHEMATICS[project.schematicKey] || ''}</div>`;
    }

    document.getElementById('modal-specs').innerHTML = project.specs
      .map(
        (spec) => `
          <div class="modal-spec-cell">
            <div class="modal-spec-label">${escapeHtml(spec.label)}</div>
            <div class="modal-spec-value">${escapeHtml(spec.value)}</div>
          </div>
        `
      )
      .join('');

    document.getElementById('modal-overview').textContent = project.overview;
    document.getElementById('modal-highlights').innerHTML = project.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
    document.getElementById('modal-reflection').textContent = project.reflection;

    const actionsEl = document.getElementById('modal-actions');
    actionsEl.innerHTML = project.links
      .map((link, idx) => {
        const btnClass = idx === 0 ? 'btn btn-primary' : 'btn btn-secondary';
        if (link.external) {
          return `<a href="${link.href}" target="_blank" rel="noopener noreferrer" class="${btnClass}">${escapeHtml(link.label)} ↗</a>`;
        }
        return `<a href="${link.href}" class="${btnClass}" data-modal-jump="${link.ismTab || ''}">${escapeHtml(link.label)}</a>`;
      })
      .join('');

    actionsEl.querySelectorAll('[data-modal-jump]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const targetTab = anchor.getAttribute('data-modal-jump');
        closeModal();
        if (targetTab) {
          activateIsmTab(targetTab);
        }
      });
    });

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeModal = () => {
    if (!backdrop.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  grid.addEventListener('click', (event) => {
    const tile = event.target.closest('.project-tile');
    if (tile) openModal(tile.dataset.projectId);
  });

  grid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const tile = event.target.closest('.project-tile');
    if (tile) {
      event.preventDefault();
      openModal(tile.dataset.projectId);
    }
  });

  closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
}

/* --------------------------------------------------------------------------
   ISM Portfolio Archive Tabs
   -------------------------------------------------------------------------- */
function activateIsmTab(tabId) {
  const buttons = document.querySelectorAll('.ism-tab-btn');
  const panels = document.querySelectorAll('.ism-panel');

  buttons.forEach((btn) => {
    const isSelected = btn.dataset.ismTab === tabId;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-selected', String(isSelected));
  });

  panels.forEach((panel) => {
    const isActive = panel.id === `ism-panel-${tabId}`;
    panel.classList.toggle('is-active', isActive);
    panel.hidden = !isActive;
  });
}

function initIsmTabs() {
  const buttons = document.querySelectorAll('.ism-tab-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateIsmTab(btn.dataset.ismTab);
    });
  });

  document.querySelectorAll('[data-jump-ism-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTab = link.getAttribute('data-jump-ism-tab');
      if (targetTab) activateIsmTab(targetTab);
    });
  });
}

/* --------------------------------------------------------------------------
   Mobile Menu Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   Clipboard Copy Email Buttons
   -------------------------------------------------------------------------- */
function initCopyEmailButtons() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        const originalText = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove('is-copied');
        }, 1800);
      } catch {
        // Fallback if clipboard API is restricted
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        window.setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 1800);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Active Section Scroll Spy for Top Nav
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  const sections = ['about', 'projects', 'ism-archive', 'resume', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   Zero-Broken-Image Policy Fallback Handler
   -------------------------------------------------------------------------- */
function attachFallbackHandlers(root = document) {
  root.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      const fallbackTitle = img.dataset.fallbackTitle || img.alt || 'Engineering Visual';
      const wrapper = document.createElement('div');
      wrapper.className = 'img-fallback';
      wrapper.innerHTML = `<span>${escapeHtml(fallbackTitle)}</span>`;
      img.replaceWith(wrapper);
    });
  });
}

function initImageFallbacks() {
  attachFallbackHandlers(document);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
