/**
 * REACT COMPONENT - HERRAMIENTAS GLOBALES
 */
const { useState } = React;

function ToolsHub() {
    const [abierto, setAbierto] = useState(false);
    const [herramientaActiva, setHerramientaActiva] = useState(null);

    const herramientas = [
        { id: 'calc', icon: 'fa-calculator', name: 'Calculadora' },
        { id: 'voz', icon: 'fa-microphone', name: 'Comando de Voz' },
        { id: 'cal', icon: 'fa-calendar-alt', name: 'Calendario' },
        { id: 'rev', icon: 'fa-star', name: 'Testimonios' }
    ];

    return (
        <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 1500 }}>
            {abierto && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '15px', alignItems: 'center' }}>
                    {herramientas.map(h => (
                        <button key={h.id} 
                                onClick={() => setHerramientaActiva(h.name)} 
                                className="btn-primary" 
                                style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0 }}
                                title={h.name}>
                            <i className={`fas ${h.icon}`}></i>
                        </button>
                    ))}
                </div>
            )}
            
            <button className="btn-primary" 
                    onClick={() => setAbierto(!abierto)} 
                    style={{ borderRadius: '50%', width: '65px', height: '65px', fontSize: '24px', padding: 0, boxShadow: '0 5px 15px rgba(0,150,136,0.4)' }}>
                <i className="fas fa-wrench"></i>
            </button>
            
            {herramientaActiva && (
                <div style={{ position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
                    <div style={{ background: 'var(--surface-color)', padding: '30px', borderRadius: '15px', width: '90%', maxWidth: '400px', textAlign: 'center' }}>
                        <h3 style={{ color: 'var(--primary)', marginBottom: '20px' }}>{herramientaActiva}</h3>
                        <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>Módulo {herramientaActiva} activo.</p>
                        <button onClick={() => setHerramientaActiva(null)} className="btn-primary w-100">Cerrar</button>
                    </div>
                </div>
            )}
        </div>
    );
}

ReactDOM.render(<ToolsHub />, document.getElementById('tools-root'));