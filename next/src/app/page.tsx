'use client';

import Image from "next/image";
import { useState } from "react";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({ subsets: ["latin"] });

export default function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) {
      setErrorMessage('Por favor, completa los campos requeridos.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al procesar la solicitud.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error: any) {
      setErrorMessage(error.message || 'Error inesperado.');
      setStatus('error');
    }
  };

  return (
    <div className={`coming-soon-container ${quicksand.className}`}>
      <header className="header-animate mb-8 z-20">
        <Image
          src="/imgs/logo-stacked-sin-fondo.png"
          alt="Zaphira Bebes Logo"
          width={250}
          height={100}
          priority
          className="logo-img"
        />
      </header>

      <main className="main-content">
        <div className="glass-card">
          <span className="badge-label">Próximamente</span>
          <h1 className="title-text">¡Nuestro nuevo sitio web estará disponible pronto!</h1>
          <p className="subtitle-text">Estamos preparando una tienda online hermosa con la mejor ropita para tu bebé.</p>

          <div className="mt-8">
            {status !== 'success' && (
              <>
                <p className="form-instruction">Déjanos tu correo y te avisaremos cuando estemos en línea:</p>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Tu correo electrónico"
                      required
                      className="form-input"
                    />
                  </div>
                  <div>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="¿Tienes alguna consulta? (Opcional)"
                      rows={3}
                      className="form-input"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? 'Enviando...' : 'Avisarme'}
                    {status !== 'loading' && <span className="submit-arrow">→</span>}
                  </button>
                </form>
              </>
            )}

            {status === 'success' && (
              <div className="form-message success">
                  <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 6L9 17l-5-5"></path>
                  </svg>
                  ¡Gracias! Te avisaremos cuando estemos listos.
              </div>
            )}

            {status === 'error' && (
              <div className="form-message error">
                {errorMessage}
              </div>
            )}
          </div>
        </div>
      </main>

      <div className="decorative-circles line-1"></div>
      <div className="decorative-circles line-2"></div>
    </div>
  );
}
