declare global {
  interface Window {
    __formioCameraHookAdded?: boolean;
  }

  interface MediaTrackConstraints {
    facingMode?: any;
  }
}

import 'regenerator-runtime/runtime'
import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/global.scss'
import { Providers } from './app/providers/providers'
import { AppRouter } from './app/router/AppRouter'
import { Toaster } from 'sonner'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.scss'
import { UserProvider } from './context/UserContext'
import { initOfflineSync } from './components/OfflineSync/offlineSyncManager'
import { LoaderProvider } from './utils/loader/loaderContext'
import ErrorBoundary from './components/ErrorBoundary'


// --------------------------------------
// ✅ PLATFORM-AWARE CAMERA HANDLING
// --------------------------------------
if (typeof window !== 'undefined' && !window.__formioCameraHookAdded) {
  window.__formioCameraHookAdded = true;

  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* -------------------------------------------------
     📱 iOS / iPhone / iPad → Code 1 (Native camera)
  --------------------------------------------------*/
  if (isIOS) {
    console.log('📱 iOS detected → running Code 1 (native camera)');

    const waitForFormio = setInterval(() => {
      const Formio = (window as any).Formio;

      if (Formio?.Components?.components?.file) {
        clearInterval(waitForFormio);

        const FileComponent = Formio.Components.components.file;
        const originalInit = FileComponent.prototype.init;

        FileComponent.prototype.init = function (...args: any[]) {
          if (this.component?.image) {
            // 🚫 Disable webcam (prevents black screen on iOS Chrome)
            this.component.webcam = false;
            this.component.useWebcam = false;
            this.component.webcamMode = false;

            // ✅ Force native camera via file input
            this.component.capture = 'camera';
            this.component.image = true;
            this.component.multiple = false;
          }

          return originalInit.apply(this, args);
        };

        console.log('📸 Code 1 applied (iOS native camera)');
      }
    }, 50);
  }

  /* -------------------------------------------------
     🤖 Android / Desktop / Laptop → Code 2 (Webcam)
  --------------------------------------------------*/
  else if (navigator.mediaDevices?.getUserMedia) {
    console.log('📸 Non-iOS device → running Code 2 (webcam)');

    const originalGetUserMedia =
      navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);

    navigator.mediaDevices.getUserMedia = (constraints: any) => {
      if (constraints?.video) {
        constraints.video = {
          ...constraints.video,
          facingMode: { ideal: 'environment' } // 👈 back camera
        };
      }
      return originalGetUserMedia(constraints);
    };

    console.log('📸 Code 2 applied (back camera)');
  }
}

// --------------------------------------
// Start global offline sync
// --------------------------------------
initOfflineSync()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Providers>
      <LoaderProvider>
        {' '}
        {/* 👈 wrap here so loader works app-wide */}
        <UserProvider>
          <ErrorBoundary>
            <AppRouter /> {/* Router + pages */}
          </ErrorBoundary>
          {/*  */}
          <Toaster position='top-right' richColors />{' '}
          {/* Toast notifications */}
        </UserProvider>
      </LoaderProvider>
    </Providers>
  </React.StrictMode>
)
