import { Download, FileText, BarChart2, BookOpen, ChevronRight } from 'lucide-react';
import './Transparency.css';

const reports = [
  { icon: FileText, title: 'Annual Reports', count: 10, color: '#1565C0', bg: 'linear-gradient(135deg, #E3F2FD, #BBDEFB)', items: ['Annual Report 2024', 'Annual Report 2023', 'Annual Report 2022'] },
  { icon: BarChart2, title: 'Audit Reports', count: 10, color: '#6A1B9A', bg: 'linear-gradient(135deg, #F3E5F5, #E1BEE7)', items: ['Audit 2024-25', 'Audit 2023-24', 'Audit 2022-23'] },
  { icon: BookOpen, title: 'CSR Reports', count: 5, color: '#2E7D32', bg: 'linear-gradient(135deg, #E8F5E9, #C8E6C9)', items: ['CSR Impact 2024', 'CSR Impact 2023', 'CSR Impact 2022'] },
  { icon: FileText, title: 'Financial Statements', count: 10, color: '#E65100', bg: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)', items: ['Balance Sheet 2025', 'Income Statement 2025', 'Cash Flow 2025'] },
];

const timeline = [
  { year: '2000', event: 'SUPPORT NGO founded in Bhubaneswar', milestone: true },
  { year: '2005', event: 'Expanded to 5 districts, 10,000 beneficiaries reached' },
  { year: '2010', event: 'FCRA registration obtained, international partnerships formed' },
  { year: '2015', event: 'Launched Women Empowerment flagship program' },
  { year: '2020', event: 'COVID-19 relief — 1 lakh families supported' },
  { year: '2025', event: 'Silver Jubilee — 25,000+ lives impacted annually', milestone: true },
];

export default function Transparency() {
  return (
    <section id="transparency" className="transparency section-padding">
      <div className="container">
        <div className="text-center reveal">
          <div className="section-label">📋 Transparency</div>
          <h2 className="section-title">Open Books, Open Hearts</h2>
          <p className="section-subtitle">
            We believe in complete transparency. Every rupee is accounted for.
            Access our reports and audit documents freely.
          </p>
        </div>

        {/* Reports Grid */}
        <div className="reports-grid">
          {reports.map((rep, i) => {
            const Icon = rep.icon;
            return (
              <div key={i} className={`report-card reveal delay-${(i + 1) * 100}`}>
                <div className="report-icon" style={{ background: rep.bg }}>
                  <Icon size={26} style={{ color: rep.color }} />
                </div>
                <div className="report-info">
                  <h4>{rep.title}</h4>
                  <p>{rep.count} documents available</p>
                </div>
                <ul className="report-items">
                  {rep.items.map((item, j) => (
                    <li key={j} className="report-item">
                      <ChevronRight size={13} />
                      <span>{item}</span>
                      <button className="download-btn" aria-label={`Download ${item}`}>
                        <Download size={13} />
                        PDF
                      </button>
                    </li>
                  ))}
                </ul>
                <button className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>
                  View All {rep.title}
                </button>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <h3 className="timeline-heading reveal">Our Journey</h3>
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className={`timeline-item ${item.milestone ? 'milestone' : ''} reveal delay-${(i % 3 + 1) * 100}`}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  {item.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
