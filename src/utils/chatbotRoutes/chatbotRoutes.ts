// src/utils/chatbotRoutes.ts
export interface ChatbotRoute {
  path: string;
  requiresId?: boolean; // true if the route needs an ID from the chatbot
  idParamName?: string; // name of the ID field in chatbot response (if any)
}

export const chatbotRoutes: Record<string, ChatbotRoute> = {
  // Actions without IDs
  NEW_INSPECTION: { path: "/inspections/create" }, //tested
  CREATE_SITE: { path: "/sites/create" },
  DASHBOARD: { path: "/dashboard" },
  PURCHASE_PLAN: { path: "/purchase-plan" }, //
  REPORTS: { path: '/reports' }, //tested
  PRODUCT_SCANNER: { path: '/barcodes' },//tested
  DEFECT_SCANNER: {path:'/defect-wizards'},//tested

  // Actions that require IDs
  VIEW_SITE: { path: "/sites/view/:id", requiresId: true, idParamName: "targetId" },
  EDIT_USER: { path: "/users/edit/:id", requiresId: true, idParamName: "userId" },
  VIEW_INSPECTION: { path: "/inspections/view/:id", requiresId: true, idParamName: "inspectionId" },
  START_INSPECTION_WITH_ID: { path: "/inspections/start/:id", requiresId: true, idParamName: "inspectionId" },
  VIEW_TEMPLATE: { path: "/templates/view/:id", requiresId: true, idParamName: "templateId" },
  EDIT_TEMPLATE: { path: "/templates/edit/:id", requiresId: true, idParamName: "templateId" },
};
