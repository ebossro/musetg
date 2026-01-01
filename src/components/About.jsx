const About = () => {

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            À propos
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Découvrez notre mission et notre projet.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Le Musée National du Togo
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Le Musée National du Togo est le gardien des trésors culturels de notre nation. Il abrite une richesse patrimoniale inestimable qui reflète la diversité des peuples togolais. Ce lieu emblématique célèbre notre histoire, de la période précoloniale à nos jours.
          </p>
        </div>

        {/* Project Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Le Projet Musée 2.0
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Musée 2.0 est une plateforme digitale innovante qui repense l'expérience de visite du musée. Notre objectif est de démocratiser l'accès aux contenus culturels et de faire rayonner ce patrimoine au-delà des murs du musée.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-6">
            Fonctionnalités principales
          </h3>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-[#D17842] mr-2">✓</span>
              Scan QR Code pour accéder instantanément aux œuvres
            </li>
            <li className="flex items-start">
              <span className="text-[#D17842] mr-2">✓</span>
              Guide IA interactif pour répondre à toutes vos questions
            </li>
            <li className="flex items-start">
              <span className="text-[#D17842] mr-2">✓</span>
              Narrations audio immersives en français
            </li>
            <li className="flex items-start">
              <span className="text-[#D17842] mr-2">✓</span>
              Exploration virtuelle des collections nationales
            </li>
          </ul>
        </div>

        {/* Hackathon Info */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-4">
            Hackathon Dakar Slush'D
          </h2>
          <p className="leading-relaxed mb-4">
            Ce projet a été développé pour valoriser le patrimoine togolais à travers le numérique, offrant une nouvelle façon d'explorer nos collections nationales.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-sm opacity-90">
                Organisateur
              </div>
              <div className="text-xl font-bold">Senstartup</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-sm opacity-90">
                Événement
              </div>
              <div className="text-xl font-bold">Dakar Slush'D 2025</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
