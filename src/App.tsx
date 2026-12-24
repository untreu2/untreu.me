import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { altairLegal, easyBurnLegal, legal, posts } from './content'
import { Article } from './pages/Article'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Portfolio } from './pages/Portfolio'

const AltairServer = lazy(() => import('./pages/AltairServer').then((module) => ({ default: module.AltairServer })))

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route
          path="/posts/:slug"
          element={<Article collection={posts} />}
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
