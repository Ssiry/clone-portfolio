
import { useState, useCallback } from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import AnimatedContent from './components/ui/AnimatedContent'
import About from './sections/About'
import LetterGlitch from './components/ui/Background'
import Preloader from './components/layout/PreLoader'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Process from './sections/Process'



function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false)
  }, [])
  return (
    <>
      {isLoading === true ?
        <Preloader onComplete={handleLoadingComplete} />
        :

        <main className="min-h-screen  text-[#f8f7f2]">

          <div style={{ width: '100%', height: '100%', position: 'absolute', left: 0, top: 0, zIndex: -1, overflow: 'hidden' }}>

            <LetterGlitch
              glitchColors={["#ffffff", "#036e65"]}
              glitchAmount={0.5}
              speed={1.3}
              flow={0.68}
              clickEffect="burst"
              baseColor="#ffffff"
              fontSize={14}
              spacing={0.6}
              density={0.9}
              baseOpacity={0.14}
              smooth
              edgeFade={0.06}
              centerFade={0}
              interactive
              cursorRadius={120}
              intro
              lightMode={false}
              fontFamily="'Press Start 2P', ui-monospace, monospace"
              characters="⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵"
            />
          </div>


          <Navbar />


          <Hero />

          <AnimatedContent
            distance={100}
            direction="vertical"
            duration={1.20}
            ease="power3.out"
            blur={0.5}
            stagger={0.08}
            threshold={0.1}
          >
            <About />
          </AnimatedContent>

          <Skills />

          <Projects />
          <Experience />
          <Process />
          <Contact />

        </main>
      }
    </>
  )

}

export default App
