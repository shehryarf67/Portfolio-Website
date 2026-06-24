import { Background } from './components/Background'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export function App() {
  return (
    <>
      {/* CSS aura (z-0) and the R3F canvas (z-1) sit behind the content (z-2). */}
      <div className="aura" />
      <Background />
      <Nav />
      <div className="stage" id="top">
        <Hero />
        <Work />
        <About />
        <Stack />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
