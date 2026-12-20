'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleHelp,
  Copy,
  Eye,
  FileImage,
  FolderKanban,
  Images,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  MessageSquareText,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react'
import {
  STORAGE_KEYS,
  catalogueAssets,
  initialFounders,
  initialProjects,
  initialServices,
  initialSiteContent,
  initialWorkItems,
  type Enquiry,
  type Founder,
  type Project,
  type Service,
  type SiteContent,
  type WorkItem,
} from '@/lib/site-data'
import { readStored, writeStored } from '@/lib/use-site-store'

type Tab = 'Overview' | 'Enquiries' | 'Projects' | 'Services' | 'Our Work' | 'Founders' | 'Content' | 'Media'

const NAV: { label: Tab; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Enquiries', icon: MessageSquareText },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Services', icon: Leaf },
  { label: 'Our Work', icon: Images },
  { label: 'Founders', icon: Users },
  { label: 'Content', icon: Settings2 },
  { label: 'Media', icon: FileImage },
]

const STATUSES = ['New', 'Contacted', 'Consultation Scheduled', 'In Progress', 'Completed', 'Closed']
const LOGO_SRC = '/logo.svg'

type EditorState =
  | { kind: 'project'; item: Project }
  | { kind: 'service'; item: Service }
  | { kind: 'work'; item: WorkItem }
  | { kind: 'founder'; item: Founder }
  | null

export function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false)
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState<Tab>('Overview')
  const [services, setServices] = useState<Service[]>(initialServices)
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [workItems, setWorkItems] = useState<WorkItem[]>(initialWorkItems)
  const [founders, setFounders] = useState<Founder[]>(initialFounders)
  const [content, setContent] = useState<SiteContent>(initialSiteContent)
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [search, setSearch] = useState('')
  const [workFilter, setWorkFilter] = useState('All')
  const [mobileNav, setMobileNav] = useState(false)
  const [toast, setToast] = useState('')
  const [editing, setEditing] = useState<EditorState>(null)
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  useEffect(() => {
    setAuthenticated(window.localStorage.getItem(STORAGE_KEYS.adminSession) === 'demo')
    setServices(readStored(STORAGE_KEYS.services, initialServices))
    setProjects(readStored(STORAGE_KEYS.projects, initialProjects))
    setWorkItems(readStored(STORAGE_KEYS.work, initialWorkItems))
    setFounders(readStored(STORAGE_KEYS.founders, initialFounders))
    setContent(readStored(STORAGE_KEYS.content, initialSiteContent))
    setEnquiries(readStored(STORAGE_KEYS.enquiries, [] as Enquiry[]))
    setReady(true)
  }, [])

  const flash = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }

  const newCount = enquiries.filter(e => e.status === 'New').length
  const filteredEnquiries = useMemo(
    () =>
      enquiries.filter(e =>
        `${e.name} ${e.email} ${e.phone} ${e.service}`.toLowerCase().includes(search.toLowerCase())
      ),
    [enquiries, search]
  )
  const workCategories = useMemo(
    () => ['All', ...Array.from(new Set(workItems.map(w => w.category)))],
    [workItems]
  )
  const visibleWork = useMemo(
    () => (workFilter === 'All' ? workItems : workItems.filter(w => w.category === workFilter)),
    [workItems, workFilter]
  )
  const monthlySeries = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => {
        const date = new Date()
        date.setDate(1)
        date.setMonth(date.getMonth() - 5 + index)
        return {
          label: date.toLocaleDateString('en', { month: 'short' }),
          count: enquiries.filter(item => {
            const submitted = new Date(item.date)
            return submitted.getMonth() === date.getMonth() && submitted.getFullYear() === date.getFullYear()
          }).length,
        }
      }),
    [enquiries]
  )

  function login(e: React.FormEvent) {
    e.preventDefault()
    if (loginEmail === 'admin@gmail.com' && loginPassword === 'admin@1234') {
      window.localStorage.setItem(STORAGE_KEYS.adminSession, 'demo')
      setAuthenticated(true)
      setLoginError('')
    } else {
      setLoginError('That email and password do not match the demo account.')
    }
  }

  function logout() {
    window.localStorage.removeItem(STORAGE_KEYS.adminSession)
    setAuthenticated(false)
  }

  function saveServices(next: Service[]) {
    setServices(next)
    writeStored(STORAGE_KEYS.services, next)
    flash('Services saved.')
  }
  function saveProjects(next: Project[]) {
    setProjects(next)
    writeStored(STORAGE_KEYS.projects, next)
    flash('Projects saved.')
  }
  function saveWork(next: WorkItem[]) {
    setWorkItems(next)
    writeStored(STORAGE_KEYS.work, next)
    flash('Our Work gallery saved.')
  }
  function saveFounders(next: Founder[]) {
    setFounders(next)
    writeStored(STORAGE_KEYS.founders, next)
    flash('Founders saved.')
  }
  function saveContent(next: SiteContent) {
    setContent(next)
    writeStored(STORAGE_KEYS.content, next)
    flash('Studio content & stats saved.')
  }
  function saveEnquiries(next: Enquiry[]) {
    setEnquiries(next)
    writeStored(STORAGE_KEYS.enquiries, next)
  }

  function resetAllDefaults() {
    if (!window.confirm('Reset services, projects, Our Work, founders and homepage content back to the default catalogue data? Enquiries will be kept.')) return
    saveServices(initialServices)
    saveProjects(initialProjects)
    saveWork(initialWorkItems)
    saveFounders(initialFounders)
    saveContent(initialSiteContent)
    flash('Reset to default catalogue content.')
  }

  function saveModal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    const form = new FormData(e.currentTarget)

    if (editing.kind === 'project') {
      const updated: Project = {
        ...editing.item,
        title: String(form.get('title')),
        location: String(form.get('location')),
        area: String(form.get('area')),
        scope: String(form.get('scope')),
        category: String(form.get('category')),
        image: editing.item.image,
        featured: form.get('featured') === 'on',
      }
      saveProjects(
        projects.some(p => p.id === updated.id)
          ? projects.map(p => (p.id === updated.id ? updated : p))
          : [updated, ...projects]
      )
    } else if (editing.kind === 'service') {
      const updated: Service = {
        ...editing.item,
        title: String(form.get('title')),
        description: String(form.get('description')),
        image: editing.item.image,
      }
      saveServices(
        services.some(s => s.id === updated.id)
          ? services.map(s => (s.id === updated.id ? updated : s))
          : [updated, ...services]
      )
    } else if (editing.kind === 'work') {
      const updated: WorkItem = {
        ...editing.item,
        title: String(form.get('title')),
        caption: String(form.get('caption')),
        category: String(form.get('category')),
        image: editing.item.image,
      }
      saveWork(
        workItems.some(w => w.id === updated.id)
          ? workItems.map(w => (w.id === updated.id ? updated : w))
          : [updated, ...workItems]
      )
    } else if (editing.kind === 'founder') {
      const name = String(form.get('name'))
      const updated: Founder = {
        ...editing.item,
        name,
        role: String(form.get('role')),
        qualification: String(form.get('qualification')),
        experience: String(form.get('experience')),
        specialization: String(form.get('specialization') || ''),
        initials:
          String(form.get('initials') || '')
            .trim()
            .toUpperCase() ||
          name
            .split(' ')
            .map(part => part[0])
            .join('')
            .slice(0, 2)
            .toUpperCase(),
      }
      saveFounders(
        founders.some(f => f.id === updated.id)
          ? founders.map(f => (f.id === updated.id ? updated : f))
          : [...founders, updated]
      )
    }

    setEditing(null)
  }

  function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file || !editing || editing.kind === 'founder') return
    if (file.size > 1_500_000) {
      flash('Choose an image under 1.5 MB for browser storage.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const image = String(reader.result)
      setEditing(prev => {
        if (!prev || prev.kind === 'founder') return prev
        return { ...prev, item: { ...prev.item, image } } as EditorState
      })
      flash('Image selected. Save changes to keep it.')
    }
    reader.readAsDataURL(file)
  }

  if (!ready) return <div className="admin-loading">Opening the studio…</div>

  if (!authenticated) {
    return (
      <main className="login-screen">
        <div className="login-image">
          <img src="/catalogue/green-living-plants.jpg" alt="Rooted Spaces natural interior" />
          <Link href="/" className="login-back">
            <ArrowLeft size={16} /> Back to the website
          </Link>
          <span className="login-image-caption">ROOTED SPACES · STUDIO PORTAL</span>
        </div>
        <div className="login-panel">
          <Link href="/" className="admin-brand">
            <img src={LOGO_SRC} alt="Rooted Spaces logo" />
            <span>
              <b>ROOTED SPACES</b>
              <small>STUDIO ADMIN</small>
            </span>
          </Link>
          <div className="login-form-wrap">
            <span className="admin-eyebrow">WELCOME BACK</span>
            <h1>
              Studio, <em>at a glance.</em>
            </h1>
            <p>Sign in to manage projects, services, Our Work gallery, founders and enquiries.</p>
            <form onSubmit={login}>
              <label>
                Email address
                <input
                  type="email"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  required
                  placeholder="admin@gmail.com"
                  autoComplete="username"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
              </label>
              {loginError && (
                <p className="login-error" role="alert">
                  {loginError}
                </p>
              )}
              <button className="admin-primary" type="submit">
                Sign in <ArrowUpRight size={16} />
              </button>
            </form>
            <div className="demo-credentials">
              <CircleHelp size={16} />
              <span>
                <b>Frontend-only admin access</b>
                <br />
                admin@gmail.com · admin@1234
              </span>
            </div>
            <p className="security-note">
              Frontend demo only. No backend or database is connected; changes stay in this browser.
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <Link className="admin-brand" href="/">
          <img src={LOGO_SRC} alt="Rooted Spaces logo" />
          <span>
            <b>ROOTED SPACES</b>
            <small>STUDIO ADMIN</small>
          </span>
        </Link>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav aria-label="Admin navigation">
          {NAV.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className={tab === label ? 'admin-nav-active' : ''}
              onClick={() => {
                setTab(label)
                setMobileNav(false)
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {label === 'Enquiries' && newCount > 0 && <i>{newCount}</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="admin-user">
            <div className="user-avatar">RS</div>
            <span>
              <b>Studio admin</b>
              <small>admin@gmail.com</small>
            </span>
            <button type="button" onClick={logout} aria-label="Sign out">
              <LogOut size={16} />
            </button>
          </div>
          <Link href="/" className="view-site-link">
            <Eye size={16} /> View public website <ArrowUpRight size={14} />
          </Link>
          <p className="sidebar-demo">
            <CircleHelp size={14} /> Frontend-only · stored in local browser
          </p>
        </div>
      </aside>
      <button
        type="button"
        className={`admin-scrim ${mobileNav ? 'show' : ''}`}
        onClick={() => setMobileNav(false)}
        aria-label="Close menu"
      />

      <main className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-toggle"
            onClick={() => setMobileNav(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
          <div className="breadcrumb">
            Studio <ChevronRight size={14} /> <b>{tab}</b>
          </div>
          <div className="topbar-right">
            <span className="live-dot" /> <span>Frontend only</span>
            <div className="top-avatar">RS</div>
          </div>
        </header>

        <div className="admin-content">
          <div className="page-heading">
            <div>
              <span className="admin-eyebrow">ROOTED SPACES · STUDIO</span>
              <h1>{tab === 'Overview' ? 'Good morning.' : tab}</h1>
              <p>
                {tab === 'Overview'
                  ? 'Overview of your multi-page website, stats, catalogue items and enquiries.'
                  : tab === 'Enquiries'
                    ? 'Review contact form submissions and update their status.'
                    : tab === 'Projects'
                      ? 'Manage the signature project and filterable portfolio on /projects.'
                      : tab === 'Services'
                        ? 'Manage all interior services shown on /services.'
                        : tab === 'Our Work'
                          ? 'Manage the gallery photos displayed on the /our-work page.'
                          : tab === 'Founders'
                            ? 'Manage founder and co-founder profiles shown on /about.'
                            : tab === 'Content'
                              ? 'Update homepage stats (270+, Est. 2017, 30+ yrs), process steps, About copy and contact info.'
                              : 'Browse all attached media and extracted Design Catalogue images.'}
              </p>
            </div>
            {tab === 'Projects' && (
              <button
                type="button"
                className="admin-primary add-button"
                onClick={() =>
                  setEditing({
                    kind: 'project',
                    item: {
                      id: crypto.randomUUID(),
                      title: '',
                      location: 'Bengaluru',
                      area: '',
                      scope: '',
                      category: 'Living',
                      image: '/catalogue/living-marble-feature-wall.jpg',
                      published: true,
                    },
                  })
                }
              >
                <Plus size={16} /> Add project
              </button>
            )}
            {tab === 'Services' && (
              <button
                type="button"
                className="admin-primary add-button"
                onClick={() =>
                  setEditing({
                    kind: 'service',
                    item: {
                      id: crypto.randomUUID(),
                      title: '',
                      description: '',
                      image: '/catalogue/service-full-home.jpg',
                      published: true,
                    },
                  })
                }
              >
                <Plus size={16} /> Add service
              </button>
            )}
            {tab === 'Our Work' && (
              <button
                type="button"
                className="admin-primary add-button"
                onClick={() =>
                  setEditing({
                    kind: 'work',
                    item: {
                      id: crypto.randomUUID(),
                      title: '',
                      caption: '',
                      category: 'Kitchens',
                      image: '/catalogue/kitchen-l-shaped-island.jpg',
                      published: true,
                    },
                  })
                }
              >
                <Plus size={16} /> Add work photo
              </button>
            )}
            {tab === 'Founders' && (
              <button
                type="button"
                className="admin-primary add-button"
                onClick={() =>
                  setEditing({
                    kind: 'founder',
                    item: {
                      id: crypto.randomUUID(),
                      name: '',
                      role: 'Co-Founder',
                      qualification: '',
                      experience: '',
                      specialization: '',
                      initials: '',
                      published: true,
                    },
                  })
                }
              >
                <Plus size={16} /> Add founder
              </button>
            )}
            {tab === 'Content' && (
              <button type="button" className="admin-secondary" onClick={resetAllDefaults}>
                <RotateCcw size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                Reset defaults
              </button>
            )}
          </div>

          {tab === 'Overview' && (
            <>
              <div className="stat-grid">
                <Stat
                  icon={FolderKanban}
                  label="Completed projects stat"
                  value={content.completedProjects}
                  detail={`Est. ${content.established} · ${content.yearsExperience} yrs exp`}
                />
                <Stat
                  icon={Images}
                  label="Our Work gallery"
                  value={workItems.filter(w => w.published).length}
                  detail={`${projects.filter(p => p.published).length} portfolio projects`}
                />
                <Stat
                  icon={Users}
                  label="Leadership team"
                  value={founders.filter(f => f.published).length}
                  detail="Founders & co-founder"
                />
                <Stat
                  icon={MessageSquareText}
                  label="Enquiries"
                  value={enquiries.length}
                  detail={`${newCount} need a response`}
                />
              </div>

              <div className="overview-grid">
                <section className="admin-panel enquiries-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Recent enquiries</h2>
                      <p>From the /contact page</p>
                    </div>
                    <button type="button" className="panel-link" onClick={() => setTab('Enquiries')}>
                      View all <ArrowUpRight size={14} />
                    </button>
                  </div>
                  {enquiries.length === 0 ? (
                    <div className="empty-state">
                      <div>
                        <MessageSquareText size={22} />
                      </div>
                      <h3>No enquiries just yet</h3>
                      <p>Messages submitted from the Contact page will appear here.</p>
                      <Link href="/contact" style={{ marginTop: 10, fontSize: 10, color: '#2E4A3C' }}>
                        Open Contact page <ArrowRight size={12} style={{ display: 'inline' }} />
                      </Link>
                    </div>
                  ) : (
                    <div className="recent-list">
                      {enquiries.slice(0, 5).map(item => (
                        <div className="recent-row" key={item.id}>
                          <div className="recent-avatar">{item.name.slice(0, 1).toUpperCase()}</div>
                          <div className="recent-person">
                            <b>{item.name}</b>
                            <span>{item.service}</span>
                          </div>
                          <StatusPill status={item.status} />
                          <span className="recent-date">
                            {new Date(item.date).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="admin-panel quick-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Quick actions</h2>
                      <p>Jump straight to any section</p>
                    </div>
                  </div>
                  <button type="button" className="quick-action" onClick={() => setTab('Our Work')}>
                    <span className="quick-icon">
                      <Images size={18} />
                    </span>
                    <span>
                      <b>Manage Our Work</b>
                      <small>{workItems.length} gallery photographs</small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                  <button type="button" className="quick-action" onClick={() => setTab('Founders')}>
                    <span className="quick-icon">
                      <Users size={18} />
                    </span>
                    <span>
                      <b>Founders & Co-Founder</b>
                      <small>{founders.map(f => f.name).join(' · ')}</small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                  <button type="button" className="quick-action" onClick={() => setTab('Content')}>
                    <span className="quick-icon">
                      <Settings2 size={18} />
                    </span>
                    <span>
                      <b>Homepage stats & process</b>
                      <small>270+ projects, Est. 2017, 10 steps</small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                  <div className="content-health">
                    <span className="health-check">
                      <Check size={15} />
                    </span>
                    <div>
                      <b>Multi-page frontend is active</b>
                      <small>Home · About · Services · Projects · Our Work · Contact</small>
                    </div>
                    <Link href="/" aria-label="Open website">
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </section>
              </div>

              <div className="analytics-grid">
                <section className="admin-panel analytics-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Enquiries over time</h2>
                      <p>Last six months (browser storage)</p>
                    </div>
                    <BarChart3 size={17} />
                  </div>
                  <div className="bar-chart">
                    {monthlySeries.map((item, index) => (
                      <div className="bar-column" key={`${item.label}-${index}`}>
                        <span className="bar-value">{item.count || ''}</span>
                        <div className="bar-track">
                          <span style={{ height: `${Math.max(4, Math.min(100, item.count * 22))}%` }} />
                        </div>
                        <small>{item.label}</small>
                      </div>
                    ))}
                  </div>
                </section>
                <section className="admin-panel analytics-panel source-panel">
                  <div className="panel-heading">
                    <div>
                      <h2>Site pages</h2>
                      <p>All pages separated cleanly</p>
                    </div>
                    <Eye size={17} />
                  </div>
                  <div className="page-links-list">
                    {[
                      ['Home & Process', '/'],
                      ['About & Founders', '/about'],
                      ['Services', '/services'],
                      ['Projects', '/projects'],
                      ['Our Work', '/our-work'],
                      ['Contact', '/contact'],
                    ].map(([name, href]) => (
                      <Link key={href} href={href}>
                        <span>{name}</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {tab === 'Enquiries' && (
            <section className="admin-panel data-panel">
              <div className="table-toolbar">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    aria-label="Search enquiries"
                    placeholder="Search name, email or service…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <span>{filteredEnquiries.length} enquiries</span>
              </div>
              {filteredEnquiries.length === 0 ? (
                <div className="empty-state">
                  <div>
                    <MessageSquareText size={22} />
                  </div>
                  <h3>{enquiries.length ? 'No matching enquiries' : 'No enquiries just yet'}</h3>
                  <p>{enquiries.length ? 'Try a different search term.' : 'Contact form submissions will appear here.'}</p>
                </div>
              ) : (
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>CONTACT</th>
                        <th>SERVICE</th>
                        <th>PROPERTY</th>
                        <th>DATE</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEnquiries.map(item => (
                        <tr key={item.id}>
                          <td>
                            <b>{item.name}</b>
                            <small>
                              {item.email}
                              <br />
                              {item.phone}
                            </small>
                          </td>
                          <td>{item.service}</td>
                          <td>
                            {item.property}
                            <small>{item.budget}</small>
                          </td>
                          <td>{new Date(item.date).toLocaleDateString()}</td>
                          <td>
                            <select
                              className="status-select"
                              aria-label={`Status for ${item.name}`}
                              value={item.status}
                              onChange={e =>
                                saveEnquiries(
                                  enquiries.map(row =>
                                    row.id === item.id ? { ...row, status: e.target.value } : row
                                  )
                                )
                              }
                            >
                              {STATUSES.map(status => (
                                <option key={status}>{status}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {tab === 'Projects' && (
            <section className="admin-panel data-panel">
              <div className="table-toolbar">
                <div>
                  <b>Portfolio projects</b>
                  <span className="muted-inline"> · {projects.length} items</span>
                </div>
                <span>Displayed on /projects</span>
              </div>
              <div className="manage-grid">
                {projects.map(project => (
                  <article className="manage-card" key={project.id}>
                    <div className="manage-image">
                      {project.image ? (
                        <img src={project.image} alt={project.title} />
                      ) : (
                        <div className="image-empty">
                          <FileImage />
                        </div>
                      )}
                      <span className={`publish-badge ${project.published ? '' : 'unpublished'}`}>
                        {project.featured ? 'Featured · ' : ''}
                        {project.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className="manage-card-body">
                      <div className="manage-category">
                        {project.category} · {project.area}
                      </div>
                      <h3>{project.title || 'Untitled project'}</h3>
                      <p>{project.location}</p>
                      <div className="manage-actions">
                        <button type="button" onClick={() => setEditing({ kind: 'project', item: project })}>
                          Edit details
                        </button>
                        <button
                          type="button"
                          className="delete-button"
                          aria-label={`Delete ${project.title}`}
                          onClick={() => {
                            if (window.confirm(`Delete “${project.title}”?`))
                              saveProjects(projects.filter(p => p.id !== project.id))
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="publish-toggle"
                          onClick={() =>
                            saveProjects(
                              projects.map(p =>
                                p.id === project.id ? { ...p, published: !p.published } : p
                              )
                            )
                          }
                        >
                          {project.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'Services' && (
            <section className="admin-panel data-panel">
              <div className="table-toolbar">
                <div>
                  <b>Studio services</b>
                  <span className="muted-inline"> · {services.length} items</span>
                </div>
                <span>Displayed on /services</span>
              </div>
              <div className="manage-grid service-manage-grid">
                {services.map(service => (
                  <article className="manage-card" key={service.id}>
                    <div className="manage-image">
                      {service.image ? (
                        <img src={service.image} alt={service.title} />
                      ) : (
                        <div className="image-empty">
                          <FileImage />
                        </div>
                      )}
                      <span className={`publish-badge ${service.published ? '' : 'unpublished'}`}>
                        {service.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className="manage-card-body">
                      <h3>{service.title || 'Untitled service'}</h3>
                      <p>{service.description}</p>
                      <div className="manage-actions">
                        <button type="button" onClick={() => setEditing({ kind: 'service', item: service })}>
                          Edit details
                        </button>
                        <button
                          type="button"
                          className="delete-button"
                          aria-label={`Delete ${service.title}`}
                          onClick={() => {
                            if (window.confirm(`Delete “${service.title}”?`))
                              saveServices(services.filter(s => s.id !== service.id))
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="publish-toggle"
                          onClick={() =>
                            saveServices(
                              services.map(s =>
                                s.id === service.id ? { ...s, published: !s.published } : s
                              )
                            )
                          }
                        >
                          {service.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'Our Work' && (
            <section className="admin-panel data-panel">
              <div className="table-toolbar" style={{ flexWrap: 'wrap' }}>
                <div>
                  <b>Our Work gallery</b>
                  <span className="muted-inline"> · {visibleWork.length} items</span>
                </div>
                <div className="project-filters">
                  {workCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={workFilter === cat ? 'filter-active' : ''}
                      onClick={() => setWorkFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="manage-grid">
                {visibleWork.map(item => (
                  <article className="manage-card" key={item.id}>
                    <div className="manage-image">
                      {item.image ? (
                        <img src={item.image} alt={item.title} />
                      ) : (
                        <div className="image-empty">
                          <FileImage />
                        </div>
                      )}
                      <span className={`publish-badge ${item.published ? '' : 'unpublished'}`}>
                        {item.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className="manage-card-body">
                      <div className="manage-category">{item.category}</div>
                      <h3>{item.title || 'Untitled photo'}</h3>
                      <p>{item.caption}</p>
                      <div className="manage-actions">
                        <button type="button" onClick={() => setEditing({ kind: 'work', item })}>
                          Edit details
                        </button>
                        <button
                          type="button"
                          className="delete-button"
                          aria-label={`Delete ${item.title}`}
                          onClick={() => {
                            if (window.confirm(`Delete “${item.title}” from Our Work?`))
                              saveWork(workItems.filter(w => w.id !== item.id))
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="publish-toggle"
                          onClick={() =>
                            saveWork(
                              workItems.map(w =>
                                w.id === item.id ? { ...w, published: !w.published } : w
                              )
                            )
                          }
                        >
                          {item.published ? 'Unpublish' : 'Publish'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'Founders' && (
            <section className="admin-panel data-panel">
              <div className="table-toolbar">
                <div>
                  <b>Founders & Co-Founder</b>
                  <span className="muted-inline"> · {founders.length} profiles</span>
                </div>
                <span>Displayed on /about</span>
              </div>
              <div className="manage-grid">
                {founders.map(founder => (
                  <article className="manage-card" key={founder.id}>
                    <div className="manage-founder-head">
                      <span>{founder.initials || founder.name.slice(0, 2).toUpperCase()}</span>
                      <span className={`publish-badge ${founder.published ? '' : 'unpublished'}`}>
                        {founder.published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className="manage-card-body">
                      <div className="manage-category">{founder.role}</div>
                      <h3>{founder.name || 'Unnamed'}</h3>
                      <p style={{ minHeight: 20, fontWeight: 600, color: '#2E4A3C' }}>
                        {founder.qualification}
                      </p>
                      <p style={{ marginTop: 4 }}>{founder.experience}</p>
                      {founder.specialization && (
                        <p style={{ marginTop: 6, color: '#2E4A3C' }}>
                          <b>Specialized in:</b> {founder.specialization}
                        </p>
                      )}
                      <div className="manage-actions">
                        <button type="button" onClick={() => setEditing({ kind: 'founder', item: founder })}>
                          Edit profile
                        </button>
                        <button
                          type="button"
                          className="delete-button"
                          aria-label={`Delete ${founder.name}`}
                          onClick={() => {
                            if (window.confirm(`Remove “${founder.name}”?`))
                              saveFounders(founders.filter(f => f.id !== founder.id))
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                        <button
                          type="button"
                          className="publish-toggle"
                          onClick={() =>
                            saveFounders(
                              founders.map(f =>
                                f.id === founder.id ? { ...f, published: !f.published } : f
                              )
                            )
                          }
                        >
                          {founder.published ? 'Hide' : 'Show'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {tab === 'Content' && <ContentManager content={content} onSave={saveContent} />}
          {tab === 'Media' && (
            <MediaLibrary
              projects={projects}
              services={services}
              workItems={workItems}
              flash={flash}
            />
          )}
        </div>
      </main>

      {editing && (
        <div
          className="editor-backdrop"
          role="presentation"
          onClick={e => {
            if (e.target === e.currentTarget) setEditing(null)
          }}
        >
          <section className="editor-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title">
            <div className="editor-heading">
              <div>
                <span className="admin-eyebrow">WEBSITE CONTENT</span>
                <h2 id="editor-title">
                  {editing.kind === 'project'
                    ? 'Project details'
                    : editing.kind === 'service'
                      ? 'Service details'
                      : editing.kind === 'work'
                        ? 'Our Work photo'
                        : 'Founder / Co-Founder'}
                </h2>
              </div>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close editor">
                <X />
              </button>
            </div>
            <form onSubmit={saveModal}>
              {editing.kind === 'founder' ? (
                <>
                  <div className="editor-row">
                    <label>
                      Full name
                      <input name="name" defaultValue={editing.item.name} required />
                    </label>
                    <label>
                      Role
                      <select name="role" defaultValue={editing.item.role}>
                        <option>Founder</option>
                        <option>Co-Founder</option>
                        <option>Principal Designer</option>
                      </select>
                    </label>
                  </div>
                  <div className="editor-row">
                    <label>
                      Initials (for monogram)
                      <input name="initials" maxLength={3} defaultValue={editing.item.initials} placeholder="e.g. DV" />
                    </label>
                    <label>
                      One-line qualification
                      <input
                        name="qualification"
                        defaultValue={editing.item.qualification}
                        required
                        placeholder="e.g. BE Civil (VTU) · PG Diploma in Interior Design (BSD)"
                      />
                    </label>
                  </div>
                  <label>
                    Brief experience
                    <textarea
                      name="experience"
                      rows={2}
                      defaultValue={editing.item.experience}
                      required
                      placeholder="Short brief of years and focus areas"
                    />
                  </label>
                  <label>
                    Specialized in
                    <input
                      name="specialization"
                      defaultValue={editing.item.specialization}
                      required
                      placeholder="e.g. Architectural design, spatial planning & design development"
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    Title
                    <input name="title" defaultValue={editing.item.title} required />
                  </label>
                  {editing.kind === 'project' && (
                    <>
                      <label>
                        Location
                        <input name="location" defaultValue={editing.item.location} required />
                      </label>
                      <div className="editor-row">
                        <label>
                          Area
                          <input
                            name="area"
                            defaultValue={editing.item.area}
                            placeholder="e.g. 5,500 sq ft"
                          />
                        </label>
                        <label>
                          Category
                          <select name="category" defaultValue={editing.item.category}>
                            <option>Villa</option>
                            <option>Living</option>
                            <option>Kitchen</option>
                            <option>Wardrobe</option>
                            <option>Bedroom</option>
                            <option>Detail</option>
                            <option>Other</option>
                          </select>
                        </label>
                      </div>
                      <label>
                        Scope and details
                        <textarea name="scope" defaultValue={editing.item.scope} rows={3} />
                      </label>
                      <label style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <input
                          type="checkbox"
                          name="featured"
                          defaultChecked={Boolean(editing.item.featured)}
                          style={{ width: 'auto' }}
                        />
                        Feature as Signature Project on /projects
                      </label>
                    </>
                  )}
                  {editing.kind === 'service' && (
                    <label>
                      Description
                      <textarea
                        name="description"
                        defaultValue={editing.item.description}
                        rows={3}
                        required
                      />
                    </label>
                  )}
                  {editing.kind === 'work' && (
                    <>
                      <label>
                        Category
                        <select name="category" defaultValue={editing.item.category}>
                          <option>Signature Villa</option>
                          <option>Kitchens</option>
                          <option>Wardrobes</option>
                          <option>Living & Pooja</option>
                          <option>Bedrooms & Study</option>
                          <option>Factory & Craft</option>
                          <option>Studio Gallery</option>
                        </select>
                      </label>
                      <label>
                        Caption
                        <textarea name="caption" defaultValue={editing.item.caption} rows={2} required />
                      </label>
                    </>
                  )}
                  <label>
                    Image path or URL
                    <input
                      name="image"
                      value={editing.item.image}
                      onChange={e => {
                        const val = e.target.value
                        setEditing(prev => {
                          if (!prev || prev.kind === 'founder') return prev
                          return { ...prev, item: { ...prev.item, image: val } } as EditorState
                        })
                      }}
                      placeholder="/catalogue/... or paste image URL"
                    />
                  </label>
                  <label className="upload-control">
                    <Upload size={16} /> Upload an image from this device
                    <input type="file" accept="image/*" onChange={uploadImage} />
                  </label>
                  {editing.item.image && (
                    <div className="editor-preview">
                      <img src={editing.item.image} alt="Selected content preview" />
                    </div>
                  )}
                </>
              )}
              <div className="editor-actions">
                <button type="button" className="admin-secondary" onClick={() => setEditing(null)}>
                  Cancel
                </button>
                <button type="submit" className="admin-primary">
                  Save changes <Check size={15} />
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {toast && (
        <div role="status" className="admin-toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: typeof Leaf
  label: string
  value: string | number
  detail: string
}) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <Icon size={18} />
      </div>
      <b className="stat-number">{value}</b>
      <span className="stat-detail">{detail}</span>
    </article>
  )
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className={`status-pill status-${status.toLowerCase().replaceAll(' ', '-')}`}>
      {status}
    </span>
  )
}

function ContentManager({
  content,
  onSave,
}: {
  content: SiteContent
  onSave: (next: SiteContent) => void
}) {
  const [draft, setDraft] = useState<SiteContent>(content)
  useEffect(() => {
    setDraft(content)
  }, [content])

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const syncedStats = [
      { id: 'completed', value: draft.completedProjects, label: 'Completed projects' },
      { id: 'established', value: draft.established, label: 'Studio established' },
      { id: 'experience', value: draft.yearsExperience, label: 'Years combined experience' },
      { id: 'factory', value: draft.factoryLabel, label: 'Factory manufacturing' },
    ]
    onSave({ ...draft, stats: syncedStats })
  }

  return (
    <form className="admin-panel content-form" onSubmit={submit}>
      <div className="content-module-head">
        <div>
          <h2>Homepage, Stats, Process & Studio Details</h2>
          <p>Edit all copy, key studio numbers (270+, Est. 2017, 30+ yrs) and the 10-step process.</p>
        </div>
        <span className="content-tag">FRONTEND LOCAL</span>
      </div>

      <div className="content-form-grid">
        <label>
          Hero headline (line 1)
          <input
            value={draft.headline}
            onChange={e => setDraft({ ...draft, headline: e.target.value })}
          />
        </label>
        <label>
          Hero headline emphasis (line 2)
          <input
            value={draft.headlineEmphasis}
            onChange={e => setDraft({ ...draft, headlineEmphasis: e.target.value })}
          />
        </label>
        <label className="span-two">
          Hero introduction
          <textarea
            rows={2}
            value={draft.description}
            onChange={e => setDraft({ ...draft, description: e.target.value })}
          />
        </label>

        <label>
          Completed projects (Home stat)
          <input
            value={draft.completedProjects}
            onChange={e => setDraft({ ...draft, completedProjects: e.target.value })}
            placeholder="270+"
          />
        </label>
        <label>
          Studio established (Home stat)
          <input
            value={draft.established}
            onChange={e => setDraft({ ...draft, established: e.target.value })}
            placeholder="2017"
          />
        </label>
        <label>
          Years of experience (Home stat)
          <input
            value={draft.yearsExperience}
            onChange={e => setDraft({ ...draft, yearsExperience: e.target.value })}
            placeholder="30+"
          />
        </label>
        <label>
          Factory highlight (Home stat)
          <input
            value={draft.factoryLabel}
            onChange={e => setDraft({ ...draft, factoryLabel: e.target.value })}
            placeholder="In-house"
          />
        </label>

        <label className="span-two">
          About page heading
          <input
            value={draft.aboutTitle}
            onChange={e => setDraft({ ...draft, aboutTitle: e.target.value })}
          />
        </label>
        <label className="span-two">
          About page lead paragraph
          <textarea
            rows={3}
            value={draft.aboutLead}
            onChange={e => setDraft({ ...draft, aboutLead: e.target.value })}
          />
        </label>
        <label className="span-two">
          About page body paragraph
          <textarea
            rows={2}
            value={draft.aboutBody}
            onChange={e => setDraft({ ...draft, aboutBody: e.target.value })}
          />
        </label>
        <label className="span-two">
          Leadership combined experience note
          <input
            value={draft.combinedExperienceNote}
            onChange={e => setDraft({ ...draft, combinedExperienceNote: e.target.value })}
          />
        </label>

        <label>
          Studio phone
          <input value={draft.phone} onChange={e => setDraft({ ...draft, phone: e.target.value })} />
        </label>
        <label>
          Studio email
          <input
            type="email"
            value={draft.email}
            onChange={e => setDraft({ ...draft, email: e.target.value })}
          />
        </label>
        <label>
          Instagram profile URL
          <input type="url" value={draft.instagramUrl} onChange={e => setDraft({ ...draft, instagramUrl: e.target.value })} />
        </label>
        <label>
          Facebook page URL
          <input type="url" value={draft.facebookUrl} onChange={e => setDraft({ ...draft, facebookUrl: e.target.value })} />
        </label>
        <label className="span-two">
          Office / factory address
          <textarea
            rows={2}
            value={draft.address}
            onChange={e => setDraft({ ...draft, address: e.target.value })}
          />
        </label>
      </div>

      <div className="content-modules">
        <h3>Homepage Process Steps ({draft.processSteps.length})</h3>
        <div className="process-editor-list">
          {draft.processSteps.map((step, idx) => (
            <div key={step.id} className="process-editor-row">
              <span>{String(idx + 1).padStart(2, '0')}</span>
              <input
                value={step.title}
                onChange={e =>
                  setDraft({
                    ...draft,
                    processSteps: draft.processSteps.map(s =>
                      s.id === step.id ? { ...s, title: e.target.value } : s
                    ),
                  })
                }
                placeholder="Step title"
              />
              <input
                value={step.description}
                onChange={e =>
                  setDraft({
                    ...draft,
                    processSteps: draft.processSteps.map(s =>
                      s.id === step.id ? { ...s, description: e.target.value } : s
                    ),
                  })
                }
                placeholder="Step description"
              />
            </div>
          ))}
        </div>
      </div>

      <button type="submit" className="admin-primary" style={{ marginTop: 22 }}>
        <Check size={15} /> Save all content & stats
      </button>
    </form>
  )
}

function MediaLibrary({
  projects,
  services,
  workItems,
  flash,
}: {
  projects: Project[]
  services: Service[]
  workItems: WorkItem[]
  flash: (msg: string) => void
}) {
  const uniquePaths = new Set<string>()
  const items = [
    ...catalogueAssets.map(a => ({ name: a.label, image: a.path, label: `Catalogue · ${a.category}` })),
    ...projects.map(p => ({ name: p.title, image: p.image, label: `Project · ${p.category}` })),
    ...services.map(s => ({ name: s.title, image: s.image, label: 'Service' })),
    ...workItems.map(w => ({ name: w.title, image: w.image, label: `Our Work · ${w.category}` })),
  ].filter(item => {
    if (!item.image || uniquePaths.has(item.image)) return false
    uniquePaths.add(item.image)
    return true
  })

  return (
    <section className="admin-panel data-panel">
      <div className="table-toolbar">
        <div>
          <b>Extracted Catalogue & Site Media</b>
          <span className="muted-inline"> · {items.length} unique images</span>
        </div>
        <span>Click copy to reuse any image path</span>
      </div>
      <div className="media-grid">
        {items.map((item, i) => (
          <article className="media-card" key={`${item.image}-${i}`}>
            <img src={item.image} alt={item.name} loading="lazy" />
            <div>
              <b>{item.name}</b>
              <span>{item.label}</span>
              {item.image.startsWith('/') && (
                <button
                  type="button"
                  className="media-copy-btn"
                  onClick={() => {
                    navigator.clipboard?.writeText(item.image)
                    flash(`Copied ${item.image}`)
                  }}
                >
                  <Copy size={11} /> Copy path
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
