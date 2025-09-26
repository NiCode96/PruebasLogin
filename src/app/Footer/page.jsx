import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa";


export default function Footer() {
  return (
    <div className="bg-rose-100 rounded-4xl">

      {/**CONTENEDOR PRINCIPAL*/}
      <div className="p-8 w-full grid grid-cols-4">
        <h1 className="text-rose-700 font-bold hidden md:block">CONSULTAS</h1>
        <h1 className="text-rose-700 font-bold hidden md:block">SEGUIMIENTO</h1>
        <h1 className="text-rose-700 font-bold hidden md:block">TRATAMIENTO</h1>

        <div className="flex space-x-4  text-4xl">
          <Link
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="text-rose-600 hover:text-rose-400" />
          </Link>
          <Link
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="text-rose-600 hover:text-rose-400" />
          </Link>
          <Link
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="text-rose-600 hover:text-rose-400" />
          </Link>
          <Link
            href="https://www.tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTiktok className="text-rose-600 hover:text-rose-400" />
          </Link>
        </div>
      </div>

      <div className="w-full  grid grid-cols-2 md:grid-cols-4 p-8">
        <ul className="text-rose-400 text-xs font-semibold">
          <li className=" hover:text-rose-800">Anisedad</li>
          <li className=" hover:text-rose-800">Ataques de Panico</li>
          <li className=" hover:text-rose-800">Fobias específicas</li>
          <li className=" hover:text-rose-800">Trastorno de pánico</li>
          <li className=" hover:text-rose-800">Ansiedad generalizada</li>
          <li className=" hover:text-rose-800">Trastorno TOC</li>
          <li className=" hover:text-rose-800">Ansiedad social</li>
          <li className=" hover:text-rose-800">Fobia social</li>
          <li className=" hover:text-rose-800">Hipocondría</li>
          <li className=" hover:text-rose-800">Trastorno de adaptación</li>
        </ul>

        <ul className="text-rose-400 font-semibold text-xs">
          <li className=" hover:text-rose-800">Depresión</li>
          <li className=" hover:text-rose-800">Estrés crónico</li>
          <li className=" hover:text-rose-800">Trastorno Alimatario</li>
          <li className=" hover:text-rose-800">Trastorno bipolar</li>
          <li className=" hover:text-rose-800">Distimia</li>
          <li className=" hover:text-rose-800">Esquizofrenia</li>
          <li className=" hover:text-rose-800">Trastorno esquizoafectivo</li>
          <li className=" hover:text-rose-800">Trastorno ciclotímico</li>
          <li className=" hover:text-rose-800">Trastornos del sueño</li>
          <li className=" hover:text-rose-800">
            Trastornos de la alimentación{" "}
          </li>
        </ul>

        <ul className="text-rose-400 font-semibold text-xs hidden md:block">
          <li className=" hover:text-rose-800">Problemas de autoestima</li>
          <li className=" hover:text-rose-800">Terapia de pareja</li>
          <li className=" hover:text-rose-800">Duelo y pérdidas</li>
          <li className=" hover:text-rose-800">Manejo de la ira</li>
          <li className=" hover:text-rose-800">Estrés postraumático</li>
          <li className=" hover:text-rose-800">
            Problemas de dependencia emocional
          </li>
          <li className=" hover:text-rose-800">Trastornos de personalidad</li>
          <li className=" hover:text-rose-800">
            Dificultades en habilidades sociales
          </li>
          <li className=" hover:text-rose-800">
            Problemas de adaptación laboral
          </li>
          <li className=" hover:text-rose-800">Conflictos familiares</li>
        </ul>

        <div>
          <Image src={"/ps.png"} alt="udd" width={150} height={100} className="hidden md:block"></Image>
          <Image src={"/udd.png"} alt="udd" width={150} height={100} className="hidden md:block"></Image>
        </div>
      </div>
      <hr className="border-t-2 border-rose-700 w-150 ml-10" />

      <div className=" flex justify-center ">
        <div className="relative inline-block group">
          {/* Imagen base fija delante */}
          
          
          


        </div>
      </div>

      <div className="flex justify-start">
         <Image src={"/ps.png"} alt="udd" width={150} height={100} className="md:hidden"></Image>
          <Image src={"/udd.png"} alt="udd" width={150} height={100} className="md:hidden"></Image>
      </div>

      <div className="flex justify-center p-4">
        <Link href="/dashboard" className="text-rose-700 font-bold hover:underline">
          Acceder al Dashboard
        </Link>
      </div>

      <div className="bg-rose-400 h-10 flex justify-center items-center">
        <h1 className="text-xs">
          Todos los derechos reservados: www.medify.com
        </h1>
      </div>

      <div></div>
    </div>
  );
}
