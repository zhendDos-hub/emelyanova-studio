import "@fontsource-variable/manrope";
import "@fontsource/prata";
import "./globals.css";
import {hero} from "../content/site";

export const metadata = {
  title:"Елена Емельянова — Emelyanova Studio | Уход за волосами в Курске",
  description:hero.description, icons:{icon:"/es.png"}
};
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="ru"><body>{children}</body></html>;
}

