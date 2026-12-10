export type CityHook = {label:string;service:"rebuild"|"supply_and_fit";registerId:string;model:string;engineCode:string;priceGBP:number};
export type CityPrice = {registerId:string;model:string;engineCode:string;rebuildPriceGBP:number;supplyFitPriceGBP:number;vatIncluded:boolean};
export type CityLink = {label:string;url:string;description:string};
export type CityEngine = {code:string;url:string|null;description:string};
export type CityVariant = {id:string;label:string;href?:string;targetUrl?:string;parentModelUrl?:string;linkState?:string};
export type CityFeatured = {heading:string;model:string;slug?:string;url?:string;paragraphs?:string[];priceRegisterId?:string|null};
export type CitySpotlight = {heading:string;engineCode:string;url?:string;paragraph?:string};
export type CityFaq = {question:string;answer:string};
export type CityPageData = {
  city:string;slug:string;canonical:string;robots:string;draft?:boolean;seoTitle?:string;seoDescription?:string;
  hero:{h1:string;description:string;priceHooks:CityHook[];photoSlot?:string;photoPlacement?:string};
  secondaryFeature:{h2:string;paragraphs?:string[];photoSlot?:string};
  pricedApplications:CityPrice[];priceTableSection?:string;pricingDisclaimer?:string;
  local?:{title:string;paragraphs:string[];source?:string;districts?:string[];nearby?:string[];accessSummary?:string};
  distanceBlock?:{title:string;paragraph:string;nearbyPages:{slug:string;city:string;miles:number}[];alsoCovers:string[]};
  launch?:{status:'wave1'|'wave2'|'merge';mergeInto?:string|null};
  schemaServices?:Record<string,unknown>[];
  featuredModelServices:CityFeatured[];engineSpotlights:CitySpotlight[];modelLinks:CityLink[];engineReferences:CityEngine[];variantLinks:CityVariant[];faqs:CityFaq[];
};
