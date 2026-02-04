import TestForm  from "@/features/test-management/components/TestForm"

export default function TestPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Créer un nouvel enregistrement</h1>
      <TestForm />
    </div>
  )
}