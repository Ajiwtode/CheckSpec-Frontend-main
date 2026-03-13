import type { NavigateFunction } from "react-router-dom";
import { chatbotRoutes } from "./chatbotRoutes";

export const handleChatbotAction = (action: any, navigate: NavigateFunction) => {
  if (!action || !action) return;

  const routeInfo = chatbotRoutes[action];
  if (!routeInfo) {
    console.warn("No route mapped for chatbot action:", action);
    return;
  }

  let path = routeInfo.path;

  // Replace :id if required
  if (routeInfo.requiresId) {
    const idValue = action.ui?.[routeInfo.idParamName!];
    if (!idValue) {
      console.warn("Required ID missing for action:", action);
      return;
    }
    path = path.replace(":id", idValue);
  }

  navigate(path);
};
