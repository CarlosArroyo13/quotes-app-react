import logo from "../assets/logo.png"
import "./header.css"


const Header = () => {
  return(
      <div className="header-container">
        <img className="header-logo" src={logo} alt="logo"/>
      </div>
  )
}

export default Header
