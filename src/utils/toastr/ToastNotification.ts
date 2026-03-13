// utils/toastHelper.ts
import { toast } from "sonner";

export const showToast = (type: "success" | "error" | "info" | "warning", message: string) => {
  switch (type) {
    case "success":
      toast.success(message);
      break;
    case "error":
      toast.error(message);
      break;
    case "info":
      toast(message);
      break;
    case "warning":
      toast.warning(message);
      break;
    default:
      toast(message);
  }
};
