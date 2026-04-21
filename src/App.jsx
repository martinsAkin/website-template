import './style.css'
import './components/components.css'
import HeroSection from './components/HeroSection'
import ChooseUs from './components/ChooseUs'
import MainSection from './components/MainSection'
import GetInTouch from './components/GetInTouch'

function App () {
  return (
    <div>     
        <HeroSection />
        <ChooseUs />
        <MainSection />
        <GetInTouch />
    </div>
  )
}

export default App