export function CodeVisual() {
  return (
    <div className="code-visual" aria-label="Ilustração visual de código">
      <div className="code-window">
        <div className="code-window-bar">
          <span></span>
          <span></span>
          <span></span>
          <b>portfolio.ts</b>
        </div>
        <div className="code-lines" aria-hidden="true">
          <div><i>1</i><code><em>const</em> objetivo = <strong>'crescer'</strong></code></div>
          <div><i>2</i><code><em>const</em> foco = <strong>'software'</strong></code></div>
          <div><i>3</i><code></code></div>
          <div><i>4</i><code><em>function</em> <span>contribuir</span>() {'{'}</code></div>
          <div><i>5</i><code>&nbsp;&nbsp;<em>return</em> <strong>'dedicação + aprendizado'</strong></code></div>
          <div><i>6</i><code>{'}'}</code></div>
        </div>
      </div>
      <div className="floating-badge badge-top"><span>JS</span><b>JavaScript</b></div>
      <div className="floating-badge badge-bottom"><span>RX</span><b>React</b></div>
    </div>
  )
}
