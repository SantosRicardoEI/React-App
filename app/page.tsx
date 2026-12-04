import MagiaDoJSX from "@/components/MagiaDoJSX/MagiaDoJSX"
import TecnologiasCard from "@/components/TecnologiasCard/page"
import tecnologias from "./data/tecnologias.json"

export default function Page() {

    return (
        <div>
            <h2>Interfaces Modernas</h2>
            <p>Bem-vindo à minha app em React e Next.js</p>

            <MagiaDoJSX />

            <TecnologiasCard tecnologias={tecnologias} />
        </div>
    )
}