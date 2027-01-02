import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { altairLegal, easyBurnLegal, legal } from './content'
import { essayPaths } from './content/essays'
import { Article } from './pages/Article'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

const Essays = lazy(() => import('./pages/Essays'))
const AltairServer = lazy(() => import('./pages/AltairServer').then((module) => ({ default: module.AltairServer })))

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        {essayPaths.map((suffix) => (
          <Route key={suffix} path={`/blog${suffix}`} element={<Navigate replace to={`/essays${suffix}`} />} />
        ))}
        <Route
          path="/essays/:slug?"
          element={<Suspense fallback={null}><Essays /></Suspense>}
        />
        <Route
          path="/floyd/:slug"
          element={<Article collection={legal} />}
        />
        {['/altair/admin', '/altair/server'].map((path) => <Route key={path} path={path} element={<Suspense fallback={null}><AltairServer /></Suspense>} />)}
        <Route
          path="/altair/:slug"
          element={<Article collection={altairLegal} />}
        />
        <Route
          path="/easyburn/:slug"
          element={<Article collection={easyBurnLegal} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
