import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import FeaturedBook from './components/FeaturedBook.jsx'
import BookPreview from './components/BookPreview.jsx'
import QuoteSection from './components/QuoteSection.jsx'
import SubscribeForm from './components/SubscribeForm.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <FeaturedBook />
        <BookPreview />
        <About />
        <QuoteSection />
        <SubscribeForm />
        <Contact />
      </main>
      <Footer />
      <ThemeToggle />
    </>
  )
}
