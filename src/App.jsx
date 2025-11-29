import './App.css';
import Header from "./components/header"
import Footer from "./components/footer"
import Quote from "./components/quote"
import data from "./data.json";


function App() {
  return(
    <div>
      <Header/>
      <Quote file={data}/>
      <Footer text="Footer!" otherText="Mi App de quotes!"/>
    </div>
  )
}

export default App;
