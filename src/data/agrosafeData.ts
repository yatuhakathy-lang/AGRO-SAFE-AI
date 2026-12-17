export type TabId =
  | 'overview'
  | 'device-design'
  | 'hardware-architecture'
  | 'how-it-works'
  | 'ai-model'
  | 'grain-quality'
  | 'results'
  | 'uganda-implementation'
  | 'roadmap';

export interface NavTab {
  id: TabId;
  label: string;
  shortLabel: string;
}

export const NAV_TABS: NavTab[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'device-design', label: 'Device Design', shortLabel: 'Device Design' },
  { id: 'hardware-architecture', label: 'Hardware Architecture', shortLabel: 'Hardware' },
  { id: 'how-it-works', label: 'How It Works', shortLabel: 'How It Works' },
  { id: 'ai-model', label: 'AI Model', shortLabel: 'AI Model' },
  { id: 'grain-quality', label: 'Grain Quality Analysis', shortLabel: 'Grain Quality' },
  { id: 'results', label: 'Results', shortLabel: 'Results' },
  { id: 'uganda-implementation', label: 'Uganda Implementation', shortLabel: 'Uganda Pilot' },
  { id: 'roadmap', label: 'Development Roadmap', shortLabel: 'Roadmap' },
];

export const SAMPLE_IMAGES = {
  healthyWhite: '/src/assets/images/maize_healthy_whitelight_1797512574350.jpg',
  uvFluorescence: '/src/assets/images/maize_uv_fluorescence_1797512574647.jpg',
  physicalDefects: '/src/assets/images/maize_physical_defects_1797512576387.jpg',
  ugandaField: '/src/assets/images/uganda_maize_fieldwork_1797512576201.jpg',
};

export type DevicePartId =
  | 'enclosure'
  | 'drawer'
  | 'chamber'
  | 'uv-leds'
  | 'camera'
  | 'tray'
  | 'microcontroller'
  | 'compute'
  | 'display'
  | 'battery-comms';

export interface DevicePartSpec {
  id: DevicePartId;
  code: string;
  name: string;
  subsystem: 'Mechanical & Enclosure' | 'Optics & Illumination' | 'Embedded Electronics' | 'Power & Telemetry';
  summary: string;
  engineeringDetails: string;
  specs: { label: string; value: string }[];
  anchor3D: [number, number, number];
}

export const DEVICE_PARTS: DevicePartSpec[] = [
  {
    id: 'enclosure',
    code: 'ENG-01',
    name: 'Compact Rectangular Enclosure',
    subsystem: 'Mechanical & Enclosure',
    summary: 'Dust- and splash-resistant ruggedized housing engineered for rural Ugandan grain aggregation centers.',
    engineeringDetails:
      'Proposed injection-molded glass-filled ABS/PC shell with brushed anodized aluminum structural spine and rubberized corner bumpers. Dimensions targeted around 260 x 210 x 195 mm (< 3.2 kg) for single-hand field portability.',
    specs: [
      { label: 'Target Dimensions', value: '260 × 210 × 195 mm' },
      { label: 'Ingress Protection', value: 'Target IP54 (Dust/Splash)' },
      { label: 'Material', value: 'UV-stabilized ABS-PC + Al' },
    ],
    anchor3D: [1.25, 0.72, 0.85],
  },
  {
    id: 'drawer',
    code: 'ENG-02',
    name: 'Front-Loading Sample Drawer',
    subsystem: 'Mechanical & Enclosure',
    summary: 'Light-baffled sliding sample drawer with magnetic Hall interlock ensuring dark-chamber integrity.',
    engineeringDetails:
      'Precision-guided drawer rail with dual EPDM foam labyrinth light seals. A Hall-effect safety interlock prevents 365 nm UV LEDs from energizing unless the drawer is fully latched shut.',
    specs: [
      { label: 'Travel Stroke', value: '135 mm linear rail' },
      { label: 'Safety Interlock', value: 'Hall-effect magnetic latch' },
      { label: 'Light Seal', value: 'Dual-stage EPDM baffle' },
    ],
    anchor3D: [0, -0.35, 1.35],
  },
  {
    id: 'chamber',
    code: 'OPT-01',
    name: 'Enclosed UV Imaging Chamber',
    subsystem: 'Optics & Illumination',
    summary: 'Matte-black optical cavity eliminating ambient sunlight and stray reflections during fluorescence capture.',
    engineeringDetails:
      'Internal walls coated with low-autofluorescence matte black optical finish (< 2% diffuse reflectance) to prevent secondary scatter from washing out weak kernel fluorescence signals.',
    specs: [
      { label: 'Chamber Finish', value: 'Low-autofluorescence matte black' },
      { label: 'Working Distance', value: '145 mm fixed optical path' },
      { label: 'Ambient Leakage', value: 'Zero-lux sealed geometry' },
    ],
    anchor3D: [-0.95, 0.25, 0.4],
  },
  {
    id: 'uv-leds',
    code: 'OPT-02',
    name: '365 nm UV & White LED Ring',
    subsystem: 'Optics & Illumination',
    summary: 'Dual-mode illumination ring combining narrow-band 365 nm long-wave UV LEDs and high-CRI white LEDs.',
    engineeringDetails:
      'Four angled 365 nm UV-A emitters paired with quartz collimating optics and band-pass excitation filters (suppressing visible purple bleed), plus 5000K CRI>90 white LEDs for separate grain defect inspection.',
    specs: [
      { label: 'UV Excitation', value: '365 nm (FWHM ~12 nm)' },
      { label: 'White Light Mode', value: '5000K CRI > 90 diffused' },
      { label: 'Thermal Control', value: 'Aluminum MCPCB sink' },
    ],
    anchor3D: [0.55, 0.56, 0.25],
  },
  {
    id: 'camera',
    code: 'OPT-03',
    name: 'High-Resolution Camera Module',
    subsystem: 'Optics & Illumination',
    summary: 'Overhead fixed-focus CMOS sensor with 400 nm UV-blocking long-pass filter for fluorescence capture.',
    engineeringDetails:
      '12 MP global- or low-noise rolling-shutter CMOS sensor mounted rigidly at the top apex of the optical chamber. A 400 nm long-pass barrier filter blocks reflected 365 nm excitation while passing visible fluorescence (420–620 nm).',
    specs: [
      { label: 'Sensor Class', value: '12 MP 1/2.3" CMOS' },
      { label: 'Barrier Filter', value: '> 400 nm Long-Pass' },
      { label: 'Interface', value: 'MIPI CSI-2 2-lane' },
    ],
    anchor3D: [0, 0.68, 0],
  },
  {
    id: 'tray',
    code: 'OPT-04',
    name: 'Calibrated Sample Tray',
    subsystem: 'Optics & Illumination',
    summary: 'Removable anodized tray holding a monolayer of maize kernels at constant distance and scale.',
    engineeringDetails:
      '80 × 80 mm active imaging field holding ~65–90 maize kernels in a single non-overlapping layer. Etched corner fiducials enable automatic perspective correction, white-balance check, and millimeter kernel sizing.',
    specs: [
      { label: 'Imaging Area', value: '80 × 80 mm monolayer' },
      { label: 'Sample Capacity', value: '~50 g (~75 kernels)' },
      { label: 'Calibration', value: 'Laser-etched 10 mm grid' },
    ],
    anchor3D: [0, -0.32, 0.2],
  },
  {
    id: 'microcontroller',
    code: 'ELE-01',
    name: 'Microcontroller Unit (MCU)',
    subsystem: 'Embedded Electronics',
    summary: 'Real-time deterministic controller managing LED PWM intensity, interlock safety, and camera triggers.',
    engineeringDetails:
      'Low-power ARM Cortex-M MCU governing constant-current LED drivers, photodiode feedback loops for UV output stability, drawer interlock monitoring, and battery charge telemetry.',
    specs: [
      { label: 'Architecture', value: '32-bit ARM Cortex-M4/M33' },
      { label: 'LED Control', value: 'Constant-current PWM + PD' },
      { label: 'Bus', value: 'UART / SPI / I2C' },
    ],
    anchor3D: [-0.88, -0.1, -0.62],
  },
  {
    id: 'compute',
    code: 'ELE-02',
    name: 'Embedded Computing Module',
    subsystem: 'Embedded Electronics',
    summary: 'Edge Linux/SoC processor orchestrating image acquisition, local preprocessing, offline queuing, and AI inference.',
    engineeringDetails:
      'Compact System-on-Module (e.g., quad-core ARM + NPU option) handling raw Bayer capture, flat-field calibration, segmentation, local quantized inference or queued cloud upload when connectivity returns.',
    specs: [
      { label: 'Storage', value: '32 GB industrial eMMC' },
      { label: 'Offline Queue', value: 'Encrypted SQLite image buffer' },
      { label: 'Processing', value: 'ARM SoC + NPU option' },
    ],
    anchor3D: [0.82, 0.1, -0.65],
  },
  {
    id: 'display',
    code: 'ELE-03',
    name: 'Digital Operator Display',
    subsystem: 'Embedded Electronics',
    summary: 'Angled sunlight-readable touchscreen guiding field operators through sample prep, scanning, and results.',
    engineeringDetails:
      '4.3-inch high-brightness (700 nits) capacitive IPS panel angled at 25° on the top bezel, displaying clear English/Luganda/Swahili-ready prompts, screening status, and recommended next actions.',
    specs: [
      { label: 'Panel', value: '4.3" IPS Capacitive (700 nits)' },
      { label: 'Resolution', value: '800 × 480 px' },
      { label: 'Orientation', value: '25° ergonomic top bevel' },
    ],
    anchor3D: [0, 0.85, 0.58],
  },
  {
    id: 'battery-comms',
    code: 'PWR-01',
    name: 'LiFePO4 Battery, USB-C & Wireless Module',
    subsystem: 'Power & Telemetry',
    summary: 'High-cycle rechargeable battery pack with USB-C PD charging and Wi-Fi / 4G LTE cloud telemetry.',
    engineeringDetails:
      '2S/3S LiFePO4 pack chosen for thermal safety in warm climates and compatibility with solar/USB-C power banks. Dual-band Wi-Fi and optional cellular modem synchronize queued scans to cloud servers.',
    specs: [
      { label: 'Battery Chemistry', value: 'LiFePO4 (6,000 mAh target)' },
      { label: 'Charging', value: 'USB-C PD 18W / Solar input' },
      { label: 'Connectivity', value: 'Wi-Fi 802.11n + LTE Cat-M1' },
    ],
    anchor3D: [0, -0.56, -0.58],
  },
];

export interface HardwareBlock {
  id: string;
  title: string;
  subtitle: string;
  group: 'optics' | 'control' | 'compute' | 'power';
  voltage: string;
  protocol: string;
  description: string;
  connections: string[];
}

export const HARDWARE_BLOCKS: HardwareBlock[] = [
  {
    id: 'uv-module',
    title: '1. UV LED Illumination Module',
    subtitle: '365 nm UV-A + 5000K White Array',
    group: 'optics',
    voltage: '12V Constant-Current',
    protocol: 'PWM + Photodiode Feedback',
    description:
      'Provides calibrated long-wave 365 nm excitation to observe potential fluorescence patterns, plus separate diffused white-light LEDs for physical defect imaging.',
    connections: ['chamber', 'mcu'],
  },
  {
    id: 'camera-module',
    title: '2. Digital Camera Module',
    subtitle: '12 MP CMOS + 400 nm Barrier Filter',
    group: 'optics',
    voltage: '3.3V / 1.8V',
    protocol: 'MIPI CSI-2 + I2C',
    description:
      'Captures controlled fluorescence and white-light frames of the maize monolayer while filtering out direct 365 nm reflected excitation light.',
    connections: ['chamber', 'mcu', 'compute'],
  },
  {
    id: 'chamber',
    title: '3. Enclosed Optical Chamber',
    subtitle: 'Zero-Ambient-Light Matte Cavity',
    group: 'optics',
    voltage: 'Passive Optical',
    protocol: 'Hall Interlock Switch',
    description:
      'Isolates the imaging plane from variable outdoor sunlight and warehouse lighting, ensuring repeatable radiometric exposure across field sites.',
    connections: ['uv-module', 'camera-module', 'tray', 'mcu'],
  },
  {
    id: 'tray',
    title: '4. Standardized Sample Tray',
    subtitle: '80 × 80 mm Fiducial Plate',
    group: 'optics',
    voltage: 'Passive Mechanical',
    protocol: 'Drawer Magnetic Latch',
    description:
      'Positions ~50 g of maize kernels at a fixed 145 mm focal distance with etched scale references for spatial normalization and kernel segmentation.',
    connections: ['chamber'],
  },
  {
    id: 'mcu',
    title: '5. Microcontroller (MCU)',
    subtitle: 'Real-Time Illumination & Interlock Control',
    group: 'control',
    voltage: '3.3V Logic',
    protocol: 'UART / SPI / GPIO',
    description:
      'Enforces drawer-closed safety interlocks, sequences UV vs. white-light exposure pulses, reads chamber temperature/photodiode drift, and triggers capture.',
    connections: ['uv-module', 'camera-module', 'chamber', 'compute', 'battery'],
  },
  {
    id: 'compute',
    title: '6. Embedded Computing Module',
    subtitle: 'Edge Acquisition & AI Orchestration',
    group: 'compute',
    voltage: '5V Regulated Rail',
    protocol: 'CSI-2 / USB / SPI / SDIO',
    description:
      'Executes flat-field correction, background segmentation, feature extraction, local pre-screening inference, encrypted offline queuing, and cloud synchronization.',
    connections: ['camera-module', 'mcu', 'display', 'comms', 'battery'],
  },
  {
    id: 'battery',
    title: '7. Rechargeable Battery System',
    subtitle: 'LiFePO4 Pack + USB-C BMS',
    group: 'power',
    voltage: '6.4V–9.6V → 3.3V / 5V / 12V',
    protocol: 'I2C Fuel Gauge',
    description:
      'Provides multi-hour off-grid field autonomy at rural cooperative buying points, rechargeable via grid adapter, vehicle 12V, or portable solar power bank.',
    connections: ['mcu', 'compute', 'display', 'comms'],
  },
  {
    id: 'comms',
    title: '8. Wi-Fi / Mobile Connectivity',
    subtitle: 'Store-and-Forward Cloud Telemetry',
    group: 'power',
    voltage: '3.3V Rail',
    protocol: 'HTTPS TLS / MQTT',
    description:
      'Uploads compressed sample images, calibration metadata, and preliminary screening logs to the cloud platform whenever mobile data or Wi-Fi is available.',
    connections: ['compute', 'battery'],
  },
  {
    id: 'display',
    title: '9. Digital Operator Display',
    subtitle: '4.3" Sunlight-Readable IPS UI',
    group: 'compute',
    voltage: '5V + Backlight',
    protocol: 'DSI / SPI Touch',
    description:
      'Guides operators step-by-step, displays screening status, physical grain quality observations, offline queue state, and recommended post-screening actions.',
    connections: ['compute', 'battery'],
  },
];

export interface ScreeningStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  technicalDetail: string;
  parameters: { label: string; value: string }[];
}

export const SCREENING_STEPS: ScreeningStep[] = [
  {
    step: 1,
    title: 'Sample Preparation',
    subtitle: 'Representative Monolayer Loading',
    description:
      'The operator collects a composite maize subsample from multiple points in a grain bag or lot, spreads ~50 g in a single kernel layer onto the sample tray, and slides the front drawer closed.',
    technicalDetail:
      'Because aflatoxin distribution in bulk grain is highly heterogeneous ("hot spots"), multi-point composite sampling is critical before optical presentation. The Hall interlock confirms full drawer closure.',
    parameters: [
      { label: 'Sample Mass', value: '~50 g monolayer' },
      { label: 'Tray Footprint', value: '80 × 80 mm' },
      { label: 'Safety Lock', value: 'Closed-drawer Hall sensor' },
    ],
  },
  {
    step: 2,
    title: 'Controlled UV Illumination',
    subtitle: '365 nm Long-Wave Excitation',
    description:
      'Inside the light-sealed chamber, the MCU energizes the calibrated 365 nm UV-A LED array while monitoring optical intensity via a reference photodiode.',
    technicalDetail:
      'Certain aflatoxins (notably B1/B2/G1/G2) and fungal secondary metabolites such as kojic acid—which reacts with maize peroxidases to produce Bright Greenish-Yellow Fluorescence (BGYF)—can emit visible fluorescence under 365 nm excitation.',
    parameters: [
      { label: 'Excitation Peak', value: '365 nm UV-A' },
      { label: 'Ambient Light', value: '0 lux (sealed chamber)' },
      { label: 'Warmup Pulse', value: '350 ms stabilized' },
    ],
  },
  {
    step: 3,
    title: 'Image Capture',
    subtitle: 'Filtered Fluorescence Acquisition',
    description:
      'The 12 MP CMOS camera captures an uncompressed reference frame through a >400 nm long-pass barrier filter, isolating emitted visible fluorescence from reflected UV light.',
    technicalDetail:
      'Fixed exposure, locked white balance, and zero-compression capture ensure pixel intensities reflect true relative optical response rather than automatic smartphone tone-mapping artifacts.',
    parameters: [
      { label: 'Barrier Cutoff', value: '> 400 nm long-pass' },
      { label: 'Focus Distance', value: '145 mm fixed' },
      { label: 'Exposure Control', value: 'Locked radiometric raw' },
    ],
  },
  {
    step: 4,
    title: 'Image Preprocessing',
    subtitle: '6-Stage Optical Normalization',
    description:
      'Raw frames undergo automated geometric cropping, tray background removal, sensor noise reduction, illumination normalization, individual kernel segmentation, and multi-channel feature extraction.',
    technicalDetail:
      'Normalizing against the chamber reference target compensates for LED aging or temperature drift before passing segmented kernel patches into the vision pipeline.',
    parameters: [
      { label: 'ROI Crop', value: 'Fiducial perspective warp' },
      { label: 'Segmentation', value: 'Watershed + Otsu mask' },
      { label: 'Feature Set', value: 'RGB/HSV/LAB + GLCM texture' },
    ],
  },
  {
    step: 5,
    title: 'Artificial Intelligence Analysis',
    subtitle: 'CNN Classification & Anomaly Scoring',
    description:
      'A convolutional neural network (CNN) inspects kernel-level and tray-level spatial fluorescence patterns, extracts spectral-morphological features, flags anomalies, and outputs a calibrated screening confidence score.',
    technicalDetail:
      'Crucially, the model is designed to be trained exclusively against paired laboratory-confirmed HPLC/ELISA ground truth—learning to separate true contamination indicators from benign pericarp or hull autofluorescence.',
    parameters: [
      { label: 'Backbone Concept', value: 'Lightweight CNN (MobileNet-class)' },
      { label: 'Output Mode', value: '3-tier screening indicator' },
      { label: 'Reference Truth', value: 'Paired HPLC / ELISA assays' },
    ],
  },
];

export const PREPROCESSING_STAGES = [
  {
    id: 'crop',
    name: '1. Image Cropping',
    detail: 'Aligns corners using the 4 laser-etched tray fiducials and trims bezel edges.',
    filterDesc: 'Perspective-rectified 80 × 80 mm ROI',
  },
  {
    id: 'background',
    name: '2. Background Removal',
    detail: 'Separates maize kernels from the dark anodized aluminum tray using adaptive thresholding.',
    filterDesc: 'Binary foreground mask isolating kernels',
  },
  {
    id: 'noise',
    name: '3. Noise Reduction',
    detail: 'Applies edge-preserving bilateral filtering to suppress low-light CMOS shot noise.',
    filterDesc: 'Bilateral denoise (σ_space=3, σ_color=25)',
  },
  {
    id: 'normalize',
    name: '4. Brightness & Contrast Norm',
    detail: 'Calibrates pixel intensities against the internal reference chip and flattens vignetting.',
    filterDesc: 'Flat-field radiometric normalization',
  },
  {
    id: 'segment',
    name: '5. Image Segmentation',
    detail: 'Divides touching kernels via distance-transform watershed into individual kernel regions.',
    filterDesc: 'Per-kernel bounding masks & centroids',
  },
  {
    id: 'features',
    name: '6. Feature Extraction',
    detail: 'Computes BGYF spectral ratio (490–540 nm), blue-violet ratio, hotspot area %, and texture.',
    filterDesc: 'Spatial & spectral descriptor vector',
  },
];

export interface ScreeningReport {
  id: string;
  sampleId: string;
  farmerOrCoop: string;
  district: string;
  testingDate: string;
  imagingMode: 'UV Fluorescence (365 nm)' | 'White-Light Inspection' | 'Dual Optical (UV + White Light)';
  imageCaptureStatus: string;
  screeningStatus: string;
  grainQualityObservations: string;
  aflatoxinIndicator:
    | 'Potential contamination indicators detected'
    | 'No significant indicators detected in this screening'
    | 'Inconclusive result: further laboratory testing required';
  labConfirmationStatus: string;
  recommendedAction: string;
  isSimulatedDemo: boolean;
  defectBreakdown?: {
    brokenPct: number;
    insectPct: number;
    discolouredPct: number;
    shrivelledPct: number;
    foreignPct: number;
  };
}

export const INITIAL_REPORTS: ScreeningReport[] = [
  {
    id: 'rep-01',
    sampleId: 'AGS-UG-MSD-2026-014',
    farmerOrCoop: 'Masindi Maize Growers Cooperative (Lot B)',
    district: 'Masindi',
    testingDate: '2026-11-18 · 10:42 EAT',
    imagingMode: 'Dual Optical (UV + White Light)',
    imageCaptureStatus: 'Captured (365 nm UV + 5000K White Light, 0 lux chamber)',
    screeningStatus: 'Completed — Illustrative Demonstration Record',
    grainQualityObservations:
      'Elevated discolouration (11.4%) and minor insect bore holes (4.2%) observed under white light.',
    aflatoxinIndicator: 'Potential contamination indicators detected',
    labConfirmationStatus: 'Pending laboratory confirmation (ELISA / HPLC required)',
    recommendedAction:
      'Segregate Lot B from dry clean stock. Submit composite 500 g sample to accredited laboratory (UNBS / Makerere / NARO) for quantitative ELISA or HPLC aflatoxin assay prior to human food distribution.',
    isSimulatedDemo: true,
    defectBreakdown: {
      brokenPct: 6.1,
      insectPct: 4.2,
      discolouredPct: 11.4,
      shrivelledPct: 5.0,
      foreignPct: 1.8,
    },
  },
  {
    id: 'rep-02',
    sampleId: 'AGS-UG-LRA-2026-029',
    farmerOrCoop: 'Otuke-Lira Smallholder Aggregation Hub',
    district: 'Lira',
    testingDate: '2026-11-22 · 14:15 EAT',
    imagingMode: 'Dual Optical (UV + White Light)',
    imageCaptureStatus: 'Captured (365 nm UV + 5000K White Light, 0 lux chamber)',
    screeningStatus: 'Completed — Illustrative Demonstration Record',
    grainQualityObservations:
      'Uniform kernel morphology; low visible defects (< 2.5% broken/shrivelled).',
    aflatoxinIndicator: 'No significant indicators detected in this screening',
    labConfirmationStatus: 'Not yet laboratory-tested (Screening indicator only — not a safety certification)',
    recommendedAction:
      'Maintain moisture below 13.5% in hermetic bags on raised pallets. Note: optical screening cannot certify compliance with East African Standards (EAS 2:2017); periodic lab verification remains mandatory.',
    isSimulatedDemo: true,
    defectBreakdown: {
      brokenPct: 1.4,
      insectPct: 0.5,
      discolouredPct: 0.8,
      shrivelledPct: 1.1,
      foreignPct: 0.3,
    },
  },
  {
    id: 'rep-03',
    sampleId: 'AGS-UG-IGA-2026-041',
    farmerOrCoop: 'Busoga Grain Traders Association — Depot 3',
    district: 'Iganga',
    testingDate: '2026-12-03 · 09:08 EAT',
    imagingMode: 'UV Fluorescence (365 nm)',
    imageCaptureStatus: 'Captured (365 nm UV frame; elevated kernel moisture sheen)',
    screeningStatus: 'Completed — Illustrative Demonstration Record',
    grainQualityObservations:
      'White-light scan not paired; high surface reflectance variance noted across crushed fragments.',
    aflatoxinIndicator: 'Inconclusive result: further laboratory testing required',
    labConfirmationStatus: 'Required — Confounding non-specific fluorescence suspected',
    recommendedAction:
      'Repeat tray monolayer preparation with intact kernels, measure grain moisture meter reading, and route lot subsample to reference laboratory for ELISA/HPLC confirmation.',
    isSimulatedDemo: true,
    defectBreakdown: {
      brokenPct: 8.5,
      insectPct: 3.1,
      discolouredPct: 4.9,
      shrivelledPct: 3.8,
      foreignPct: 2.2,
    },
  },
];

export interface PilotDistrict {
  id: string;
  name: string;
  region: string;
  svgX: number;
  svgY: number;
  elevation: string;
  rainPattern: string;
  pilotFocus: string;
  partners: string;
  samplingRole: string;
}

export const UGANDA_PILOT_DISTRICTS: PilotDistrict[] = [
  {
    id: 'masindi',
    name: 'Masindi',
    region: 'Western Uganda (Bunyoro)',
    svgX: 192,
    svgY: 222,
    elevation: '1,140 m',
    rainPattern: 'Bimodal · Major commercial maize belt',
    pilotFocus: 'High-volume smallholder cooperative aggregation & drying yard screening',
    partners: 'District maize cooperatives, regional warehouse operators',
    samplingRole: 'Collect diverse commercial dent varieties across harvest and 3-month storage intervals for baseline dataset calibration.',
  },
  {
    id: 'lira',
    name: 'Lira',
    region: 'Northern Uganda (Lango)',
    svgX: 282,
    svgY: 168,
    elevation: '1,080 m',
    rainPattern: 'Unimodal/transitional · High post-harvest heat',
    pilotFocus: 'Rural aggregation centers & off-grid battery/offline queue validation',
    partners: 'Northern Uganda farmer associations, community grain stores',
    samplingRole: 'Evaluate device thermal resilience, dust sealing, and store-and-forward cellular upload in low-connectivity zones.',
  },
  {
    id: 'soroti',
    name: 'Soroti',
    region: 'Eastern Uganda (Teso)',
    svgX: 342,
    svgY: 215,
    elevation: '1,120 m',
    rainPattern: 'Semi-arid transitional · Variable drying conditions',
    pilotFocus: 'Dual-crop/maize storage risk profiling and moisture-fluorescence correlation',
    partners: 'Teso sub-region cooperatives, agricultural extension officers',
    samplingRole: 'Capture optical variance across sun-dried vs. tarpaulin-dried grain lots paired with reference lab assays.',
  },
  {
    id: 'iganga',
    name: 'Iganga',
    region: 'Eastern Uganda (Busoga)',
    svgX: 325,
    svgY: 312,
    elevation: '1,110 m',
    rainPattern: 'High humidity Lake Victoria basin',
    pilotFocus: 'High-humidity post-harvest mould risk & trader intake triage',
    partners: 'Busoga grain traders, small/medium maize millers',
    samplingRole: 'Test white-light physical defect grading alongside UV screening at busy regional trading hubs.',
  },
  {
    id: 'mityana',
    name: 'Mityana',
    region: 'Central Uganda (Buganda)',
    svgX: 222,
    svgY: 318,
    elevation: '1,210 m',
    rainPattern: 'Humid bimodal · Proximity to Kampala labs',
    pilotFocus: 'Rapid Kampala laboratory feedback loop & iterative hardware usability trials',
    partners: 'Central region cooperatives, Makerere/NARO sample courier link',
    samplingRole: 'Rapid turnaround between field UV image capture and Kampala HPLC/ELISA reference confirmation during Phase 3–4.',
  },
];

export interface RoadmapPhase {
  phase: string;
  title: string;
  horizon: string;
  status: 'Active Design Stage' | 'Planned Engineering' | 'Validation Gate' | 'Field & Scale';
  objective: string;
  deliverables: string[];
  validationGate: string;
}

export const DEVELOPMENT_ROADMAP: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Research, Feasibility Studies & Technical Design',
    horizon: 'Months 1–3',
    status: 'Active Design Stage',
    objective:
      'Establish optical physics constraints, review aflatoxin fluorescence literature (BGYF & direct 365 nm response), and finalize electromechanical CAD architecture.',
    deliverables: [
      'Optical path & 365 nm excitation / 400 nm barrier filter specification',
      'Preliminary BOM targeting affordability for cooperative hubs',
      'Uganda post-harvest sampling & ethics/biosafety protocol design',
    ],
    validationGate: 'Bench optical signal-to-noise feasibility review',
  },
  {
    phase: 'Phase 2',
    title: 'Hardware Assembly & Optical Imaging Development',
    horizon: 'Months 4–6',
    status: 'Planned Engineering',
    objective:
      'Fabricate enclosed UV/white-light optical chamber prototypes, integrate MCU + embedded compute module, and verify flat-field radiometric stability.',
    deliverables: [
      '3D-printed / CNC functional optical chamber with Hall-interlocked drawer',
      'Calibrated dual-mode 365 nm UV & 5000K white LED driver PCB',
      'Deterministic firmware + offline SQLite capture queue',
    ],
    validationGate: 'Zero ambient light leakage & repeatable calibration target tests',
  },
  {
    phase: 'Phase 3',
    title: 'Laboratory-Tested Maize Sample Collection & AI Dataset Development',
    horizon: 'Months 7–11',
    status: 'Planned Engineering',
    objective:
      'Collect stratified maize samples across Masindi, Soroti, Mityana, Iganga, and Lira; image under standardized chamber settings; and obtain paired ELISA/HPLC measurements.',
    deliverables: [
      'Multi-district Uganda maize image corpus (UV + paired white-light frames)',
      'Laboratory-confirmed aflatoxin concentration labels (ppb) via accredited lab',
      'Annotated physical defect segmentation dataset (broken, insect, discoloured)',
    ],
    validationGate: 'Minimum multi-region stratified dataset coverage across seasons',
  },
  {
    phase: 'Phase 4',
    title: 'AI Model Training & Laboratory Validation',
    horizon: 'Months 12–15',
    status: 'Validation Gate',
    objective:
      'Train and benchmark CNN screening models and white-light defect detectors against held-out Ugandan maize varieties, storage ages, and moisture levels.',
    deliverables: [
      'Quantized edge CNN + cloud verification ensemble',
      'Confusion matrix, sensitivity/specificity, and ROC curve audit vs. HPLC/ELISA',
      'Explicit false-negative mitigation & inconclusive-flagging calibration',
    ],
    validationGate: 'Independent external validation set sign-off with research partners',
  },
  {
    phase: 'Phase 5',
    title: 'Field Trials with Ugandan Farmers & Agricultural Cooperatives',
    horizon: 'Months 16–20',
    status: 'Field & Scale',
    objective:
      'Deploy pre-production units to partner cooperatives and regional millers for usability, battery endurance, and workflow integration testing under real market conditions.',
    deliverables: [
      'Operator training & local-language UI validation at 5 pilot districts',
      'Offline store-and-forward telemetry reliability evaluation',
      'Split-sample field audits comparing device triage vs. reference lab',
    ],
    validationGate: 'Cooperative usability & field durability benchmark',
  },
  {
    phase: 'Phase 6',
    title: 'Product Improvement, Affordability & Commercial Deployment',
    horizon: 'Months 21–24',
    status: 'Field & Scale',
    objective:
      'Optimize injection-molding tooling and regional serviceability, align with national grain standards frameworks, and launch cooperative-accessible screening-as-a-service or hardware lease.',
    deliverables: [
      'DFM-optimized enclosure & local assembly partnership blueprint',
      'Regulatory engagement with UNBS & East African grain grading stakeholders',
      'Sustainable cooperative pricing & maintenance model',
    ],
    validationGate: 'Manufacturing readiness & regional partner deployment',
  },
];
