import workDataPortal from '../assets/images/work_data_portal_1795878031676.jpg';
import workNeuralNet from '../assets/images/work_neural_net_1795878031531.jpg';
import workVoidSystem from '../assets/images/work_void_system_1795878031275.jpg';
import workGridline from '../assets/images/work_gridline_1795878032307.jpg';

export interface PrincipleItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  iconType: 'cube' | 'system' | 'glitch' | 'contrast' | 'raw';
}

export interface ProjectItem {
  id: string;
  code: string;
  category: string;
  image: string;
  year: string;
  client: string;
  summary: string;
  metrics: string[];
  stack: string[];
  deliverables: string[];
}

export interface GlobalNode {
  code: string;
  city: string;
  utcOffset: number;
  latencyMs: number;
  xPct: number;
  yPct: number;
  status: string;
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: 'offensive',
    titleLine1: 'OFFENSIVE',
    titleLine2: 'SECURITY',
    description: 'Break before attackers do. Exploit paths exposed early.',
    iconType: 'cube',
  },
  {
    id: 'zerotrust',
    titleLine1: 'ZERO-TRUST',
    titleLine2: 'SYSTEMS',
    description: 'Verify every node. Implicit trust is a critical flaw.',
    iconType: 'system',
  },
  {
    id: 'telemetry',
    titleLine1: 'ACTIVE',
    titleLine2: 'TELEMETRY',
    description: 'Real-time SIEM signals, packet traces, zero blind spots.',
    iconType: 'glitch',
  },
  {
    id: 'hardened',
    titleLine1: 'HARDENED',
    titleLine2: 'CODE',
    description: 'Audited builds. Minimal attack surface by default.',
    iconType: 'contrast',
  },
  {
    id: 'resilience',
    titleLine1: 'RAW',
    titleLine2: 'RESILIENCE',
    description: 'No security theater. No shortcuts. No compromise.',
    iconType: 'raw',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aegis-siem',
    code: 'AEGIS_SIEM',
    category: 'SOC / SIEM SETUP',
    image: workDataPortal,
    year: '2026',
    client: 'NEXUS FINTECH CORE',
    summary:
      'Real-time log ingestion pipeline and automated threat correlation console built for 24/7 enterprise SOC operations.',
    metrics: ['< 180ms Alert Triage', '1.4B Events / Day', '99.99% Pipeline Uptime'],
    stack: ['Wazuh / Elastic', 'TypeScript', 'WebSockets', 'Sigma Rules'],
    deliverables: ['SIEM Architecture', 'Detection Playbooks', 'Live SOC HUD'],
  },
  {
    id: 'breach-vector',
    code: 'BREACH_VECTOR',
    category: 'WEB PENTESTING',
    image: workNeuralNet,
    year: '2026',
    client: 'VERIDIAN CLOUD PAY',
    summary:
      'Full-scope black-box web application and API penetration test uncovering critical auth bypasses and chained SSRF paths.',
    metrics: ['14 Critical Paths Patched', 'Zero Prod Downtime', 'OWASP Top 10 Verified'],
    stack: ['Burp Suite Pro', 'Python Exploits', 'OAuth2 Audit', 'GraphQL Fuzzing'],
    deliverables: ['Exploit PoC Report', 'Remediation Patching', 'Retest Sign-Off'],
  },
  {
    id: 'zero-gate',
    code: 'ZERO_GATE',
    category: 'SECURITY AUDIT',
    image: workVoidSystem,
    year: '2025',
    client: 'BASTION INFRASTRUCTURE',
    summary:
      'End-to-end cloud infrastructure, IAM boundary, and source-code security audit eliminating lateral movement exposure.',
    metrics: ['62 IAM Policies Hardened', 'SOC2 Type II Ready', '48h Audit Turnaround'],
    stack: ['Terraform', 'AWS IAM', 'Semgrep SAST', 'Container Hardening'],
    deliverables: ['Threat Model Matrix', 'IaC Hardening Spec', 'Executive Risk Brief'],
  },
  {
    id: 'kinetic-core',
    code: 'KINETIC_CORE',
    category: 'CUSTOM WEB APP',
    image: workGridline,
    year: '2026',
    client: 'ORBITAL DATA SYSTEMS',
    summary:
      'High-speed, security-hardened custom web platform engineered with zero-trust session boundaries and WebGL telemetry.',
    metrics: ['99 Lighthouse Perf', 'Strict CSP & HSTS', 'Sub-50ms Edge Auth'],
    stack: ['React 19', 'TypeScript', 'Node.js', 'WebGL2'],
    deliverables: ['Full-Stack Web App', 'Auth Architecture', 'Hardened CI/CD'],
  },
];

export const GLOBAL_NODES: GlobalNode[] = [
  {
    code: 'NY',
    city: 'NEW YORK',
    utcOffset: -5,
    latencyMs: 14,
    xPct: 26,
    yPct: 40,
    status: 'NODE_ACTIVE',
  },
  {
    code: 'LON',
    city: 'LONDON',
    utcOffset: 0,
    latencyMs: 9,
    xPct: 47,
    yPct: 31,
    status: 'PRIMARY_RELAY',
  },
  {
    code: 'BER',
    city: 'BERLIN',
    utcOffset: 1,
    latencyMs: 11,
    xPct: 52,
    yPct: 33,
    status: 'NODE_ACTIVE',
  },
  {
    code: 'TYO',
    city: 'TOKYO',
    utcOffset: 9,
    latencyMs: 22,
    xPct: 84,
    yPct: 41,
    status: 'SYNC_LOCKED',
  },
];