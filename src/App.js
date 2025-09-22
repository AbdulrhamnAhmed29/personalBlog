import React from 'react'
import Navbar from './components/navbar/Navbary'
import Header from './components/header/Header'
import Scroll from './components/scrollToTop/Scroll'
import BlogList from './components/BlogList/BlogList'
import Footer from './components/footer/Footer'

function App() {
  return (
    <div className=''>
      <Navbar />
      <Header />
      <hr />
      <hr />
      <Scroll />

      <BlogList />
      <hr />
      <hr />
      <Footer />

    </div>
  )
}

export default App
