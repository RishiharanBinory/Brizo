import { redirect, notFound } from "next/navigation";
const aliases: Record<string,string> = {"brizo-paradiso-site": "/", "home-5": "/", "home": "/draft", "home-2": "/draft", "home-3": "/draft", "home-4": "/draft", "design-system-board": "/design-system", "design-system-board-2": "/design-system", "design-system-board-3": "/design-system", "design-system-board-4": "/design-system"};
const designs: Record<string,string> = {"7l7qi6dzxkmp38jhqxqnzc": "sNAgoUgnwM6S7jopLWzwxn", "czvpeuakta3k7jhchpuqrf": "jSAzTorgDeD4SnWgUUx5Ai", "klqrudq84hk6y8ayaajf1h": "oaJ5dVgm5Uu58S6SZbVa7G", "tabw8w429gislwc8qr7pcf": "mW75T8fVFpnAfCyVW8Ab2t"};
export default async function Page({params,searchParams}: {params: Promise<{slug:string}>;searchParams: Promise<{start?:string|string[]}>}) {
  const {slug}=await params; const {start}=await searchParams;
  if (Object.prototype.hasOwnProperty.call(aliases,slug)) redirect(aliases[slug]);
  if (Object.prototype.hasOwnProperty.call(designs,slug)) redirect(start===designs[slug]?"/design-system":"/draft");
  notFound();
}
