import { createRoot } from 'react-dom/client'
import { App } from './App'
import { currentRoute } from './routes'
createRoot(document.getElementById('root')!).render(<App initialRoute={currentRoute()} />)
