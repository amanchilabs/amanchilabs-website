import { ArrowIcon, ExternalIcon } from '../Icons'
import './ProductCard.css'

export type ProductType = 'llc' | 'derma' | 'camping' | 'wealth'
type Mode = 'preview' | 'showcase'

type Props = {
  product: ProductType
  mode: Mode
}

type Info = {
  name: string; page: string; icon: string; status: string; tag: string; desc: string
  headline: string; lead: string; note: string; site?: string
}

const PRODUCTS: Record<Exclude<ProductType, 'wealth'>, Info> = {
  derma: {
    name: 'DermaPrivate',
    page: 'https://www.dermaprivate.app/app/',
    icon: '/assets/dermaprivate/icon.png',
    status: 'In Testing',
    tag: 'Personal skincare intelligence · In testing',
    desc: 'Personalized skincare intelligence: match ingredient preferences, scan labels on your device, build routines, and track skin progress.',
    headline: 'Smarter skincare. Your routine. Your control.',
    lead: 'A privacy-first skincare intelligence companion designed to help you match products to your ingredient preferences, organize daily routines, and track your skin journey.',
    note: 'In testing. Features may change before release. Ingredient observations are informational and do not replace professional medical advice.',
    site: 'https://www.dermaprivate.app/',
  },
  camping: {
    name: 'CampingTally',
    page: '/apps/campingtally/',
    icon: '/assets/campingtally/icon.png',
    status: 'In Development',
    tag: 'Group camping coordination · In development',
    desc: 'Plan camping trips, agendas, tasks, packing, carpools, and shared expense estimates on your device (multi-device sync in development).',
    headline: 'Plan Together. Camp Together.',
    lead: 'Coordinate camping trips, agendas, tasks, packing lists, and shared expense estimates on your device today; multi-device sync is in development.',
    note: 'In development. Availability and individual capabilities depend on the release stage.',
  },
  llc: {
    name: 'LLCBookKeepingTaxReturn',
    page: '/apps/llc-tax/',
    icon: '/assets/llc-tax/icon.png',
    status: 'In Development',
    tag: 'Continuous financial & tax intelligence · In development',
    desc: 'Organize LLC books, recurring cash outlook, statement reconciliation, and member capital on your device; tax calculations remain disabled until validated.',
    headline: 'Your business finances. Organized. Understood.',
    lead: 'Keep year-round visibility into cash, recurring schedules, statement reconciliation, and member capital on your device. Tax calculations remain disabled until rules are validated.',
    note: 'In development. Tax features and calculations require validation before use for actual filings. The application is not a substitute for professional tax advice.',
  },
}

export function ProductCard({ product, mode }: Props) {
  // Legacy WealthPrivate (Transition Notice)
  if (product === 'wealth') {
    return mode === 'preview' ? (
      <div className="product-preview-card card-wealth">
        <div>
          <span className="card-meta-tag">Portfolio Transition &middot; Updated</span>
          <h3 className="card-title">WealthPrivate</h3>
          <p className="card-desc">
            WealthPrivate has transitioned into our specialized business accounting and tax-readiness roadmap.
          </p>
        </div>
        <a className="btn-action" href="#wealth">
          View Transition Notice <ArrowIcon aria-hidden="true" />
        </a>
      </div>
    ) : (
      <div className="showcase-card vault">
        <div className="showcase-head-row">
          <div>
            <span className="card-meta-tag" style={{ color: 'var(--color-ink-subtle)' }}>
              PORTFOLIO TRANSITION &middot; NOTICE
            </span>
            <h3 className="showcase-title">WealthPrivate</h3>
          </div>
          <span className="status-badge" style={{ background: '#F1F5F9', color: '#0F172A', borderColor: '#CBD5E1' }}>
            Transition Notice
          </span>
        </div>
        <p className="showcase-lead">
          WealthPrivate development has been transitioned into our specialized business accounting and tax-readiness roadmap.
        </p>
        <p style={{ color: 'var(--color-ink-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
          For business bookkeeping, member capital tracking, and multi-member LLC tax reporting, please explore <strong>LLCBookKeepingTaxReturn</strong>. For personal routine intelligence, explore <strong>DermaPrivate</strong>.
        </p>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginTop: '24px' }}>
          <a href="#llc-tax" className="btn-action btn-action--primary">
            Discover LLCBookKeepingTaxReturn <ArrowIcon aria-hidden="true" />
          </a>
          <a href="#derma" className="btn-action">
            Discover DermaPrivate <ArrowIcon aria-hidden="true" />
          </a>
          <a href="#products" className="return-link">
            Back to Products
          </a>
        </div>
      </div>
    )
  }

  const info = PRODUCTS[product]
  return mode === 'preview' ? (
    <div className={`product-preview-card card-${product}`}>
      <div>
        <img className="card-icon" src={info.icon} alt="" width="56" height="56" />
        <span className="card-meta-tag">{info.tag}</span>
        <h3 className="card-title">{info.name}</h3>
        <p className="card-desc">{info.desc}</p>
      </div>
      <a className="btn-action" href={info.page} target={product === 'derma' ? '_blank' : undefined} rel={product === 'derma' ? 'noopener noreferrer' : undefined}>
        {product === 'derma' ? 'Open DermaPrivate (dermaprivate.app)' : `Discover ${info.name}`} {product === 'derma' ? <ExternalIcon aria-hidden="true" /> : <ArrowIcon aria-hidden="true" />}
      </a>
    </div>
  ) : (
    <div className={`showcase-card ${product}`}>
      <div className="showcase-head-row">
        <h3 className="showcase-title">{info.name}</h3>
        <span className="status-badge">{info.status}</span>
      </div>
      <h4 className="showcase-headline">{info.headline}</h4>
      <p className="showcase-lead">{info.lead}</p>
      <div className="showcase-actions">
        <a className="btn-action btn-action--primary" href={info.page}>
          {info.name} product page <ArrowIcon aria-hidden="true" />
        </a>
        {info.site && (
          <a href={info.site} target="_blank" rel="noopener noreferrer" className="btn-action">
            Explore {info.name} <ExternalIcon aria-hidden="true" />
          </a>
        )}
        <a href="#products" className="return-link">Back to Products</a>
      </div>
      <p className="showcase-footnote">{info.note}</p>
    </div>
  )
}
