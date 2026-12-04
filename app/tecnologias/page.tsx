import React from 'react'
import tecnologias from '@/app/data/tecnologias.json';
import Image from 'next/image'


export default function page() {


return (
    <div>
        <h2>Tecnologias</h2>

        <div className="flex flex-wrap gap-4 justify-center">
            {tecnologias.map((tecnologia) => (
                <div
                    key={tecnologia.title}
                    className="bg-white rounded-xl shadow-md p-5 w-64 flex flex-col items-center gap-3 hover:shadow-lg transition"
                >
                    <h2>{tecnologia.title}</h2>

                    <Image
                        src={tecnologia.image}
                        alt={tecnologia.title}
                        width={100}
                        height={100}
                    />

                    <p className="text-center text-gray-600">
                        {tecnologia.description}
                    </p>

                    <p>Avaliação: {tecnologia.rating}/5</p>
                </div>
            ))}
        </div>
    </div>
)
}
