import {
  marketNews,
  mediaCategories,
  serviceCategories,
  utilityIdeas,
  type MarketNewsItem,
  type MediaCategory,
  type ServiceCategory,
  type UtilityIdea,
} from "./media-data";

export function getMediaCategories(): MediaCategory[] {
  return mediaCategories;
}

export function getServiceCategories(): ServiceCategory[] {
  return serviceCategories;
}

export function getUtilityIdeas(): UtilityIdea[] {
  return utilityIdeas;
}

export function getMarketNews(): MarketNewsItem[] {
  return marketNews;
}
