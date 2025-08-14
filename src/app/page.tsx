import Image from "next/image";

export default function Home() {
  const imageURL = '/uploads/2.jpg';
  const imageURL2 = '/uploads/fotografia-producto-ecommerce.jpg';
  const imageURL3 = '/uploads/fotografia-producto-estudio.jpg';
  const imageURL4 = '/uploads/fotografia-still-life.jpg';

  return (
    <>
      <div className="flex">
        <div className="w-1/3 flex flex-col gap-4 justify-center items-center">
          <div className="relative w-40 h-40 overflow-hidden rounded-md bg-amber-500">
            <Image
              src={imageURL}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 overflow-hidden rounded bg-amber-500">
            <Image
              src={imageURL2}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 overflow-hidden rounded bg-amber-500">
            <Image
              src={imageURL3}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 overflow-hidden rounded bg-amber-500">
            <Image
              src={imageURL4}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="w-1/3 flex flex-col gap-4 justify-center items-center">
          <div className="relative w-40 h-40 overflow-hidden rounded-3xl border bg-amber-500">
            <Image
              src={imageURL}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 rounded bg-amber-500">
            <Image
              src={imageURL2}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 rounded bg-amber-500">
            <Image
              src={imageURL3}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-40 h-40 rounded bg-amber-500">
            <Image
              src={imageURL4}
              alt="Imagen del usuario"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
}
