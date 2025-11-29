import {useState} from "react"
import PropTypes from "prop-types";
import "./quotes.css"

const Quote = (props) => {
  const [index, setIndex] = useState(0)

  const changeQuote = () => {
    let random = Math.floor(Math.random() * props.file.length)

    while (random === index){
      random = Math.floor(Math.random() * props.file.length)
    }

    setIndex(random)
  }
  return(
    <div>
      <p className="quote" >{props.file[index].quote}</p>
      <p>{props.file[index].author}</p>
      <button onClick={changeQuote}>
        Cambiar quote
      </button>
    </div>
  )
}

Quote.propTypes = {
  file: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quote: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired
    })
  ).isRequired
};

export default Quote
