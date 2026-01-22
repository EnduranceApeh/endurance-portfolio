
import './styles/Sidebar.css'

import twitter from '../../assets/icons/twitter-icon.png'
import linkedin from '../../assets/icons/linkedin-icon.png'
import github from '../../assets/icons/github-icon.png'

function Sidebar() {
  return(
    <aside className='sidebar'>
      <div className="vertical-line"></div>
      <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
        <img src={github} />
      </a>
      <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
        <img src={linkedin} />
      </a>
      <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">
        <img src={twitter} />
      </a>
    </aside>
  )
}

export default Sidebar;