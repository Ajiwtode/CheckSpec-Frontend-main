import localforage from "localforage";

localforage.config({
  name: "inspectionApp",
  storeName: "offline_inspection_store",
});

export const saveOfflineForm = async (data: any, meta: any) => {
  const cached: any = await localforage.getItem("inspectionForm");

  const offlineRecord = {
    ...data,

    // metadata
    inspection: meta.inspectionId,
    template: meta.templateId,
    user: meta.userId,

    // ❗ ALWAYS reset flags when NEW changes come
    is_sync: false,
    synced: false,

    // keep same draft id
    localDraftId: cached?.localDraftId || crypto.randomUUID(),
  };

  await localforage.setItem("inspectionForm", offlineRecord);
};



export const loadOfflineForm = async () => {
  return await localforage.getItem("inspectionForm");
};

export const clearOfflineForm = async () => {
  await localforage.removeItem("inspectionForm");
};
