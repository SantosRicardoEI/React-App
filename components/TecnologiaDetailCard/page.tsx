import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado"
import Image from "next/image"
import { Tecnologia } from "@/types/Tecnologia"


export default function TecnologiaDetailCard({ tecnologia }: { tecnologia: Tecnologia }) {
    return (
        <div className="flex flex-col items-center gap-6 p-8">

            <div className="flex items-center gap-4">
                <h2 className="text-3xl">{tecnologia.title}</h2>
                <ContadorPersonalizado title={tecnologia.title} />
            </div>

            <Image
                src={tecnologia.image}
                alt={tecnologia.title}
                width={200}
                height={200}
            />

            <p className="text-center text-lg">
                {tecnologia.description}
            </p>

            <p>Avaliação: {tecnologia.rating}/5</p>

        </div>
    )
}