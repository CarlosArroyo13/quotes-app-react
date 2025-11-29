import PropTypes from "prop-types";
import "./footer.css"

const Footer = (props) => {
  return(
    <div>
      <hr/>
      <div className="footer-display">
        <p>{props.text}</p>
        <p>{props.otherText}</p>
      </div>
    </div>
  )
}

Footer.propTypes = {
  text: PropTypes.string,
  otherText: PropTypes.string
};


export default Footer
