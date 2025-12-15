import { motion } from 'framer-motion'

function PanchKedar() {
  const kedars = [
    {
      name: "Kedarnath",
      image: "/Panch_Kedar/Kedarnath.jpg",
      description: "The most famous of the Panch Kedar temples, dedicated to Lord Shiva. Located at an altitude of 3,583 meters, it is one of the twelve Jyotirlingas and part of the Char Dham pilgrimage."
    },
    {
      name: "Tungnath",
      image: "/Panch_Kedar/tungnath.jpg",
      description: "The highest Shiva temple in the world, located at an altitude of 3,680 meters. It is the second temple in the Panch Kedar pilgrimage circuit and offers breathtaking views of the Himalayas."
    },
    {
      name: "Rudranath",
      image: "/Panch_Kedar/rudranath.jpg",
      description: "A temple dedicated to Lord Shiva, known for its natural rock face. Located at 2,286 meters, it represents the face of Lord Shiva and is surrounded by lush meadows and alpine forests."
    },
    {
      name: "Madhyamaheshwar",
      image: "/Panch_Kedar/Madhyamaheshwar_Temple,_Uttarakhand_20170830133106.jpeg",
      description: "The middle temple of the Panch Kedar, situated in a beautiful valley at 3,497 meters. It represents the navel of Lord Shiva and is known for its serene and peaceful atmosphere."
    },
    {
      name: "Kalpeshwar",
      image: "/Panch_Kedar/kalpeshwar.jpg",
      description: "The last temple of the Panch Kedar, accessible throughout the year. Located at 2,134 meters, it represents the hair locks of Lord Shiva and is the only temple that remains open during winter."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">Panch Kedar</h1>
          <div className="w-24 sm:w-32 h-1 bg-gray-800 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            The five sacred temples of Lord Shiva in the Garhwal Himalayas, each representing a part of the deity. These temples form an important pilgrimage circuit for devotees seeking spiritual enlightenment.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {kedars.map((kedar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-56 sm:h-64 overflow-hidden bg-gray-200">
                <img
                  src={kedar.image}
                  alt={kedar.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                  {kedar.name}
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  {kedar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PanchKedar