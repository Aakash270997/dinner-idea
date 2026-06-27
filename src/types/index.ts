export type ResponseType = "Yes" | "Maybe" | "Not this time" | null;

export interface FormData {
  name: string;
  response: ResponseType;
  day: string;
  time: string;
  cuisine: string;
  restaurant: string;
  message: string;
  // hidden
  date: string;
  currentTime: string;
  browser: string;
  device: string;
  timezone: string;
}

export type Section =
  | "loading"
  | "welcome"
  | "about"
  | "code"
  | "invitation"
  | "form"
  | "success";
