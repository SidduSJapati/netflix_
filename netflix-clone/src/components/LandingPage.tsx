import React, { useState, useEffect } from 'react'
import { fetchMovies } from '../services/tmdb'
import type { Movie } from '../services/tmdb'
import './LandingPage.css'

const LandingPage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showSignIn, setShowSignIn] = useState(false)

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await fetchMovies()
        setMovies(data)
        setLoading(false)
      } catch (err) {
        // Use fallback movies if API fails
        setMovies(getFallbackMovies())
        setLoading(false)
      }
    }
    loadMovies()
  }, [])

  // Fallback movies when API key is invalid
  const getFallbackMovies = (): Movie[] => {
    return [
      { id: 1, title: "Stranger Things", poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg", backdrop_path: "", overview: "", vote_average: 8.6, release_date: "2016-07-15", genre_ids: [] },
      { id: 2, title: "The Witcher", poster_path: "/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", backdrop_path: "", overview: "", vote_average: 8.2, release_date: "2019-12-20", genre_ids: [] },
      { id: 3, title: "Wednesday", poster_path: "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", backdrop_path: "", overview: "", vote_average: 8.5, release_date: "2022-11-23", genre_ids: [] },
      { id: 4, title: "Squid Game", poster_path: "/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", backdrop_path: "", overview: "", vote_average: 7.8, release_date: "2021-09-17", genre_ids: [] },
      { id: 5, title: "Money Heist", poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", backdrop_path: "", overview: "", vote_average: 8.3, release_date: "2017-05-02", genre_ids: [] },
      { id: 6, title: "Black Mirror", poster_path: "/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg", backdrop_path: "", overview: "", vote_average: 8.3, release_date: "2011-12-04", genre_ids: [] },
      { id: 7, title: "Ozark", poster_path: "/hNaBXkeYMe8AwBCv2jUIdz1xUHr.jpg", backdrop_path: "", overview: "", vote_average: 8.2, release_date: "2017-07-21", genre_ids: [] },
      { id: 8, title: "You", poster_path: "/6k9bB9S4q4E6j7o4q4E6j7o4q4E6.jpg", backdrop_path: "", overview: "", vote_average: 7.9, release_date: "2018-09-09", genre_ids: [] },
      { id: 9, title: "Bridgerton", poster_path: "/qaewZKBKmXjb4ZfFB7zGX6YhR3.jpg", backdrop_path: "", overview: "", vote_average: 8.1, release_date: "2020-12-25", genre_ids: [] },
      { id: 10, title: "Dark", poster_path: "/apbrbWs8M9lyOpJYU5WXrFku1Jd.jpg", backdrop_path: "", overview: "", vote_average: 8.8, release_date: "2017-12-01", genre_ids: [] },
      { id: 11, title: "Narcos", poster_path: "/rTmx9isOJh7hghqNAbpE4f3h5.jpg", backdrop_path: "", overview: "", vote_average: 8.1, release_date: "2015-08-28", genre_ids: [] },
      { id: 12, title: "The Crown", poster_path: "/1M876KP8gYJ6j9w4j8j8j8j8j8j.jpg", backdrop_path: "", overview: "", vote_average: 8.4, release_date: "2016-11-04", genre_ids: [] },
    ]
  }

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Sign In functionality is for demo purposes only.')
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you! This is a demo - no actual signup occurs.')
  }

  return (
    <div className="landing-page">
      {/* Background with movie posters */}
      <div className="background-container">
        {movies.slice(0, 12).map((movie, index) => (
          <div
            key={movie.id}
            className="bg-movie-poster"
            style={{
              backgroundImage: movie.poster_path.startsWith('/http') 
                ? `url(${movie.poster_path})`
                : `url(https://image.tmdb.org/t/p/w300${movie.poster_path})`,
              animationDelay: `${index * 0.1}s`,
            }}
          />
        ))}
        <div className="bg-overlay" />
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo">NETFLIX</div>
          {!showSignIn && (
            <div className="nav-right">
              <select className="language-select">
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
              <button className="sign-in-btn" onClick={() => setShowSignIn(true)}>Sign In</button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content - Sign In Form or Hero */}
      <div className="main-content">
        {showSignIn ? (
          /* Sign In Form */
          <div className="signin-container">
            <div className="signin-box">
              <h1 className="signin-title">Sign In</h1>
              <form className="signin-form" onSubmit={handleSignIn}>
                <div className="input-wrapper">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email or phone number"
                    required
                  />
                </div>
                <div className="input-wrapper">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                  />
                </div>
                <button type="submit" className="signin-submit-btn">Sign In</button>
                <div className="signin-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="need-help">Need help?</a>
                </div>
              </form>
              <div className="signin-footer">
                <p className="new-to-netflix">
                  New to Netflix? <a href="#" onClick={() => setShowSignIn(false)}>Sign up now</a>
                </p>
                <p className="recaptcha-text">
                  This page is protected by Google reCAPTCHA to ensure you're not a bot.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Hero Section */
          <div className="hero-section">
            <div className="hero-content">
              <h1 className="hero-title">Unlimited movies, TV shows, and more</h1>
              <p className="hero-subtitle">Starts at $6.99. Cancel anytime.</p>
              <p className="hero-description">
                Ready to watch? Enter your email to create or restart your membership.
              </p>

              <form className="email-form" onSubmit={handleEmailSubmit}>
                <div className="input-wrapper">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    required
                  />
                </div>
                <button type="submit" className="get-started-btn">
                  Get Started
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">Questions? Call 1-844-505-2993</p>
          <div className="footer-links">
            <a href="#">FAQ</a>
            <a href="#">Help Center</a>
            <a href="#">Account</a>
            <a href="#">Media Center</a>
            <a href="#">Investor Relations</a>
            <a href="#">Jobs</a>
            <a href="#">Ways to Watch</a>
            <a href="#">Terms of Use</a>
            <a href="#">Privacy</a>
            <a href="#">Cookie Preferences</a>
            <a href="#">Corporate Information</a>
            <a href="#">Contact Us</a>
          </div>
          <select className="language-select footer-select">
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
          <p className="footer-country">Netflix United States</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
