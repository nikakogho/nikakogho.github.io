import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './design'
import App from './App'
import './styles/main.css'
import './studies/variants.css'
import './studies/cuts.css'
import './studies/indexes.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
 <BrowserRouter><App/></BrowserRouter>
)
