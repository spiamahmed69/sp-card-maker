import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { AllFrames, PopularFrames, TextFrames, FramePage, TextFramePage } from './pages/Frames.jsx'
import { NewsHome, NewsTemplates, NewsPricing, NewsAutomation, NewsPortal, DailyCard } from './pages/News.jsx'
import Resources from './pages/Resources.jsx'
import { Creators, Campaigns } from './pages/Community.jsx'
import { ToolsIndex, ToolPage } from './pages/Tools.jsx'
import { NamazTime, Tour, AppPage, MusicLicense } from './pages/Info.jsx'
import { Login, Register } from './pages/Auth.jsx'
import { Guidelines, Terms, Privacy, NotFound } from './pages/Static.jsx'
import { FRAMES, TEXT_FRAME_IDS } from './data/site.js'

// Route tree shared by the browser entry and the prerender entry.
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/popular-frames" element={<PopularFrames />} />
        <Route path="/all-frames" element={<AllFrames />} />
        <Route path="/all_text_frames" element={<TextFrames />} />
        {FRAMES.map((f) => (
          <Route key={f.id} path={`/frame/${f.id}/${f.slug}`} element={<FramePage />} />
        ))}
        {TEXT_FRAME_IDS.map((id) => {
          const f = FRAMES.find((x) => x.id === id)
          return <Route key={id} path={`/text-frame/${f.id}/${f.slug}`} element={<TextFramePage />} />
        })}
        <Route path="/news-card" element={<NewsHome />} />
        <Route path="/news-card/templates" element={<NewsTemplates />} />
        <Route path="/news-card/pricing" element={<NewsPricing />} />
        <Route path="/news-card/automation" element={<NewsAutomation />} />
        <Route path="/news-portal" element={<NewsPortal />} />
        <Route path="/daily-card" element={<DailyCard />} />
        <Route path="/design-resources" element={<Resources />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/tools" element={<ToolsIndex />} />
        <Route path="/tools/:slug" element={<ToolPage />} />
        <Route path="/namaz-time" element={<NamazTime />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/photo-card-bd-app" element={<AppPage />} />
        <Route path="/music-license" element={<MusicLicense />} />
        <Route path="/user-login" element={<Login />} />
        <Route path="/user-register" element={<Register />} />
        <Route path="/designer_guidelines" element={<Guidelines />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy_policy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
