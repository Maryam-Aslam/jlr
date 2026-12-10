import {notFound} from "next/navigation";
import type {Metadata} from "next";
import {CITY_PAGES,CITY_SLUGS} from "../../../data/cities";
import {CityPage} from "../../../components/cities/CityPage";
import type {CityPageData} from "../../../types/city-page";
export function generateStaticParams(){return CITY_SLUGS.map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const data=CITY_PAGES[slug];if(!data)return{};return {title:data.seoTitle||data.hero.h1,description:data.seoDescription,alternates:{canonical:data.canonical},robots:{index:data.robots==='index,follow',follow:true}};}
function RegisterQuoteForm({city}:{city:string}){return <form action="/get-a-quote/" method="get"><label>Vehicle registration</label><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><input name="registration" required placeholder="Enter vehicle registration" maxLength={12} aria-label="UK vehicle registration" style={{padding:12,flex:"1 1 170px"}}/><input type="hidden" name="sourceCity" value={city}/><button type="submit" style={{background:"#19435b",color:"white",padding:"12px 16px",border:0,borderRadius:6}}>Get My Engine Quote</button></div><small>Opens the enquiry form; it does not provide an automatic quote.</small></form>}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page:CityPageData|undefined=CITY_PAGES[slug];if(!page)notFound();
// Replace these two approved asset URLs when media has been signed off.
const workshopPhoto:string|undefined=undefined;const enginePhoto:string|undefined=undefined;
const jsonLd={"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":page.canonical+"#webpage","url":page.canonical,"name":page.hero.h1},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://jaguarlandroverspecialist.uk/"},{"@type":"ListItem","position":2,"name":"Locations","item":"https://jaguarlandroverspecialist.uk/locations/"},{"@type":"ListItem","position":3,"name":page.city,"item":page.canonical}]},...(page.schemaServices||[]),{"@type":"FAQPage","mainEntity":page.faqs.map(x=>({"@type":"Question","name":x.question,"acceptedAnswer":{"@type":"Answer","text":x.answer}}))}]};
return <><CityPage page={page} workshopPhoto={workshopPhoto} enginePhoto={enginePhoto} registrationForm={<RegisterQuoteForm city={page.city}/>} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/></>;}
