import React, { useRef, useEffect } from 'react'
import card from '../assets/card.png'
import logo from '../assets/logo.png'
import hero from '../assets/hero.png'
import runPikachu from '../assets/run-pikachu.gif'
import charizardcard from '../assets/charizardcard.jpg'
import './PokeMarketHome.css'

export default function PokeMarketHome() {
  const boxRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const box = boxRef.current
    const img = imgRef.current
    if (!box || !img) return

    let current = { rx: 0, ry: 0, tz: 0 }
    let target = { rx: 0, ry: 0, tz: 0 }
    let raf = null

    function lerp(a, b, t) { return a + (b - a) * t }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }

    function animate() {
      current.rx = lerp(current.rx, target.rx, 0.12)
      current.ry = lerp(current.ry, target.ry, 0.12)
      current.tz = lerp(current.tz, target.tz, 0.12)

      box.style.transform = `perspective(1400px) rotateX(${current.rx}deg) rotateY(${current.ry}deg)`
      img.style.transform = `translateZ(${current.tz}px) scale(1.02)`
      box.style.boxShadow = `${-current.ry * 2}px ${current.rx * 2}px 40px rgba(12,20,30,0.35)`

      raf = requestAnimationFrame(animate)
    }
    animate()

    function handleMove(e) {
      const ev = e.touches ? e.touches[0] : e
      const rect = box.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = (ev.clientX - cx) / (rect.width / 2)
      const dy = (ev.clientY - cy) / (rect.height / 2)
      target.rx = clamp(-dy * 14, -14, 14)
      target.ry = clamp(dx * 14, -14, 14)
      target.tz = clamp((1 - Math.abs(dx) * 0.9) * 40, 0, 40)
    }

    function handleLeave() {
      target.rx = 0
      target.ry = 0
      target.tz = 0
    }

    box.addEventListener('mousemove', handleMove)
    box.addEventListener('touchmove', (ev) => handleMove(ev.touches[0]), { passive: true })
    box.addEventListener('mouseleave', handleLeave)
    box.addEventListener('touchend', handleLeave)

    return () => {
      cancelAnimationFrame(raf)
      box.removeEventListener('mousemove', handleMove)
      box.removeEventListener('touchmove', (ev) => handleMove(ev.touches[0]))
      box.removeEventListener('mouseleave', handleLeave)
      box.removeEventListener('touchend', handleLeave)
    }
  }, [])

  return (
    <div className="poke-page">
      <header className="site-header">
        <img src={logo} alt="logo" className="logo" />
        <nav className="nav">
          <a>HOME</a>
          <a>BUY</a>
          <a>SELL</a>
          <a>TRADE</a>
        </nav>
      </header>

      <main className="hero-section">
        <div className="hero-content">
          <h1 className="title">THE POKEMARKET</h1>
          <p className="subtitle">
            <span className="initial">Y</span>
            our <span className="accent">marketplace</span> to buy sell and trade cards
          </p>
        </div>

        <div className="card-box" ref={boxRef}>
          <img src={card} alt="card" ref={imgRef} />
        </div>
      </main>

      <section className="promo">
        <div className="promo-box">

          {/* clouds/grass scene */}
          <div className="scene">
            <div className="clouds-back" />

            <div className="clouds-front">
              <div className="cloud-front-a" />
              <div className="cloud-front-b" />
            </div>

            <div className="grass-layer grass-a" />
            <div className="grass-layer grass-b" />

            <img src={runPikachu} alt="pikachu running" className="pikachu-run" />
          </div>

          {/* promo text / button (centered) */}
          <div className="promo-content">
            <h2>
              Browse the extensive library of pokemon cards, booster packs and other collectibles
            </h2>
            <button className="btn">BUY NOW</button>
          </div>

          {/* right-side card box */}
          <div className="promo-card-box">
  <img src={charizardcard} className="card-img card-default" />
</div>

        </div>
      </section>
    </div>
  )
}
