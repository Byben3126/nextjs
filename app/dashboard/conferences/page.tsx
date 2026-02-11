import prisma from "@/lib/prisma";
import ConferenceFilters from "@/features/conferences/components/ConferenceFilters"
import ConferenceCard from "@/features/conferences/components/ConferenceCard"

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ConferencesPage({searchParams}:PageProps) {

  const params = await searchParams;
  const query = (params.q as string) || ""; // 'q' sera notre paramètre de recherche
  const tag = (params.tag as string) || undefined;
  const conferences = await prisma.conference.findMany({
    where: {
      AND: [
        // Filtre par titre (si une recherche existe)
        query ? {
          title: {
            contains: query,
            mode: 'insensitive', // Ignorer majuscules/minuscules
          }
        } : {},
        // Filtre par tag (si un tag est sélectionné)
        tag ? {
          tags: {
            has: tag
          }
        } : {}
      ]
    },
    orderBy: {
      startDate: 'desc',
    },
  });

  

  return (
    <div className="container mx-auto">

      <ConferenceFilters />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {conferences.map((conf,index) => (
          <ConferenceCard 
            key={index} 
            conference={conf}
          />
        ))}
      </div>
    </div>
  )
}