import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './design'
import App from './App'
import './styles/main.css'
import './studies/variants.css'
import './studies/cuts.css'
import './studies/indexes.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
 <HashRouter><App/></HashRouter>
)
