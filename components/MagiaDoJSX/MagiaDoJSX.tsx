
export default function MagiaDoJSX() {

    const magia = <strong>HTML dentro de javaScript!</strong>
    const tecnologias = "React e NEXT.js"

    return (
        <div className='bg-blue300 p-3 m-3 rounded-xl'>
            <p>Este é o meu primeiro componente MagiaDoJSX.</p>
            <p>Um componente é uma funcção que retorna JSX - {magia}.</p>
            <p>Os componentes são usados em {tecnologias}</p>
        </div>
    )
}