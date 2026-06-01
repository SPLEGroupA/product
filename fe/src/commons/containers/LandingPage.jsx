import { Hero } from '@/commons/components'
import { useContext, useEffect } from 'react'
import HeaderContext from '@/commons/components/Header/HeaderContext';

const LandingPage = () => {
  const { setTitle } = useContext(HeaderContext);
  useEffect(() => setTitle("Akiba Reserve"), []);

  return (
    <div className="landing-page">
      <Hero banner="/background.png" />
    </div>
  )
}

export default LandingPage
