import { z } from "zod";
import { config } from "./config";

const urlSchema = z.union([z.string().url(), z.instanceof(URL)]);

export async function callFetch(resource, options = {}) {
  const parsedResource = urlSchema.parse(resource);
  const resourceStr = typeof parsedResource === "string" ? parsedResource : parsedResource.toString();

  if (config.fetch === null) {
    throw new Error(
      "The fetch function was not found. If on NodeJS < 18 please specify the fetch function with config.fetch",
    );
  }

  //  Control if URL contains the api key
  const urlObj = typeof parsedResource === "string" ? new URL(parsedResource) : parsedResource;
  const keyParam = urlObj.searchParams.get("key");
  if (!keyParam || keyParam.trim() === "") {
    throw new Error(
      "The MapTiler Cloud API key is missing. Set it in `config.apiKey` or get one for free at https://maptiler.com",
    );
  }

  return config.fetch(resourceStr, options);
}
