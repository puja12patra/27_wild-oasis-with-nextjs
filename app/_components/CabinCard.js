import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

// But Next.js <Image /> needs:

// Full URL

// width & height (or fill)

const SUPABASE_IMAGE_URL =
  "https://ptblboatccgsccmniktl.supabase.co/storage/v1/object/public/cabin-images";

function CabinCard({ cabin }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  return (
    <div className="flex border-primary-800 border">

      {/*ERROR:: src={image} // ✅ image already full URL Even with width + height, Next/Image will HARD CRASH if any of these are true at runtime: */}
      {/* <Image
         src={image} // ✅ image already full URL
        //src={`${SUPABASE_IMAGE_URL}/${image}`}
        width={320}
        height={240}
        alt={`Cabin ${name}`}
        className="flex-1 border-r border-primary-800"
      /> */}

      {/*TO FIX ERROR:: ChunkLoadError: Loading chunk app/layout failed(timeout: http://localhost:3000/_next/static/chunks/app/layout.js) 🚨 The REAL culprit: next/image + invalid src */}

      <div className="flex-1 relative ">
        <Image
          src={image} // ✅ image already full URL
          fill
          alt={`Cabin ${name}`}
          className="object-cover border-r border-primary-800"
        />
      </div>

      <div className="flex-grow">
        <div className="pt-5 pb-4 px-7 bg-primary-950">
          <h3 className="text-accent-500 font-semibold text-2xl mb-3">
            Cabin {name}
          </h3>

          <div className="flex gap-3 items-center mb-2">
            <UsersIcon className="h-5 w-5 text-primary-600" />
            <p className="text-lg text-primary-200">
              For up to <span className="font-bold">{maxCapacity}</span> guests
            </p>
          </div>

          <p className="flex gap-3 justify-end items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350]">
                  ${regularPrice - discount}
                </span>
                <span className="line-through font-semibold text-primary-600">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350]">${regularPrice}</span>
            )}
            <span className="text-primary-200">/ night</span>
          </p>
        </div>

        <div className="bg-primary-950 border-t border-t-primary-800 text-right">
          <Link
            href={`/cabins/${id}`}
            className="border-l border-primary-800 py-4 px-6 inline-block hover:bg-accent-600 transition-all hover:text-primary-900"
          >
            Details & reservation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CabinCard;
