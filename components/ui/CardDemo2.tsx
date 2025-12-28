import Image from "next/image"

type Props = {
  name: string
  description: string
  image: string
}

export default function CardDemo2({ name, description, image }: Props) {
  return (
    <div className="w-full max-w-md bg-gradient-to-br from-violet-900/40 via-black/50 to-black/60 rounded-2xl overflow-hidden border border-violet-800 shadow-lg hover:shadow-violet-600/40 transition duration-300 backdrop-blur-md">
      <div className="relative w-full h-64">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-center rounded-t-2xl"
        />
      </div>
      <div className="p-6 text-white">
        <h2 className="text-2xl font-bold mb-2 tracking-wide">{name}</h2>
        <p className="text-sm text-gray-300">{description}</p>
      </div>
    </div>
  )
}
