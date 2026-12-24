import { getRequestConfig } from "next-intl/server";
import messages from "../../messages/ar.json";

export default getRequestConfig(async () => ({
  locale: "ar",
  timeZone: "Africa/Casablanca",
  messages,
}));
