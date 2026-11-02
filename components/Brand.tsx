import Image from "next/image";
import { site } from "@/lib/site";

export function Brand() {
  return <a className="brand" href="#inicio" aria-label="Kleber Moreira, Psicanalista — início">
    {/* O recorte visual usa o símbolo oficial e omite a função antiga impressa no arquivo. */}
    <span className="brand-symbol"><Image src={site.assets.logo} alt="" width={104} height={69} /></span>
    <span className="brand-name">Kleber Moreira<small>Psicanalista</small></span>
  </a>;
}
