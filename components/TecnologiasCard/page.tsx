import TecnologiaDetailCard from "@/components/TecnologiaDetailCard/page"
import { Tecnologia } from "@/types/Tecnologia"

export default function TecnologiasCard({ tecnologias }: { tecnologias: Tecnologia[] }) {
    return (
        <div className="flex flex-col gap-6">
            {tecnologias.map((tecnologia) => (
                <TecnologiaDetailCard
                    key={tecnologia.title}
                    tecnologia={tecnologia}
                />
            ))}
        </div>
    )
}