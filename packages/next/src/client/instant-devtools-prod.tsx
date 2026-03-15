import { startTransition } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import {
  lock,
  unlock,
  useInstantNavCookieState,
  formatRoutePattern,
} from '../next-devtools/shared/instant-navs-cookie'

const LABELS = {
  pending: 'Client navigation',
  spa: 'Client navigation',
  mpa: 'Page load',
}

const DESCRIPTIONS = {
  pending:
    'Click any link in your app to view the prefetched UI for that page.',
  spa: "You're viewing the prefetched UI for the previous navigation to the current URL.",
  mpa: "You're viewing the pre-rendered static UI for the current URL.",
}

function InstantNavigationToggle() {
  const cookieData = useInstantNavCookieState()
  const cookieState = cookieData?.state ?? null
  const isIdle = cookieState === null
  const isLocked = cookieState === 'spa' || cookieState === 'mpa'

  return (
    <div style={styles.card}>
      <div style={styles.header}>Instant Navigation Inspector</div>

      {isIdle ? (
        <>
          <div style={styles.section}>
            <div>
              <div style={styles.label}>Page load</div>
              <p style={styles.description}>View the initial static UI.</p>
            </div>
            <button
              style={styles.button}
              onClick={() => {
                lock()
                window.location.reload()
              }}
              type="button"
            >
              Reload
            </button>
          </div>
          <div style={styles.sectionLast}>
            <div>
              <div style={styles.label}>Client navigation</div>
              <p style={styles.description}>Freeze the next navigation.</p>
            </div>
            <button style={styles.button} onClick={lock} type="button">
              Start
            </button>
          </div>
        </>
      ) : (
        <div style={styles.body}>
          <div style={styles.label}>{LABELS[cookieState]}</div>
          {cookieData !== null && cookieData.state === 'spa' && (
            <div style={styles.routeRows}>
              <div style={styles.routeRow}>
                <span style={styles.routeLabel}>From:</span>
                <span style={styles.routeValue}>
                  {formatRoutePattern(cookieData.fromTree)}
                </span>
              </div>
              <div style={styles.routeRow}>
                <span style={styles.routeLabel}>To:</span>
                <span style={styles.routeValue}>
                  {cookieData.toTree !== null ? (
                    formatRoutePattern(cookieData.toTree)
                  ) : (
                    <span style={styles.skeleton} />
                  )}
                </span>
              </div>
            </div>
          )}
          <p style={styles.helperText}>{DESCRIPTIONS[cookieState]}</p>
        </div>
      )}

      {!isIdle && (
        <div style={styles.footer}>
          <button style={styles.footerButton} onClick={unlock} type="button">
            {isLocked ? 'Continue rendering' : 'Reset'}
          </button>
        </div>
      )}
    </div>
  )
}

let isMounted = false

export function renderInstantDevTools(): void {
  if (!isMounted) {
    const script = document.createElement('script')
    script.style.display = 'block'
    script.style.position = 'absolute'
    script.setAttribute('data-next-instant-devtools', 'true')

    const container = document.createElement('next-instant-devtools')

    script.appendChild(container)
    document.body.appendChild(script)

    const root = createRoot(container, {
      identifierPrefix: 'nidt-',
      onDefaultTransitionIndicator: () => () => {},
    })

    const shadowRoot = container.attachShadow({ mode: 'open' })

    startTransition(() => {
      root.render(createPortal(<InstantNavigationToggle />, shadowRoot))
    })

    isMounted = true
  }
}

const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'

const styles = {
  card: {
    position: 'fixed',
    bottom: 16,
    right: 16,
    zIndex: 9999,
    width: 280,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.06)',
    fontFamily: FONT,
    fontSize: 14,
    color: '#111',
    overflow: 'hidden',
  },
  header: {
    padding: '10px 16px',
    fontWeight: 600,
    fontSize: 13,
    color: '#666',
    borderBottom: '1px solid #e5e5e5',
    letterSpacing: '0.02em',
  },
  section: {
    padding: '12px 16px',
    borderBottom: '1px solid #e5e5e5',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  sectionLast: {
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 500,
    color: '#111',
    margin: 0,
  },
  description: {
    fontSize: 13,
    color: '#666',
    margin: '2px 0 0',
  },
  body: {
    padding: '12px 16px',
  },
  helperText: {
    fontSize: 13,
    color: '#666',
    margin: '6px 0 0',
    lineHeight: 1.5,
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '5px 10px',
    background: '#fff',
    border: '1px solid #e5e5e5',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 400,
    color: '#111',
    cursor: 'pointer',
    fontFamily: FONT,
    flexShrink: 0,
  },
  footer: {
    padding: 8,
    borderTop: '1px solid #e5e5e5',
  },
  footerButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: 6,
    background: '#fff',
    border: '1px solid #e5e5e5',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 500,
    color: '#111',
    cursor: 'pointer',
    fontFamily: FONT,
  },
  routeRows: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    marginTop: 8,
  },
  routeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 13,
  },
  routeLabel: {
    color: '#666',
    fontWeight: 500,
    flexShrink: 0,
  },
  routeValue: {
    color: '#111',
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSize: 12,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  skeleton: {
    display: 'inline-block',
    width: 60,
    height: 12,
    borderRadius: 4,
    background: '#e5e5e5',
    verticalAlign: 'middle',
  },
} as const
