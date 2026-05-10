import {ChangeDetectionStrategy, Component, signal, computed, inject, PLATFORM_ID, HostListener, ViewChild, ElementRef} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

interface DashboardBlock {
  id: string;
  title: string;
  crisisValue: string;
  toBeValue: string;
  crisisDesc: string;
  toBeDesc: string;
  l2PointZero: string;
  l2CrisisAudit: string;
  l2ToBePath: string;
  auditWarning?: string;
}

interface GdpDataPoint {
  year: number;
  gdp: number; // in billions USD
  trauma: number; // impact index 0-100
  event?: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  isCrisis = signal<boolean>(true);
  
  activeModalBlock = signal<DashboardBlock | null>(null);

  isGdpModalOpen = signal<boolean>(false);
  bridgeScale = signal<number>(1);
  bridgeHeight = signal<number>(500);

  @ViewChild('bridgeContent') bridgeContent!: ElementRef<HTMLDivElement>;

  platformId = inject(PLATFORM_ID);

  gdpData = signal<GdpDataPoint[]>([
    { year: 2013, gdp: 183.3, trauma: 10 },
    { year: 2014, gdp: 133.5, trauma: 55, event: 'War starts in East' },
    { year: 2015, gdp: 91.0, trauma: 60 },
    { year: 2016, gdp: 93.3, trauma: 55 },
    { year: 2017, gdp: 112.2, trauma: 50 },
    { year: 2018, gdp: 130.9, trauma: 45 },
    { year: 2019, gdp: 154.0, trauma: 40 },
    { year: 2020, gdp: 156.6, trauma: 50, event: 'COVID-19' },
    { year: 2021, gdp: 200.1, trauma: 45 },
    { year: 2022, gdp: 160.5, trauma: 95, event: 'Full-scale invasion' },
    { year: 2023, gdp: 177.0, trauma: 92 },
    { year: 2024, gdp: 180.0, trauma: 95 }
  ]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.updateScale(), 0);
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (isPlatformBrowser(this.platformId)) {
      this.updateScale();
    }
  }

  updateScale() {
    const width = window.innerWidth;
    const padding = width > 1200 ? 64 : 32;
    // Scale so a 1000px layout fits the screen
    const availableWidth = Math.max(300, width - padding);
    const scale = Math.min(1, availableWidth / 1000);
    this.bridgeScale.set(scale);

    if (this.bridgeContent?.nativeElement) {
       this.bridgeHeight.set(this.bridgeContent.nativeElement.offsetHeight * scale);
    }
  }

  gdpPath = computed(() => {
    const data = this.gdpData();
    const maxGdp = 220;
    return data.map((d, i) => {
      const x = (i / (data.length - 1)) * 800;
      const y = 300 - ((d.gdp / maxGdp) * 300);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  });

  traumaPath = computed(() => {
    const data = this.gdpData();
    const maxTrauma = 100;
    return data.map((d, i) => {
      const x = (i / (data.length - 1)) * 800;
      const y = 300 - ((d.trauma / maxTrauma) * 300);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  });

  blocks = signal<DashboardBlock[]>([
    {
      id: 'fintech',
      title: 'Fintech Market',
      crisisValue: '$0',
      toBeValue: '$2.5B',
      crisisDesc: 'Total absence of verified outcomes blocks any sustainable financial mechanisms. HEAL/THRIVE locked.',
      toBeDesc: 'Bridged economy with fully verified health outcomes unlocking international tranches.',
      l2PointZero: 'Historical archive data indicates a complete lack of modern infrastructure for fintech integration in healthcare. The focus was entirely on establishing a baseline, but systemic inefficiencies prevented scalable growth.',
      l2CrisisAudit: 'Current reality reflects the compounding failures of the past decade. Total absence of verified outcomes blocks any sustainable financial mechanisms. This requires an immediate paradigm shift rather than incremental patches.',
      l2ToBePath: 'The synthetic model demands moving towards a bridged economy with fully verified health outcomes unlocking international tranches. This requires unlocking verified outcomes and establishing transparent regulatory frameworks.',
      auditWarning: 'World Bank HEAL/THRIVE resources are unequivocally frozen. The primary blockade is the total absence of verified outcomes ($0 realized). Financial unlocking is contingent on deploying the FEEL proxy mechanisms.'
    },
    {
      id: 'clinical',
      title: 'Clinical Operations',
      crisisValue: '~40%',
      toBeValue: '85%+',
      crisisDesc: 'Inefficient allocation, heavy reliance on outdated inpatient models leading to low throughput.',
      toBeDesc: 'Optimized pathways yielding significant increase in successful patient outcomes.',
      l2PointZero: 'Early 2010s models relied heavily on paper-based referrals and inpatient-centric care. Preventative pathways were virtually non-existent, creating a massive burden on specialized care facilities.',
      l2CrisisAudit: 'Clinical pathways are currently experiencing a 60% bottleneck. Inefficient allocation and heavy reliance on outdated protocols lead to severely low throughput and provider burnout.',
      l2ToBePath: 'Implementation of AI-driven triaging and optimized fast-track pathways yielding a significant increase in successful patient outcomes and reducing hospital stay durations by over 40%.'
    },
    {
      id: 'data',
      title: 'Data Ecosystem',
      crisisValue: '<5%',
      toBeValue: '90%+',
      crisisDesc: 'Severely fragmented data sources, lack of interoperability, mostly paper-based or siloed.',
      toBeDesc: 'Unified data standards enabling predictive analytics and real-time decision making.',
      l2PointZero: 'Data architecture was fully siloed across hundreds of distinct legacy local servers. Patient histories were fragmented, largely paper-based, with zero semantic interoperability standards.',
      l2CrisisAudit: 'Currently, less than 5% of captured data is actionable. Severely fragmented data sources and lack of an API gateway restrict national-level clinical or financial analytics.',
      l2ToBePath: 'Implementation of unified FHIR-based data standards and a central API gateway. This enables predictive analytics, real-time epidemiological monitoring, and AI-assisted clinical decision making at the point of care.'
    },
    {
      id: 'sustainable',
      title: 'Sustainable Dev',
      crisisValue: '~35%',
      toBeValue: '100%',
      crisisDesc: 'Ad-hoc implementations without long-term viability. High dependency on grants.',
      toBeDesc: 'Self-sustaining models integrated into national strategies and market dynamics.',
      l2PointZero: 'Infrastructure funding was primarily project-based and short-term. Once international donor programs concluded, the maintained infrastructure quickly deteriorated.',
      l2CrisisAudit: 'We see ad-hoc, fragmented implementations without long-term commercial viability. High dependency on fast-depleting external grants with only ~35% operational sustainability.',
      l2ToBePath: 'Building self-sustaining economic models integrated into national strategies. Leveraging robust public-private partnerships (PPPs) and outcome-based financial flows (Social Impact Bonds).'
    },
    {
      id: 'digitalization',
      title: 'Digitalization',
      crisisValue: '-30%',
      toBeValue: '+40%',
      crisisDesc: 'Negative growth in digital adoption in key regions. Resistance to change.',
      toBeDesc: 'Rapid scaling of telemedicine and digital health services nationwide.',
      l2PointZero: 'Digital tools were viewed as optional administrative overhead rather than core clinical assets. Hardware deficit and extreme resistance from traditional demographics paralyzed early rollouts.',
      l2CrisisAudit: 'There is a -30% negative growth in active digital adoption in key rural regions. System resistance, poor UX architectures, and lack of training have degraded previous digital gains.',
      l2ToBePath: 'Rapid staging and scaling of seamless telemedicine, mobile health applications, and digital therapeutics nationwide, ensuring equitable continuous access regardless of geographical barriers.'
    },
    {
      id: 'regulatory',
      title: 'Regulatory',
      crisisValue: '~1%',
      toBeValue: '100%',
      crisisDesc: 'Obsolete legal frameworks bottlenecking innovation and private investments.',
      toBeDesc: 'Modernized sandboxes and agile regulations fostering market entry.',
      l2PointZero: 'Current legislation is reactive, designed exclusively for 20th-century inpatient and pharmaceutical models. It is completely unequipped to handle software-as-a-medical-device (SaMD).',
      l2CrisisAudit: 'Obsolete legal frameworks are actively bottlenecking innovation. Only ~1% of digital health startups successfully navigate the compliance maze to reach market, stalling venture capital influx.',
      l2ToBePath: 'Establishing modernized, agile, risk-based sandboxes. Fast-track regulatory pathways for validated digital solutions, fostering rapid market entry and protecting patient safety.'
    }
  ]);

  setMode(mode: 'crisis' | 'tobe') {
    this.isCrisis.set(mode === 'crisis');
  }

  openDetailModal(block: DashboardBlock) {
    this.activeModalBlock.set(block);
  }

  closeModal() {
    this.activeModalBlock.set(null);
  }
}

