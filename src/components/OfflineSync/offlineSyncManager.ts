// offlineSyncManager.ts
import localforage from 'localforage'
import { InspectionService } from '../../features/inspection-management/services/inspectionApis'

let isSyncRunning = false

export async function runOfflineSync () {
  if (isSyncRunning) return
  isSyncRunning = true

  const draft: any = await localforage.getItem('inspectionForm')
  console.log('🔍 Checking offline draft:', draft)

  if (!draft) {
    isSyncRunning = false
    return
  }

  if (draft.synced === true || draft.is_sync === true) {
    console.log('✔️ Already synced — skipping')
    isSyncRunning = false
    return
  }

  console.log('🔄 Background Sync Started')

  try {
    const {
        inspection,
        template,
        is_sync,
        synced,
        localDraftId,
        ...formDataOnly   // ← this contains ONLY real form fields
      } = draft;
  
      // 🛠 Build API payload
      const payload = {
        inspection,
        template,
        form_data: formDataOnly,
        is_sync: true,
        localDraftId
      };

    console.log('📤 Background Sync Payload:', payload)

    const response = await InspectionService.startInspection(payload)

    if (response?.status === 200) {
      draft.synced = true
      draft.is_sync = true
      await localforage.setItem('inspectionForm', draft)

      console.log('✅ Background Sync Completed')
    }
  } catch (err) {
    console.log('❌ Background Sync Error', err)
  }

  isSyncRunning = false
}

export function initOfflineSync () {
  console.log('🟦 Offline Sync Manager Initialized')

  // Run once on startup
  runOfflineSync()

  // Run when coming online
  window.addEventListener('online', () => {
    console.log('📶 Event: Now Online')
    runOfflineSync()
  })

  //   // Poll every 5 seconds
  //   setInterval(() => {
  //     if (navigator.onLine) {
  //       console.log("⏱ Polling Sync...");
  //       runOfflineSync();
  //     }
  //   }, 5000);
}
