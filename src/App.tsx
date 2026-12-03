/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { MusicProvider } from './context/MusicContext';
import { BeggingIncidentPage } from './pages/BeggingIncidentPage';
import { CryingIncidentPage } from './pages/CryingIncidentPage';
import { FinalLetterPage } from './pages/FinalLetterPage';
import { KissIncidentPage } from './pages/KissIncidentPage';
import { PhotosHubPage } from './pages/PhotosHubPage';
import { QrKeepsakePage } from './pages/QrKeepsakePage';
import { SurprisePage } from './pages/SurprisePage';
import { WelcomePage } from './pages/WelcomePage';

export default function App() {
  return (
    <MusicProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/photos" element={<PhotosHubPage />} />
            <Route path="/photos/begging" element={<BeggingIncidentPage />} />
            <Route path="/photos/kiss" element={<KissIncidentPage />} />
            <Route path="/photos/crying" element={<CryingIncidentPage />} />
            <Route path="/surprise" element={<SurprisePage />} />
            <Route path="/letter" element={<FinalLetterPage />} />
            <Route path="/qr" element={<QrKeepsakePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MusicProvider>
  );
}
