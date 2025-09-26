import Image from "next/image";

async function cargarTitulos() {
  const res = await fetch("http://localhost:3001/titulo");
  const dataTitulos = await res.json();
  return dataTitulos;
}

async function cargarTextos() {
  const res = await fetch("http://localhost:3001/textos");
  const textodata = await res.json();
  return textodata;
}

export default async function SobreNosotros() {
  const titulos = await cargarTitulos();
  const quienesSomos = titulos.find((item) => item.id_titulo === 3);
  const quehacemos = titulos.find((item) => item.id_titulo === 4);

  const textos = await cargarTextos();
  const textoQuienesSomos = textos.find((item) => item.id_Textos === 1);
  const textoQueHacemos = textos.find((item) => item.id_Textos === 2);

  return (
    /** CONTENEDOR PRINCIPAL  */
    <div className="">
      <div
        className="
      grid grid-cols-1 md:grid-cols-3 
      p-10"
      >



{/**--------------------------------- */}
{/** CONTENEDOR DE PRIMERA IMAGEN */}
{/**--------------------------------- */}

        <div className="flex justify-center p-8 col-span-1 ml-30 ">
          <Image
            alt="Imagen1"
            src={"/image.png"}
            width={300}
            height={500}
            className="rounded-2xl hidden md:block"
          />
        </div>



{/**--------------------------------- */}
{/** CONTENEDOR DE PRIMER TEXTO */}
{/**--------------------------------- */}
        <div
          className="
        col-span-1 md:col-span-2"
        >
          <br />

          {/** Quienes somos Titulo */}
          {quienesSomos && (
            <h1 className="text-3xl font-bold md:text-5xl flex md:justify-start md:mr-40 text-rose-600">
              {quienesSomos.titulo}
            </h1>
          )}
          <br />

          {/**Texto Quienes Somos */}
          {textoQuienesSomos && (
            <p className="text-2xl   md:pr-10 md:mr-40">
              {textoQuienesSomos.contenido}
            </p>
          )}
          <br />
        </div>
      </div>



{/**--------------------------------- */}
{/** CONTENEDOR DE SEGUNDO TEXTO */}
{/**--------------------------------- */}
      <div
        className="
      grid grid-cols-1 md:grid-cols-2 md:p-10"
      >
        <div
          className="
        col-span-1 "
        >
          {/** Que Hacemos **/}
          {quehacemos && (
            <h1
              className="text-3xl ml-10 md:ml-38 font-bold md:text-5xl flex   text-rose-600"
            >
              {quehacemos.titulo}
            </h1>
          )}
          <br />

          {/**Texto Que Hacemos */}
          {textoQueHacemos && (
            <p
              className="text-2xl flex justify-center 
            pl-10  pr-8 md:pl-40"
            >
              {textoQueHacemos.contenido}
            </p>
          )}
          <br />
        </div>
        <div className="md:pr-10 mr-0">
          <Image
            alt="Imagen1"
            src={"/image1.png"}
            width={400}
            height={400}
            className="rounded-2xl hidden md:block ml-30"
          />
        </div>
      </div>
    </div>
  );
}
