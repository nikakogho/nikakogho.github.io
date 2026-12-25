import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './design'
import App from './App'
import './styles/main.css'
import {stylesReady} from './studies/variant'

function render(){
 ReactDOM.createRoot(document.getElementById('root')!).render(
  <HashRouter><App/></HashRouter>
 )
}
if(stylesReady)void stylesReady.then(render)
else render()
