import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accueil - Gestionnaire de Projets",
  description:
    "Gérez vos projets agile avec épics, user stories, features et tasks",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Gestionnaire de Projets
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Organisez vos projets avec une hiérarchie claire : Épics → User
            Stories → Features → Tasks
          </p>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ProjectManager"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center"
            >
              Voir les projets
            </Link>
            <Link
              href="/FileManager"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center"
            >
              Gérer les fichiers
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-2xl font-semibold text-gray-900 text-center mb-8">
            Fonctionnalités
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-blue-600">📊</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Hiérarchie Visuelle
                </h3>
                <p className="text-gray-600 text-sm">
                  Structurez vos projets avec une arborescence claire
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-green-600">⚡</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Gestion de Sprints
                </h3>
                <p className="text-gray-600 text-sm">
                  Planifiez et suivez vos sprints agile
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-purple-600">🔗</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Dépendances
                </h3>
                <p className="text-gray-600 text-sm">
                  Visualisez les relations entre vos tâches
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-orange-600">📁</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  Fichiers Intégrés
                </h3>
                <p className="text-gray-600 text-sm">
                  Éditez vos fichiers directement dans l'app
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
