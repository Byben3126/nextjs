import prisma from "@/lib/prisma";
import ConferenceFilters from "@/features/conferences/components/ConferenceFilters"
import ConferenceCard from "@/features/conferences/components/ConferenceCard"

export default async function ConferencesPage() {
  // Simulation de données (à remplacer par ton service prisma)
  // const conferences = [
  //   {
  //     id: "1",
  //     title: "L'avenir de Next.js 16",
  //     description: "Découvrez les nouvelles fonctionnalités du App Router et du compilateur React.",
  //     coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800",
  //     startDate: new Date(),
  //     location: "Amphi A",
  //     capacity: 50,
  //     authorName: "Sarah Drasner",
  //     _count: { participants: 48 }
  //   }
  // ];

  const conferences = await prisma.conference.findMany({
    orderBy: {
      startDate: 'desc', // Tri décroissant (plus récent -> plus ancien)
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