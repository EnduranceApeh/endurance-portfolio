import { Link } from 'react-router-dom';

import './styles/Navbar.css'
import logo from '../../assets/images/logo.png';

function Navbar() {
  return(
    <header>
      <img src={logo} alt='logo' className="logo"/>
      
       <nav>
        <ul className="nav-links">
          <li><Link to="/" className='link'><span className="hashtag">#</span>home</Link></li>
          <li><Link to="/about" className='link'><span className="hashtag">#</span>about</Link></li>
          <li><Link to="/works" className='link'><span className="hashtag">#</span>works</Link></li>
          <li><Link to="/contact" className='link'><span class="hashtag">#</span>contact</Link></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar;