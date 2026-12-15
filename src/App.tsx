
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import AnimatedContent from './components/ui/AnimatedContent'
import About from './sections/About'
import LetterGlitch from './components/ui/Background'
// import TextCursor from './components/ui/HelloEffect';
// import CircularText from './components/ui/CirlcelButton'
// import ProfileImg from './components/ui/ProfileImg'
import { useState, useCallback } from 'react'
import Preloader from './components/layout/PreLoader'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Process from './sections/Process'



// import { MdMusicNote } from "react-icons/md";
{/* <MdMusicNote /> */ }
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

          {/* <div
        style={{
          position: 'absolute',
          bottom: '0',
          right: '0',
          transform: 'translate(-10%, -10%)',
          zIndex: 2,
        }}
      >
        <ProfileImg
          width={120}
          height={120}
          style={{ position: 'absolute', bottom: '0', right: '0', transform: 'translate(-33%, -33%)', zIndex: 2 }}
        />
        <CircularText
          text="HASSAN*ASSERY*PICTURE*"
          onHover="speedUp"
          direction="clockwise"
          spinDuration={20}
          size={200}
          fontSize={24}
          draggable
          hoverTilt={20}
          className="absolute bottom-0 right-0 z-10 cursor-pointer select-none"
          tilt={0}
          fontWeight={900}
          letterSpacing={0}
          startAngle={0}
          repeat={1}
          fill
          ring
        />

      </div> */}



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



          {/* <AnimatedContent
            distance={100}
            direction="vertical"
            duration={1.20}
            ease="power3.out"
            blur={0.5}
            stagger={0.08}
            threshold={0.1}
          >


            <section id="projects" className="min-h-screen px-6 py-24">
              <div className="mx-auto max-w-7xl ">
                <p className="text-sm uppercase tracking-widest text-[#36a99a]">
                  03 / Projects
                </p>
                <h2 className="mt-5 text-4xl font-semibold">
                  More than just writing code.
                </h2>
                <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                  I approach development by understanding the complete
                  product, its architecture, its users, and the problems
                  it needs to solve.
                </p>
              </div>
            </section>
          </AnimatedContent> */}


          {/* <AnimatedContent
            distance={100}
            direction="vertical"
            duration={1.20}
            ease="power3.out"
            blur={0.5}
            stagger={0.08}
            threshold={0.1}
          >

            <section id="contact" className="min-h-screen px-6 py-24">
              <div className="mx-auto max-w-7xl ">
                <p className="text-sm uppercase tracking-widest text-[#36a99a]">
                  04 / Contact
                </p>
                <h2 className="mt-5 text-4xl font-semibold">
                  More than just writing code.
                </h2>
                <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                  I approach development by understanding the complete
                  product, its architecture, its users, and the problems
                  it needs to solve.
                </p>
              </div>
            </section>
          </AnimatedContent> */}


          {/* 
          <footer className="border-t border-white/10 px-6 py-8">
            <div className="mx-auto max-w-7xl text-sm text-gray-500">
              © {new Date().getFullYear()} Hassan. Built with React & TypeScript.
            </div>
          </footer> */}
        </main>
      }
    </>
  )

}

export default App
