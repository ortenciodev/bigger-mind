import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'BIGGER MIND: tecnologia que gera resultados reais para o seu negócio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, color: 'white', background: 'linear-gradient(135deg, #020818 40%, #2b1566)' }}>
        <div style={{ fontSize: 32, color: '#00D4FF', letterSpacing: 8 }}>BIGGER MIND</div>
        <div style={{ fontSize: 82, marginTop: 30, lineHeight: 1.1, maxWidth: 950 }}>Tecnologia que gera resultados reais para o seu negócio</div>
        <div style={{ fontSize: 30, marginTop: 34, opacity: 0.7 }}>Websites · Landing pages · Sistemas · Integrações · Software</div>
      </div>
    ),
    size,
  )
}
