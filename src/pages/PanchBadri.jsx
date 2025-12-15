import { motion } from 'framer-motion'

function PanchBadri() {
  const badris = [
    {
      name: "Badrinath",
      image: "/Panch_Badri/Badrinath-Temple.webp",
      description: "The main temple among the Panch Badri, dedicated to Lord Vishnu. Located at 3,133 meters in the Chamoli district, it is one of the Char Dham and one of the 108 Divya Desams."
    },
    {
      name: "Yog Dhyan Badri",
      image: "/Panch_Badri/Yog-Dhyan-Badri.avif",
      description: "A temple where Lord Vishnu is worshipped in a meditative pose. Located in Pandukeshwar at 1,920 meters, this temple is believed to be the place where King Pandu meditated."
    },
    {
      name: "Bhavishya Badri",
      image: "/Panch_Badri/Bhavishya-Badri-temple.avif",
      description: "The future Badri, believed to be the place where Lord Vishnu will appear in the future. Located at Subain village at 2,744 meters, it represents the future manifestation of Badrinath."
    },
    {
      name: "Vridha Badri",
      image: "/Panch_Badri/Vridha-Badri-1-1.avif",
      description: "The old Badri temple, one of the ancient shrines of Lord Vishnu. Located in Animath village at 1,380 meters, it is believed to be the original Badrinath before the current one was established."
    },
    {
      name: "Adi Badri",
      image: "/Panch_Badri/Adi-Badri.avif",
      description: "The original Badri, a group of 16 temples dedicated to Lord Vishnu. Located in the Kumaon region at 1,380 meters, these ancient temples date back to the Gupta period."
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">Panch Badri</h1>
          <div className="w-24 sm:w-32 h-1 bg-gray-800 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            The five sacred temples of Lord Vishnu in the Garhwal region, each holding great spiritual significance. These temples form an important part of the religious landscape of Uttarakhand.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {badris.map((badri, index) => (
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
                  src={badri.image}
                  alt={badri.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5 sm:p-6 md:p-8">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                  {badri.name}
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  {badri.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PanchBadri